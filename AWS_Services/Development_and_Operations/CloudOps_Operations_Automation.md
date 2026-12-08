# CloudOps · Từ cảnh báo đến khôi phục có kiểm chứng

**Mục tiêu ôn thi.** File phục vụ **AWS Certified CloudOps Engineer - Associate (SOA-C03)** trên cả 5 domain: Domain 1 Monitoring, Logging, Analysis, Remediation, and Performance Optimization (CloudWatch agent, Compute Optimizer, Config remediation, S3/EBS performance); Domain 2 Reliability and Business Continuity (Patch Manager có kiểm soát, Health events, liên kết sang resilience testing); Domain 3 Deployment, Provisioning, and Automation (Systems Manager, EC2 Image Builder, StackSets, vận hành EKS/ECS); Domain 4 Security and Compliance (Session Manager logging, Parameter Store, conformance packs, aggregator); Domain 5 Networking and Content Delivery (Route 53 health check, CloudFront, VPC Flow Logs). Phần sự cố và runbook cũng dùng cho DOP-C02 Domain 5 Incident and Event Response. [Đề cương SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html) · [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html) · [Domain 3](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain3.html) · [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) · [DOP-C02 Domain 5](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html)

## 1. Những quyết định người vận hành phải đưa ra

Đêm trước ngày bán hàng lớn, nhiều máy chủ của cửa hàng thiếu bản vá. Đội trực cần biết máy nào bị ảnh hưởng, cập nhật theo từng nhóm và chứng minh dịch vụ vẫn nhận đơn sau thay đổi. Ba câu hỏi tương ứng với ba loại bằng chứng: trạng thái cấu hình, kết quả thực thi và sức khỏe ứng dụng. Đối chiếu phần triển khai và tự động hóa của [SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain3.html) và phần ứng phó sự kiện của [DOP-C02](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02.html).
### Bản đồ 5 domain SOA-C03 trong file này

| Domain SOA-C03 | Câu hỏi đề thường đặt ra | Mục cần đọc |
|---|---|---|
| 1. Monitoring, logging, remediation, performance | Thiếu metric RAM/disk, alarm không kích hoạt, resource sai cấu hình cần tự sửa, S3 trả 503, EBS chậm | Mục 2 (CloudWatch agent, Config, Compute Optimizer), mục 7 |
| 2. Reliability và business continuity | Vá máy không làm sập dịch vụ, nhận cảnh báo bảo trì của AWS, chứng minh khả năng phục hồi | Mục 2 (Patch Manager, Health), mục 5, file [Resilience testing](./Resilience_Testing_FIS_ResilienceHub.md) |
| 3. Deployment, provisioning, automation | Golden AMI tự động, triển khai stack cho 50 account, nâng cấp EKS, capacity cho ECS | Mục 2 (Image Builder, StackSets, EKS/ECS), mục 3 |
| 4. Security và compliance | Bỏ SSH/bastion, ghi lại phiên làm việc, lưu cấu hình bí mật, kiểm tra tuân thủ toàn tổ chức | Mục 2 (Session Manager, Parameter Store, conformance pack, aggregator) |
| 5. Networking và content delivery | Failover DNS không chạy, cache hit ratio thấp, kết nối bị từ chối giữa hai subnet | Mục 2 (Route 53, CloudFront, Flow Logs), mục 7 |

Nguyên tắc chung khi đọc đề SOA-C03: đáp án đúng thường là **dịch vụ managed có sẵn** + **tự động hóa có kiểm soát** (rate control, approval, stop condition) + **bằng chứng đo được** (compliance, log, metric). Phương án "viết script cron trên EC2" hoặc "đăng nhập SSH sửa tay" gần như luôn là distractor.

## 2. Vòng đời một thao tác trên fleet

**Systems Manager (SSM).** Để Run Command hoặc Patch Manager thao tác bên trong hệ điều hành, máy phải xuất hiện dưới dạng managed node, có SSM Agent hoạt động, quyền phù hợp và đường ra các endpoint cần thiết. Chọn node bằng tag môi trường và vai trò. Xem danh sách target trước khi chạy. Sai tag có thể để toàn bộ fleet nằm ngoài đợt vá.

| Công cụ | Đầu vào và cách vận hành | Kết quả cần đọc |
|---|---|---|
| Run Command | Command document và nhóm node cho một yêu cầu tức thời | Trạng thái và output **từng node** |
| State Manager | Association gắn document với target, lịch và tham số | Lần áp cấu hình gần nhất và association compliance |
| Patch Manager | Baseline quy định bản vá được duyệt. Patch policy qua Quick Setup đặt lịch scan/install cho tài khoản và Region | Bản vá thiếu, lỗi cài đặt, máy cần khởi động lại |
| Automation | Runbook nhiều bước, có tham số, nhánh, chờ, gọi API hoặc gọi Run Command | Execution ID, step lỗi, output và bước khôi phục |

**Giới hạn tác động.** Chạy canary trên một nhóm nhỏ. Chỉ mở rộng sau khi xác nhận giao dịch thử thành công và error rate còn trong ngưỡng. Max concurrency giới hạn số target chạy đồng thời. Error threshold ngăn khởi chạy thêm khi đạt ngưỡng theo cơ chế của tác vụ. Những thao tác đang chạy có thể vẫn hoàn tất. Với bước có side effect, kiểm tra trạng thái ngay trước khi sửa để việc retry an toàn.

**AWS Config remediation.** Rule đánh giá trạng thái, remediation gọi SSM Automation với resource ID và execution role phù hợp. Một snapshot đánh giá cũ có thể kích hoạt sau khi resource đã được sửa. Runbook cần đọc lại giá trị hiện tại, thoát thành công khi đã đạt chuẩn, ghi kết quả sau khi sửa. [Cấu hình auto remediation](https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html)
### 2.1 Systems Manager theo từng capability

**Điều kiện để thành managed node.** SSM Agent chạy, có danh tính IAM và đường mạng tới endpoint `ssm`, `ssmmessages` (legacy `ec2messages` theo agent/Region) (qua Internet/NAT hoặc VPC interface endpoint). Với EC2, có hai cách cấp danh tính: instance profile có `AmazonSSMManagedInstanceCore`, hoặc bật **Default Host Management Configuration (DHMC)** ở cấp account/Region để Systems Manager tự cấp quyền cho instance dùng IMDSv2 mà không cần gắn profile. Máy on-premises hoặc VM ở cloud khác dùng **hybrid activation** (activation code/ID, service role). [Thiết lập managed node](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-setting-up-ec2.html) · [DHMC](https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-default-host-management-configuration.html)

**Run Command và rate control.** Hai tham số quyết định vùng ảnh hưởng:

| Tham số | Ý nghĩa | Ví dụ tình huống |
|---|---|---|
| `--max-concurrency` | Số node hoặc phần trăm target chạy cùng lúc | `10%` để không quá 10% fleet khởi động lại đồng thời |
| `--max-errors` | Số lỗi hoặc phần trăm lỗi cho phép trước khi ngừng gửi tới target mới | `1` cho canary: lỗi đầu tiên là dừng mở rộng |
| Target theo tag / resource group | Chọn node động lúc chạy | Tag `Env=prod`, `Role=web` |
| Output tới S3 / CloudWatch Logs | Output console bị cắt ngắn, cần đích lưu đầy đủ | Lưu log cài đặt để kiểm toán |
| SNS notification / EventBridge | Báo khi lệnh Success/Failed/TimedOut | Gọi đội trực khi một node lỗi |

Lưu ý: error threshold dừng việc **gửi thêm**, các invocation đã gửi vẫn chạy tiếp. Vì vậy số lỗi thực tế có thể vượt ngưỡng một chút khi concurrency cao. [Rate control trong Run Command](https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-velocity.html)

**Automation runbooks.** Document loại Automation (`schemaVersion: '0.3'`), chạy bằng `AutomationAssumeRole` hoặc quyền người gọi. Các action hay gặp trong đề: `aws:executeAwsApi`, `aws:runCommand`, `aws:executeScript` (Python/PowerShell), `aws:approve` (chờ người duyệt qua SNS), `aws:waitForAwsResourceProperty`, `aws:branch`, `aws:createImage`. Runbook do AWS cung cấp có tiền tố `AWS-` hoặc `AWSSupport-` (ví dụ `AWS-RestartEC2Instance`, `AWSSupport-ExecuteEC2Rescue`, `AWS-UpdateLinuxAmi`). Automation cũng có rate control theo target và có thể chạy **multi-account, multi-Region** từ tài khoản trung tâm với cặp role administration/execution. [Automation multi-account](https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-multiple-accounts-regions.html)

**State Manager.** Association = document + target + lịch (cron/rate) + tham số. Dùng để **giữ** trạng thái mong muốn: cài CloudWatch agent, bật antivirus, chạy `AWS-GatherSoftwareInventory`. Khác Run Command ở chỗ association tự áp lại cho node mới khớp target và báo association compliance.

**Patch Manager.** Các khối cần phân biệt:

| Khối | Vai trò |
|---|---|
| Patch baseline | Quy tắc duyệt bản vá theo OS: phân loại, mức nghiêm trọng, auto-approve sau N ngày, danh sách approved/rejected. Mỗi OS có baseline mặc định do AWS định nghĩa, có thể tạo custom và đặt làm default |
| Patch group | Tag `Patch Group` (hoặc `PatchGroup` khi dùng tag trong instance metadata) gắn node với baseline cụ thể. Một node thuộc tối đa một patch group |
| Patch policy (Quick Setup) | Cách khuyến nghị hiện nay: định nghĩa lịch scan/install và baseline cho nhiều account/Region trong Organizations. Khi node do patch policy quản lý, cơ chế patch group không được dùng để chọn baseline |
| `AWS-RunPatchBaseline` | Document thực thi `Operation=Scan` hoặc `Install`, `RebootOption=RebootIfNeeded` hoặc `NoReboot` |
| Maintenance window | Lịch, duration, **cutoff** (ngừng khởi chạy task mới trước khi cửa sổ kết thúc), target, task (Run Command, Automation, Lambda, Step Functions) kèm concurrency/error threshold và priority |

[Patch baselines](https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-patch-baselines.html) · [Patch policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-policies.html) · [Maintenance windows](https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows.html)

**Inventory.** Thu metadata phần mềm, network, file, Windows update, custom inventory. Muốn truy vấn toàn tổ chức: **Resource Data Sync** đẩy về một S3 bucket trung tâm rồi dùng Athena/QuickSight.

**Session Manager.** Shell/port forwarding không cần mở port 22/3389, không cần bastion, không cần key pair. Quyền điều khiển bằng IAM (`ssm:StartSession` theo tag hoặc document). Session preferences cấu hình: ghi **session log** lên S3 và/hoặc CloudWatch Logs, mã hóa dữ liệu phiên bằng KMS, Run As user, idle timeout. CloudTrail chỉ ghi API `StartSession`/`TerminateSession`, nội dung lệnh gõ trong phiên nằm ở session log. Session log không áp dụng cho phiên port forwarding hoặc SSH qua Session Manager. [Session logging](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-logging.html)

**Parameter Store tiers.**

| Thuộc tính | Standard | Advanced |
|---|---|---|
| Số parameter mỗi account/Region | 10.000 | 100.000 |
| Kích thước giá trị tối đa | 4 KB | 8 KB |
| Parameter policies (Expiration, ExpirationNotification, NoChangeNotification) | Không | Có |
| Chi phí lưu trữ | Không tính phí lưu trữ | Tính phí theo parameter/tháng |
| Chia sẻ qua AWS RAM | Không | Có |

Có thể nâng Standard lên Advanced, không hạ ngược lại được (phải xóa và tạo lại). Tùy chọn **Intelligent-Tiering** để AWS tự chọn tier khi cần. Throughput cao hơn mặc định là thiết lập riêng có tính phí. Parameter Store **không tự rotate** secret, cần rotate tự động thì dùng Secrets Manager. [Parameter tiers](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html)

**Bộ công cụ vận hành tập trung.**

| Capability | Dùng khi |
|---|---|
| OpsCenter | Gom OpsItem từ EventBridge, CloudWatch alarm, Config, Security Hub; mở runbook liên quan ngay trên OpsItem; dedupe theo khóa |
| Explorer | Dashboard tổng hợp OpsItem, patch compliance, Trusted Advisor, Config... từ nhiều account/Region qua Resource Data Sync |
| Fleet Manager | Xem node, file system, process, log, user; RDP qua trình duyệt cho Windows dựa trên Session Manager |
| Quick Setup | Triển khai cấu hình khuyến nghị (Host Management, DHMC, patch policy, CloudWatch agent, Config recording...) cho cả Organization |
| Change Calendar / Change Manager | Chặn Automation trong giai đoạn đóng băng thay đổi, quy trình duyệt change request |

**Incident Manager.** Response plan gồm contacts, escalation plan, chat channel, runbook Automation và tạo incident từ CloudWatch alarm hoặc EventBridge. Như đã ghi ở mục 3, dịch vụ không nhận khách hàng mới từ 07/11/2025; câu hỏi cũ có thể vẫn xuất hiện, hãy nhận diện từ khóa "on-call engagement, escalation, post-incident analysis".

### 2.2 AWS Config: rule, remediation, conformance pack, aggregator

| Thành phần | Điểm cần nhớ |
|---|---|
| Configuration recorder | Ghi configuration item (CI) cho loại resource được chọn. Recording frequency **continuous** hoặc **daily (periodic)** tùy resource type |
| Managed rule / custom rule | Managed rule do AWS viết sẵn. Custom rule viết bằng Lambda hoặc Guard (custom policy). Trigger theo **configuration change** hoặc **periodic** |
| Remediation | Gắn SSM Automation document. Manual hoặc **automatic** với số lần thử tối đa và khoảng chờ giữa các lần |
| Conformance pack | Gói rule + remediation dạng YAML, triển khai một lần, có điểm compliance riêng. Có template mẫu cho CIS, PCI DSS, Operational Best Practices |
| Organization rule / organization conformance pack | Triển khai từ management account hoặc **delegated administrator** tới mọi account trong Organization |
| Aggregator | Gom dữ liệu Config và compliance từ nhiều account/Region về một chỗ để **xem**. Không triển khai rule, không sửa resource. Nguồn là danh sách account (cần authorize) hoặc cả Organization |

Config **phát hiện và báo cáo**, không ngăn chặn. Muốn ngăn trước khi tạo thì dùng SCP, IAM, Control Tower proactive control hoặc CloudFormation Hooks. [Conformance packs](https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html) · [Aggregator](https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html)

### 2.3 AWS Health, Trusted Advisor, Compute Optimizer

- **AWS Health** cung cấp sự kiện account-specific: bảo trì EC2 theo lịch, retirement, sự cố dịch vụ ảnh hưởng tài nguyên của bạn, cảnh báo hết hạn chứng chỉ ACM... Sự kiện đi vào EventBridge với `source: aws.health`, có thể lọc theo `service` và `eventTypeCategory` (`issue`, `scheduledChange`, `accountNotification`). **Organizational view** gom sự kiện toàn Organization, có thể giao cho delegated administrator. Health API có yêu cầu về gói Support, kiểm tra docs trước khi chọn đáp án dựa trên API. [Health và EventBridge](https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html)
- **Trusted Advisor** kiểm tra theo nhóm cost optimization, performance, security, fault tolerance, service limits, operational excellence. Mọi account có bộ check cơ bản (một số security check và service quota); đầy đủ check cần gói Support cao hơn. Kết quả check có thể sinh sự kiện EventBridge (xem docs về Region phát sự kiện) và có thể làm mới bằng API. [Trusted Advisor checks](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html)
- **Compute Optimizer** phải opt-in, phân tích metric lịch sử để đề xuất right-size cho EC2, Auto Scaling group, EBS, Lambda, ECS service trên Fargate, RDS/Aurora, license và phát hiện tài nguyên idle. Muốn khuyến nghị dựa trên bộ nhớ cần CloudWatch agent gửi metric memory. **Enhanced infrastructure metrics** (tính phí) kéo dài cửa sổ phân tích. [Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html)

### 2.4 CloudWatch agent và EC2 Image Builder

**CloudWatch agent** gửi metric trong guest (mem, disk, swap, procstat, StatsD/collectd) vào namespace mặc định `CWAgent` và đẩy file log lên CloudWatch Logs. Cấu hình JSON thường lưu trong Parameter Store (tên bắt đầu `AmazonCloudWatch-`) rồi phân phối bằng State Manager với document `AmazonCloudWatch-ManageAgent`. Role của instance cần `CloudWatchAgentServerPolicy`. Thêm `append_dimensions` như `AutoScalingGroupName` để alarm theo nhóm thay vì từng instance. [Cấu hình agent](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Agent-Configuration-File-Details.html)

**EC2 Image Builder** dựng golden AMI/container image có kiểm thử:

| Thành phần | Nội dung |
|---|---|
| Component | Bước build và test (YAML AWSTOE), có component AWS quản lý như cập nhật OS, CIS hardening |
| Image recipe | Base image + danh sách component + cấu hình block device |
| Infrastructure configuration | Instance type, subnet, security group, instance profile (cần quyền SSM), SNS topic, log S3 |
| Distribution configuration | Region và account đích, chia sẻ AMI, cập nhật launch template |
| Pipeline | Chạy theo lịch hoặc khi có cập nhật dependency, tích hợp scan lỗ hổng qua Amazon Inspector |
| Lifecycle policy | Deprecate, disable, xóa AMI và snapshot cũ theo tuổi hoặc số lượng |

[EC2 Image Builder](https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html)

### 2.5 Vận hành container: EKS và ECS

**EKS.**
- **Managed node group**: EKS quản lý Auto Scaling group của node; cập nhật AMI theo kiểu rolling, tôn trọng PodDisruptionBudget (có tùy chọn force khi pod không drain được). Cấu hình `maxUnavailable` để giới hạn số node thay thế cùng lúc.
- **Karpenter**: provision node trực tiếp theo nhu cầu pod pending, cấu hình bằng `NodePool` (ràng buộc instance type, capacity type Spot/On-Demand, giới hạn) và `EC2NodeClass` (AMI, subnet, security group). **Consolidation** gom pod để bỏ node thừa; xử lý Spot interruption qua hàng đợi SQS nhận sự kiện EventBridge. **EKS Auto Mode** cho AWS vận hành phần compute dựa trên Karpenter.
- **Container Insights**: cài qua add-on Amazon CloudWatch Observability để thu metric cluster/node/pod và log container; chế độ enhanced observability cho chi tiết hơn.
- **Nâng cấp cluster**: control plane chỉ nâng **từng minor version một**; kiểm tra **upgrade insights** để phát hiện API deprecated; nâng add-on (VPC CNI, CoreDNS, kube-proxy) tương thích; sau đó nâng node group hoặc để Karpenter drift node. Version hết standard support chuyển sang extended support với phí theo giờ cao hơn. [EKS cluster upgrade](https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html) · [Karpenter](https://docs.aws.amazon.com/eks/latest/best-practices/karpenter.html)

**ECS capacity providers.**
- Loại Fargate, Fargate Spot và Auto Scaling group capacity provider (EC2). Capacity provider strategy dùng **base** (số task tối thiểu đặt trên provider đầu tiên) và **weight** (tỉ lệ chia phần còn lại).
- ASG capacity provider bật **managed scaling** để ECS điều khiển ASG theo metric `CapacityProviderReservation` với target capacity; **managed termination protection** ngăn ASG scale-in instance còn task (yêu cầu bật scale-in protection trên ASG); managed draining rút task trước khi instance bị thu hồi.
- Task kẹt `PROVISIONING` thường do capacity provider chưa scale kịp hoặc ràng buộc placement không thỏa. [ECS capacity providers](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-capacity-providers.html) · Xem thêm [ECS/Fargate](../ECS_Fargate_Containers.md)

### 2.6 Quản trị vận hành multi-account

**CloudFormation StackSets** triển khai một template tới nhiều account/Region:

| Mô hình quyền | Cách hoạt động | Khi nào chọn |
|---|---|---|
| Self-managed | Tự tạo `AWSCloudFormationStackSetAdministrationRole` ở account admin và `AWSCloudFormationStackSetExecutionRole` ở account đích | Account không thuộc Organization hoặc cần kiểm soát role chi tiết |
| Service-managed | Dùng trusted access với Organizations, target theo OU, **auto-deployment** cho account mới gia nhập OU | Tổ chức dùng Organizations, muốn account mới tự có baseline |

Operation preferences: `MaxConcurrentCount/Percentage`, `FailureToleranceCount/Percentage`, `RegionConcurrencyType` (SEQUENTIAL/PARALLEL). **Delegated administrator** cho phép một member account quản lý StackSets service-managed thay management account. Nhiều dịch vụ vận hành khác (Config, Systems Manager, Health, Backup, Security Hub...) cũng hỗ trợ delegated admin, nguyên tắc chung là giữ management account sạch. [StackSets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html) · [Multi-account governance](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)

### 2.7 Hiệu năng S3/EBS và vận hành mạng

- **S3**: mỗi prefix phân vùng hỗ trợ ít nhất 3.500 request PUT/COPY/POST/DELETE và 5.500 GET/HEAD mỗi giây; khi tải tăng đột ngột S3 có thể trả `503 Slow Down` trong lúc mở rộng. Giải pháp: phân tán prefix, retry có backoff, multipart upload, byte-range fetch, Transfer Acceleration cho client ở xa, CloudFront cho đọc lặp. Object mã hóa SSE-KMS còn chịu quota request của KMS; S3 Bucket Key giảm số lần gọi KMS. [S3 performance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)
- **EBS**: gp3 có IOPS/throughput cấu hình độc lập dung lượng; gp2 phụ thuộc dung lượng và có burst balance. Hiệu năng còn bị giới hạn bởi băng thông EBS của **instance type**. Volume tạo từ snapshot được nạp lười (lazy load), lần đọc đầu chậm; dùng Fast Snapshot Restore hoặc khởi tạo trước. Metric cần xem: `VolumeQueueLength`, `BurstBalance`, `VolumeThroughputPercentage` (io1/io2), và metric `EBSIOBalance%`/`EBSByteBalance%` của instance. [EBS performance](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-performance.html) · [EBS/EFS](../EBS_EFS_Storage.md)
- **Route 53**: health check loại endpoint, calculated, hoặc dựa trên CloudWatch alarm (dùng cho tài nguyên private). Metric `HealthCheckStatus` nằm ở us-east-1, alarm trên nó phải tạo ở us-east-1. Failover routing cần health check trên bản ghi primary hoặc `Evaluate Target Health` với alias. Resolver query logging để xem truy vấn DNS từ VPC. [Route 53](../Route53_DNS.md)
- **CloudFront**: theo dõi `CacheHitRate`, `4xxErrorRate`, `5xxErrorRate`, `OriginLatency` (metric bổ sung cần bật). Cache hit thấp thường do cache key chứa header/cookie/query string không cần thiết, sửa bằng cache policy và đưa giá trị cần cho origin vào origin request policy. Ưu tiên file versioned thay vì invalidation hàng loạt. [CloudFront](../S3_and_CloudFront_Storage.md)
- **VPC Flow Logs**: ghi metadata IP traffic ở cấp VPC, subnet hoặc ENI tới CloudWatch Logs, S3 hoặc Firehose. Không ghi nội dung gói tin. Không ghi một số traffic như tới Amazon DNS resolver, instance metadata `169.254.169.254`, Amazon Time Sync, DHCP. Không sửa được cấu hình flow log đã tạo, phải xóa và tạo lại. Custom format thêm `pkt-srcaddr`, `flow-direction`, `tcp-flags`, `traffic-path`. [Flow log records](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html) · [VPC](../VPC_Networking.md)

## 3. Tổ chức xử lý một sự cố

```mermaid
flowchart LR
  A[CloudWatch alarm] --> B[EventBridge]
  H[AWS Health event] --> B
  B --> O[OpsItem]
  O --> R[SSM Automation]
  R --> C[Nhóm canary]
  C --> V[Kiểm tra giao dịch và metric]
  V --> D{Đạt ngưỡng?}
  D -->|Có| F[Tiếp tục theo lô]
  D -->|Chưa| P[Dừng và khôi phục]
```

CloudWatch Agent thu thập bộ nhớ trong guest, mức sử dụng filesystem và application logs theo cấu hình. Đối chiếu namespace, dimension, chu kỳ và thời gian của metric với alarm. AWS Health cung cấp sự kiện có thể tác động tới tài khoản hoặc tài nguyên, chẳng hạn bảo trì theo lịch. Đối chiếu entity bị ảnh hưởng và khung giờ với telemetry trước khi kết luận nguyên nhân.

Gom tín hiệu của cùng sự cố vào OpsItem, lưu resource ARN, timeline, execution ID và người phụ trách. Với tài khoản đã bật Incident Manager, response plan gắn quy trình điều phối, escalation và runbook. Từ 07/11/2025 AWS dừng nhận khách hàng mới cho Incident Manager. Đội triển khai mới có thể dùng OpsCenter quản lý vấn đề và tích hợp hệ thống trực của mình để gọi người xử lý. [Thông báo AWS](https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-availability-change.html)
### 3.1 Kiến trúc vận hành tập trung nhiều account

```mermaid
flowchart TB
  subgraph ORG[AWS Organizations]
    MA[Management account] -->|delegated admin| OPS[Ops tooling account]
    OPS -->|StackSets service-managed| W1[Workload account A]
    OPS -->|StackSets service-managed| W2[Workload account B]
  end
  W1 --> CFG[AWS Config recorder]
  W2 --> CFG2[AWS Config recorder]
  CFG --> AGG[Config aggregator trong Ops account]
  CFG2 --> AGG
  W1 --> SSM1[SSM managed nodes]
  SSM1 --> RDS[Resource Data Sync tới S3 trung tâm]
  RDS --> ATH[Athena và Explorer]
  HE[AWS Health organizational view] --> EB[EventBridge]
  EB --> OC[OpsCenter OpsItem]
  OC --> AU[Automation multi-account]
```

### 3.2 Lab CLI: vá có kiểm soát và tự sửa cấu hình S3

**Chuẩn bị.** Tài khoản lab, AWS CLI v2, Region cố định. Ít nhất hai EC2 managed node gắn tag `PatchLab=true` (instance nhỏ). Phần B cần AWS Config recorder đang bật trong Region (bật recorder phát sinh phí theo configuration item). **Cảnh báo chi phí:** EC2 chạy theo giờ, Config tính theo CI và rule evaluation, Automation có thể tính theo bước. Làm xong dọn ngay.

```mermaid
flowchart LR
  T[Tag PatchLab=true] --> RC[Run Command AWS-RunPatchBaseline Scan]
  RC -->|max-concurrency 1, max-errors 1| N1[Node 1]
  RC --> N2[Node 2]
  N1 --> PC[Patch compliance]
  N2 --> PC
  B[Bucket lab chưa bật versioning] --> R[Config rule s3-bucket-versioning-enabled]
  R -->|NON_COMPLIANT| AR[Auto remediation AWS-ConfigureS3BucketVersioning]
  AR --> B
```

**Phần A. Patch scan theo canary.**

```bash
REGION=ap-southeast-1
aws ssm describe-instance-information --region "$REGION" \
  --filters "Key=tag:PatchLab,Values=true" \
  --query 'InstanceInformationList[].{id:InstanceId,ping:PingStatus,os:PlatformName}' --output table

CMD_ID=$(aws ssm send-command --region "$REGION" \
  --document-name AWS-RunPatchBaseline \
  --targets "Key=tag:PatchLab,Values=true" \
  --parameters 'Operation=Scan' \
  --max-concurrency 1 --max-errors 1 \
  --comment "lab canary scan" --query 'Command.CommandId' --output text)

aws ssm list-command-invocations --region "$REGION" --command-id "$CMD_ID" \
  --query 'CommandInvocations[].{node:InstanceId,status:Status}' --output table

aws ssm list-compliance-summaries --region "$REGION" \
  --filters "Key=ComplianceType,Values=Patch,Type=EQUAL"
```

1. Quan sát node được xử lý lần lượt vì `--max-concurrency 1`.
2. Dừng SSM Agent trên một node rồi chạy lại: invocation của node đó không thành công, các node chưa gửi sẽ không nhận lệnh khi đã chạm `--max-errors`. Bật lại agent.
3. Nghiệm thu: có compliance summary loại Patch và biết node nào thiếu bản vá. Không chạy `Operation=Install` trên máy quan trọng.

**Phần B. Config rule kèm auto remediation.**

```bash
BUCKET=lab-cfg-remediate-REPLACE_SUFFIX
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
aws s3api create-bucket --bucket "$BUCKET" --region "$REGION" \
  --create-bucket-configuration LocationConstraint="$REGION"

aws configservice put-config-rule --region "$REGION" --config-rule '{
  "ConfigRuleName": "lab-s3-versioning",
  "Scope": {"ComplianceResourceTypes": ["AWS::S3::Bucket"]},
  "Source": {"Owner": "AWS", "SourceIdentifier": "S3_BUCKET_VERSIONING_ENABLED"}
}'

aws configservice put-remediation-configurations --region "$REGION" --remediation-configurations '[{
  "ConfigRuleName": "lab-s3-versioning",
  "TargetType": "SSM_DOCUMENT",
  "TargetId": "AWS-ConfigureS3BucketVersioning",
  "Automatic": true,
  "MaximumAutomaticAttempts": 3,
  "RetryAttemptSeconds": 60,
  "Parameters": {
    "AutomationAssumeRole": {"StaticValue": {"Values": ["arn:aws:iam::'"$ACCOUNT"':role/lab-config-remediation"]}},
    "BucketName": {"ResourceValue": {"Value": "RESOURCE_ID"}},
    "VersioningState": {"StaticValue": {"Values": ["Enabled"]}}
  }
}]'

aws configservice start-config-rules-evaluation --region "$REGION" --config-rule-names lab-s3-versioning
aws configservice get-compliance-details-by-config-rule --region "$REGION" \
  --config-rule-name lab-s3-versioning --query 'EvaluationResults[].{r:EvaluationResultIdentifier.EvaluationResultQualifier.ResourceId,c:ComplianceType}'
aws s3api get-bucket-versioning --bucket "$BUCKET"
```

Role `lab-config-remediation` tin cậy `ssm.amazonaws.com` và chỉ có `s3:PutBucketVersioning`/`s3:GetBucketVersioning` trên bucket lab. Nghiệm thu: bucket chuyển sang `Enabled`, lần evaluation sau báo COMPLIANT. Rule này sẽ đánh giá mọi bucket trong Region; trong account có bucket khác, giới hạn bằng `ComplianceResourceId` hoặc tắt automatic trước khi chạy.

**Dọn tài nguyên.**

```bash
aws configservice delete-remediation-configuration --region "$REGION" --config-rule-name lab-s3-versioning
aws configservice delete-config-rule --region "$REGION" --config-rule-name lab-s3-versioning
aws s3api delete-bucket --bucket "$BUCKET" --region "$REGION"
# Terminate các EC2 lab; tắt recorder nếu chỉ bật cho bài này
```

[AWS-RunPatchBaseline](https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html) · [put-remediation-configurations](https://docs.aws.amazon.com/cli/latest/reference/configservice/put-remediation-configurations.html)

## 4. Ghép tín hiệu với bằng chứng

| Câu hỏi của người trực | Dịch vụ kết hợp | Bằng chứng để đóng sự cố |
|---|---|---|
| Node đã nhận bản vá chưa? | Patch Manager, SSM Inventory/Compliance, CloudWatch | Lần scan sau cài đặt cùng kiểm tra giao dịch ở phiên bản mới |
| Resource có trở lại cấu hình chuẩn? | AWS Config và Automation | Step đọc lại trạng thái cùng lần evaluation tiếp theo |
| Bản sao lưu có phục hồi được nghiệp vụ? | AWS Backup restore testing và kiểm tra ứng dụng | Recovery point dùng thử, thời gian phục hồi, xác nhận dữ liệu đọc được |
| Dịch vụ chịu được một lỗi đã giả định? | Resilience Hub, CloudWatch và AWS FIS | So sánh mục tiêu trước thử nghiệm với thời gian phục hồi và mức mất dữ liệu quan sát được |
### Tích hợp sự kiện và dữ liệu vận hành

| Nguồn | Đích / dịch vụ kết hợp | Mục đích |
|---|---|---|
| EventBridge `aws.health` | SNS, Lambda, OpsCenter, Automation | Tự xử lý EC2 retirement: stop/start để chuyển host, hoặc báo chủ ứng dụng |
| EventBridge `aws.config` (Compliance Change) | SNS, Automation | Báo động khi resource quan trọng chuyển NON_COMPLIANT |
| EventBridge `aws.ssm` (Command, Automation, Maintenance Window) | SNS, Lambda | Báo lệnh/patch thất bại |
| CloudWatch alarm | OpsCenter, Auto Scaling, EC2 action, SNS | Recover/reboot instance, mở OpsItem |
| SSM Inventory | Resource Data Sync → S3 → Athena | Báo cáo phần mềm toàn tổ chức |
| Session Manager | S3, CloudWatch Logs, KMS, CloudTrail | Kiểm toán phiên quản trị |
| Config | Security Hub, aggregator, Audit Manager | Tổng hợp tuân thủ |
| Trusted Advisor / Compute Optimizer | Cost Optimization Hub, Explorer | Ưu tiên hóa khuyến nghị chi phí |
| VPC Flow Logs | CloudWatch Logs Insights, Athena, Firehose | Điều tra REJECT, top talker |
| Route 53 health check | CloudWatch (us-east-1), SNS | Cảnh báo endpoint lỗi, kích hoạt failover |
| EC2 Image Builder | Inspector, SNS, launch template, StackSets/SSM Parameter | Phân phối AMI mới và cập nhật tham chiếu AMI |

Tài liệu liên quan: [CloudFormation và Systems Manager](../CloudFormation_Systems_Manager.md) · [CloudWatch/CloudTrail](../CloudWatch_CloudTrail_Observability.md) · [Chiến lược triển khai](./DevOps_Deployment_Strategies_Advanced.md)

## 5. Chọn công cụ theo yêu cầu phục hồi

**AWS Backup** tạo recovery point theo plan. Restore testing khôi phục vào môi trường thử và cho phép xác minh trước khi dọn. So tuổi dữ liệu thực tế với RPO và tính RTO tới lúc người dùng dùng lại được ứng dụng. Ví dụ backup hoàn tất lúc 01:00, sự cố lúc 03:00, hệ thống mất các thay đổi sau 01:00. Nếu RPO là 15 phút thì việc restore nhanh không đủ. [AWS Backup restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html)

**Resilience Hub** đánh giá ứng dụng theo resiliency policy và đề xuất cải thiện cho các loại gián đoạn. **AWS Fault Injection Service (FIS)** tạo một thí nghiệm có hành động, targets, role và stop condition. Trong staging, xác định trạng thái ổn định trước khi thử, chỉ định canary theo tag và đặt CloudWatch alarm dừng thử nghiệm. Sau khi dừng, kiểm tra phục hồi và xử lý các tác động còn lại của hành động đã chạy. [Resilience Hub](https://docs.aws.amazon.com/resilience-hub/latest/userguide/what-is.html) · [FIS stop conditions](https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html)
### Ma trận quyết định vận hành

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Chạy lệnh một lần trên 500 instance, không quá 10% cùng lúc | Run Command với `max-concurrency 10%` và `max-errors` | Script SSH vòng lặp không có rate control và cần mở port 22 |
| Đảm bảo agent luôn được cài trên node mới | State Manager association | Run Command chỉ chạy một lần, node mới không nhận |
| Vá OS định kỳ cho nhiều account/Region | Patch Manager patch policy qua Quick Setup | Tự viết cron yum update không có baseline, compliance, báo cáo |
| Vá chỉ trong khung giờ thấp điểm, dừng tác vụ mới trước khi hết giờ | Maintenance window với cutoff | Association không có khái niệm cutoff của cửa sổ |
| Quản trị viên vào shell mà không mở inbound, có ghi lại lệnh | Session Manager + session logging S3/CloudWatch Logs | Bastion host cần quản lý key và port 22; CloudTrail không ghi nội dung lệnh |
| Lưu cấu hình 6 KB với cảnh báo hết hạn | Parameter Store Advanced | Standard giới hạn 4 KB và không có parameter policy |
| Mật khẩu DB cần rotate tự động | Secrets Manager | Parameter Store không có rotation tích hợp |
| Tự sửa security group mở 0.0.0.0/0 cổng 22 | Config rule + auto remediation SSM Automation | Trusted Advisor chỉ báo, không sửa tự động |
| Xem compliance của 80 account ở một nơi | Config aggregator (Organization) | Aggregator không thay được việc triển khai rule; để triển khai dùng conformance pack của Organization |
| Áp chuẩn CIS cho mọi account | Organization conformance pack | Từng rule riêng lẻ khó quản lý version và điểm compliance |
| Tự động phản ứng với lịch bảo trì EC2 | AWS Health event → EventBridge → Automation | Poll API Describe định kỳ tốn công và trễ |
| Right-size EC2 dựa cả trên bộ nhớ | Compute Optimizer + CloudWatch agent memory metric | Cost Explorer rightsizing không có dữ liệu RAM nếu không có agent |
| Golden AMI hằng tháng, phân phối 3 Region | EC2 Image Builder pipeline + distribution config | Tự tạo AMI thủ công không có test, không có lifecycle |
| Baseline IAM role cho mọi account mới | StackSets service-managed với auto-deployment | Self-managed không tự triển khai khi account mới vào OU |
| EKS cần node đa dạng instance, Spot, scale nhanh theo pod pending | Karpenter | Cluster Autoscaler gắn với node group định sẵn, kém linh hoạt instance type |
| ECS trộn Fargate và Fargate Spot với tối thiểu 2 task On-Demand | Capacity provider strategy base=2 trên FARGATE, weight cho FARGATE_SPOT | Service Auto Scaling không quyết định loại capacity |
| Tìm vì sao kết nối bị từ chối giữa hai subnet | VPC Flow Logs + Reachability Analyzer | CloudTrail không ghi traffic dữ liệu |

### Bẫy thi

1. **"Config rule báo NON_COMPLIANT, cần tự sửa"** → gắn **remediation action SSM Automation (Automatic)**. Distractor: "Config tự sửa resource" – sai vì Config chỉ đánh giá; "dùng Trusted Advisor" – sai vì không có remediation.
2. **"Gom compliance nhiều account/Region vào một dashboard"** → **Config aggregator**. Distractor: "aggregator để deploy rule ra các account" – sai, dùng organization rule/conformance pack hoặc StackSets.
3. **"Ghi lại mọi lệnh admin gõ trên EC2"** → **Session Manager session logging** tới S3/CloudWatch Logs. Distractor: CloudTrail – chỉ ghi API StartSession, không ghi nội dung phiên.
4. **"Parameter cần hơn 4 KB / parameter policy hết hạn"** → **Advanced tier**. Distractor: "Standard + tăng quota" – giới hạn kích thước không phải quota điều chỉnh được; "hạ Advanced về Standard để tiết kiệm" – không hạ ngược được.
5. **"Patch không được chạy giờ hành chính và phải dừng trước 06:00"** → **Maintenance window** với duration/cutoff chạy `AWS-RunPatchBaseline`. Distractor: State Manager association theo cron – không có cutoff và không gom nhiều task có priority.
6. **"Instance không xuất hiện trong Fleet Manager"** → kiểm tra **SSM Agent, IAM (instance profile hoặc DHMC), đường tới endpoint ssm/ssmmessages (ec2messages theo điều kiện legacy/Region)** (NAT hoặc VPC interface endpoint). Distractor: mở port 22 trong security group – Session Manager không cần inbound.
7. **"Nhận thông báo EC2 scheduled retirement và muốn tự động xử lý"** → **AWS Health event qua EventBridge** gọi Automation stop/start. Distractor: CloudWatch alarm StatusCheckFailed – chỉ kích hoạt sau khi đã lỗi, không phải sự kiện báo trước.
8. **"Alarm trên Route 53 health check không bao giờ có dữ liệu"** → tạo alarm ở **us-east-1**. Distractor: thay đổi interval health check – không giải quyết sai Region của metric.
9. **"Cần health check cho endpoint chỉ có IP private"** → **health check dựa trên CloudWatch alarm**. Distractor: endpoint health check tới IP private – health checker của Route 53 chạy ngoài VPC, không tới được.
10. **"Thêm trường tcp-flags vào flow log đang chạy"** → **tạo flow log mới với custom format**, xóa cái cũ. Distractor: "modify flow log" – không hỗ trợ sửa.
11. **"S3 trả 503 Slow Down khi tải tăng đột ngột"** → **phân tán prefix + retry exponential backoff**. Distractor: bật Transfer Acceleration – giải quyết độ trễ đường truyền, không phải giới hạn request theo prefix.
12. **"EBS gp3 đã tăng IOPS nhưng vẫn chậm"** → kiểm tra **giới hạn băng thông EBS của instance type**. Distractor: đổi sang io2 – nếu nút thắt ở instance thì đổi volume không giúp.
13. **"Nâng EKS từ 1.30 lên 1.32"** → **nâng tuần tự 1.31 rồi 1.32**, kiểm tra upgrade insights, nâng add-on, rồi node. Distractor: nâng thẳng hai minor version – EKS không cho phép.

## 6. Chi phí vận hành

Theo dõi chi phí theo số metric tùy chỉnh và dimension, lượng log nạp và thời gian lưu, configuration item cùng rule evaluation của AWS Config, bước Automation, dung lượng backup và tài nguyên được phục hồi trong thử nghiệm. Không dùng mã đơn làm dimension cho metric của từng request. Lưu mã đơn trong log có thời hạn để điều tra và dùng dimension ổn định như service/environment cho cảnh báo.
### Đòn bẩy FinOps theo dịch vụ

| Thành phần | Yếu tố tính phí | Cách tối ưu |
|---|---|---|
| AWS Config | Số configuration item được ghi, số rule evaluation, conformance pack evaluation | Giới hạn resource type cần ghi, dùng periodic/daily recording cho resource ít quan trọng, tránh rule trùng lặp giữa conformance pack |
| CloudWatch agent | Custom metric, dimension, log ingestion và lưu trữ | Chỉ thu metric cần alarm, gộp dimension theo ASG, đặt retention cho log group |
| Parameter Store | Advanced parameter theo tháng, higher throughput | Dùng Standard khi đủ, chỉ bật higher throughput khi bị throttle thật |
| Systems Manager | Một số capability tính phí (Automation steps, advanced on-premises instances, OpsItems...) theo bảng giá | Đọc [Systems Manager pricing](https://aws.amazon.com/systems-manager/pricing/), dọn OpsItem trùng bằng dedupe |
| Compute Optimizer | Bản cơ bản không phí, enhanced infrastructure metrics tính phí | Chỉ bật enhanced cho workload chu kỳ dài |
| EKS | Phí control plane theo giờ, phí extended support cao hơn, Container Insights theo metric/log | Giữ version trong standard support, Karpenter consolidation và Spot cho workload chịu gián đoạn |
| VPC Flow Logs | Phí ghi log theo dung lượng, đích CloudWatch Logs đắt hơn S3 cho lưu trữ dài | Đưa vào S3 dạng Parquet, truy vấn Athena; lọc ACCEPT/REJECT khi chỉ cần một loại |
| Trusted Advisor | Check đầy đủ gắn với gói Support | Dùng Cost Optimization Hub và Compute Optimizer bổ sung |

## 7. Chẩn đoán từ triệu chứng

| Triệu chứng | Kiểm tra theo thứ tự |
|---|---|
| Lệnh không đến một nhóm máy | Đối chiếu account/Region và tag, xem node có Online trong Fleet Manager, kiểm tra agent log, IAM và kết nối endpoint |
| Alarm không có dữ liệu RAM | Đối chiếu agent config, quyền PutMetricData, namespace và bộ dimension thực tế rồi xem cách alarm xử lý missing data |
| Remediation báo thành công nhưng vẫn NON_COMPLIANT | So execution target với resource ID, kiểm tra trạng thái sau khi chạy và thời điểm đánh giá lại |
| Đã có recovery point nhưng không đạt RTO | Tách thời gian chờ restore, khởi động phụ thuộc, chạy migration và chuyển traffic. Ghi thời điểm bắt đầu/kết thúc mỗi bước |
### Triệu chứng theo domain SOA-C03

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Session Manager báo target not connected | Thiếu `ssmmessages` endpoint, agent cũ, role thiếu quyền | Kiểm tra VPC endpoint, cập nhật agent bằng `AWS-UpdateSSMAgent`, xem role |
| Patch Install xong nhưng compliance vẫn thiếu | Chưa reboot (`NoReboot`), baseline khác dự kiến | Xem patch group/patch policy gắn node, chạy lại Scan sau reboot |
| Maintenance window task không chạy | Target không khớp tag, cửa sổ hết hạn hoặc cutoff đã qua, role task thiếu quyền | Xem lịch sử execution của window |
| Auto remediation lặp liên tục | Resource bị sửa ngược bởi IaC hoặc tiến trình khác | Sửa tại nguồn (template), thêm điều kiện kiểm tra trong runbook |
| StackSets instance OUTDATED / FAILED | Role execution thiếu, SCP chặn, resource trùng tên, vượt failure tolerance | Xem status reason từng stack instance, sửa rồi retry operation |
| EKS node group update kẹt | Pod không drain được do PDB quá chặt | Nới PDB, tăng replica, hoặc dùng force update khi chấp nhận gián đoạn |
| Pod pending, Karpenter không tạo node | NodePool giới hạn instance type/limit, subnet hết IP, EC2NodeClass sai selector | Đọc log controller Karpenter, sự kiện pod |
| ECS task kẹt PROVISIONING | Capacity provider chưa scale, placement constraint | Kiểm tra managed scaling và `CapacityProviderReservation` |
| S3 503 Slow Down | Request dồn vào một prefix | Phân tán prefix, backoff, cache phía CloudFront |
| EBS latency cao | Queue length cao, burst balance cạn, instance chạm giới hạn EBS | Đổi gp2 sang gp3, tăng IOPS/throughput, chọn instance type mạnh hơn về EBS |
| CloudFront 502 | Lỗi TLS tới origin, origin trả phản hồi không hợp lệ | Kiểm tra certificate origin, protocol policy |
| CloudFront 504 | Origin chậm hoặc security group chặn CloudFront | Tăng origin timeout, cho phép prefix list CloudFront |
| Route 53 không failover | Primary thiếu health check, Evaluate Target Health tắt, TTL cache ở client | Gắn health check, bật evaluate, giảm TTL |
| Flow log REJECT giữa hai subnet | NACL stateless thiếu rule chiều về (ephemeral port) hoặc security group | Xem cả hai chiều, dùng Reachability Analyzer |

## 8. Các delta vận hành từ khóa CloudOps

**Nguồn:** CloudOps · Sections 03–05, 10–17, 20–23; đặc biệt Lectures 025, 029, 040, 137, 288 và các bài troubleshooting/Image Builder/SSM.

### 8.1 Chọn đường cứu máy và quản lý image

SSH timeout: lần theo DNS/IP → route/IGW/VPN/EIC Endpoint → SG/NACL → OS firewall/sshd. `Permission denied (publickey)` thường cho thấy đã tới SSH, cần xét user/key/file permissions. EC2 Instance Connect Endpoint đưa đường quản trị tới private instance mà không cần public IP/bastion; quyền mở tunnel, SG endpoint/target và cấu hình SSH/Instance Connect vẫn phải đúng. Khi boot/network hỏng, xem [Serial Console/EC2 Rescue](../Security/Security_Detection_Response_Services.md).

AMI **No Reboot** giảm gián đoạn nhưng không bảo đảm filesystem/application consistency. Reboot mặc định giúp ổn định trạng thái filesystem; DB vẫn cần quy trình quiesce/backup phù hợp. Pipeline production: chọn base image → Image Builder components → test → scan/approve → distribute AMI → pin AMI ID trong launch template → instance refresh có health gates. Chỉ sửa AMI/launch-template default không tự cập nhật mọi instance đang chạy. Nếu approval dựa tag, kiểm soát cả quyền sửa tag đó.

### 8.2 SSM DHMC, hybrid và patch workflow

DHMC là theo account/Region, cần IMDSv2 và SSM Agent đáp ứng phiên bản hỗ trợ; instance profile cấp `ssm:UpdateInstanceInformation` có thể được ưu tiên khiến instance không dùng quyền DHMC như dự kiến. Không chép “bật DHMC là mọi instance tự hoạt động” mà bỏ agent, endpoint và bootstrap prerequisites. Hybrid activation dùng cho node ngoài EC2 và có vòng đời activation/registration riêng; quản lý edge device qua IoT Greengrass còn cần cấu hình tích hợp phù hợp, không tự coi Greengrass core là managed node.

SSM Agent hiện ưu tiên `ssmmessages`; Region ra mắt từ 2024 không hỗ trợ `ec2messages`. Do đó danh sách “luôn cần đủ ba endpoint” trong hướng dẫn cũ là quá cứng. Bổ sung S3/CloudWatch/KMS endpoints hoặc egress khi tính năng dùng chúng. [Message APIs](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-setting-up-messageAPIs.html)

Patch AMI + ASG khác patch tại chỗ: Automation tạo/khởi chạy image nguồn, vá và test, tạo AMI mới, cập nhật launch template rồi refresh fleet. Đặt concurrency/error threshold, quyền từng bước và rollback AMI; trạng thái **Compliance** chỉ phản ánh lần scan/thực thi và baseline đã chọn, không tự chứng minh mọi CVE đã hết. OpsCenter gom OpsItems và ngữ cảnh/runbook; không thay raw log, telemetry hay approval cho thao tác tác động fleet.

### 8.3 Kiểm tra S3, DNS và công cụ hỗ trợ

| Triệu chứng | Kiểm tra | Bẫy |
|---|---|---|
| Versioning vừa bật lần đầu, object có hành vi bất thường | Theo dõi propagation; AWS khuyến nghị chờ 15 phút trước PUT/DELETE sau lần bật đầu | Không suy rộng thành S3 eventual consistency cho mọi GET/PUT |
| File tải lên khác bản gốc | Dùng checksum algorithm/type được upload và GET hỗ trợ; so checksum đúng full-object/composite | ETag không luôn là MD5, nhất là multipart và SSE-KMS |
| Muốn thấy log ngay khi rollout | CloudWatch Logs Live Tail, kiểm tra ingestion và filter | Live Tail có sampling/giới hạn; không thay bằng chứng log lưu trữ đầy đủ |
| Log chứa PII | Data protection policy, quyền unmask và xử lý tại producer | Mask khi đọc không xóa raw data đã ingest hoặc log ở đích khác |
| Mail tới sai nơi/bị giả mạo | MX chỉ mail destination; SPF TXT chỉ sender được phép; DKIM ký mail; DMARC dựa alignment và policy/reporting | Không dùng MX như cơ chế xác thực người gửi |
| Redis replication/sharding | Cluster mode disabled: một shard có replica; enabled: nhiều shard, client phải hỗ trợ cluster | Thêm replica tăng khả năng đọc/HA, không tự chia hot write key |
| Cần gắn tag hàng loạt | AWS Tag Editor theo Region/resource types được hỗ trợ; review tập tài nguyên trước áp dụng | Không phải mọi resource hỗ trợ Tag Editor; tag thay đổi có thể tác động ABAC |
| IAM policy nhìn có vẻ Allow nhưng API vẫn Deny | Policy Simulator giúp thử identity policy với context; đối chiếu actual principal, resource policy và CloudTrail | Simulator không mô phỏng đầy đủ mọi lớp/cross-account/service behavior |

## 9. Hands-on và tự kiểm tra

**Bài thử đọc lại cấu hình bằng runbook.** Dùng một tài khoản lab với quyền tạo parameter, automation document và execution. Trong SSM Parameter Store tạo Standard String riêng, chẳng hạn `/lab-ops-<hậu-tố>/release` với giá trị `blue`. Trong Documents tạo **Automation** document bằng YAML dưới đây, đặt tên riêng `LabReadRelease-<hậu-tố>`. Chạy bằng quyền người gọi có `ssm:GetParameter` trên parameter lab.

```yaml
schemaVersion: '0.3'
description: Read the active release from a lab parameter
parameters:
  ParameterName:
    type: String
mainSteps:
  - name: readRelease
    action: aws:executeAwsApi
    inputs:
      Service: ssm
      Api: GetParameter
      Name: '{{ ParameterName }}'
    outputs:
      - Name: Release
        Selector: $.Parameter.Value
        Type: String
outputs:
  - readRelease.Release
```

1. Chạy với đúng tên parameter. Ghi execution ID và `readRelease.Release = blue`. Đổi giá trị thành `green` rồi chạy lại. Bằng chứng nghiệm thu là hai execution thành công với hai giá trị khác nhau.
2. Chạy với tên parameter chưa tồn tại trong prefix lab. Mở **Step details**, xác định bước và lỗi `ParameterNotFound`. Phân biệt với `AccessDenied` bằng error code nếu role bị giới hạn đúng một ARN.
3. Dọn đúng document và parameter đã tạo. Bài không cần khởi chạy EC2 hoặc tạo alarm. Lượt chạy Automation có thể phát sinh phí. [Cách SSM truyền output](https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-outputs-inputs.html)

- [ ] Chỉ ra ở bước nào một thao tác sửa Config có thể bị chạy lại và cách xử lý khi resource đã compliant.
- [ ] Giải thích vì sao patch scan thành công vẫn cần thêm bằng chứng cài đặt và health check.
- [ ] Phân biệt đánh giá thiết kế phục hồi, thử gây lỗi và xác minh bản restore bằng một ví dụ riêng. [SSM và CloudFormation](../CloudFormation_Systems_Manager.md) · [Giám sát](../CloudWatch_CloudTrail_Observability.md) · [Khôi phục thảm họa](../Disaster_Recovery_Migration.md)

- [ ] Viết được lệnh `send-command` có `--max-concurrency` và `--max-errors`, giải thích vì sao số lỗi thực tế có thể vượt ngưỡng.
- [ ] Phân biệt Run Command, State Manager, Automation, Maintenance window bằng một tình huống cho mỗi loại.
- [ ] Nêu ba thành phần của patching: baseline, patch group/patch policy, maintenance window.
- [ ] Liệt kê điều kiện để EC2 thành managed node, kể cả cách dùng DHMC và VPC endpoint.
- [ ] So sánh Parameter Store Standard và Advanced (kích thước, số lượng, policy, phí, chiều chuyển đổi).
- [ ] Giải thích chỗ lưu nội dung phiên Session Manager và chỗ CloudTrail ghi.
- [ ] Phân biệt Config aggregator với organization conformance pack.
- [ ] Viết EventBridge pattern lọc `aws.health` cho sự kiện `scheduledChange` của EC2.
- [ ] Mô tả pipeline EC2 Image Builder từ recipe tới distribution và lifecycle.
- [ ] Trình bày thứ tự nâng cấp EKS và vai trò của PDB khi cập nhật managed node group.
- [ ] Giải thích base/weight trong ECS capacity provider strategy và managed termination protection.
- [ ] Chọn self-managed hay service-managed StackSets cho một tổ chức có OU mới mỗi tháng.
- [ ] Nêu giới hạn request theo prefix của S3 và hai cách xử lý 503.
- [ ] Liệt kê ba loại traffic VPC Flow Logs không ghi và cách đổi format flow log.
- [ ] Hoàn thành lab mục 3 và đã dọn rule, remediation, bucket, EC2.
