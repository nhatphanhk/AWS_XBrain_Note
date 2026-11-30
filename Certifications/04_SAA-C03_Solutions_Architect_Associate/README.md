# 🎓 AWS Certified Solutions Architect – Associate (SAA-C03) — Exam Guide Map

> **Kiểm tra lần cuối:** 30/11/2026 theo [exam guide chính thức SAA-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) (bản sửa đổi **1.1 — 29/10/2026**) và [trang chứng chỉ](https://aws.amazon.com/certification/certified-solutions-architect-associate/).
> Cấp độ **Associate**: kiểm tra khả năng **thiết kế giải pháp** trên AWS theo **AWS Well-Architected Framework** — chọn kiến trúc đáp ứng yêu cầu hiện tại và tương lai, cân bằng bảo mật / độ tin cậy / hiệu năng / chi phí. Đề toàn câu tình huống "*Which solution will meet these requirements MOST cost-effectively / with the LEAST operational overhead?*".
> Repo đã có sẵn **27 Lesson Notes** của khóa SAA, **1,129 câu luyện tập** (18 bộ đề) và hệ thống **KEYWORD_QUICK_SELECT** — file này là **bản đồ** nối từng task statement của exam guide tới đúng tài liệu cần đọc.

---

## 1. Thông Tin Kỳ Thi

| Hạng mục | Giá trị | Nguồn |
|---|---|---|
| Mã đề | **SAA-C03** | Exam guide |
| Cấp độ | Associate | Trang chứng chỉ |
| Số câu | **65 câu** = **50 câu tính điểm** + **15 câu không tính điểm** (không được đánh dấu, không biết câu nào) | Exam guide |
| Thời gian | **130 phút** | Trang chứng chỉ (exam guide không ghi thời gian) |
| Thang điểm / điểm đậu | Scaled score **100–1,000**, đậu từ **720** | Exam guide |
| Mô hình chấm | **Compensatory** — chỉ cần đậu tổng, không cần đậu từng domain | Exam guide |
| Dạng câu hỏi | **Multiple choice** (1 đúng / 3 nhiễu) và **Multiple response** (≥ 2 đúng trong ≥ 5 lựa chọn) | Exam guide |
| Câu bỏ trống | Tính là sai, **không trừ điểm khi đoán** → luôn chọn đáp án | Exam guide |
| Lệ phí | **150 USD** (+ thuế/phí tỷ giá tùy quốc gia) | Trang chứng chỉ |
| Hình thức thi | Trung tâm Pearson VUE hoặc online proctored | Trang chứng chỉ |
| Đối tượng | Khuyến nghị **≥ 1 năm** kinh nghiệm hands-on thiết kế giải pháp cloud dùng dịch vụ AWS | Exam guide |
| Hiệu lực | **3 năm** | Trang chứng chỉ |
| Phiên bản exam guide | **1.0** (28/08/2026) → **1.1** (29/10/2026): gỡ Amazon Elastic Transcoder khỏi in-scope; gỡ DeepComposer, DevOps Guru, Elastic Inference, Managed Blockchain, Sumerian khỏi danh sách out-of-scope | Trang revisions của exam guide |

> ⚠️ Exam guide **không** nêu thời gian thi và lệ phí — 2 giá trị này lấy từ trang chứng chỉ AWS và có thể thay đổi; kiểm tra lại khi đăng ký.
> 💡 Thí sinh thi bằng tiếng Anh mà tiếng Anh không phải ngôn ngữ mẹ đẻ có thể xin accommodation **ESL +30 phút** trong tài khoản AWS Certification **trước khi đặt lịch**.

---

## 2. Domain & Trọng Số

| Domain | Tên | Trọng số | ≈ Số câu tính điểm (/50) |
|:-:|---|:-:|:-:|
| 1 | Design Secure Architectures | **30%** | ~15 |
| 2 | Design Resilient Architectures | **26%** | ~13 |
| 3 | Design High-Performing Architectures | **24%** | ~12 |
| 4 | Design Cost-Optimized Architectures | **20%** | ~10 |
| | **Tổng** | **100%** | 50 |

```mermaid
pie showData
    title SAA-C03 — Trọng số domain (% scored content)
    "D1 Design Secure Architectures" : 30
    "D2 Design Resilient Architectures" : 26
    "D3 Design High-Performing Architectures" : 24
    "D4 Design Cost-Optimized Architectures" : 20
```

> 💡 **Domain 1 chiếm 30%** — nặng nhất: IAM đa account, VPC security, KMS/encryption. Nhưng trên thực tế **một câu thường chạm nhiều domain** (vd "HA + rẻ nhất"), nên phản xạ quan trọng nhất là đọc **ràng buộc cuối câu** (*MOST cost-effective*, *LEAST operational overhead*, *MOST secure*, *highly available*).

---

## 3. Task Statements Chi Tiết → Tài Liệu Trong Repo

> Cột **Độ phủ** được đánh giá bằng cách grep tên dịch vụ/khái niệm của task trong `AWS_Services/`, `Lesson_Notes/`, `KEYWORD_QUICK_SELECT/` và 1,129 câu luyện tập (30/11/2026): 🟢 **Đủ** = có file chuyên đề + lesson note + câu luyện tập; 🟡 **Mỏng** = một số kỹ năng trong task chỉ được nhắc vài dòng; 🔴 **Thiếu** = gần như không có. Chi tiết từng lỗ hổng ở [mục 5](#5-lỗ-hổng-cần-bổ-sung).
> Ký hiệu `L05` = Lesson Note chương 05 của khóa SAA.

### Domain 1: Design Secure Architectures (30%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học | Độ phủ |
|---|---|---|:-:|
| **1.1** Design secure access to AWS resources | Kiểm soát truy cập **đa account** (AWS Organizations, **SCP**, **Control Tower**); **federation** (IAM Identity Center, SAML, AD qua Directory Service/AD Connector) và khi nào federate directory với IAM role; **least privilege**; bảo vệ **root user** + **MFA**; user/group/role/policy; **STS AssumeRole**, role switching, **cross-account role**; **resource-based policy** (bucket policy, Lambda/SNS resource policy); global infrastructure; shared responsibility model. | [IAM_Identity_and_Access_Management](../../AWS_Services/IAM_Identity_and_Access_Management.md) · [Multi_Account_Governance_ControlTower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) · [L04 IAM & CLI](../../Lesson_Notes/04_IAM_and_AWS_CLI.md) · [L25 IAM Advanced](../../Lesson_Notes/25_Identity_and_Access_Management_Advanced.md) · [L03 Getting Started](../../Lesson_Notes/03_Getting_Started_with_AWS.md) · [05_SECURITY](../../KEYWORD_QUICK_SELECT/05_SECURITY.md) · [Lab 01 IAM](../../Hands_On/01_IAM.md) | 🟢 Đủ |
| **1.2** Design secure workloads and applications | Bảo mật cấu hình & credential của app (**Secrets Manager**, SSM Parameter Store); **service endpoints** (VPC endpoint); port/protocol/traffic; thành phần bảo mật VPC: **Security Group** (stateful) vs **NACL** (stateless), route table, **NAT Gateway**; phân tầng **public/private subnet**; **Cognito** (xác thực người dùng app), **GuardDuty**, **Macie**; chống mối đe dọa ngoài: **Shield** (DDoS), **WAF** (SQL injection/XSS); bảo mật kết nối ra ngoài (**Site-to-Site VPN**, **Direct Connect**). | [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Network_Security_WAF_Shield_Firewall](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md) · [Security_Detection_Response_Services](../../AWS_Services/Security/Security_Detection_Response_Services.md) · [Data_Protection_Secrets_Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) · [APIGateway_Cognito_StepFunctions](../../AWS_Services/APIGateway_Cognito_StepFunctions.md) · [Hybrid_Advanced_Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) · [L27 VPC](../../Lesson_Notes/27_Networking_VPC_Comprehensive.md) · [L26 Security & KMS](../../Lesson_Notes/26_AWS_Security_Encryption_KMS.md) · [L19-20 Serverless](../../Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md) · [Lab 03 VPC](../../Hands_On/03_VPC.md) | 🟢 Đủ |
| **1.3** Determine appropriate data security controls | Quản trị & truy cập dữ liệu; phục hồi dữ liệu; **retention** & phân loại dữ liệu; mã hóa **at rest** (**KMS**: AWS managed vs customer managed key, CloudHSM/custom key store) và **in transit** (**ACM**/TLS); **key policy**; **key rotation** & gia hạn certificate; backup & replication (**AWS Backup**, Vault Lock, S3 Replication); chính sách lifecycle/bảo vệ dữ liệu (**S3 Object Lock**, versioning, MFA Delete); căn chỉnh theo yêu cầu compliance. | [KMS_Security_Encryption](../../AWS_Services/KMS_Security_Encryption.md) · [Data_Protection_Secrets_Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) · [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) · [L26 Security & KMS](../../Lesson_Notes/26_AWS_Security_Encryption_KMS.md) · [L12-14 Amazon S3](../../Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md) · [L28 DR & Migration](../../Lesson_Notes/28_Disaster_Recovery_and_Migrations.md) · [Lab 02 S3](../../Hands_On/02_S3.md) | 🟢 Đủ |

### Domain 2: Design Resilient Architectures (26%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học | Độ phủ |
|---|---|---|:-:|
| **2.1** Design scalable and loosely coupled architectures | Tạo API (**API Gateway**, REST); managed services (**Transfer Family**, **SQS**, Secrets Manager); **caching**; microservice **stateless vs stateful**; **event-driven** (EventBridge, SNS, S3 events); scale **ngang vs dọc**; CDN edge; container hóa (**ECS/EKS**); **ALB**; kiến trúc **multi-tier**; **queue & pub/sub** (SQS, SNS fan-out); serverless (**Lambda**, **Fargate**); loại storage (object/file/block); **read replica**; **Step Functions**. Kỹ năng: chọn container vs serverless; chọn dịch vụ purpose-built. | [SQS_SNS_EventBridge_Decoupling](../../AWS_Services/SQS_SNS_EventBridge_Decoupling.md) · [APIGateway_Cognito_StepFunctions](../../AWS_Services/APIGateway_Cognito_StepFunctions.md) · [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) · [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [FSx_StorageGateway_HybridStorage](../../AWS_Services/FSx_StorageGateway_HybridStorage.md) · [L17 SQS/SNS/Kinesis](../../Lesson_Notes/17_Decoupling_SQS_SNS_Kinesis.md) · [L18 Containers](../../Lesson_Notes/18_Containers_ECS_Fargate_EKS.md) · [L19-20 Serverless](../../Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md) · [L11 Classic Architectures](../../Lesson_Notes/11_Classic_Solutions_Architecture.md) · [L29 More Architectures](../../Lesson_Notes/29_More_Solution_Architectures.md) · [14_SERVERLESS_PATTERNS](../../KEYWORD_QUICK_SELECT/14_SERVERLESS_PATTERNS.md) · [Lab 04 SQS](../../Hands_On/04_SQS.md) | 🟢 Đủ |
| **2.2** Design highly available and/or fault-tolerant architectures | Global infrastructure (**AZ, Region, Route 53** routing/health check); managed AI service (Comprehend, Polly) như ví dụ "purpose-built"; route table; **chiến lược DR**: backup & restore, **pilot light**, **warm standby**, **active-active**, **RPO/RTO**; distributed design patterns; **failover**; **immutable infrastructure**; **ALB**; **RDS Proxy**; **service quotas & throttling** (đặc biệt ở Region standby); độ bền & replication storage; **X-Ray**. Kỹ năng: loại bỏ **single point of failure**, Multi-AZ/Multi-Region, chọn chiến lược DR, cải thiện độ tin cậy app legacy. | [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) · [Route53_DNS](../../AWS_Services/Route53_DNS.md) · [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [CloudWatch_CloudTrail_Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) · [AWS_Well_Architected_Framework](../../AWS_Services/AWS_Well_Architected_Framework.md) · [L08 HA & Scalability](../../Lesson_Notes/08_High_Availability_and_Scalability.md) · [L09 RDS/Aurora/ElastiCache](../../Lesson_Notes/09_RDS_Aurora_ElastiCache.md) · [L10 Route 53](../../Lesson_Notes/10_Route_53.md) · [L28 DR & Migration](../../Lesson_Notes/28_Disaster_Recovery_and_Migrations.md) · [L31 Whitepapers](../../Lesson_Notes/31_WhitePapers_and_Architectures.md) · [08_MIGRATION_DR](../../KEYWORD_QUICK_SELECT/08_MIGRATION_DR.md) | 🟢 Đủ |

### Domain 3: Design High-Performing Architectures (24%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học | Độ phủ |
|---|---|---|:-:|
| **3.1** Determine high-performing and/or scalable storage solutions | **Hybrid storage** (Storage Gateway: File/Volume/Tape); **S3** (multipart, Transfer Acceleration, prefix performance), **EFS** (performance/throughput mode), **EBS** (gp3/io2/st1/sc1, IOPS vs throughput), **instance store**, **FSx** (Windows/Lustre/ONTAP/OpenZFS); chọn storage theo yêu cầu hiệu năng và khả năng scale trong tương lai. | [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [EBS_EFS_Storage](../../AWS_Services/EBS_EFS_Storage.md) · [FSx_StorageGateway_HybridStorage](../../AWS_Services/FSx_StorageGateway_HybridStorage.md) · [L07 EC2 Instance Storage](../../Lesson_Notes/07_EC2_Instance_Storage.md) · [L12-14 Amazon S3](../../Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md) · [L16 Storage Extras](../../Lesson_Notes/16_AWS_Storage_Extras.md) · [02_STORAGE](../../KEYWORD_QUICK_SELECT/02_STORAGE.md) | 🟢 Đủ |
| **3.2** Design high-performing and elastic compute solutions | Compute: **AWS Batch**, **EMR**, **Fargate**; distributed computing & edge; queue/pub-sub để **scale độc lập**; **EC2 Auto Scaling** (target tracking, step, scheduled, predictive) & **AWS Auto Scaling**; serverless (Lambda, Fargate); **ECS/EKS**. Kỹ năng: chọn metric/điều kiện scale; chọn **instance family/type** (C/M/R/I/P/G…, placement group); chọn **Lambda memory** (CPU tăng theo memory). | [EC2_Elastic_Compute_Cloud](../../AWS_Services/EC2_Elastic_Compute_Cloud.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) · [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) · [EMR_Spark_MWAA_Orchestration](../../AWS_Services/Data_Engineering/EMR_Spark_MWAA_Orchestration.md) · [L05 EC2 Fundamentals](../../Lesson_Notes/05_EC2_Fundamentals.md) · [L06 EC2 SAA](../../Lesson_Notes/06_EC2_Solutions_Architect_Associate.md) · [L08 HA & Scalability](../../Lesson_Notes/08_High_Availability_and_Scalability.md) · [L18 Containers](../../Lesson_Notes/18_Containers_ECS_Fargate_EKS.md) · [L19-20 Serverless](../../Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md) · [01_COMPUTE](../../KEYWORD_QUICK_SELECT/01_COMPUTE.md) | 🟢 Đủ |
| **3.3** Determine high-performing database solutions | Caching (**ElastiCache**, **DAX**); access pattern (read-heavy/write-heavy); capacity planning (**IOPS**, instance type, DynamoDB RCU/WCU, on-demand vs provisioned); connection & **proxy** (RDS Proxy); engine cho migration **homogeneous vs heterogeneous** (DMS ± SCT); **read replica**; loại DB: serverless, relational, non-relational, in-memory. Kỹ năng: cấu hình read replica; chọn engine (MySQL vs PostgreSQL…), chọn **Aurora vs DynamoDB**; tích hợp cache. | [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) · [DynamoDB_NoSQL_Databases](../../AWS_Services/DynamoDB_NoSQL_Databases.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [L09 RDS/Aurora/ElastiCache](../../Lesson_Notes/09_RDS_Aurora_ElastiCache.md) · [L19-20 Serverless](../../Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md) · [L21 Databases](../../Lesson_Notes/21_Databases_in_AWS.md) · [03_DATABASE](../../KEYWORD_QUICK_SELECT/03_DATABASE.md) · [Lab 05 DynamoDB](../../Hands_On/05_DynamoDB.md) | 🟢 Đủ |
| **3.4** Determine high-performing and/or scalable network architectures | Edge services (**CloudFront**, **Global Accelerator**); thiết kế mạng (subnet tier, routing, IP addressing/CIDR); **ALB** (và NLB khi cần IP tĩnh/TCP-UDP); kết nối (**VPN**, **Direct Connect**, **PrivateLink**, Transit Gateway). Kỹ năng: topology global/hybrid/multi-tier; cấu hình mạng scale được; đặt tài nguyên đúng chỗ; chiến lược load balancing. | [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Hybrid_Advanced_Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) · [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [Route53_DNS](../../AWS_Services/Route53_DNS.md) · [L15 CloudFront & GA](../../Lesson_Notes/15_CloudFront_Global_Accelerator.md) · [L27 VPC](../../Lesson_Notes/27_Networking_VPC_Comprehensive.md) · [L08 HA & Scalability](../../Lesson_Notes/08_High_Availability_and_Scalability.md) · [04_NETWORK](../../KEYWORD_QUICK_SELECT/04_NETWORK.md) | 🟢 Đủ |
| **3.5** Determine high-performing data ingestion and transformation solutions | Analytics & visualization (**Athena**, **Lake Formation**, **Amazon Quick** — tên cũ QuickSight); tần suất ingest; dịch vụ transfer (**DataSync**, **Storage Gateway**); transformation (**Glue**); ingest an toàn; kích thước & tốc độ dữ liệu; streaming (**Kinesis** Data Streams/Firehose). Kỹ năng: xây & bảo mật **data lake**; kiến trúc streaming; xử lý bằng **EMR**; chuyển định dạng (**.csv → .parquet**). | [Analytics_Big_Data_Services](../../AWS_Services/Analytics_Big_Data_Services.md) · [Glue_LakeFormation_Athena_Iceberg](../../AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) · [RealTime_Streaming_Kinesis_MSK_Flink](../../AWS_Services/Data_Engineering/RealTime_Streaming_Kinesis_MSK_Flink.md) · [OpenSearch_QuickSight_BI_Analytics](../../AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md) · [Data_Engineering_Fundamentals](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) · [L22 Data & Analytics](../../Lesson_Notes/22_Data_and_Analytics.md) · [L17 SQS/SNS/Kinesis](../../Lesson_Notes/17_Decoupling_SQS_SNS_Kinesis.md) · [L16 Storage Extras](../../Lesson_Notes/16_AWS_Storage_Extras.md) · [07_ANALYTICS](../../KEYWORD_QUICK_SELECT/07_ANALYTICS.md) · [Lab 07 Athena Parquet](../../Hands_On/07_Athena_Parquet.md) | 🟢 Đủ |

### Domain 4: Design Cost-Optimized Architectures (20%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học | Độ phủ |
|---|---|---|:-:|
| **4.1** Design cost-optimized storage solutions | **Requester Pays**; tag & multi-account billing; công cụ chi phí (**Cost Explorer, Budgets, CUR**); chiến lược backup; **HDD vs SSD** (st1/sc1 vs gp3/io2); **S3 lifecycle**, **storage tiering** (Standard → IA → Glacier IR/Flexible/Deep Archive, Intelligent-Tiering); hybrid (DataSync, Transfer Family, Storage Gateway). Kỹ năng: batch upload vs từng object; chọn dung lượng đúng; phương thức transfer rẻ nhất (mạng vs Snow); khi nào cần storage auto scaling; backup & archival; chọn tier & lifecycle. | [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [EBS_EFS_Storage](../../AWS_Services/EBS_EFS_Storage.md) · [FSx_StorageGateway_HybridStorage](../../AWS_Services/FSx_StorageGateway_HybridStorage.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [L12-14 Amazon S3](../../Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md) · [L16 Storage Extras](../../Lesson_Notes/16_AWS_Storage_Extras.md) · [09_COST](../../KEYWORD_QUICK_SELECT/09_COST.md) · [02_STORAGE](../../KEYWORD_QUICK_SELECT/02_STORAGE.md) | 🟢 Đủ |
| **4.2** Design cost-optimized compute solutions | Purchasing options (**On-Demand, Spot, Reserved Instances, Savings Plans**); edge processing; hybrid compute (**Outposts**); instance type/family; tối ưu utilization (container, serverless, microservices); scaling (Auto Scaling, **hibernation**). Kỹ năng: chọn **ALB / NLB / GWLB**; scale ngang vs dọc; **Lambda vs EC2 vs Fargate** theo chi phí; mức availability theo loại workload (prod vs dev/test); rightsizing (Compute Optimizer). | [EC2_Elastic_Compute_Cloud](../../AWS_Services/EC2_Elastic_Compute_Cloud.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) · [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) · [L05 EC2 Fundamentals](../../Lesson_Notes/05_EC2_Fundamentals.md) · [L06 EC2 SAA](../../Lesson_Notes/06_EC2_Solutions_Architect_Associate.md) · [L08 HA & Scalability](../../Lesson_Notes/08_High_Availability_and_Scalability.md) · [09_COST](../../KEYWORD_QUICK_SELECT/09_COST.md) · [01_COMPUTE](../../KEYWORD_QUICK_SELECT/01_COMPUTE.md) | 🟢 Đủ |
| **4.3** Design cost-optimized database solutions | Cost tools; caching để giảm tải DB; **retention policy** & tần suất snapshot; capacity planning; connection/proxy; migration engine; read replica; loại DB (relational vs non-relational, **Aurora**, **DynamoDB**). Kỹ năng: chọn engine; dịch vụ rẻ (DynamoDB on-demand vs provisioned, **Aurora Serverless v2**, Redshift Serverless); DB **time series** (Timestream) & **columnar** (Redshift); migrate schema + data (SCT + DMS). | [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) · [DynamoDB_NoSQL_Databases](../../AWS_Services/DynamoDB_NoSQL_Databases.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [Redshift_Data_Warehouse_DeepDive](../../AWS_Services/Data_Engineering/Redshift_Data_Warehouse_DeepDive.md) · [L09 RDS/Aurora/ElastiCache](../../Lesson_Notes/09_RDS_Aurora_ElastiCache.md) · [L21 Databases](../../Lesson_Notes/21_Databases_in_AWS.md) · [L28 DR & Migration](../../Lesson_Notes/28_Disaster_Recovery_and_Migrations.md) · [03_DATABASE](../../KEYWORD_QUICK_SELECT/03_DATABASE.md) | 🟢 Đủ |
| **4.4** Design cost-optimized network architectures | Cost tools; load balancing; **NAT instance vs NAT Gateway** (chi phí), topology NAT **1 dùng chung vs 1/AZ**; đường truyền riêng vs VPN (**Direct Connect vs Site-to-Site VPN vs internet**); routing/topology/peering (**Transit Gateway vs VPC peering**); DNS. Kỹ năng: route giảm phí data transfer (**gateway VPC endpoint**, Global Accelerator); CDN & edge caching; review mạng của workload; chiến lược **throttling**; phân bổ **bandwidth**. | [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Hybrid_Advanced_Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) · [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [L27 VPC](../../Lesson_Notes/27_Networking_VPC_Comprehensive.md) · [L15 CloudFront & GA](../../Lesson_Notes/15_CloudFront_Global_Accelerator.md) · [04_NETWORK](../../KEYWORD_QUICK_SELECT/04_NETWORK.md) · [09_COST](../../KEYWORD_QUICK_SELECT/09_COST.md) | 🟡 Mỏng |

> 📌 Tài liệu chung cho mọi task: [_KNOWLEDGE_MAP.md](../../AWS_Services/_KNOWLEDGE_MAP.md) (ánh xạ kịch bản đề → file chuyên đề) · [AWS_Well_Architected_Framework](../../AWS_Services/AWS_Well_Architected_Framework.md) (khung tư duy của cả 4 domain) · [EXAM_VOCABULARY.md](../../EXAM_VOCABULARY.md) · [EXAM_VOCABULARY_INDEX.md](../../Practices_Test/EXAM_VOCABULARY_INDEX.md).

---

## 4. Dịch Vụ In-Scope / Out-of-Scope (exam guide v1.1)

| Nhóm | Dịch vụ in-scope |
|---|---|
| Analytics | Athena, Data Exchange, Data Pipeline, EMR, Glue, Kinesis, Lake Formation, MSK, OpenSearch Service, **Amazon Quick**, Redshift |
| Application Integration | AppFlow, EventBridge, Amazon MQ, SNS, SQS, Step Functions |
| Cost Management | Budgets, Cost and Usage Report, Cost Explorer, Savings Plans |
| Compute | AWS Batch, EC2, EC2 Auto Scaling, Elastic Beanstalk, Outposts, Serverless Application Repository, VMware Cloud on AWS, Wavelength |
| Containers | ECR, ECS, ECS Anywhere, EKS, EKS Anywhere, EKS Distro |
| Database | Aurora, Aurora Serverless, DocumentDB, DynamoDB, ElastiCache, Keyspaces, Neptune, RDS, Redshift |
| Developer Tools | X-Ray |
| Front-End Web & Mobile | Amplify, API Gateway, Device Farm |
| Machine Learning | Comprehend, Lex, Polly, Rekognition, **SageMaker AI**, Textract, Transcribe, Translate |
| Management & Governance | Auto Scaling, CLI, CloudFormation, CloudTrail, CloudWatch, Compute Optimizer, Config, Control Tower, Health Dashboard, License Manager, Managed Grafana, Managed Service for Prometheus, Management Console, Organizations, Proton, Service Catalog, Systems Manager, Well-Architected Tool |
| Media | Kinesis Video Streams |
| Migration & Transfer | Application Discovery Service, Application Migration Service, DataSync, DMS, Snow Family, Transfer Family |
| Networking & Content Delivery | Client VPN, CloudFront, Direct Connect, ELB, Global Accelerator, PrivateLink, Route 53, Site-to-Site VPN, Transit Gateway, VPC |
| Security, Identity & Compliance | Artifact, ACM, CloudHSM, Cognito, Detective, Directory Service, Firewall Manager, GuardDuty, IAM, IAM Identity Center, Inspector, KMS, Macie, Network Firewall, RAM, Secrets Manager, Security Hub, Shield, WAF |
| Serverless | Fargate, Lambda |
| Storage | AWS Backup, EBS, EFS, FSx (mọi loại), S3, S3 Glacier, Storage Gateway |

**Out-of-scope** (đáng nhớ vì hay xuất hiện làm **đáp án nhiễu**): **Lightsail**, **CodeDeploy / CodeBuild / CodeCommit / CodeArtifact**, **CDK**, CloudShell, Fault Injection Service, **toàn bộ IoT**, Amazon MWAA, RDS on VMware, Location Service, Personalize, HealthLake, Inferentia, Deep Learning AMIs/Containers, Elemental Media*, IVS, **Migration Evaluator**, Cloud Map, Braket, Ground Station.

> ⚠️ Khác CLF-C02: ở SAA-C03 **Wavelength**, **Network Firewall**, **Transfer Family**, **FSx for Lustre** là **in-scope**; còn **Lightsail** và **CodeDeploy** là **out-of-scope**.

---

## 5. Lỗ Hổng Cần Bổ Sung

Kết quả grep (30/11/2026) trong `AWS_Services/` + `Lesson_Notes/` + `KEYWORD_QUICK_SELECT/` (số dòng nhắc tới) và trong 1,129 câu luyện tập (số câu có nhắc):

| # | Dịch vụ / kỹ năng (task) | Dòng tài liệu | Câu luyện tập | Đánh giá | Gợi ý bổ sung vào |
|:-:|---|:-:|:-:|:-:|---|
| 1 | **AWS Serverless Application Repository** (in-scope, Compute) | 0 | 0 | 🔴 Thiếu | [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) |
| 2 | **AWS Proton** (in-scope, Management) | 1 (chỉ trong `15_SERVICE_UPDATES`) | 0 | 🔴 Thiếu | [Other_Services_Deployment_Management](../../AWS_Services/Other_Services_Deployment_Management.md) |
| 3 | **EKS Distro** (in-scope, Containers) | 1 | 0 | 🔴 Thiếu | [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) |
| 4 | **Client VPN** (1.2 / 3.4) — không có trong `VPC_Networking.md` lẫn Lesson Notes | 5 | 0 | 🟡 Mỏng | [Hybrid_Advanced_Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) |
| 5 | **NAT instance vs NAT Gateway (chi phí)** + **topology NAT 1 dùng chung vs 1/AZ** (4.4) | ~11 + vài dòng | 7 | 🟡 Mỏng | [VPC_Networking](../../AWS_Services/VPC_Networking.md) — thêm bảng so sánh chi phí/HA |
| 6 | **Throttling strategy & bandwidth allocation** cho mạng (4.4) | rải rác | — | 🟡 Mỏng | [VPC_Networking](../../AWS_Services/VPC_Networking.md) / [APIGateway_Cognito_StepFunctions](../../AWS_Services/APIGateway_Cognito_StepFunctions.md) |
| 7 | **Service quotas & throttling ở Region standby** (2.2) | rải rác (Service Quotas ~5 dòng trong CloudWatch file) | 6 | 🟡 Mỏng | [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) |
| 8 | **Immutable infrastructure** (2.2) | 18, không có mục riêng | 2 | 🟡 Mỏng | [Other_Services_Deployment_Management](../../AWS_Services/Other_Services_Deployment_Management.md) |
| 9 | **S3 Requester Pays** (4.1) | 6 (không có trong Lesson Notes) | 1 | 🟡 Mỏng | [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) |
| 10 | **Pilot light / warm standby** — tài liệu đủ (21–30 dòng) nhưng **ít câu luyện tập** | 21–30 | 1 | 🟡 Mỏng (phần luyện tập) | Ôn bằng [08_MIGRATION_DR](../../KEYWORD_QUICK_SELECT/08_MIGRATION_DR.md) + [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md) (TRAP 27) |
| 11 | **ECS Anywhere / EKS Anywhere** (in-scope) | 4 / 15 | 1 / 1 | 🟡 Mỏng | [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) |
| 12 | **Device Farm**, **Kinesis Video Streams** — chỉ có trong KEYWORD_QUICK_SELECT | 7 / 13 | 0 / 1 | 🟡 Mỏng | [Other_Services_Deployment_Management](../../AWS_Services/Other_Services_Deployment_Management.md) |
| 13 | **AWS Health Dashboard**, **Well-Architected Tool** | 12 / 29 | 0 / 0 | 🟡 Mỏng (phần luyện tập) | [CloudWatch_CloudTrail_Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) |
| 14 | **Data Pipeline** (in-scope, Analytics) | 5 | 1 | 🟡 Mỏng | [Analytics_Big_Data_Services](../../AWS_Services/Analytics_Big_Data_Services.md) |
| 15 | **Lesson Notes thiếu**: Lake Formation, X-Ray, Requester Pays (0 dòng); ACM chỉ 1 dòng; Budgets/Cost Explorer 2–3 dòng | — | — | 🟡 Mỏng (chỉ ở Lesson Notes) | Đã có trong `AWS_Services/` — học từ file chuyên đề thay vì lesson note |
| 16 | **Keyspaces, Polly, Timestream** — tài liệu có, nhưng **0 câu luyện tập** | 29–35 | 0 | 🟡 Mỏng (phần luyện tập) | Ôn bằng [03_DATABASE](../../KEYWORD_QUICK_SELECT/03_DATABASE.md), [07_ANALYTICS](../../KEYWORD_QUICK_SELECT/07_ANALYTICS.md) |

> Các mảng còn lại của exam guide (IAM/SCP/Identity Center, VPC security, KMS, SQS/SNS/EventBridge, Multi-AZ/Read Replica/Aurora Global, EBS/EFS/FSx/S3, Auto Scaling, CloudFront/Global Accelerator/Direct Connect/Transit Gateway, Kinesis/Glue/Athena, Spot/RI/Savings Plans, S3 lifecycle) đều có **file chuyên đề + lesson note + ≥ 5 câu luyện tập**.

---

## 6. Lộ Trình Học Gợi Ý (6 tuần, ~1.5–2 giờ/ngày)

| Tuần | Domain trọng tâm | Lesson Notes (theo thứ tự) | Đọc sâu | Luyện đề (xem [Practice_Questions.md](./Practice_Questions.md)) |
|:-:|---|---|---|---|
| **1** | Nền tảng + D1 (IAM) + compute | [L03 Getting Started](../../Lesson_Notes/03_Getting_Started_with_AWS.md) → [L04 IAM & CLI](../../Lesson_Notes/04_IAM_and_AWS_CLI.md) → [L05 EC2 Fundamentals](../../Lesson_Notes/05_EC2_Fundamentals.md) → [L06 EC2 SAA](../../Lesson_Notes/06_EC2_Solutions_Architect_Associate.md) → [L07 EC2 Instance Storage](../../Lesson_Notes/07_EC2_Instance_Storage.md) | [IAM_Identity_and_Access_Management](../../AWS_Services/IAM_Identity_and_Access_Management.md) · [EC2_Elastic_Compute_Cloud](../../AWS_Services/EC2_Elastic_Compute_Cloud.md) · [EBS_EFS_Storage](../../AWS_Services/EBS_EFS_Storage.md) | Làm thử **Dojo Set 1** (chế độ review, không bấm giờ) để biết điểm xuất phát |
| **2** | D2 + D3 (HA, DB, DNS, storage) | [L08 HA & Scalability](../../Lesson_Notes/08_High_Availability_and_Scalability.md) → [L09 RDS/Aurora/ElastiCache](../../Lesson_Notes/09_RDS_Aurora_ElastiCache.md) → [L10 Route 53](../../Lesson_Notes/10_Route_53.md) → [L11 Classic Architectures](../../Lesson_Notes/11_Classic_Solutions_Architecture.md) → [L12-14 Amazon S3](../../Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md) | [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) · [Route53_DNS](../../AWS_Services/Route53_DNS.md) · [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) | Dojo Set 2, Set 3 |
| **3** | D2 + D3 (edge, hybrid storage, decoupling, container, serverless) | [L15 CloudFront & GA](../../Lesson_Notes/15_CloudFront_Global_Accelerator.md) → [L16 Storage Extras](../../Lesson_Notes/16_AWS_Storage_Extras.md) → [L17 SQS/SNS/Kinesis](../../Lesson_Notes/17_Decoupling_SQS_SNS_Kinesis.md) → [L18 Containers](../../Lesson_Notes/18_Containers_ECS_Fargate_EKS.md) → [L19-20 Serverless](../../Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md) | [SQS_SNS_EventBridge_Decoupling](../../AWS_Services/SQS_SNS_EventBridge_Decoupling.md) · [FSx_StorageGateway_HybridStorage](../../AWS_Services/FSx_StorageGateway_HybridStorage.md) · [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) · [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) · [DynamoDB_NoSQL_Databases](../../AWS_Services/DynamoDB_NoSQL_Databases.md) | Dojo Set 4, Set 5 |
| **4** | D3 (DB chọn loại, analytics, ML) + D1 (security) | [L21 Databases](../../Lesson_Notes/21_Databases_in_AWS.md) → [L22 Data & Analytics](../../Lesson_Notes/22_Data_and_Analytics.md) → [L23 Machine Learning](../../Lesson_Notes/23_Machine_Learning.md) → [L24 Monitoring](../../Lesson_Notes/24_AWS_Monitoring_CloudWatch_CloudTrail_Config.md) → [L25 IAM Advanced](../../Lesson_Notes/25_Identity_and_Access_Management_Advanced.md) → [L26 Security & KMS](../../Lesson_Notes/26_AWS_Security_Encryption_KMS.md) | [Analytics_Big_Data_Services](../../AWS_Services/Analytics_Big_Data_Services.md) · [KMS_Security_Encryption](../../AWS_Services/KMS_Security_Encryption.md) · [Network_Security_WAF_Shield_Firewall](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md) · [Multi_Account_Governance_ControlTower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) | Dojo Set 6 + Bonus Set 8; Cloud Mentor PT1–PT2 |
| **5** | D1 + D4 (VPC, DR, chi phí) | [L27 VPC](../../Lesson_Notes/27_Networking_VPC_Comprehensive.md) → [L28 DR & Migration](../../Lesson_Notes/28_Disaster_Recovery_and_Migrations.md) → [L29 More Architectures](../../Lesson_Notes/29_More_Solution_Architectures.md) → [L30 Other Services](../../Lesson_Notes/30_Other_Services_CloudFormation_SSM.md) → [L31 Whitepapers](../../Lesson_Notes/31_WhitePapers_and_Architectures.md) | [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [Hybrid_Advanced_Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) | Cloud Mentor PT3–PT6 (bấm giờ 130 phút) |
| **6** | Tổng ôn + thi thử | [L32 Preparing for the Exam](../../Lesson_Notes/32_Preparing_for_the_Exam.md) | [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md) · [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md) · [15_SERVICE_UPDATES_2024_2026](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md) · [EXAM_VOCABULARY_INDEX.md](../../Practices_Test/EXAM_VOCABULARY_INDEX.md) | Udemy PT1–PT4, PT6 (bấm giờ, mục tiêu ≥ 80%); làm lại câu sai |

> Lab thực hành bổ trợ: [01 IAM](../../Hands_On/01_IAM.md) · [02 S3](../../Hands_On/02_S3.md) · [03 VPC](../../Hands_On/03_VPC.md) · [04 SQS](../../Hands_On/04_SQS.md) · [05 DynamoDB](../../Hands_On/05_DynamoDB.md) · [06 Athena Quality](../../Hands_On/06_Athena_Quality.md) · [07 Athena Parquet](../../Hands_On/07_Athena_Parquet.md) — xem [Hands_On/README.md](../../Hands_On/README.md).

---

## 7. Chiến Thuật Làm Bài & Bẫy Thường Gặp

### 7.1 Chiến thuật
1. **~2 phút/câu** (130 phút / 65 câu). Câu SAA dài 4–8 dòng: đọc **câu hỏi cuối** trước, gạch chân ràng buộc (*cost-effective*, *operational overhead*, *highly available*, *real-time*, *without code changes*).
2. **Không bỏ trống** — không trừ điểm khi đoán.
3. Loại 2 đáp án sai hiển nhiên (dịch vụ không tồn tại tính năng đó, out-of-scope, vi phạm ràng buộc), rồi so 2 đáp án còn lại theo **ràng buộc chính**.
4. "**LEAST operational overhead**" → managed/serverless; "**MOST cost-effective**" → đúng yêu cầu với chi phí thấp nhất, không phải rẻ nhất tuyệt đối mà mất HA.
5. 15 câu unscored lẫn trong đề — gặp dịch vụ lạ đừng hoảng.
6. Multiple response ghi rõ "Choose TWO/THREE" — chọn **đúng số lượng**.

### 7.2 Bẫy thường gặp (chi tiết ở [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md))

| # | Bẫy | Đáp án đúng |
|:-:|---|---|
| 1 | "Synchronous replication cho HA" chọn Read Replica | **Multi-AZ** (sync); Read Replica là **async**, dùng scale đọc |
| 2 | "Cross-Region DR, RPO ~1 giây" chọn RDS cross-Region replica | **Aurora Global Database** |
| 3 | File lưu < 30 ngày chọn Standard-IA cho rẻ | **S3 Standard** (IA tính tối thiểu 30 ngày) |
| 4 | Private subnet truy cập S3 qua NAT Gateway | **Gateway VPC Endpoint** (miễn phí, không qua internet) |
| 5 | Cần IP tĩnh / UDP / failover nhanh chọn CloudFront | **Global Accelerator** |
| 6 | Giới hạn quyền tối đa cho cả OU chọn Permissions Boundary | **SCP** (org-level); Permissions Boundary là trần cho user/role |
| 7 | Job chạy 30 phút chọn Lambda | **Fargate / Batch / EC2** (Lambda tối đa 15 phút) |
| 8 | Cần thứ tự + không trùng lặp chọn SQS Standard | **SQS FIFO** |
| 9 | DynamoDB cần microsecond, không sửa code chọn ElastiCache | **DAX** |
| 10 | Pilot light vs Warm standby nhầm | Pilot light: **chỉ DB/data chạy**, compute tắt; Warm standby: **bản thu nhỏ chạy 24/7** |
| 11 | Lightsail / CodeDeploy xuất hiện trong đáp án | **Out-of-scope** SAA-C03 → thường là nhiễu |
| 12 | Số liệu cũ (SQS 256 KB, S3 object 5 TB…) | Xem [15_SERVICE_UPDATES_2024_2026](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md); chọn theo **logic kiến trúc** khi đáp án chỉ khớp số cũ |

---

## 8. So Sánh Với Chứng Chỉ Gần Nhất

| Tiêu chí | CLF-C02 | **SAA-C03** | SAP (Professional) |
|---|---|---|---|
| Cấp độ | Foundational | **Associate** | Professional |
| Thời gian / câu / phí | 90 phút · 65 · 100 USD | **130 phút · 65 · 150 USD** | Xem trang chứng chỉ |
| Điểm đậu | 700 | **720** | Xem trang chứng chỉ |
| Độ sâu | "Dịch vụ X làm gì?" | **"Kiến trúc nào tối ưu theo ràng buộc?"** | Đa account, migration lớn, tối ưu tổng thể |

> Repo có 75 câu SAP trong `Practices_Test/Cloud_Mentor/sap/` để thử sức sau khi đậu SAA. Xem [../README.md](../README.md) để chọn lộ trình.

---

## 9. Liên Kết

- ⚡ Phản xạ từ khóa SAA-C03: [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md)
- 📝 Hướng dẫn luyện 1,129 câu theo task: [Practice_Questions.md](./Practice_Questions.md)
- 🎓 Hub toàn bộ chứng chỉ: [../README.md](../README.md)
- 🗺️ Bản đồ kiến thức: [_KNOWLEDGE_MAP.md](../../AWS_Services/_KNOWLEDGE_MAP.md)
- 📚 Kho đề: [Practices_Test/README.md](../../Practices_Test/README.md) · Từ vựng: [EXAM_VOCABULARY.md](../../EXAM_VOCABULARY.md)
- 🔑 Phản xạ tổng: [00_MASTER_REFLEX](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md)
