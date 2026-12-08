# Chiến lược di chuyển và hiện đại hóa workload lên AWS

**Mục tiêu ôn thi:** File phục vụ **SAP-C03**, Content Domain 4 – Task 4.1 *Design migration strategies by using AWS frameworks* (discovery và portfolio assessment, rehost với AWS Transform MGN, di chuyển database/dữ liệu với DMS và DataSync, replatform sang managed service, refactor theo strangler fig, hiện đại hóa mainframe). Liên quan Domain 3 khi lập business case chi phí. [SAP-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain4.html) · [SAP-C03 exam guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html)

## 1. Bài toán: 600 máy chủ, 18 tháng, hợp đồng datacenter sắp hết

Một công ty bảo hiểm có 600 VM VMware, 40 database Oracle/SQL Server, một hệ thống tính phí trên mainframe và 300 TB file chia sẻ. Hợp đồng thuê datacenter hết hạn sau 18 tháng. Ban điều hành hỏi ba câu: **tốn bao nhiêu, mất bao lâu, rủi ro gì**. Kiến trúc sư phải trả lời bằng dữ liệu discovery thật, chọn chiến lược cho từng ứng dụng (không phải cho cả datacenter), xếp wave theo phụ thuộc và lập runbook cutover có đường rollback.

Nguyên tắc: **di chuyển nhanh phần lớn bằng rehost/replatform để kịp hạn, hiện đại hóa có chọn lọc** những ứng dụng mang lại giá trị kinh doanh hoặc đang là nút thắt. Hiện đại hóa toàn bộ trước khi rời datacenter thường trễ hạn.

> **Cập nhật 2025–2026 cần biết:** AWS Application Migration Service nay mang tên **AWS Transform MGN**. AWS Migration Hub (kể cả Strategy Recommendations), AWS Application Discovery Service, App2Container và bộ .NET modernization tools cũ đã **không nhận khách hàng mới** từ cuối 2025; AWS định hướng sang **AWS Transform** (agentic AI). Snowball Edge cũng không còn cho khách hàng mới. Đề thi và tài liệu cũ vẫn nhắc các tên này – hiểu chức năng để nhận diện đáp án, nhưng thiết kế mới nên dùng dịch vụ thay thế. [Migration Hub](https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html) · [Application Discovery Service](https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html) · [AWS Transform](https://docs.aws.amazon.com/transform/latest/userguide/what-is-service.html)

## 2. Khái niệm cốt lõi

### 2.1 Bảy chiến lược (7R)

| Chiến lược | Ý nghĩa | Ví dụ | Công cụ điển hình |
|---|---|---|---|
| **Retire** | Tắt ứng dụng không còn giá trị | Báo cáo cũ không ai dùng | Dữ liệu discovery cho thấy không có kết nối |
| **Retain** | Giữ lại on-prem (tạm thời) | Phụ thuộc phần cứng đặc thù, vừa nâng cấp, độ trễ tới máy tại nhà máy | Xem lại ở wave sau |
| **Rehost** (lift and shift) | Chuyển nguyên trạng sang EC2 | 400 VM Windows/Linux | AWS Transform MGN |
| **Relocate** (hypervisor-level) | Chuyển nguyên cụm VMware, không đổi VM | Datacenter phải rời gấp, đội vận hành giữ kỹ năng vSphere | Amazon EVS, VMware Cloud on AWS (qua Broadcom) + HCX |
| **Replatform** (lift, tinker, shift) | Thay một phần nền tảng, không đổi kiến trúc lõi | Oracle → Amazon RDS, Tomcat → container trên ECS, file server → FSx | DMS, App2Container/AWS Transform, FSx |
| **Repurchase** (drop and shop) | Đổi sang SaaS | CRM tự host → SaaS | AWS Marketplace |
| **Refactor / Re-architect** | Viết lại để cloud-native | Monolith → microservices, serverless | Strangler fig, Lambda, EventBridge, AWS Transform for .NET/mainframe |

[7 Rs – AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

### 2.2 Ba giai đoạn theo phương pháp AWS

| Giai đoạn | Mục tiêu | Đầu ra |
|---|---|---|
| **Assess** | Business case, TCO, mức sẵn sàng (Migration Readiness Assessment) | Ước tính chi phí AWS, rightsizing, quyết định đi tiếp |
| **Mobilize** | Chuẩn bị nền: landing zone, mạng hybrid, bảo mật, operating model, discovery chi tiết, kế hoạch wave, pilot vài ứng dụng | Danh mục ứng dụng với 7R, wave plan, runbook mẫu |
| **Migrate & Modernize** | Thực hiện theo wave, ổn định, tối ưu sau di chuyển | Ứng dụng chạy trên AWS, datacenter được giải phóng |

Chương trình MAP (Migration Acceleration Program) đi kèm ba giai đoạn này với hỗ trợ từ AWS/partner. [Migration phases](https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration/overview.html)

### 2.3 Công cụ assess và discovery

- **Migration Evaluator:** thu thập dữ liệu sử dụng (agentless collector hoặc nhập file) để tạo **business case/TCO** có rightsizing và mô hình license – trả lời “tốn bao nhiêu” ở giai đoạn Assess.
- **Application Discovery Service (ADS):** *Agentless Collector* (OVA trên vCenter) thu cấu hình và utilization của VM, không thấy process/kết nối chi tiết; *Discovery Agent* cài trên từng máy (cả physical/không phải VMware) thu thêm **process và network connection** để vẽ phụ thuộc. Dữ liệu lưu ở Migration Hub home Region, export được sang Athena. Chọn agent khi đề bài cần **dependency mapping** chi tiết.
- **Migration Hub:** theo dõi tập trung trạng thái di chuyển từ MGN, DMS; **Strategy Recommendations** phân tích inventory, binary và source code để gợi ý 7R. **Migration Hub Orchestrator** có template workflow (ví dụ SAP, rehost, replatform sang ECS).
- **AWS Transform:** agent AI cho discovery, lập wave, tạo landing zone, dịch cấu hình mạng sang VPC, rehost lên EC2 (dùng MGN), container hóa từ source code, hiện đại hóa .NET Framework sang .NET đa nền tảng, mainframe (z/OS, GS21) và đánh giá readiness. [AWS Transform](https://docs.aws.amazon.com/transform/latest/userguide/what-is-service.html)

### 2.4 Công cụ thực thi

- **AWS Transform MGN** (trước đây Application Migration Service): cài *replication agent* trên máy nguồn (hoặc agentless cho vCenter), sao chép **liên tục ở mức block** vào *staging area* (replication server nhỏ + EBS giá rẻ) trong subnet staging. Ba template: **replication**, **launch** (EC2 launch template: instance type, subnet, SG, rightsizing) và **post-launch** (SSM action: cài agent, đổi cấu hình). Vòng đời: *test launch* → kiểm thử → *mark ready for cutover* → *cutover launch* → *finalize* (dừng replication) → *archive*. Gom server thành application và wave để thao tác hàng loạt. Cutover window thường tính bằng phút. [MGN](https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html)
- **AWS DMS:** replication instance (hoặc **DMS Serverless** tự co giãn capacity) đọc source endpoint ghi target endpoint. Loại task: **full load**, **CDC only**, **full load + CDC** (giảm downtime). Bật **data validation** để so khớp hàng; LOB mode (limited/full) ảnh hưởng tốc độ. **Homogeneous data migrations** dùng công cụ native cho cùng engine. [DMS](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)
- **DMS Schema Conversion** (trong console, managed) và **AWS SCT** (ứng dụng desktop): chuyển schema, view, stored procedure khi **khác engine** (Oracle → Aurora PostgreSQL), tạo *assessment report* đánh giá phần phải sửa tay. Cùng engine thì không cần chuyển schema. [DMS Schema Conversion](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html) · [SCT](https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html)
- **Relocate VMware:** **Amazon Elastic VMware Service (EVS)** chạy VMware Cloud Foundation trên EC2 bare metal **trong VPC của bạn**, mang subscription VCF sẵn có; VMware Cloud on AWS là dịch vụ do Broadcom cung cấp. Dùng HCX để vMotion/bulk migrate VM không đổi IP. [Amazon EVS](https://docs.aws.amazon.com/evs/latest/userguide/what-is-evs.html)
- **Dữ liệu file/object:** **DataSync** (agent on-prem, online, mã hóa, verify, lên lịch, tới S3/EFS/FSx), **Transfer Family** (SFTP/FTPS/FTP/AS2 cho đối tác gửi file vào S3/EFS), **Storage Gateway** (hybrid kéo dài), thiết bị vật lý khi băng thông không đủ (Snowball Edge cho khách hàng hiện hữu; khách mới xem AWS Data Transfer Terminal hoặc partner). [DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html) · [Transfer Family](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)
- **Mainframe:** hai mẫu chính – **automated refactor** (chuyển COBOL/PL/I sang Java, ví dụ công nghệ AWS Blu Age, nay gắn với AWS Transform for mainframe) và **replatform** (giữ COBOL, chạy trên runtime tương thích như Rocket Software). Dịch vụ AWS Mainframe Modernization có thông báo thay đổi khả dụng cho khách mới; kiểm tra trang availability change trước khi thiết kế. [Mainframe Modernization](https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html)

### 2.5 DMS: các thiết lập hay ra đề

| Thiết lập | Ý nghĩa | Ghi nhớ |
|---|---|---|
| Source/target endpoint | Thông tin kết nối, có thể lấy credential từ Secrets Manager | Test connection từ replication instance trước khi tạo task |
| Replication instance Multi-AZ | Instance dự phòng ở AZ khác cho task dài | Chỉ bảo vệ replication instance, không thay cho HA của database |
| Table mapping | Selection rule (chọn schema/bảng) và transformation rule (đổi tên, thêm cột) | Lọc bảng không cần để giảm thời gian |
| Target table preparation | Do nothing, drop and create, truncate | Khi đã tạo schema bằng Schema Conversion, chọn do nothing hoặc truncate |
| CDC start point | Bắt đầu CDC từ thời điểm/vị trí log cụ thể | Dùng khi full load bằng công cụ native rồi DMS chỉ làm CDC |
| LOB mode | Limited (nhanh, cắt theo kích thước tối đa) hoặc full (chậm, đầy đủ) | Đo kích thước LOB lớn nhất trước khi chọn |
| Data validation | So khớp dữ liệu nguồn và đích theo hàng | Tốn thêm tài nguyên; xem bảng lỗi validation |
| Premigration assessment | Kiểm tra sớm kiểu dữ liệu không hỗ trợ, cấu hình nguồn | Chạy trước task thật |
| DMS Serverless | Tự cấp và co giãn capacity theo tải trong giới hạn min/max | Không phải chọn kích thước instance; kiểm tra engine được hỗ trợ |

[DMS best practices](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html) · [DMS Serverless](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Serverless.html)

### 2.6 Vai trò trong một migration factory

| Vai trò | Trách nhiệm |
|---|---|
| Portfolio/assessment team | Thu discovery, gán 7R, ưu tiên ứng dụng, lập wave |
| Landing zone/platform team | Account, mạng, IAM, logging, guardrail cho account đích |
| Migration factory | Thực hiện replication, test, cutover theo runbook lặp lại |
| Application owner | Xác nhận test, phê duyệt cutover, chịu trách nhiệm rollback quyết định |
| Modernization team | Replatform/refactor các ứng dụng được chọn sau hoặc song song với wave |
| Cloud Center of Excellence | Chuẩn, mẫu, đào tạo, đo tiến độ và chi phí |

## 3. Kiến trúc và lab thực hành

### 3.1 Kiến trúc tham chiếu một chương trình di chuyển

```mermaid
flowchart LR
  subgraph ONP[Datacenter]
    VM[VM và server vật lý]
    DB[(Oracle và SQL Server)]
    NAS[NAS file share]
  end
  VM -->|replication agent - block level| STG["Staging subnet - replication server và EBS"]
  STG -->|test hoặc cutover launch| EC2[EC2 trong VPC workload]
  DB -->|full load và CDC| DMS[DMS hoặc DMS Serverless]
  DMS --> AUR[(Aurora PostgreSQL hoặc RDS)]
  SC[DMS Schema Conversion] -.-> AUR
  NAS -->|DataSync agent| DS[DataSync]
  DS --> FSX[FSx hoặc S3]
  ONP ---|DX hoặc VPN| TGW[Transit Gateway]
  TGW --- STG
  TGW --- EC2
  LZ[Landing zone Control Tower] -.-> EC2
```

Điều kiện tiên quyết: landing zone multi-account, mạng hybrid có đủ băng thông cho replication (MGN replication dùng TCP 443 tới endpoint và TCP 1500 tới replication server), DNS hybrid, IAM cho đội di chuyển. Xem [mạng hybrid](Hybrid_Advanced_Networking.md) và [quản trị nhiều account](Multi_Account_Governance_ControlTower.md).

### 3.2 Phân wave và runbook cutover

1. **Nhóm ứng dụng theo phụ thuộc** (từ dữ liệu discovery agent hoặc AWS Transform): các server nói chuyện độ trễ thấp nên đi cùng wave, tránh “chia đôi” ứng dụng qua WAN.
2. **Wave 0 – pilot:** 2–5 ứng dụng ít rủi ro để kiểm tra mạng, IAM, runbook, công cụ.
3. **Wave giữa:** “migration factory” lặp lại, mỗi wave vài chục server, mẫu runbook giống nhau.
4. **Wave cuối:** ứng dụng phức tạp, database lớn, mainframe; thường kết hợp replatform/refactor.

Runbook cutover mẫu (ứng dụng web + SQL Server):

| Bước | Thời điểm | Việc | Rollback |
|---|---|---|---|
| T-14 ngày | Trước | Bật MGN replication và DMS full load + CDC; test launch, smoke test | Không ảnh hưởng nguồn |
| T-2 ngày | Trước | Hạ TTL DNS, xác nhận lag CDC thấp, DMS validation sạch | — |
| T-0 | Cửa sổ bảo trì | Dừng ghi ở nguồn, đợi CDC bằng 0, cutover launch MGN, trỏ connection string sang Aurora/RDS | Trỏ DNS về nguồn (nguồn chưa bị sửa) |
| T+0 | Sau cutover | Smoke test, đổi DNS, mở lưu lượng | Đảo DNS, nếu đã có ghi mới cần reverse replication hoặc đối soát |
| T+N ngày | Ổn định | Finalize MGN, dừng DMS task, tắt nguồn, cập nhật CMDB | Giữ snapshot nguồn đến hết thời gian quan sát |

### 3.3 Lab CLI: di chuyển dữ liệu S3 → S3 bằng DataSync có verify

> **Cảnh báo chi phí:** DataSync tính phí theo GB chuyển (và theo task nếu dùng tính năng nâng cao); S3 tính lưu trữ và request. Dùng vài file nhỏ, dọn ngay sau lab. Lab không cần agent vì nguồn và đích đều là S3. Xem [DataSync pricing](https://aws.amazon.com/datasync/pricing/).

```bash
REGION=us-east-1; ACC=$(aws sts get-caller-identity --query Account --output text)
SRC=lab-dsync-src-$ACC; DST=lab-dsync-dst-$ACC
aws s3 mb s3://$SRC --region $REGION && aws s3 mb s3://$DST --region $REGION
for i in 1 2 3; do echo "file $i" > f$i.txt; aws s3 cp f$i.txt s3://$SRC/data/; done
cat > trust.json <<'JSON'
{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"datasync.amazonaws.com"},"Action":"sts:AssumeRole"}]}
JSON
aws iam create-role --role-name lab-datasync-s3 --assume-role-policy-document file://trust.json
aws iam put-role-policy --role-name lab-datasync-s3 --policy-name s3 --policy-document "{\"Version\":\"2012-10-17\",\"Statement\":[{\"Effect\":\"Allow\",\"Action\":[\"s3:GetBucketLocation\",\"s3:ListBucket\",\"s3:ListBucketMultipartUploads\",\"s3:AbortMultipartUpload\",\"s3:DeleteObject\",\"s3:GetObject\",\"s3:GetObjectTagging\",\"s3:PutObject\",\"s3:PutObjectTagging\",\"s3:ListMultipartUploadParts\"],\"Resource\":[\"arn:aws:s3:::$SRC\",\"arn:aws:s3:::$SRC/*\",\"arn:aws:s3:::$DST\",\"arn:aws:s3:::$DST/*\"]}]}"
ROLE=arn:aws:iam::$ACC:role/lab-datasync-s3; sleep 15
L1=$(aws datasync create-location-s3 --s3-bucket-arn arn:aws:s3:::$SRC --subdirectory /data --s3-config BucketAccessRoleArn=$ROLE --query LocationArn --output text)
L2=$(aws datasync create-location-s3 --s3-bucket-arn arn:aws:s3:::$DST --subdirectory /data --s3-config BucketAccessRoleArn=$ROLE --query LocationArn --output text)
TASK=$(aws datasync create-task --source-location-arn $L1 --destination-location-arn $L2 --name lab-task \
  --options VerifyMode=ONLY_FILES_TRANSFERRED,OverwriteMode=ALWAYS --query TaskArn --output text)
EXEC=$(aws datasync start-task-execution --task-arn $TASK --query TaskExecutionArn --output text)
aws datasync describe-task-execution --task-execution-arn $EXEC --query '[Status,FilesTransferred,Result.VerifyStatus]'
```

**Nghiệm thu:** trạng thái `SUCCESS`, `FilesTransferred` = 3, `VerifyStatus` = `SUCCESS`; `aws s3 ls s3://$DST/data/` thấy ba file. Chạy lại task: không file mới nào được chuyển (DataSync chỉ chuyển phần thay đổi) – đây là cơ chế cho **đồng bộ tăng dần trước cutover**.

**Dọn dẹp:**

```bash
aws datasync delete-task --task-arn $TASK
aws datasync delete-location --location-arn $L1; aws datasync delete-location --location-arn $L2
aws s3 rb s3://$SRC --force; aws s3 rb s3://$DST --force
aws iam delete-role-policy --role-name lab-datasync-s3 --policy-name s3
aws iam delete-role --role-name lab-datasync-s3
rm -f f1.txt f2.txt f3.txt trust.json
```

**Bài tập đọc (không tốn phí):** nếu tài khoản đã dùng MGN, chạy `aws mgn describe-source-servers --filters {}` và `aws mgn get-launch-configuration --source-server-id <id>` để xem trạng thái replication và launch template; xác định server đang ở bước *ready for testing*, *ready for cutover* hay *cutover*.

### 3.4 Bài tập giấy: gán 7R cho danh mục ứng dụng

Với mỗi dòng, tự chọn chiến lược trước khi xem gợi ý.

| Ứng dụng | Dữ kiện | Gợi ý |
|---|---|---|
| Intranet PHP | Không ai đăng nhập 9 tháng, chủ sở hữu đồng ý tắt | Retire |
| ERP thương mại | Nhà cung cấp có phiên bản SaaS, license hết năm sau | Repurchase |
| 200 VM Java nội bộ | Không có source code mới, cần rời datacenter nhanh | Rehost bằng MGN |
| Cụm VMware 300 VM | Hạn 3 tháng, đội chỉ có kỹ năng vSphere | Relocate (EVS/VMware Cloud on AWS) |
| Oracle 4 TB cho CRM | Muốn giảm license, chấp nhận sửa SQL | Replatform sang Aurora PostgreSQL bằng DMS SC + DMS |
| Hệ thống điều khiển máy CNC | Cần độ trễ cực thấp tới máy tại xưởng | Retain (hoặc Outposts nếu cần AWS tại chỗ) |
| Cổng thanh toán monolith | Nút thắt tăng trưởng, team mạnh | Refactor dần theo strangler fig |

Nghiệm thu: giải thích được vì sao **không** chọn rehost cho ứng dụng Oracle (license giữ nguyên) và vì sao **không** refactor cụm VMware (không kịp hạn).

## 4. Tích hợp với dịch vụ khác

| Tích hợp | Cách dùng | Ghi chú |
|---|---|---|
| MGN + Control Tower/Organizations | Replication và launch vào account workload theo wave; có thể dùng nhiều account đích | Kiểm tra SCP không chặn EC2/EBS mà MGN cần |
| MGN + Systems Manager | Post-launch action: cài CloudWatch agent, đổi hostname, chạy script | Giảm việc tay sau cutover |
| MGN + Elastic Disaster Recovery | Cùng công nghệ block replication; DRS dành cho DR liên tục, MGN cho di chuyển một lần | Xem [DR và migration](../Disaster_Recovery_Migration.md) |
| DMS + Secrets Manager + KMS | Endpoint lấy credential từ Secrets Manager, mã hóa storage | Least privilege cho role DMS |
| DMS + Kinesis/MSK/S3 | Dùng CDC làm luồng sự kiện hoặc data lake | Mẫu hiện đại hóa: tách dữ liệu ra khỏi monolith |
| DataSync + DX/VPC endpoint | Agent dùng private endpoint qua DX để không đi internet | Đặt bandwidth limit để không chiếm đường production |
| Transfer Family + S3 + Lambda/Step Functions | Đối tác giữ nguyên SFTP, file vào S3 kích hoạt xử lý | Repurchase/replatform luồng EDI |
| App2Container/AWS Transform → ECR + ECS/EKS | Container hóa ứng dụng .NET/Java không cần sửa code, sinh task definition/manifest | Xem [ECS và Fargate](../ECS_Fargate_Containers.md) |
| Migration Hub | Tổng hợp trạng thái từ MGN, DMS | Dịch vụ không nhận khách mới; khách mới dùng AWS Transform |

### Mẫu hiện đại hóa

- **Strangler fig:** đặt một lớp định tuyến (API Gateway, ALB rule theo path, hoặc CloudFront) trước monolith; tách dần từng chức năng ra microservice/Lambda; khi lớp định tuyến không còn gửi request nào về monolith thì tắt. Kết hợp **anti-corruption layer** và đồng bộ dữ liệu qua CDC/events. [Strangler fig](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html)
- **Container hóa:** lift-and-shift vào container (App2Container hoặc AWS Transform containerization) rồi chạy trên ECS/Fargate; sau đó mới tách service.
- **Serverless/managed:** chuyển cron job sang EventBridge Scheduler + Lambda, hàng đợi tự quản sang SQS, file server sang FSx, database tự quản sang RDS/Aurora (giảm license và vận hành). Xem [Lambda](../Lambda_Serverless_Architecture.md), [RDS/Aurora](../RDS_Aurora_Databases.md).
- **Database freedom:** Oracle/SQL Server → Aurora PostgreSQL bằng DMS Schema Conversion + DMS; Babelfish cho Aurora PostgreSQL giảm sửa code T-SQL. Xem [tối ưu chi phí và di chuyển database](../Cost_Optimization_Database_Migration.md).

## 5. Ma trận quyết định

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Ước tính chi phí AWS và TCO cho ban giám đốc trước khi cam kết | Migration Evaluator (hoặc assessment của AWS Transform) | MGN/DMS là công cụ thực thi, không làm business case |
| Cần bản đồ phụ thuộc network giữa server | Discovery Agent (ADS) hoặc AWS Transform discovery | Agentless collector không thấy process/kết nối chi tiết |
| VMware, không được cài agent, chỉ cần inventory và utilization | Agentless Collector | Agent cần cài trên từng VM |
| Rehost hàng trăm server Windows/Linux, downtime phút | AWS Transform MGN | VM Import/Export không có replication liên tục, cutover dài |
| Rời datacenter VMware gấp, giữ nguyên VM, IP, công cụ vSphere | Relocate: Amazon EVS (hoặc VMware Cloud on AWS) + HCX | Rehost từng VM tốn thời gian và đổi công cụ vận hành |
| Oracle → Oracle trên RDS, downtime thấp | DMS full load + CDC (hoặc native tool) | Không cần SCT khi cùng engine |
| Oracle → Aurora PostgreSQL | DMS Schema Conversion/SCT + DMS full load + CDC | DMS một mình không chuyển stored procedure |
| Workload migration không đều, không muốn quản lý replication instance | DMS Serverless | Replication instance cần chọn và giám sát kích thước |
| 300 TB file, có DX 10 Gbps, cần đồng bộ tăng dần tới ngày cutover | DataSync qua DX | Thiết bị vật lý không làm đồng bộ tăng dần liên tục |
| Hàng PB, băng thông yếu, cần chuyển vật lý | Thiết bị vật lý (Snowball Edge cho khách hiện hữu, Data Transfer Terminal) | Qua mạng mất quá nhiều tuần |
| Đối tác gửi file SFTP, không muốn đổi phía họ | Transfer Family | Tự host SFTP trên EC2 tăng vận hành |
| Ứng dụng .NET Framework cần chạy Linux để giảm license | AWS Transform for .NET | Rehost giữ nguyên license Windows |
| Mainframe COBOL, muốn chuyển sang Java | Automated refactor (AWS Transform for mainframe/Blu Age) | Replatform giữ COBOL, không giảm phụ thuộc kỹ năng |
| Mainframe, cần giữ COBOL, nhanh | Replatform với runtime tương thích | Refactor mất thời gian hơn |
| Monolith lớn, không được dừng để viết lại | Strangler fig | Big-bang rewrite rủi ro cao |

### Bẫy thi

1. **“Cần dependency mapping chi tiết process và port”** → Discovery Agent. Distractor: Agentless Collector – chỉ cấu hình và utilization.
2. **“Migrate server với downtime tối thiểu”** → MGN replication liên tục + cutover. Distractor: AMI export/VM Import – downtime dài, không replication.
3. **“DMS đã chạy full load nhưng dữ liệu mới không sang”** → dùng task *full load + CDC* và bật supplemental logging/binlog ở nguồn. Distractor: “tăng kích thước replication instance”.
4. **“Chuyển stored procedure Oracle sang PostgreSQL”** → DMS Schema Conversion/SCT. Distractor: DMS task – DMS chỉ di chuyển dữ liệu, chỉ tạo bảng cơ bản.
5. **“Datacenter phải đóng trong 3 tháng, 1.000 VM VMware”** → Relocate (EVS/VMware Cloud on AWS + HCX). Distractor: Refactor sang microservices – không kịp.
6. **“Sao chép NAS lên AWS và giữ đồng bộ đến cutover qua DX”** → DataSync. Distractor: S3 CLI sync – không verify/scheduling/được quản lý; Snowball – không đồng bộ liên tục.
7. **“Chọn 7R cho ứng dụng không ai dùng 12 tháng”** → Retire. Distractor: Rehost “cho chắc” – tốn chi phí.
8. **“Ứng dụng phụ thuộc hardware dongle”** → Retain (hoặc tìm thay thế). Distractor: Rehost – không mang dongle được.
9. **“Đổi Exchange tự host sang SaaS email”** → Repurchase. Distractor: Replatform.
10. **“Tách dần monolith, vẫn phục vụ người dùng”** → Strangler fig với API Gateway/ALB định tuyến theo path. Distractor: Blue/green toàn bộ – đó là chiến lược triển khai, không phải hiện đại hóa dần.
11. **“MGN test launch lỗi do instance type không có ở AZ”** → chỉnh **launch template** của MGN. Distractor: sửa replication template – không ảnh hưởng launch.
12. **“Muốn DR liên tục cho server on-prem sau khi di chuyển xong”** → AWS Elastic Disaster Recovery. Distractor: giữ MGN replication chạy mãi – MGN dành cho migration.
13. **“Kiểm chứng dữ liệu sau DMS”** → bật *data validation* trong task. Distractor: đếm số dòng thủ công trên vài bảng.
14. **“Tổ chức mới bắt đầu, đề bài hỏi công cụ discovery/planning hiện hành”** → AWS Transform. Distractor: Migration Hub/ADS – không nhận khách hàng mới (chú ý: đề cũ có thể vẫn chấm ADS).

## 6. FinOps cho chương trình di chuyển

| Hạng mục | Động lực chi phí | Cách tối ưu |
|---|---|---|
| Business case | So sánh TCO on-prem (phần cứng, điện, license, nhân sự) với AWS sau rightsizing | Dùng dữ liệu utilization thật, không sao chép cấu hình on-prem 1:1 |
| MGN | Bản thân dịch vụ có thời gian miễn phí cho mỗi server theo docs; staging area tốn EC2 replication server nhỏ + EBS + snapshot | Dọn staging sau finalize; dùng EBS loại rẻ cho staging |
| DMS | Replication instance theo giờ hoặc DMS Serverless theo capacity unit; storage | Dừng task/instance sau cutover; Serverless cho tải biến động |
| DataSync | Theo GB chuyển | Lọc file thừa bằng include/exclude, chỉ chuyển phần thay đổi |
| Data transfer | Vào AWS thường miễn phí; DX port và phí partner | Đo băng thông replication để chọn tốc độ DX vừa đủ |
| Chạy song song | Trả cả on-prem và AWS trong giai đoạn chuyển | Cutover theo wave nhanh, tắt nguồn sớm sau ổn định |
| Sau di chuyển | EC2 over-provisioned, license | Compute Optimizer, Savings Plans sau 1–3 tháng đo, chuyển sang Graviton/managed DB, BYOL vs license-included |
| Ưu đãi | MAP credits theo thỏa thuận | Gắn tag `map-migrated` theo hướng dẫn MAP để được ghi nhận |

Không cam kết Savings Plans dựa trên cấu hình on-prem; đo sau khi rightsizing. [AWS Transform MGN pricing](https://aws.amazon.com/application-migration-service/pricing/) · [DMS pricing](https://aws.amazon.com/dms/pricing/)

## 7. Troubleshooting theo triệu chứng

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| MGN agent cài xong nhưng replication không bắt đầu | Firewall chặn TCP 443 tới endpoint MGN/S3 hoặc TCP 1500 tới replication server, proxy | Mở port, kiểm tra route DX/VPN, xem trạng thái *stalled* |
| Replication lag tăng mãi | Băng thông không đủ so với tốc độ ghi đĩa, throttling trong replication template | Tăng băng thông/throttle, dùng instance replication lớn hơn hoặc dedicated replication server |
| Test instance boot lỗi | Driver/boot mode, instance type không phù hợp | Chỉnh launch template (instance type, boot mode), kiểm tra OS được hỗ trợ |
| Server sau cutover không join domain/DNS sai | Chưa có DNS hybrid, SG chặn AD | Cấu hình Resolver endpoint, mở port AD, post-launch action |
| DMS task lỗi ở CDC | Thiếu supplemental logging (Oracle), binlog format không phải ROW (MySQL), log đã bị xóa | Bật cấu hình log nguồn, tăng retention log |
| DMS full load chậm với bảng có LOB | Full LOB mode | Dùng limited LOB mode với kích thước phù hợp, chia bảng song song |
| Validation báo mismatch | Kiểu dữ liệu/collation khác, ghi trực tiếp vào target | Xem bảng `awsdms_validation_failures`, chặn ghi vào target trước cutover |
| DataSync task chậm | Agent thiếu tài nguyên, bandwidth limit, nhiều file nhỏ | Tăng tài nguyên agent, nhiều task song song, điều chỉnh giới hạn băng thông |
| Ứng dụng chậm sau khi chuyển một nửa | Wave tách các thành phần nói chuyện nhiều qua WAN | Gom lại theo dependency, chuyển phần còn lại cùng wave |
| Chi phí tăng đột biến sau di chuyển | Giữ nguyên kích thước on-prem, quên tắt staging/DMS | Rightsizing, dọn tài nguyên migration |

### Lệnh chẩn đoán nhanh

```bash
# MGN: trạng thái replication và lifecycle của từng server
aws mgn describe-source-servers --filters {} \
  --query 'items[].[sourceServerID,dataReplicationInfo.dataReplicationState,lifeCycle.state]' --output table
# DMS: trạng thái task, phần trăm full load, lỗi gần nhất
aws dms describe-replication-tasks \
  --query 'ReplicationTasks[].[ReplicationTaskIdentifier,Status,ReplicationTaskStats.FullLoadProgressPercent,LastFailureMessage]' --output table
aws dms describe-table-statistics --replication-task-arn <task-arn> \
  --query 'TableStatistics[].[TableName,FullLoadRows,Inserts,Updates,ValidationState]' --output table
# DataSync: lịch sử chạy của task
aws datasync list-task-executions --task-arn <task-arn>
```

Theo dõi thêm metric CloudWatch của DMS như `CDCLatencySource` và `CDCLatencyTarget` để biết độ trễ nằm ở phía đọc nguồn hay ghi đích. [DMS monitoring](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Monitoring.html)

## 8. Chọn migration wave theo bằng chứng từ SAP

**Nguồn:** SAP · Section 14 · Lectures 160–164; Section 06 · Lectures 090–091; SAA · Section 28.

### 8.1 7 Rs là quyết định theo workload và thời điểm

| Chiến lược | Trigger điển hình | Bằng chứng cần trước khi chốt |
|---|---|---|
| Retire | Chức năng trùng/không còn sử dụng | Chủ nghiệp vụ xác nhận, kiểm tra dependency và retention |
| Retain | Ràng buộc pháp lý, dependency hoặc chưa có business case | Điều kiện và ngày review lại; tránh retain vô thời hạn vì thiếu owner |
| Relocate | Di chuyển nền tảng tương thích, ít thay đổi app | Compatibility, license, capacity và network ở đích; giữ lựa chọn EVS theo bản cập nhật |
| Rehost | Cần thoát datacenter nhanh | Machine/app dependencies, replication bandwidth, cutover và rollback |
| Replatform | Chuyển sang managed service với thay đổi giới hạn | Engine/extension/feature compatibility và kiểm thử hiệu năng |
| Repurchase | SaaS thay sản phẩm cũ | Khả năng export/import dữ liệu, integration, identity và hợp đồng |
| Refactor/re-architect | Mục tiêu scale/agility buộc đổi kiến trúc | Phân tách domain, data ownership, migration incremental và đo giá trị |

Một ứng dụng có thể rehost trước rồi refactor sau; 7R không phải thứ tự bắt buộc. Gom wave theo dependency (DB chung, DNS, identity, batch windows), kiểm tra landing zone và capacity trước rehearsal. Đặt checkpoint dừng ghi, đo catch-up/validation rồi mới chuyển traffic; rollback sau khi đích đã ghi dữ liệu cần kế hoạch đồng bộ ngược, không chỉ đổi DNS.

### 8.2 Chọn đường chuyển dữ liệu

DataSync phục vụ file/object transfer, thường có agent ở nguồn cần hỗ trợ; AWS-to-AWS và mode/location có điều kiện riêng. Đường private từ on-premises có thể dùng DX private routing tới VPC endpoint theo kiến trúc được hỗ trợ; **DX không phải PrivateLink**, và private VIF khác public VIF tới public AWS endpoints. Task settings về metadata, overwrite/delete, verification và bandwidth phải phản ánh kế hoạch cutover.

Storage Gateway duy trì giao thức ở on-premises và cache/buffer, khác DataSync chạy task migration. File Gateway cache refresh không tự đồng bộ filesystem locking giữa mọi writer truy cập S3 trực tiếp; tránh hai writer chỉnh cùng object mà không có ownership/version strategy. Volume cached/stored và Tape Gateway phục vụ use case khác nhau. **FSx File Gateway [Legacy / Maintenance]** phải giữ nhãn riêng, không suy ra mọi Storage Gateway đều ngừng.

Data Transfer Terminal yêu cầu đặt lịch tại địa điểm được cung cấp, mang thiết bị và tự thực hiện upload qua kết nối tốc độ cao. Tính cả thời gian vận chuyển/đặt lịch/verify và khả năng upload của thiết bị; không hứa tốc độ line rate là tốc độ end-to-end. Không chọn Snowball Edge cho khách mới khi [bản cập nhật](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md) đã ghi trạng thái hạn chế. [Data Transfer Terminal](https://aws.amazon.com/data-transfer-terminal/)

### 8.3 DMS monitoring và cutover

Theo dõi task status, table statistics, validation errors, CloudWatch logs, CPU/free memory/storage của replication và `CDCLatencySource`/`CDCLatencyTarget`. Source latency cao gợi ý chậm capture/đọc log; target latency cao có thể do apply backlog, LOB, indexes hoặc target load, cần xét cùng source latency và throughput. Không kết luận một metric tự chứng minh nguyên nhân.

Full load hoàn tất chưa đủ cutover nếu CDC còn lag. Kiểm tra log retention/CDC prerequisites ở source, schema/code objects, row count/checksum/validation theo engine, sequence/identity và timezone. DMS chuyển dữ liệu không tự chuyển toàn bộ stored procedure/application logic. Giữ source khả dụng và điểm rollback theo giai đoạn đã phê duyệt. [DMS monitoring](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Monitoring.html)

## 9. Checklist tự kiểm tra

- [ ] Phân biệt đúng 7R và cho ví dụ của relocate khác rehost thế nào.
- [ ] Nêu đầu ra của ba giai đoạn assess, mobilize, migrate & modernize.
- [ ] Biết khi nào chọn Discovery Agent, khi nào Agentless Collector.
- [ ] Giải thích công cụ nào làm business case (Migration Evaluator) và công cụ nào thực thi (MGN, DMS).
- [ ] Mô tả vòng đời server trong MGN từ replication tới archive và vai trò ba template.
- [ ] Chọn kiểu DMS task (full load, CDC, full load + CDC) theo yêu cầu downtime.
- [ ] Biết khi nào cần DMS Schema Conversion/SCT.
- [ ] Chọn DataSync, Transfer Family hay thiết bị vật lý theo băng thông và nhu cầu đồng bộ.
- [ ] Mô tả strangler fig và vai trò lớp định tuyến.
- [ ] Nêu hai mẫu hiện đại hóa mainframe và đánh đổi.
- [ ] Biết trạng thái mới của Migration Hub, ADS, App2Container, Snowball Edge và dịch vụ thay thế (AWS Transform, Data Transfer Terminal).
- [ ] Viết được runbook cutover có bước rollback.
- [ ] Đã chạy và dọn sạch lab DataSync.

Đọc thêm: [DR và migration](../Disaster_Recovery_Migration.md) · [Tối ưu chi phí và di chuyển database](../Cost_Optimization_Database_Migration.md) · [FSx và Storage Gateway](../FSx_StorageGateway_HybridStorage.md) · [Mạng hybrid](Hybrid_Advanced_Networking.md)
