# Resilience testing · Chứng minh RTO/RPO bằng thí nghiệm có kiểm soát

**Mục tiêu ôn thi.** File phục vụ **SOA-C03** Domain 2 Reliability and Business Continuity (cấu hình high availability, backup/restore, thực thi quy trình DR), **DOP-C02** Domain 3 Resilient Cloud Solutions (high availability, scalability, tự động hóa phục hồi) và Domain 5 Incident and Event Response, **SAP-C03** Domain 4 Resilience, Migration, and Business Continuity (thiết kế chiến lược DR đáp ứng RTO/RPO). Kiến thức nền về RPO/RTO, 4 chiến lược DR, DRS và Vault Lock đã có ở [Disaster_Recovery_Migration.md](../Disaster_Recovery_Migration.md); file này tập trung vào việc **kiểm chứng** khả năng phục hồi. [SOA-C03 Domain 2](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain2.html) · [DOP-C02 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain3.html) · [SAP-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain4.html)

## 1. Bài toán: có bản sao lưu chưa chắc đã phục hồi được

Ứng dụng đặt hàng chạy ba AZ, có Aurora, có AWS Backup hằng đêm, có bản ghi Route 53 failover sang Region phụ. Ban giám đốc hỏi: "Nếu mất một AZ thì bao lâu khách đặt hàng lại được? Nếu mất cả Region thì mất bao nhiêu đơn?" Câu trả lời trung thực thường là "chưa thử". Mỗi thành phần đều có cấu hình đúng trên giấy, nhưng chưa ai đo:

- Thời gian ASG thay instance và ALB đưa target mới vào phục vụ khi một AZ mất điện.
- Aurora failover mất bao lâu và ứng dụng có tự kết nối lại hay treo connection pool.
- Restore từ recovery point có ra được dữ liệu dùng được trong RTO đã cam kết.
- Ai bấm nút chuyển Region, bằng công cụ gì, khi console của Region chính đang lỗi.

Quy trình mà đề thi chuyên nghiệp kỳ vọng gồm bốn bước lặp lại:

| Bước | Câu hỏi | Công cụ AWS |
|---|---|---|
| Đặt mục tiêu | RTO/RPO cho từng loại gián đoạn là bao nhiêu? | AWS Resilience Hub resiliency policy |
| Đánh giá thiết kế | Kiến trúc hiện tại có ước tính đạt mục tiêu không? | Resilience Hub assessment và recommendations |
| Thử nghiệm | Khi lỗi thật xảy ra, hệ thống phản ứng thế nào? | AWS Fault Injection Service (FIS), ARC zonal shift practice run, DRS drill, Backup restore testing |
| Phục hồi có kiểm soát | Ai, công cụ nào, theo thứ tự nào? | ARC routing control/Region switch, Route 53 failover, runbook SSM Automation |

## 2. Khái niệm cốt lõi

### 2.1 Ngôn ngữ chung

- **Steady state**: chỉ số chứng minh hệ thống bình thường, ví dụ tỉ lệ đơn thành công và p99 latency. Không đo steady state thì không biết thí nghiệm gây hại gì.
- **Blast radius**: phạm vi tác động tối đa của một thí nghiệm, giới hạn bằng tag, phần trăm target, một AZ, một account.
- **Stop condition**: điều kiện dừng khẩn cấp, trong FIS là CloudWatch alarm.
- **Hypothesis**: "Khi mất một AZ, tỉ lệ lỗi tăng không quá X% và trở lại bình thường trong Y phút".

### 2.2 AWS Fault Injection Service

| Thành phần | Mô tả |
|---|---|
| Experiment template | Định nghĩa actions, targets, stop conditions, IAM role, log, tùy chọn report. Template là khuôn, mỗi lần chạy tạo một **experiment** |
| Action | Lỗi cụ thể, ví dụ `aws:ec2:stop-instances`, `aws:ec2:terminate-instances`, `aws:ec2:send-spot-instance-interruptions`, `aws:rds:failover-db-cluster`, `aws:rds:reboot-db-instances`, `aws:ecs:stop-task`, các action pod của EKS, `aws:network:disrupt-connectivity`, `aws:ebs:pause-volume-io`, `aws:ssm:send-command`, `aws:fis:inject-api-throttle-error`, `aws:fis:wait`. Action có thể chạy song song hoặc tuần tự qua `startAfter` |
| Target | Tập resource theo ARN, tag hoặc filter (ví dụ `State.Name=running`, `Placement.AvailabilityZone`), chọn bằng `selectionMode`: `ALL`, `COUNT(n)`, `PERCENT(n)` |
| Stop condition | Một hoặc nhiều CloudWatch alarm. Alarm chuyển ALARM khi đang chạy thì FIS dừng experiment |
| IAM role | Role FIS assume để thực thi action, tin cậy `fis.amazonaws.com` |
| Scenario library | Kịch bản dựng sẵn do AWS sở hữu, chỉ có trên console, ví dụ **AZ Availability: Power Interruption** (mô phỏng mất điện một AZ: dừng EC2, mất kết nối subnet, failover RDS/ElastiCache... trong AZ chọn) và kịch bản Cross-Region connectivity. Chọn scenario → điền tham số → lưu thành experiment template |
| Multi-account experiment | Một experiment điều phối target ở nhiều account qua target account configuration |
| Safety lever | Công tắc cấp account để dừng mọi experiment đang chạy và chặn experiment mới khi có sự cố thật |

Hai điểm hay bị hiểu sai. Stop condition **không hoàn tác** hành động đã thực hiện: instance đã terminate vẫn mất. Hành động có thời lượng (ví dụ stop instance với `startInstancesAfterDuration`) sẽ được FIS cố gắng đưa về như cũ. Kế đến, FIS dùng API thật và resource thật, nên chi phí và tác động là thật. [FIS concepts](https://docs.aws.amazon.com/fis/latest/userguide/what-is.html) · [Actions reference](https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html) · [Scenario library](https://docs.aws.amazon.com/fis/latest/userguide/scenario-library.html)

### 2.3 AWS Resilience Hub

| Khái niệm | Ý nghĩa |
|---|---|
| Application | Tập resource được định nghĩa từ CloudFormation stack, Terraform state file, AWS Resource Groups, myApplications/AppRegistry hoặc EKS cluster |
| AppComponent | Nhóm resource cùng hỏng như một đơn vị, ví dụ primary và replica của một database |
| Resiliency policy | RTO và RPO mục tiêu cho bốn loại gián đoạn: **Application** (lỗi phần mềm, cấu hình), **Cloud Infrastructure**, **Cloud Infrastructure AZ disruption**, **Cloud Infrastructure Region incident** (tùy chọn). Có tier gợi ý như mission critical, critical, important, core services, non-critical |
| Assessment | Ước tính workload RTO/RPO, so với policy: **Policy met**, **Policy breached**, **Not assessed**, **Changes detected** |
| Resiliency score | Mức tuân thủ khuyến nghị về policy, alarm, SOP và test |
| Recommendations | Resiliency recommendations (thay đổi kiến trúc, kèm ước lượng chi phí) và operational recommendations: CloudWatch alarm, SOP dạng SSM document, FIS experiment template sinh sẵn |
| Drift detection | Phát hiện policy drift và resource drift so với lần đánh giá đạt |

Resilience Hub **ước tính** từ cấu hình, không gây lỗi thật. Thí nghiệm FIS và SOP được chạy thử mới cho số đo thực tế. Có thể gọi assessment trong pipeline CI/CD (CodePipeline gọi Lambda/Step Functions chạy `start-app-assessment`), chặn release khi policy breached. [Resilience Hub concepts](https://docs.aws.amazon.com/resilience-hub/latest/userguide/concepts-terms.html)

### 2.4 Amazon Application Recovery Controller (ARC)

| Capability | Phạm vi | Điểm cần nhớ |
|---|---|---|
| Zonal shift | Một AZ, trong một Region | Thủ công, tạm thời, có expiration (tối đa 3 ngày, gia hạn được). Áp cho resource hỗ trợ như ALB, NLB, EC2 Auto Scaling group, EKS. Chỉ định AZ bằng **AZ ID** |
| Zonal autoshift | Một AZ | AWS tự chuyển traffic khỏi AZ suy giảm dựa trên telemetry nội bộ. Kèm **practice run** định kỳ để kiểm chứng ứng dụng chịu được mất một AZ, cần outcome alarm, có thể đặt blocked windows/dates |
| Routing control | Đa Region | Công tắc on/off gắn với Route 53 health check, thao tác qua data plane của cluster có nhiều endpoint ở các Region khác nhau. **Safety rules** (assertion, gating) ngăn tắt cả hai replica cùng lúc |
| Region switch | Đa Region, đa account | Plan điều phối nhiều bước phục hồi (ví dụ chuyển Aurora Global Database, scale compute, đổi DNS, bước phê duyệt) và theo dõi tiến độ |
| Readiness check | Đa Region | Theo dõi quota, capacity, routing policy giữa các replica. Không dùng trong đường găng khi failover |

Điểm cốt lõi khi chọn ARC: hành động phục hồi phải dựa trên **data plane**, không phụ thuộc control plane của Region đang lỗi. [What is ARC](https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route53-recovery.html) · [Zonal autoshift](https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-autoshift.html)

### 2.5 Route 53 health checks và failover

- Health check loại **endpoint** (HTTP/HTTPS/TCP, có thể so chuỗi trong body), **calculated** (kết hợp nhiều health check con theo ngưỡng), **CloudWatch alarm** (cho tài nguyên private hoặc tiêu chí nghiệp vụ).
- Failover routing: bản ghi primary/secondary. Alias tới ELB có thể bật **Evaluate Target Health** thay cho health check riêng.
- Thời gian phát hiện phụ thuộc interval, failure threshold và TTL client cache. Chi tiết: [Route53_DNS.md](../Route53_DNS.md) · [Health check types](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html)

### 2.6 AWS Elastic Disaster Recovery (DRS)

AWS Replication Agent trên server nguồn sao chép block-level liên tục về **staging area subnet** dùng replication server nhỏ và EBS chi phí thấp. DRS giữ các **point-in-time snapshot** để chọn thời điểm phục hồi (hữu ích khi dữ liệu mới nhất đã bị ransomware mã hóa). **Drill** khởi chạy recovery instance mà không dừng replication. **Recovery** dùng khi sự cố thật. **Failback** về on-premises qua Failback Client hoặc reverse replication với nguồn trên AWS. Post-launch actions dùng SSM để chạy script sau khi khởi chạy. Phần nền tảng xem [Disaster_Recovery_Migration.md](../Disaster_Recovery_Migration.md) mục DRS. [DRS user guide](https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html)

### 2.7 AWS Backup cho khả năng phục hồi

| Tính năng | Điểm thi |
|---|---|
| Backup plan | Rule gồm lịch, start/completion window, lifecycle chuyển cold storage và xóa, **copy action** sang vault Region/account khác. Gán resource theo tag hoặc ARN |
| Cross-account copy | Cần AWS Organizations và bật cài đặt cross-account trong AWS Backup; vault đích phải cho phép qua access policy |
| Backup policies của Organizations | Áp backup plan từ trung tâm xuống account |
| Vault Lock | Governance mode (người có quyền vẫn gỡ được) và compliance mode (sau grace time thì bất biến, kể cả root) |
| Logically air-gapped vault | Vault đặc biệt, luôn ở compliance mode, mã hóa bằng AWS owned key mặc định hoặc customer managed key, chia sẻ qua AWS RAM cho account khác (kể cả ngoài Organization) để restore, tích hợp Multi-party approval để khôi phục khi account sở hữu không truy cập được |
| Restore testing | Restore testing plan chọn recovery point theo lịch, restore tự động, cho phép gửi kết quả validation, tự xóa resource sau thời gian lưu |
| Backup Audit Manager | Framework và control kiểm tra plan, tần suất, retention, cross-Region copy, tạo báo cáo |
| Legal hold | Giữ recovery point vượt quá lifecycle khi có yêu cầu pháp lý |

[Logically air-gapped vault](https://docs.aws.amazon.com/aws-backup/latest/devguide/logicallyairgappedvault.html) · [Restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html) · [Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html)

### 2.8 Mẫu dữ liệu đa Region

| Mẫu | Cơ chế | Hệ quả RPO/RTO |
|---|---|---|
| Aurora Global Database | Replication ở tầng storage tới Region phụ, độ trễ thường dưới một giây | **Switchover** cho thay đổi có kế hoạch không mất dữ liệu; **failover** khi Region chính lỗi có thể mất phần dữ liệu chưa sao chép. Write forwarding cho phép Region phụ gửi ghi về primary |
| DynamoDB global tables | Multi-active, mặc định multi-Region eventual consistency, xung đột xử lý last writer wins | RTO gần như chuyển traffic. Chế độ **multi-Region strong consistency** cho RPO bằng 0 với ràng buộc về số Region và độ trễ ghi |
| S3 Cross-Region Replication | Cần versioning ở cả hai bucket, IAM role; chỉ sao chép object mới | Object có sẵn cần **S3 Batch Replication**. **Replication Time Control** có cam kết sao chép phần lớn object trong 15 phút kèm metric. Multi-Region Access Points có failover controls |
| RDS cross-Region read replica | Replication async của engine | Promote thủ công thành standalone, cần đổi endpoint |

[Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html) · [DynamoDB global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html) · [S3 replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html)

### 2.9 Bốn chiến lược DR gắn với công cụ kiểm chứng

| Chiến lược | Ý tưởng ngắn | Công cụ chính | Cách kiểm chứng |
|---|---|---|---|
| Backup & restore | Chỉ có bản sao lưu ở Region phụ | AWS Backup copy, IaC | Restore testing, đo thời gian dựng lại stack |
| Pilot light | Dữ liệu sao chép liên tục, compute tắt | Aurora Global/DRS, AMI, IaC | DRS drill, game day dựng compute |
| Warm standby | Bản thu nhỏ chạy sẵn | Aurora Global, ASG min nhỏ, Route 53 failover | FIS cross-Region connectivity, ARC Region switch plan |
| Multi-site active/active | Phục vụ đồng thời nhiều Region | DynamoDB global tables, Route 53 latency/weighted, ARC routing control | Practice cắt một Region bằng routing control |

Mô tả chi tiết RPO/RTO từng chiến lược: [Disaster_Recovery_Migration.md](../Disaster_Recovery_Migration.md).

## 3. Kiến trúc và lab thực hành

### 3.1 Kiến trúc kiểm chứng phục hồi

```mermaid
flowchart TB
  RH[Resilience Hub policy và assessment] --> REC[Recommendations: alarm, SOP, FIS template]
  REC --> FIS[FIS experiment]
  FIS -->|stop condition| CW[CloudWatch alarm steady state]
  FIS --> APP[ALB và ASG ba AZ]
  APP --> DB[Aurora Global Database]
  DB --> DB2[Cluster Region phụ]
  ZS[ARC zonal shift và autoshift] --> APP
  R53[Route 53 failover và ARC routing control] --> APP
  R53 --> APP2[Stack warm standby Region phụ]
  BK[AWS Backup plan] --> V1[Vault Region chính]
  V1 -->|copy| V2[Logically air-gapped vault account khác]
  V2 --> RT[Restore testing]
  RT --> EVD[Bằng chứng RTO và RPO]
  CW --> EVD
```

### 3.2 Lab: FIS dừng một instance với stop condition

**Mục tiêu.** Chứng minh ASG/ALB giữ được steady state khi mất một instance, và FIS dừng ngay khi alarm vượt ngưỡng.

**Chuẩn bị.** Một ASG nhỏ sau ALB trong account lab, instance gắn tag `fis-lab=true`. Một CloudWatch alarm `lab-fis-5xx` trên `HTTPCode_Target_5XX_Count` hoặc `UnHealthyHostCount` của target group, phải ở trạng thái **OK** trước khi bắt đầu. **Cảnh báo chi phí:** ALB, EC2 tính theo giờ; FIS tính theo thời gian action chạy trên mỗi target. Chạy ngắn và dọn ngay.

```mermaid
flowchart LR
  T[Template lab-stop-one] --> X[Experiment]
  X -->|COUNT 1, tag fis-lab=true| I[EC2 bị stop 5 phút]
  I --> ASG[ASG thay thế hoặc chờ start lại]
  A[Alarm lab-fis-5xx] -->|ALARM| S[FIS dừng experiment]
  X --> L[Log CloudWatch Logs]
```

```bash
REGION=ap-southeast-1
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)

cat > trust.json <<'EOF'
{"Version":"2012-10-17","Statement":[{"Effect":"Allow",
 "Principal":{"Service":"fis.amazonaws.com"},"Action":"sts:AssumeRole"}]}
EOF
aws iam create-role --role-name lab-fis-role --assume-role-policy-document file://trust.json
aws iam attach-role-policy --role-name lab-fis-role \
  --policy-arn arn:aws:iam::aws:policy/service-role/AWSFaultInjectionSimulatorEC2Access

cat > template.json <<EOF
{
  "description": "lab stop one tagged instance",
  "roleArn": "arn:aws:iam::$ACCOUNT:role/lab-fis-role",
  "targets": {
    "web": {
      "resourceType": "aws:ec2:instance",
      "resourceTags": {"fis-lab": "true"},
      "filters": [{"path": "State.Name", "values": ["running"]}],
      "selectionMode": "COUNT(1)"
    }
  },
  "actions": {
    "stopOne": {
      "actionId": "aws:ec2:stop-instances",
      "parameters": {"startInstancesAfterDuration": "PT5M"},
      "targets": {"Instances": "web"}
    }
  },
  "stopConditions": [{
    "source": "aws:cloudwatch:alarm",
    "value": "arn:aws:cloudwatch:$REGION:$ACCOUNT:alarm:lab-fis-5xx"
  }],
  "tags": {"Purpose": "lab"}
}
EOF

TPL=$(aws fis create-experiment-template --region "$REGION" \
  --cli-input-json file://template.json --query 'experimentTemplate.id' --output text)
EXP=$(aws fis start-experiment --region "$REGION" \
  --experiment-template-id "$TPL" --query 'experiment.id' --output text)
aws fis get-experiment --region "$REGION" --id "$EXP" \
  --query 'experiment.{state:state.status,reason:state.reason}'
```

1. Theo dõi ALB: target bị stop chuyển unhealthy, ASG có thể thay thế nếu health check type là ELB. Ghi thời điểm bắt đầu và lúc số healthy host trở lại.
2. Thử lần hai: đặt `selectionMode` thành `ALL` trên ASG một instance hoặc hạ ngưỡng alarm để alarm vào ALARM. Quan sát experiment chuyển `stopped` và lý do dừng.
3. Nghiệm thu: bảng thời gian (inject, phát hiện, phục hồi), có hoặc không có lỗi 5xx, so với hypothesis.

**Mở rộng tùy chọn: zonal shift.** Với ALB đã bật zonal shift và cross-zone phù hợp:

```bash
aws arc-zonal-shift list-managed-resources --region "$REGION"
aws arc-zonal-shift start-zonal-shift --region "$REGION" \
  --resource-identifier <ALB_ARN> --away-from <AZ_ID> \
  --expires-in 30m --comment "lab practice"
aws arc-zonal-shift list-zonal-shifts --region "$REGION"
aws arc-zonal-shift cancel-zonal-shift --region "$REGION" --zonal-shift-id <ID>
```

Thay `<ALB_ARN>`, `<AZ_ID>` (ví dụ dạng apse1-az1), `<ID>` bằng giá trị thật trước khi chạy.

**Dọn tài nguyên.**

```bash
aws fis delete-experiment-template --region "$REGION" --id "$TPL"
aws iam detach-role-policy --role-name lab-fis-role \
  --policy-arn arn:aws:iam::aws:policy/service-role/AWSFaultInjectionSimulatorEC2Access
aws iam delete-role --role-name lab-fis-role
# Xóa ASG, ALB, target group, alarm nếu tạo riêng cho lab; rm trust.json template.json
```

[FIS experiment templates](https://docs.aws.amazon.com/fis/latest/userguide/experiment-templates.html) · [Stop conditions](https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html) · [Zonal shift CLI](https://docs.aws.amazon.com/cli/latest/reference/arc-zonal-shift/start-zonal-shift.html)

### 3.3 Lab ngắn: Resilience Hub đánh giá một stack

```bash
POLICY=$(aws resiliencehub create-resiliency-policy --region "$REGION" \
  --policy-name lab-critical --tier Critical \
  --policy '{"Software":{"rtoInSecs":3600,"rpoInSecs":3600},"Hardware":{"rtoInSecs":3600,"rpoInSecs":3600},"AZ":{"rtoInSecs":3600,"rpoInSecs":3600}}' \
  --query 'policy.policyArn' --output text)
APP=$(aws resiliencehub create-app --region "$REGION" --name lab-app \
  --policy-arn "$POLICY" --query 'app.appArn' --output text)
aws resiliencehub import-resources-to-draft-app-version --region "$REGION" \
  --app-arn "$APP" --source-arns <STACK_ARN>
aws resiliencehub publish-app-version --region "$REGION" --app-arn "$APP"
aws resiliencehub start-app-assessment --region "$REGION" --app-arn "$APP" \
  --app-version release --assessment-name lab-run-1
```

Đợi import hoàn tất trước khi publish. Xem kết quả Policy met/breached và recommendations trên console. Dọn: `delete-app`, `delete-resiliency-policy`. Các giá trị RTO/RPO trên chỉ là ví dụ lab.

## 4. Tích hợp với dịch vụ khác

| Kết hợp | Cách dùng |
|---|---|
| FIS + CloudWatch | Alarm làm stop condition, dashboard steady state, log experiment vào CloudWatch Logs hoặc S3 |
| FIS + Systems Manager | `aws:ssm:send-command` gây stress CPU/memory/network trong guest; `aws:ssm:start-automation-execution` cho lỗi tùy biến |
| FIS + EventBridge | Sự kiện thay đổi trạng thái experiment để báo hoặc ghi timeline |
| FIS + CodePipeline | Chạy experiment ở stage sau deploy staging, fail stage nếu experiment dừng vì stop condition |
| Resilience Hub + CloudFormation/Terraform/EKS | Nguồn định nghĩa application; assessment lại sau mỗi lần publish version |
| Resilience Hub + FIS + SSM | Sinh FIS template, SOP document và alarm khuyến nghị |
| ARC + ELB/ASG/EKS | Zonal shift và autoshift cho resource hỗ trợ |
| ARC routing control + Route 53 | Routing control gắn với health check của bản ghi failover |
| DRS + SSM | Post-launch actions, cấu hình hệ điều hành sau khi phục hồi |
| AWS Backup + Organizations + RAM | Backup policy toàn tổ chức, chia sẻ logically air-gapped vault |
| AWS Backup + EventBridge | Sự kiện job thất bại, restore testing validation |
| Aurora Global / DynamoDB global tables / S3 CRR + Route 53 | Lớp dữ liệu đa Region kèm định tuyến failover |

Liên kết: [RDS/Aurora](../RDS_Aurora_Databases.md) · [DynamoDB](../DynamoDB_NoSQL_Databases.md) · [S3](../S3_and_CloudFront_Storage.md) · [ELB và ASG](../ELB_and_ASG_High_Availability.md) · [CloudOps](./CloudOps_Operations_Automation.md) · [Chiến lược triển khai](./DevOps_Deployment_Strategies_Advanced.md)

## 5. Ma trận quyết định

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Kiểm tra ứng dụng chịu được mất một AZ, dừng ngay nếu tỉ lệ lỗi vượt ngưỡng | FIS với stop condition CloudWatch alarm, scenario AZ Power Interruption | Tắt instance bằng script không có stop condition và không có log thí nghiệm |
| Biết ứng dụng có đạt RTO/RPO mục tiêu theo kiến trúc hiện tại | Resilience Hub assessment | FIS cho số đo hành vi, không đánh giá toàn bộ cấu hình theo policy |
| AZ có dấu hiệu suy giảm, cần rút traffic khỏi AZ ngay | ARC zonal shift | Sửa subnet của ALB/ASG chậm, dễ sai và khó hoàn tác |
| Muốn AWS tự rút traffic khi AZ suy giảm | ARC zonal autoshift kèm practice run | Route 53 health check làm việc ở mức endpoint/Region, không chuyển trong nội bộ Region theo AZ |
| Failover Region cần thao tác cực kỳ tin cậy, có rào chắn không tắt cả hai bên | ARC routing control với safety rules | Sửa bản ghi Route 53 qua control plane khi sự cố có thể bị ảnh hưởng |
| Điều phối nhiều bước failover Region qua nhiều account | ARC Region switch plan | Runbook thủ công nhiều console, khó quan sát tiến độ |
| Server on-premises cần RPO giây, RTO phút trên AWS | AWS DRS | AWS Backup theo lịch có RPO bằng chu kỳ backup; MGN dùng cho migration |
| Chứng minh bản sao lưu restore được, định kỳ, tự động | AWS Backup restore testing | Chỉ kiểm tra job backup thành công không chứng minh restore |
| Bản sao lưu không bị xóa kể cả bởi admin bị chiếm quyền | Vault Lock compliance mode hoặc logically air-gapped vault ở account riêng | Governance mode vẫn gỡ được bởi principal có quyền |
| Database quan hệ, RPO dưới một giây giữa Region, chuyển Region có kế hoạch không mất dữ liệu | Aurora Global Database switchover | Cross-Region read replica RDS cần promote thủ công và replication async của engine |
| Ứng dụng ghi ở nhiều Region đồng thời | DynamoDB global tables | Aurora Global Database chỉ một writer Region |
| Cần SLA thời gian sao chép object giữa Region | S3 CRR với Replication Time Control | CRR thường không có cam kết thời gian |
| Ngân sách thấp, RTO vài giờ | Backup & restore với copy cross-Region và IaC | Warm standby tốn compute chạy thường trực |

### Bẫy thi

1. **"Thí nghiệm phải tự dừng khi latency vượt ngưỡng"** → **FIS stop condition = CloudWatch alarm**. Distractor: Lambda theo dõi rồi gọi StopExperiment – làm được nhưng không phải cơ chế tích hợp, nhiều công vận hành hơn.
2. **"Stop condition đã kích hoạt, instance bị terminate có quay lại không?"** → **Không**, stop condition chỉ dừng action đang chạy. Distractor: "FIS rollback mọi thay đổi" – sai với action không thể hoàn tác.
3. **"Kiểm tra mất điện cả một AZ với ít công thiết kế nhất"** → **FIS scenario library: AZ Availability: Power Interruption**. Distractor: tự xóa route table của subnet – rủi ro, không có stop condition và khó khôi phục.
4. **"Đánh giá ứng dụng có đạt RTO/RPO và nhận khuyến nghị alarm/SOP"** → **Resilience Hub**. Distractor: Trusted Advisor fault tolerance checks – kiểm tra từng resource, không theo RTO/RPO của ứng dụng.
5. **"Rút traffic khỏi một AZ có vấn đề do deploy lỗi"** → **ARC zonal shift**. Distractor: Route 53 failover – hoạt động ở mức bản ghi DNS, không biết AZ trong ALB.
6. **"Bật zonal autoshift"** → cần cấu hình **practice run với outcome alarm**. Distractor: "bật là xong" – practice run là một phần cấu hình autoshift.
7. **"Failover Region không phụ thuộc control plane"** → **ARC routing control** (cập nhật qua cluster data plane endpoints). Distractor: dùng console Route 53 sửa bản ghi lúc sự cố.
8. **"Server Windows on-premises, RPO giây, chi phí thấp khi chưa có sự cố"** → **AWS DRS** với staging area nhẹ. Distractor: pilot light tự dựng với snapshot định kỳ – RPO bằng chu kỳ snapshot.
9. **"Diễn tập DR không ảnh hưởng replication"** → **DRS drill**. Distractor: "recovery thật rồi failback" – gián đoạn và tốn công.
10. **"Chứng minh với kiểm toán rằng backup restore được hằng tháng"** → **AWS Backup restore testing** (kèm Backup Audit Manager cho báo cáo). Distractor: báo cáo job backup COMPLETED – không chứng minh restore.
11. **"Backup phải chịu được account production bị xâm phạm"** → **copy sang logically air-gapped vault / vault ở account khác có Vault Lock compliance**. Distractor: Vault Lock governance trong cùng account.
12. **"Region phụ cần đọc cục bộ và chuyển Region có kế hoạch không mất dữ liệu"** → **Aurora Global Database switchover**. Distractor: failover – dành cho sự cố, có thể mất dữ liệu chưa sao chép.
13. **"Sao chép object cũ đã tồn tại trước khi bật CRR"** → **S3 Batch Replication**. Distractor: "CRR tự sao chép object cũ" – CRR chỉ áp cho object mới sau khi cấu hình.
14. **"Health check cho endpoint trong private subnet"** → **Route 53 health check dựa trên CloudWatch alarm**. Distractor: endpoint health check vào IP private.

## 6. FinOps

| Thành phần | Yếu tố tính phí | Tối ưu |
|---|---|---|
| FIS | Theo thời gian action chạy trên mỗi target | Thời lượng ngắn, `COUNT(n)`/`PERCENT(n)` thay `ALL`, chạy ở staging trước |
| Resilience Hub | Theo application được đánh giá theo tháng | Chỉ onboard ứng dụng quan trọng, gộp resource đúng ranh giới ứng dụng |
| ARC | Zonal shift/autoshift không tính phí thêm; routing control tính theo cluster theo giờ; readiness check và Region switch có giá riêng | Dùng chung một cluster routing control cho nhiều ứng dụng; xem [ARC pricing](https://aws.amazon.com/application-recovery-controller/pricing/) |
| DRS | Theo source server đang replicate, cộng EBS, snapshot, replication server ở staging | Dùng instance replication nhỏ, xóa recovery instance sau drill |
| AWS Backup | Dung lượng warm/cold, copy cross-Region (truyền dữ liệu), restore, restore testing tạo resource thật | Lifecycle sang cold cho dữ liệu lưu lâu, restore testing với thời gian lưu ngắn |
| Aurora Global / DynamoDB global tables / S3 CRR | Cluster Region phụ, replicated write, data transfer giữa Region | Chọn chiến lược DR theo RTO/RPO thật, không mặc định active/active |
| Route 53 | Health check theo tháng, phụ phí cho interval nhanh và tính năng bổ sung | Dùng interval chuẩn nếu RTO cho phép |

Không nêu đơn giá ở đây vì giá đổi theo Region và thời điểm. Tra cứu trang pricing chính thức của từng dịch vụ trước khi lập ngân sách.

## 7. Troubleshooting theo triệu chứng

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Experiment chuyển `failed` ngay khi start | Alarm stop condition đang ở ALARM, role thiếu quyền, không có target khớp | Đưa alarm về OK, kiểm tra quyền role, xem filter và tag |
| Experiment báo không tìm thấy target | Tag sai, filter `State.Name` loại hết, sai Region | Dùng chế độ preview target trước khi chạy |
| Stop condition không dừng experiment | Alarm thiếu dữ liệu và xử lý missing data là notBreaching, chu kỳ alarm dài | Dùng metric có dữ liệu liên tục, period ngắn hơn |
| Mất một instance nhưng lỗi 5xx kéo dài | Health check grace/interval dài, deregistration delay, connection pool không retry | Điều chỉnh health check, retry phía client |
| Aurora failover xong ứng dụng vẫn lỗi | Ứng dụng cache DNS endpoint, pool giữ kết nối cũ | Giảm DNS TTL phía client, dùng RDS Proxy hoặc driver hỗ trợ failover |
| Resilience Hub báo Policy breached cho Region | Không có backup copy hay replication cross-Region | Thêm copy action hoặc global database theo recommendations |
| Zonal shift không áp dụng | Resource chưa bật zonal shift hoặc không hỗ trợ | Kiểm tra `list-managed-resources` và danh sách resource hỗ trợ |
| Practice run của autoshift thất bại | Outcome alarm vào ALARM khi rút một AZ: thiếu capacity ở AZ còn lại | Tăng capacity dự phòng, xem lại ASG và quota |
| DRS server ở trạng thái lag/stall | Băng thông, agent, đường mạng tới staging area | Kiểm tra port replication, băng thông, bảng thông báo trên console DRS |
| Copy backup cross-account thất bại | Chưa bật cross-account trong Organizations, access policy vault đích, KMS key không chia sẻ | Bật setting, sửa vault policy, cấp quyền key |
| Restore testing thất bại | Role restore thiếu quyền, tham số restore metadata không hợp lệ cho resource | Xem job detail, đặt override metadata |
| Route 53 failover không chuyển | Primary không gắn health check, TTL dài, client cache | Gắn health check hoặc Evaluate Target Health, giảm TTL |
| CRR không sao chép object | Versioning chưa bật ở đích, role thiếu quyền, object mã hóa KMS chưa cấu hình | Kiểm tra replication status và metric replication |

## 8. Thử giả thuyết kiến trúc từ SAP/DOP

**Nguồn:** DOP · Sections 05–07; SAP · Sections 11, 14.

| Kiến trúc | Giả thuyết cần thử | Bằng chứng đạt |
|---|---|---|
| Multi-AZ | Mất một AZ vẫn đủ capacity và ứng dụng reconnect đúng | Error/latency trong SLO, DB failover đo được, ASG không phụ thuộc bootstrap ở AZ hỏng |
| Blue/green | Chuyển hoặc rollback version không gây lỗi dữ liệu | Hai version cùng đọc/ghi schema tương thích, alarm theo version, rollback trong thời gian mục tiêu |
| Multi-Region | Có thể chuyển traffic, quyền và dữ liệu trong RTO/RPO | Đo replication lag, promotion, DNS/client cache, secrets/KMS và capacity tại Region dự phòng |

Blue/green phục vụ thay đổi phiên bản, không tự trở thành DR Region. Multi-AZ không bảo vệ trước lỗi logic/xóa dữ liệu lan truyền. FIS kiểm tra hành vi bằng tác động lỗi thực lên tập resource đã chọn, có experiment role, target selection và stop condition; kiểm tra alarm state và blast radius trước khi chạy. Stop experiment ngăn tiếp tục action theo semantics từng action, **không luôn hoàn tác mọi hậu quả** như dữ liệu đã ghi hoặc instance đã dừng.

Resilience Hub đánh giá ứng dụng theo policy RTO/RPO và đưa đề xuất; assessment dựa cấu hình không thay game day/restore test. Một bài thực hành đủ bằng chứng gồm steady-state metric → giả thuyết → fault có phạm vi → thời gian phát hiện/khôi phục → kiểm tra dữ liệu và queue backlog → ghi nhận việc cần sửa. Đo RTO từ thời điểm gián đoạn người dùng, không chỉ từ lúc operator bấm failover.

## 9. Checklist tự kiểm tra

- [ ] Viết được hypothesis có số đo steady state cho một ứng dụng web ba AZ.
- [ ] Mô tả đủ các phần của FIS experiment template: actions, targets, selectionMode, stop conditions, role, log.
- [ ] Giải thích stop condition dừng gì và không hoàn tác gì.
- [ ] Biết cách dùng scenario library để tạo template AZ Power Interruption.
- [ ] Nêu bốn loại gián đoạn trong resiliency policy và bốn trạng thái compliance của Resilience Hub.
- [ ] Phân biệt zonal shift, zonal autoshift, routing control, Region switch và readiness check.
- [ ] Giải thích vì sao routing control dựa trên data plane.
- [ ] Phân biệt DRS drill, recovery và failback.
- [ ] Thiết kế backup plan có copy cross-Region và cross-account, chọn Vault Lock mode phù hợp.
- [ ] Nêu điểm khác của logically air-gapped vault so với vault thường.
- [ ] Lập restore testing plan và nêu bằng chứng nghiệm thu.
- [ ] Phân biệt Aurora Global Database switchover và failover.
- [ ] Chọn DynamoDB global tables hay Aurora Global Database cho yêu cầu ghi đa Region.
- [ ] Biết cách xử lý object cũ khi bật S3 CRR và khi nào cần RTC.
- [ ] Ghép mỗi chiến lược DR với công cụ kiểm chứng tương ứng.
- [ ] Hoàn thành lab FIS, ghi bảng thời gian và đã dọn template, role, tài nguyên lab.
