# Tích hợp transcript AWS — waves 2–5

Đã tích hợp chọn lọc nội dung từ các transcript vào **35 chuyên đề hiện có**, đồng bộ **README và Knowledge Map**, theo plan tại `C:\Users\DELL\.gemini\antigravity\brain\a08472fd-bd3c-439d-b33d-52a59460781f\implementation_plan.md`. Thực hiện ngày **08/12/2026**, bắt đầu từ wave 2 như yêu cầu.

| Wave | Chuyên đề | Kết quả |
|---|---:|---|
| 2 — Security | 7 | Incident response/recovery, network, IAM/federation, KMS, data protection và ML security |
| 3 — Developer/CloudOps/DevOps | 12 | SDK, IaC/bootstrap, pipeline/deployment, serverless, operations và observability |
| 4 — SAP/SAA | 7 | Các file đích được nêu cụ thể: enterprise network/governance/migration, ECS, ELB, DR và cost/case studies |
| 5 — DEA | 9 | 8 chuyên đề Data Engineering cùng Analytics; thêm đồng bộ 2 file điều hướng |

Số file tính theo danh sách đích cụ thể trong plan, thay vì ước lượng “12” hoặc “13+” ở nhãn nhóm. Không tạo thêm chuyên đề dịch vụ mới.

## Cách tích hợp và bảo toàn thay đổi có sẵn

Đọc/chọn lọc các bài đặc thù và đoạn liên quan, đối chiếu nội dung đã có, thêm điều kiện vận hành, tình huống troubleshooting và snippet ngắn. Tài liệu ghi khóa/section/lecture hoặc tên chuỗi bài; chủ đề trùng được dẫn chéo. **Inventory 10 khóa / 2.911 file là số nguồn hiện có**, không phải tuyên bố đã đọc từng dòng mọi transcript hay chuyển toàn bộ lời giảng sang tài liệu.

Giữ nội dung wave 1 và các thay đổi có sẵn. File `Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md` được bổ sung riêng phần delta DEA vì xuất hiện ở cả wave 1 và wave 5. Kiểm tra liên kết toàn bộ phát hiện và sửa **4 href chứng chỉ** trong `AI_ML_Fundamentals_Responsible_AI.md` và `GenAI_Bedrock_Agents_AgentCore.md`: chuyển từ thư mục chưa tồn tại sang mục lục `Certifications/README.md`, giữ tên chứng chỉ. Trạng thái xóa ZIP MLA có trước phiên làm việc được giữ nguyên.

`KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md` không thay đổi. Giữ số liệu mới và nhãn legacy trong repo; các điểm transcript khác chính sách/cơ chế được hiệu chỉnh kèm AWS docs. Không chạy CLI AWS, tạo tài nguyên hoặc deploy lab.

## Wave 2 — nội dung và file

Nguồn chính: [Security Specialty transcripts](AWS_Resources/ultimate-aws-certified-security-specialty_transcripts/), Sections 03–09; trọng tâm 007–012, 023, 031–049, 051–061, IAM/STS/S3 124–166, data protection 169–220 và governance/other services 236–271. Bổ sung chéo MLA 265–266, AIP 210, DEA 210.

| File | Nội dung bổ sung |
|---|---|
| [Security Detection/Response](AWS_Services/Security/Security_Detection_Response_Services.md) | Pentest/DDoS/abuse, multi-account detection, evidence sources, Flow Logs/Mirroring/Network Access Analyzer, DNS logs, recovery Linux/Windows, EC2 Serial Console/Rescue |
| [Network Security](AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md) | Endpoint policy, outbound/prefix lists, VPN authentication/Verified Access, firewall routing, Shield metrics, field-level encryption/OAC và DNSSEC |
| [Data Protection](AWS_Services/Security/Data_Protection_Secrets_Certificates.md) | AWS Signer, CloudHSM/Enclaves, EBS wiping/backup copies, SSE-KMS multipart, secrets rotation, ACM/NLB TLS |
| [KMS](AWS_Services/KMS_Security_Encryption.md) | Policy/grant evaluation, condition keys/context, ABAC, asymmetric keys, throttling/cache và pending deletion |
| [Identity nâng cao](AWS_Services/Security/Identity_Federation_Access_Control_Advanced.md) | STS token compatibility/revocation, SAML troubleshooting, Roles Anywhere/Cognito, S3 recovery, AUP/Audit Manager/Guard và service security |
| [IAM](AWS_Services/IAM_Identity_and_Access_Management.md) | Condition/set operators, missing keys/Null, context keys, principal/boundary exceptions, ExternalId và IMDSv2 |
| [GenAI/ML Security](AWS_Services/Security/GenAI_ML_Security_Governance.md) | VPC so với network isolation, KMS/roles, masking/anonymization, hai nghĩa salting và dữ liệu trong log/vector cache |

Các hiệu chỉnh đáng chú ý: danh sách pentest đã mở rộng hơn 8 nhóm; DDoS theo chính sách riêng; root S3 exception chỉ áp một số bucket-policy APIs; đổi trust policy không tự hủy STS sessions; xóa EC2 key pair không xóa `authorized_keys`; sửa user data không bảo đảm luôn chạy lại cloud-init. AWS Signer cho Lambda ZIP và container signing được phân biệt.

## Wave 3 — nội dung và file

Nguồn: [DVA](AWS_Resources/aws-certified-developer-associate-dva-c01_transcripts/), Sections 12, 17–18, 20–30; [CloudOps](AWS_Resources/aws-certified-cloudops-associate_transcripts/), Sections 03–07, 10–17, 20–23; [DOP](AWS_Resources/aws-certified-devops-engineer-professional-hands-on_transcripts/), Sections 03–07; bổ sung SAP monitoring/migration.

| File | Nội dung bổ sung |
|---|---|
| [Developer SDK/Serverless](AWS_Services/Development_and_Operations/Developer_SDK_Serverless_Dev.md) | Profiles/MFA/SigV4, retry budget/idempotency, SAM local/environments/CodeDeploy, CDK constructs/assertions và KMS SDK |
| [CloudOps](AWS_Services/Development_and_Operations/CloudOps_Operations_Automation.md) | SSH/EIC Endpoint, AMI/Image Builder, DHMC/hybrid/patch workflow, checksum/versioning, Live Tail/data protection, DNS email records, Redis, Tag Editor và simulator |
| [Deployment strategies](AWS_Services/Development_and_Operations/DevOps_Deployment_Strategies_Advanced.md) | CodeDeploy lifecycle/rollback, Beanstalk modes/hooks, AppConfig, ASG lifecycle/termination/warm pools và Application Auto Scaling |
| [CI/CD](AWS_Services/CI_CD_Developer_Tools.md) | CodeBuild/buildspec/cache/VPC/secrets, pipeline revisions/cross-account/cross-Region, custom actions, CodeArtifact upstream/domain và CodeCommit |
| [CloudFormation/SSM](AWS_Services/CloudFormation_Systems_Manager.md) | cfn-init/signal/hup, CreationPolicy/WaitCondition, custom resources, dynamic references, policies/retain/replace, capabilities, nested/StackSets, Guard/Hooks |
| [Deployment/Management services](AWS_Services/Other_Services_Deployment_Management.md) | Service Catalog product/portfolio/launch constraint và phân biệt các lớp quản trị |
| [Observability](AWS_Services/Development_and_Operations/Observability_XRay_OpenTelemetry_AppSignals.md) | Segment/subsegment, annotation/metadata, sampling/ADOT, Synthetics/RUM/SLO, EventBridge filtering/transformer và SNS redrive |
| [Resilience](AWS_Services/Development_and_Operations/Resilience_Testing_FIS_ResilienceHub.md) | Multi-AZ/blue-green/multi-Region hypotheses, FIS blast radius/stop và đo recovery |
| [Lambda](AWS_Services/Lambda_Serverless_Architecture.md) | Versions/alias/canary, retry ownership theo source, Destinations/DLQ và EFS cross-account prerequisites |
| [API Gateway/Step Functions](AWS_Services/APIGateway_Cognito_StepFunctions.md) | OpenAPI/VTL/stages/canary/CORS, callback token/Activity, timeout/heartbeat và Retry/Catch |
| [DynamoDB](AWS_Services/DynamoDB_NoSQL_Databases.md) | Conditional write, optimistic locking, counters/transactions, CLI filter/projection/capacity và pagination |
| [CloudWatch/CloudTrail](AWS_Services/CloudWatch_CloudTrail_Observability.md) | Metric filters/anomaly detection, OAM so với trail archive và delivery failure so với processing failure |

Đã hiệu chỉnh ghi chú SSM endpoints theo agent/Region: không mặc định bắt buộc có `ec2messages` ở mọi Region. Phân biệt CreationPolicy signaling với WaitCondition, secret rotation với CloudFormation update, rollback artifact với rollback dữ liệu.

## Wave 4 — nội dung và file

Nguồn: [SAP](AWS_Resources/aws-solutions-architect-professional_transcripts/), đặc biệt 008, 060, 090–091, 099, 142, 160–164, 172–179, 208; [SAA](AWS_Resources/aws-solution-architecture_transcripts/), 122–124, 226–229, 364–365; DOP 125/129/162/163 cho logging/ALB.

| File | Nội dung bổ sung |
|---|---|
| [Hybrid networking](AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) | IPAM scopes/pools, TGW association/propagation/peering/multicast, PrivateLink/Lattice và extreme rates |
| [Multi-account governance](AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) | Protocol matrix, policy families, Control Tower, CUR/categories và Clean Rooms analysis rules |
| [Migration strategy](AWS_Services/Enterprise_Architecture/Migration_Modernization_Strategy.md) | 7 Rs theo bằng chứng/dependency, DataSync/Gateway/Terminal, DMS monitoring và cutover |
| [DR/Migration](AWS_Services/Disaster_Recovery_Migration.md) | Chọn đường dữ liệu, rehearsal, CDC/validation, rollback sau khi target ghi dữ liệu |
| [ECS/Fargate](AWS_Services/ECS_Fargate_Containers.md) | Service Connect, ECS native deployment controller/strategies và phân tầng ECS/EKS logs |
| [ELB/ASG](AWS_Services/ELB_and_ASG_High_Availability.md) | ALB rules/weighted forwarding, dualstack/health và WhatsTheTime/MyClothes/MyWordPress |
| [Cost/architecture](AWS_Services/Cost_Optimization_Database_Migration.md) | MyTodoList/MyBlog, software distribution, blocking IP, HPC và TCO |

Clean Rooms được làm rõ theo analysis rule: list output có thể có row-level overlap; không dùng khẳng định tuyệt đối “không bao giờ trả dòng dữ liệu”. ECS native blue/green khác CodeDeploy controller.

## Wave 5 — nội dung và file

Nguồn: [DEA](AWS_Resources/aws-data-engineer_transcripts/), Sections 02, 04, 08–10, 12–13; trọng tâm 012, 065/078/079, 091–106, 139–150, 157–192, 206, 209–211, 269. Tài liệu đã có nhiều phần DEA nên bổ sung điều kiện, lỗi replay và bẫy ngữ nghĩa thay vì chép lại overview.

| File | Delta |
|---|---|
| [Data fundamentals](AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) | Grain/contracts, lineage/schema compatibility, DynamoDB+S3 consistency và password salt |
| [Glue/Lake Formation/Athena/Iceberg](AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) | Catalog sink snippet, schema owner, bookmarks/backfill, DQDL quality gates, cost và data access |
| [Governance](AWS_Services/Data_Engineering/Data_Governance_DataZone_UnifiedStudio.md) | Disallowed Regions, Allow/Deny/endpoint-vs-destination, entitlement/lineage và derived data |
| [EMR/Spark/MWAA](AWS_Services/Data_Engineering/EMR_Spark_MWAA_Orchestration.md) | Shuffle/skew, durable output/checkpoint, idempotent Airflow retry/backfill |
| [Streaming](AWS_Services/Data_Engineering/RealTime_Streaming_Kinesis_MSK_Flink.md) | Producer/consumer duplicates, checkpoint/sink boundaries, watermark/backpressure và KCL diagnosis |
| [Redshift](AWS_Services/Data_Engineering/Redshift_Data_Warehouse_DeepDive.md) | Replay/staging, informational constraints, WLM/skew, SQL security và snapshot Region/KMS |
| [OpenSearch/BI](AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md) | Shard stability, LAC grain/filter/RLS, SPICE freshness và numeric precision |
| [ML/RAG data](AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) | Dataset/model/chunk version, ACL invalidation, point-in-time features và derived artifacts |
| [Analytics](AWS_Services/Analytics_Big_Data_Services.md) | Ma trận tình huống DEA dẫn tới chuyên đề thực hành |

Sửa mô tả DQDL composite thành **COLUMN/ROW evaluation**, thay cách diễn giải chỉ bằng short-circuit. Sửa các câu quy mọi `ExpiredIteratorException` cho WCU; làm rõ FLOAT là số xấp xỉ. DEA 210 dùng salt mật mã; Spark join salting là ngữ cảnh khác. AIP 210 có tiêu đề nhắc key salting nhưng transcript lưu chỉ tập trung vào masking/anonymization.

## Điều hướng và kiểm chứng

[README](AWS_Services/README.md) có bảng đọc tiếp theo wave; [Knowledge Map](AWS_Services/_KNOWLEDGE_MAP.md) có ma trận tình huống và index cho các dịch vụ/khái niệm mới, kể cả chủ đề wave 1 đã có.

Chạy lại từ repo root:

```powershell
.\scratch\verify-transcript-enrichment.ps1
```

| Kiểm tra | Kết quả |
|---|---|
| File đích và ghi nguồn | 35/35 chuyên đề có mặt và có ghi nguồn khóa/bài |
| UTF-8 | 53/53 file đọc bằng decoder nghiêm ngặt |
| Liên kết Markdown nội bộ trong AWS_Services, ngoài code | **851 link hợp lệ, 0 link gãy**; kiểm tra đích tồn tại, không kiểm tra mọi fragment anchor |
| Code fences | **305 block** đóng/mở cân bằng |
| Mermaid | **193 block**, không phát hiện ngoặc lệch qua kiểm tra lexical; chưa render bằng Mermaid engine |
| JSON mới trong mục IAM/KMS | **2 block parse thành công**; đây là fragments, không phải policy hoàn chỉnh để deploy |
| Dollar/currency ở 35 phần ghi nguồn mới | Không phát hiện dollar lệch hoặc giá tiền chưa escape; chưa chạy KaTeX renderer |
| Keyword plan | **17/17** từ khóa có mặt; đây là độ phủ từ khóa, không phải phép chứng minh độ sâu kiến thức |
| Reference update | Không thay đổi; SHA-256 `BCAF54289AB0B14F7B58069E6FE2D07C9B2B353C680E0061C6AE0E0EB3C7E3CD` |
| Regression markers | Giữ SQS 1 MiB, Lambda async/EventBridge 1 MB, S3 50 TB, gp3 80.000 IOPS, Agents Classic, Quick/Kiro |
| Scoped git diff --check | Qua đối với 35 file đích và 2 file điều hướng |

Kết quả máy đọc: [verification JSON](scratch/transcript-enrichment-verification.json). Tổng kết kiểm tra: **0 errors, 0 warnings**. Nội dung snippet/lab được rà soát tĩnh; chưa chạy SAM/CDK/Glue/DQDL hoặc lời gọi AWS trên tài khoản thật. Các giới hạn/states giữ theo reference repo và đối chiếu AWS docs ở những điểm hiệu chỉnh, không phải một cuộc xác minh lại toàn bộ mốc 11/2026 của mọi file cũ.

## Hiệu chỉnh AWS Services theo kế hoạch sáu bước — tiến độ kiểm chứng

- Bước 1: Chỉnh IMDSv2, hibernation, EBS, IP của NLB, xác thực API Gateway, lifecycle ECR, SQS FIFO và tham chiếu câu TD-Set1 Q59 giữa ECS và SQS.
- Bước 2: Chỉnh quy tắc tham chiếu Security Group xuyên Region và tham số TLS theo engine RDS.
- Bước 3: Chỉnh tên quyền và cú pháp CLI của KMS, đồng thời sửa ví dụ JSON policy IAM.
- Bước 4: Chỉnh hàm CloudFormation Ref và thuật toán xác thực tệp log CloudTrail.
- Bước 5: Chỉnh ví dụ Comprehend và Redshift COPY, đồng thời sửa ví dụ JSON ApplyGuardrail.
- Bước 6: Hai trang điều hướng trỏ đến đủ 51 chuyên đề. Quét 53 tệp không phát hiện ký tự điều khiển ngoài CR/LF/TAB hoặc liên kết Markdown tương đối tới tệp .md không tồn tại. Cả 19 khối JSON dò được phân tích cú pháp thành công.

Các cổng kiểm chứng đầy đủ của sáu bước vẫn còn mở. Kết quả hiện tại chưa bao gồm kiểm tra anchor hoặc chạy trình phân tích Mermaid cho 193 khối. Hai nhóm heading trùng, các công thức LaTeX và các mục dịch vụ cũ còn lại cần được rà soát.
