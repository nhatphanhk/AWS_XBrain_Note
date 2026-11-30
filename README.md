# AWS Certified Solutions Architect Associate (SAA-C03) & Cloud DevOps Knowledge Base

> **Cơ sở tri thức kỹ thuật dài hạn và toàn diện về Điện toán đám mây AWS, Kiến trúc giải pháp (Cloud Solutions Architecture) và Thực hành Cloud DevOps.**
> Tổng hợp, chuẩn hóa và nâng cao từ 389 bài giảng Udemy của giảng viên Stéphane Maarek kết hợp các tài liệu kỹ thuật chính thức từ AWS (AWS Whitepapers, AWS Well-Architected Framework, AWS Documentation).

---

## 📌 1. Giới thiệu tổng quan (Executive Overview)

Kho lưu trữ này được xây dựng với mục tiêu chuyển hóa toàn bộ nguồn dữ liệu thô từ 389 video transcript của khóa học **AWS Certified Solutions Architect Associate (SAA-C03)** thành một hệ thống tài liệu học tập, tra cứu và thiết kế kiến trúc chuẩn mực dành cho Kỹ sư Cloud / DevOps / Solutions Architect.

### Điểm nổi bật của hệ thống tài liệu:
* **Chuẩn hóa ngôn ngữ**: Toàn bộ tài liệu được biên soạn bằng **Tiếng Việt kỹ thuật chuyên sâu**, bảo toàn nguyên vẹn 100% thuật ngữ tiếng Anh tiêu chuẩn, tên dịch vụ AWS, câu lệnh AWS CLI, mã nguồn Infrastructure as Code (Terraform/CloudFormation) và các tham số cấu hình.
* **Cấu trúc 3 trụ cột vững chắc**:
  1. **Master AWS Service Guides**. [Chọn chuyên đề theo 12 chứng chỉ](./AWS_Services/README.md), từ nền tảng AWS đến Data Engineering, MLOps, phát hành ứng dụng, vận hành, kiến trúc doanh nghiệp và bảo mật.
  2. **Structured Lesson Notes (`Lesson_Notes/`)**: 27 tài liệu ghi chú bài học có cấu trúc phân tích theo từng Section khóa học, bám sát các ví dụ thực tiễn, phân tích cơ chế hoạt động ngầm (Under the Hood), mã nguồn CLI/IaC và bộ câu hỏi tự đánh giá.
  3. **Master Terminology Glossary (`GLOSSARY.md`)**: Từ điển thuật ngữ chuyên ngành toàn diện bao phủ 10 danh mục cốt lõi từ Điện toán đám mây, Mạng, Bảo mật, Cơ sở dữ liệu, DevOps đến Vận hành độ tin cậy (SRE).
* **Bảo toàn nguồn gốc**: 389 file transcript gốc trong thư mục `AWS_Resources/` được bảo tồn nguyên trạng, làm căn cứ đối soát và trích dẫn bài học.

---

## 🏛️ 2. Sơ đồ cấu trúc kho lưu trữ (Repository Architecture)

```
AWS_XBrain_Note/
├── README.md                                  # [Trang chủ] Cổng điều hướng, mục lục tổng thể & lộ trình học tập
├── GLOSSARY.md                                # [Từ điển] Thuật ngữ kỹ thuật Cloud DevOps & AWS (Danh mục A - J)
├── AWS_Resources/                             # [Nguồn gốc] 389 file transcripts gốc từ 31 section Udemy (Read-Only)
├── AWS_Services/                              # [Chuyên đề] Dịch vụ AWS và lộ trình theo 12 chứng chỉ
│   ├── README.md                              # Chọn chuyên đề và tình huống tự kiểm tra theo chứng chỉ
│   ├── AI_ML/                                 # SageMaker và MLOps
│   ├── Development_and_Operations/            # Phát triển, vận hành và phát hành ứng dụng
│   ├── Enterprise_Architecture/               # Multi-account, mạng hybrid
│   ├── Security/                              # Phát hiện sự cố, mạng và dữ liệu
│   ├── AI_Machine_Learning_Services.md
│   ├── Analytics_Big_Data_Services.md
│   ├── APIGateway_Cognito_StepFunctions.md
│   ├── AWS_Well_Architected_Framework.md
│   ├── CloudFormation_Systems_Manager.md
│   ├── CloudWatch_CloudTrail_Observability.md
│   ├── Disaster_Recovery_Migration.md
│   ├── DynamoDB_NoSQL_Databases.md
│   ├── EBS_EFS_Storage.md
│   ├── EC2_Elastic_Compute_Cloud.md
│   ├── ECS_Fargate_Containers.md
│   ├── ELB_and_ASG_High_Availability.md
│   ├── FSx_StorageGateway_HybridStorage.md
│   ├── IAM_Identity_and_Access_Management.md
│   ├── KMS_Security_Encryption.md
│   ├── Lambda_Serverless_Architecture.md
│   ├── RDS_Aurora_Databases.md
│   ├── Route53_DNS.md
│   ├── S3_and_CloudFront_Storage.md
│   ├── SQS_SNS_EventBridge_Decoupling.md
│   ├── VPC_Networking.md
│   ├── CI_CD_Developer_Tools.md               # [Mới] CLI/SDK, CDK, CodeBuild, CodeDeploy, CodePipeline
│   ├── _KNOWLEDGE_MAP.md
│   └── Data_Engineering/                      # [Mới - DEA-C01 Deep-Dive] 7 chuyên đề Kỹ thuật Dữ liệu
│       ├── Data_Engineering_Fundamentals.md
│       ├── Redshift_Data_Warehouse_DeepDive.md
│       ├── Glue_LakeFormation_Athena_Iceberg.md
│       ├── RealTime_Streaming_Kinesis_MSK_Flink.md
│       ├── EMR_Spark_MWAA_Orchestration.md
│       ├── OpenSearch_QuickSight_BI_Analytics.md
│       └── GenAI_RAG_VectorStores_SageMaker_Data.md
└── Lesson_Notes/                              # [Ghi chú bài học] 27 tài liệu tổng hợp theo Section khóa học
    ├── 03_Getting_Started_with_AWS.md
    ├── 04_IAM_and_AWS_CLI.md
    ├── 05_EC2_Fundamentals.md
    ├── 06_EC2_Solutions_Architect_Associate.md
    ├── 07_EC2_Instance_Storage.md
    ├── 08_High_Availability_and_Scalability.md
    ├── 09_RDS_Aurora_ElastiCache.md
    ├── 10_Route_53.md
    ├── 11_Classic_Solutions_Architecture.md
    ├── 12_13_14_Amazon_S3_Comprehensive.md
    ├── 15_CloudFront_Global_Accelerator.md
    ├── 16_AWS_Storage_Extras.md
    ├── 17_Decoupling_SQS_SNS_Kinesis.md
    ├── 18_Containers_ECS_Fargate_EKS.md
    ├── 19_20_Serverless_Lambda_APIGW_DynamoDB.md
    ├── 21_Databases_in_AWS.md
    ├── 22_Data_and_Analytics.md
    ├── 23_Machine_Learning.md
    ├── 24_AWS_Monitoring_CloudWatch_CloudTrail_Config.md
    ├── 25_Identity_and_Access_Management_Advanced.md
    ├── 26_AWS_Security_Encryption_KMS.md
    ├── 27_Networking_VPC_Comprehensive.md
    ├── 28_Disaster_Recovery_and_Migrations.md
    ├── 29_More_Solution_Architectures.md
    ├── 30_Other_Services_CloudFormation_SSM.md
    ├── 31_WhitePapers_and_Architectures.md
    └── 32_Preparing_for_the_Exam.md
```

---

## 🧭 3. Mục lục Master AWS Service Deep-Dive Guides (`AWS_Services/`)

Mỗi tài liệu trong thư mục này được xây dựng theo chuẩn cấu trúc gồm 8 phần chuyên sâu: *Tổng quan, Khái niệm cốt lõi & Sơ đồ Mermaid, Kiến trúc thực tế & Luồng dữ liệu, Ma trận tích hợp dịch vụ, So sánh trong hệ sinh thái, Mô hình định giá & FinOps, Khắc phục sự cố (Troubleshooting), và Tóm tắt kèm Bộ câu hỏi đánh giá.*

| STT | Tên tài liệu | Lĩnh vực kiến trúc (Domain) | Trọng tâm công nghệ chính | Liên kết tài liệu |
|:---:|---|---|---|---|
| 1 | **AWS Well-Architected Framework** | Cloud Architecture & Governance | 6 Trụ cột kiến trúc, AWS WA Tool, Trusted Advisor | [AWS_Well_Architected_Framework.md](./AWS_Services/AWS_Well_Architected_Framework.md) |
| 2 | **IAM & Governance** | Identity, Security & Compliance | Users, Roles, Policies, Organizations, SCPs, Identity Center | [IAM_Identity_and_Access_Management.md](./AWS_Services/IAM_Identity_and_Access_Management.md) |
| 3 | **Amazon EC2** | Compute & Virtualization | Nitro System, Instance Types, Purchasing Options, Placement Groups, ENI | [EC2_Elastic_Compute_Cloud.md](./AWS_Services/EC2_Elastic_Compute_Cloud.md) |
| 4 | **EBS & EFS Storage** | Block & File Storage | gp3, io2 Block Express, Multi-Attach, Snapshots, EFS | [EBS_EFS_Storage.md](./AWS_Services/EBS_EFS_Storage.md) |
| 5 | **FSx & Storage Gateway** | Hybrid & Specialized File Storage | FSx (Windows, Lustre, ONTAP, OpenZFS), Storage Gateway (File, Vol, Tape) | [FSx_StorageGateway_HybridStorage.md](./AWS_Services/FSx_StorageGateway_HybridStorage.md) |
| 6 | **ELB & Auto Scaling** | High Availability & Scalability | ALB, NLB, GWLB, Target Groups, Scaling Policies, Connection Draining | [ELB_and_ASG_High_Availability.md](./AWS_Services/ELB_and_ASG_High_Availability.md) |
| 7 | **Amazon Route 53** | DNS & Traffic Management | Anycast DNS, Hosted Zones, CNAME vs Alias, 8 Routing Policies, Resolver | [Route53_DNS.md](./AWS_Services/Route53_DNS.md) |
| 8 | **VPC Networking** | Networking & Hybrid Connectivity | CIDRs, 5 Reserved IPs, Route Tables, NAT GW, Peering, Endpoints, TGW | [VPC_Networking.md](./AWS_Services/VPC_Networking.md) |
| 9 | **S3 & CloudFront** | Object Storage & Edge Networking | Storage Classes, Lifecycle, Object Lock, Strong Consistency, OAC, CDN | [S3_and_CloudFront_Storage.md](./AWS_Services/S3_and_CloudFront_Storage.md) |
| 10 | **RDS & Aurora Databases** | Relational Databases & Caching | Multi-AZ, Read Replicas, Aurora Quorum Storage, RDS Proxy, ElastiCache | [RDS_Aurora_Databases.md](./AWS_Services/RDS_Aurora_Databases.md) |
| 11 | **Amazon DynamoDB** | NoSQL & Fast Key-Value Storage | Partition Hash Ring, RCU/WCU, GSI vs LSI, DynamoDB Streams, DAX | [DynamoDB_NoSQL_Databases.md](./AWS_Services/DynamoDB_NoSQL_Databases.md) |
| 12 | **AWS Lambda** | Serverless Compute | Concurrency Limits, Cold Start, SnapStart, Event Source Mapping | [Lambda_Serverless_Architecture.md](./AWS_Services/Lambda_Serverless_Architecture.md) |
| 13 | **API Gateway, Cognito & Step Functions** | Serverless Integration & Auth | REST vs HTTP APIs, User Pools vs Identity Pools, State Machines | [APIGateway_Cognito_StepFunctions.md](./AWS_Services/APIGateway_Cognito_StepFunctions.md) |
| 14 | **Containers (ECS & Fargate)** | Container Orchestration | Task Definitions, Network Modes (awsvpc/bridge), Fargate, ECR, EKS | [ECS_Fargate_Containers.md](./AWS_Services/ECS_Fargate_Containers.md) |
| 15 | **Decoupling & Messaging** | Asynchronous & Event-Driven | SQS Standard/FIFO, Visibility Timeout, SNS Pub/Sub, EventBridge, Kinesis | [SQS_SNS_EventBridge_Decoupling.md](./AWS_Services/SQS_SNS_EventBridge_Decoupling.md) |
| 16 | **Observability & Audit** | Monitoring, Logging & Governance | CloudWatch (Metrics, Logs, Alarms), CloudTrail Digest, AWS Config Rules | [CloudWatch_CloudTrail_Observability.md](./AWS_Services/CloudWatch_CloudTrail_Observability.md) |
| 17 | **KMS & Cloud Security** | Data Protection & Threat Defense | KMS Envelope Encryption, Secrets Manager Rotation, CloudHSM, WAF, Shield | [KMS_Security_Encryption.md](./AWS_Services/KMS_Security_Encryption.md) |
| 18 | **CloudFormation & Systems Manager** | IaC, Fleet Management & Automation | CloudFormation (Stacks, StackSets, Drift), SSM (Session Mgr, Param Store) | [CloudFormation_Systems_Manager.md](./AWS_Services/CloudFormation_Systems_Manager.md) |
| 19 | **AWS Analytics & Big Data** | Big Data, Data Lake & Warehousing | S3 Data Lake, Athena Serverless SQL, Redshift MPP/Spectrum, EMR, Glue | [Analytics_Big_Data_Services.md](./AWS_Services/Analytics_Big_Data_Services.md) |
| 20 | **Machine Learning & AI Services** | Artificial Intelligence & ML | Pre-trained APIs (Rekognition, Textract, Polly, Kendra), SageMaker Suite | [AI_Machine_Learning_Services.md](./AWS_Services/AI_Machine_Learning_Services.md) |
| 21 | **Disaster Recovery & Migration** | Resiliency & Migration Strategy | RPO/RTO, 4 Chiến lược DR, AWS DRS, DMS CDC, DataSync, Snow Family | [Disaster_Recovery_Migration.md](./AWS_Services/Disaster_Recovery_Migration.md) |
| 22 | **Other Services & Deployment** | PaaS, Config, Batch & Messaging | Elastic Beanstalk, ACM, AWS Config, Trusted Advisor, Batch, MQ, AppSync, Amplify, SES | [Other_Services_Deployment_Management.md](./AWS_Services/Other_Services_Deployment_Management.md) |
| 23 | **Cost Optimization & Specialized DBs** | FinOps, Niche DBs & Data Exchange | Cost Explorer, Budgets, Savings Plans, Compute Optimizer, Neptune, DocumentDB, Data Exchange | [Cost_Optimization_Database_Migration.md](./AWS_Services/Cost_Optimization_Database_Migration.md) |
| 24 | **Developer Tools & CI/CD** | IaC Code & DataOps Automation | AWS CLI/SDK (Boto3), AWS CDK (`cdk synth`), CodeCommit, CodeBuild, CodeDeploy, CodePipeline | [CI_CD_Developer_Tools.md](./AWS_Services/CI_CD_Developer_Tools.md) |
| 25 | **DE 1: Data Engineering Fundamentals** | DEA-C01 Foundations | 3Vs, Warehouse vs Lake vs Lakehouse, Data Mesh, Parquet/Avro/ORC, Data Skew, Sampling, SQL | [Data_Engineering_Fundamentals.md](./AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) |
| 26 | **DE 2: Redshift Data Warehouse** | DEA-C01 Warehousing | RA3, Serverless RPU, Distribution/Sort Keys, COPY/UNLOAD, WLM/VACUUM, Data Sharing, Data API | [Redshift_Data_Warehouse_DeepDive.md](./AWS_Services/Data_Engineering/Redshift_Data_Warehouse_DeepDive.md) |
| 27 | **DE 3: Glue, Lake Formation & Iceberg** | DEA-C01 Data Lakehouse | Glue Flex/Bookmarks/DQDL/DataBrew, Lake Formation Data Filters, Athena CTAS/ACID/Iceberg/Federated | [Glue_LakeFormation_Athena_Iceberg.md](./AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) |
| 28 | **DE 4: Real-Time Streaming** | DEA-C01 Streaming | Kinesis KPL/KCL/EFO/Scaling/Duplicates, Firehose, Apache Flink (`RANDOM_CUT_FOREST`), Amazon MSK | [RealTime_Streaming_Kinesis_MSK_Flink.md](./AWS_Services/Data_Engineering/RealTime_Streaming_Kinesis_MSK_Flink.md) |
| 29 | **DE 5: EMR, Spark & MWAA** | DEA-C01 Processing & Orchestration | Apache Spark, EMRFS, Instance Fleets, EMR Serverless/on EKS, Amazon MWAA (Airflow), Step Functions | [EMR_Spark_MWAA_Orchestration.md](./AWS_Services/Data_Engineering/EMR_Spark_MWAA_Orchestration.md) |
| 30 | **DE 6: OpenSearch, QuickSight & Grafana** | DEA-C01 Search & BI | OpenSearch Hot/UltraWarm/Cold/ISM/Serverless, QuickSight SPICE/RLS/CLS/LAC, Managed Grafana | [OpenSearch_QuickSight_BI_Analytics.md](./AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md) |
| 31 | **DE 7: GenAI, RAG & Vector Stores** | DEA-C01 AI/ML Data Platforms | Feature Store, Data Wrangler, Bedrock Knowledge Bases, Chunking, OpenSearch Vector, `pgvector`, Quick | [GenAI_RAG_VectorStores_SageMaker_Data.md](./AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) |

---

## 📚 4. Mục lục Ghi chú Bài học theo Section (`Lesson_Notes/`)

Mỗi tài liệu ghi chú tổng hợp các bài học theo cấu trúc chuẩn: *Tổng quan bài học, Kiến thức cốt lõi (Key Takeaways), Kiến trúc & Cơ chế hoạt động chuyên sâu (Under-the-Hood Mechanisms), Lệnh/Mã nguồn/Cấu hình thực tế, Mẫu thiết kế & Tình huống thực tiễn, Mối quan hệ giữa các dịch vụ, Bộ câu hỏi tự đánh giá (kèm đáp án giải thích chi tiết trong khối `<details>`) và Nguồn trích dẫn bài giảng.*

| Mã Section | Tên Section Khóa học | Số bài giảng | Chủ đề kỹ thuật cốt lõi | Liên kết ghi chú |
|---|---|---|---|---|
| **03** | Getting Started with AWS | 3 | Cloud Computing, AWS Global Infrastructure, AZ ID Mapping, Billing Alarm | [03_Getting_Started_with_AWS.md](./Lesson_Notes/03_Getting_Started_with_AWS.md) |
| **04** | IAM & AWS CLI | 16 | IAM Users, Groups, Policies, Roles, MFA, AWS CLI & CloudShell | [04_IAM_and_AWS_CLI.md](./Lesson_Notes/04_IAM_and_AWS_CLI.md) |
| **05** | EC2 Fundamentals | 16 | EC2 Instances, SSH/PuTTY, Security Groups, Elastic IPs, User Data | [05_EC2_Fundamentals.md](./Lesson_Notes/05_EC2_Fundamentals.md) |
| **06** | EC2 Solutions Architect Associate | 14 | Purchasing Options (Spot, Reserved, Savings Plans), Placement Groups, ENI | [06_EC2_Solutions_Architect_Associate.md](./Lesson_Notes/06_EC2_Solutions_Architect_Associate.md) |
| **07** | EC2 Instance Storage | 13 | EBS Volume Types (gp3, io2), Snapshots, AMI, Instance Store, EFS | [07_EC2_Instance_Storage.md](./Lesson_Notes/07_EC2_Instance_Storage.md) |
| **08** | High Availability & Scalability | 18 | Scalability vs High Availability, ELB (ALB, NLB, GWLB), ASG Auto Scaling | [08_High_Availability_and_Scalability.md](./Lesson_Notes/08_High_Availability_and_Scalability.md) |
| **09** | RDS, Aurora & ElastiCache | 16 | RDS Read Replicas vs Multi-AZ, Aurora Architecture, ElastiCache Redis/Memcached | [09_RDS_Aurora_ElastiCache.md](./Lesson_Notes/09_RDS_Aurora_ElastiCache.md) |
| **10** | Route 53 | 16 | DNS Records, CNAME vs Alias, Routing Policies (Failover, Latency, Geolocation) | [10_Route_53.md](./Lesson_Notes/10_Route_53.md) |
| **11** | Classic Solutions Architecture | 6 | Thiết kế kiến trúc WordPress đa tầng, Stateful sang Stateless web tier, Beanstalk | [11_Classic_Solutions_Architecture.md](./Lesson_Notes/11_Classic_Solutions_Architecture.md) |
| **12-14** | Amazon S3 Comprehensive | 28 | S3 Bucket, Storage Classes, Lifecycle Rules, Static Website, Security, KMS | [12_13_14_Amazon_S3_Comprehensive.md](./Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md) |
| **15** | CloudFront & Global Accelerator | 10 | CloudFront Caching, OAC, Signed URL, AWS Global Accelerator Anycast IP | [15_CloudFront_Global_Accelerator.md](./Lesson_Notes/15_CloudFront_Global_Accelerator.md) |
| **16** | AWS Storage Extras | 7 | Snow Family (Snowcone, Snowball, Snowmobile), FSx (Windows, Lustre), Storage Gateway | [16_AWS_Storage_Extras.md](./Lesson_Notes/16_AWS_Storage_Extras.md) |
| **17** | Decoupling (SQS, SNS, Kinesis) | 16 | SQS Standard/FIFO, Dead-Letter Queues, SNS Pub/Sub, Kinesis Data Streams | [17_Decoupling_SQS_SNS_Kinesis.md](./Lesson_Notes/17_Decoupling_SQS_SNS_Kinesis.md) |
| **18** | Containers (ECS, Fargate, EKS) | 12 | Docker Container, ECS Task Definition, EC2 vs Fargate Launch Type, ECR, EKS | [18_Containers_ECS_Fargate_EKS.md](./Lesson_Notes/18_Containers_ECS_Fargate_EKS.md) |
| **19-20** | Serverless Architecture | 26 | AWS Lambda, API Gateway REST vs HTTP, DynamoDB Partitioning, Cognito User Pools | [19_20_Serverless_Lambda_APIGW_DynamoDB.md](./Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md) |
| **21** | Databases in AWS | 8 | Redshift Data Warehouse, Neptune Graph DB, OpenSearch, Timestream, QLDB | [21_Databases_in_AWS.md](./Lesson_Notes/21_Databases_in_AWS.md) |
| **22** | Data & Analytics | 10 | Athena Presto Queries, EMR Spark/Hadoop, QuickSight BI, AWS Glue ETL | [22_Data_and_Analytics.md](./Lesson_Notes/22_Data_and_Analytics.md) |
| **23** | Machine Learning | 10 | Rekognition, Textract, Transcribe, Polly, Translate, Lex, Comprehend, SageMaker | [23_Machine_Learning.md](./Lesson_Notes/23_Machine_Learning.md) |
| **24** | AWS Monitoring & Audit | 12 | CloudWatch Metrics/Logs/Alarms, CloudTrail Event History, AWS Config Compliance | [24_AWS_Monitoring_CloudWatch_CloudTrail_Config.md](./Lesson_Notes/24_AWS_Monitoring_CloudWatch_CloudTrail_Config.md) |
| **25** | Advanced IAM & Governance | 14 | IAM Permission Boundaries, STS AssumeRole, AWS Organizations, SCP, Control Tower | [25_Identity_and_Access_Management_Advanced.md](./Lesson_Notes/25_Identity_and_Access_Management_Advanced.md) |
| **26** | AWS Security & Encryption | 13 | KMS Customer Managed Keys, CloudHSM, Secrets Manager, AWS WAF & Shield | [26_AWS_Security_Encryption_KMS.md](./Lesson_Notes/26_AWS_Security_Encryption_KMS.md) |
| **27** | Networking - VPC | 28 | VPC CIDR, 5 Reserved IPs, Route Tables, NAT Gateway, NACL, Peering, Endpoints | [27_Networking_VPC_Comprehensive.md](./Lesson_Notes/27_Networking_VPC_Comprehensive.md) |
| **28** | Disaster Recovery & Migrations | 11 | RPO & RTO, 4 Chiến lược DR (Backup, Pilot Light, Warm Standby, Multi-Site), DMS | [28_Disaster_Recovery_and_Migrations.md](./Lesson_Notes/28_Disaster_Recovery_and_Migrations.md) |
| **29** | More Solution Architectures | 10 | Microservices Event-Driven, Caching Strategies, High Throughput Ingestion, HPC | [29_More_Solution_Architectures.md](./Lesson_Notes/29_More_Solution_Architectures.md) |
| **30** | Other Services | 15 | CloudFormation Templates/Drift, Systems Manager Parameter Store/Session Manager | [30_Other_Services_CloudFormation_SSM.md](./Lesson_Notes/30_Other_Services_CloudFormation_SSM.md) |
| **31** | WhitePapers & Architectures | 10 | AWS Well-Architected 6 Pillars, Disaster Recovery Whitepaper, Trusted Advisor | [31_WhitePapers_and_Architectures.md](./Lesson_Notes/31_WhitePapers_and_Architectures.md) |
| **32** | Preparing for the Exam & Exam Tricks | 5 | Chiến lược ôn thi SAA-C03, 7 nhóm Core Services, 5 Trick loại trừ thực chiến, Keyword Triggers | [32_Preparing_for_the_Exam.md](./Lesson_Notes/32_Preparing_for_the_Exam.md) |

---

## 📖 5. Master Technical Terminology Glossary (`GLOSSARY.md`)

Tài liệu [GLOSSARY.md](./GLOSSARY.md) cung cấp từ điển thuật ngữ kỹ thuật chuyên sâu theo chuẩn định dạng:
`| English Term | Full Form / Acronym | Vietnamese Definition | Practical Meaning in Cloud DevOps | Example or Related Terms |`

Gồm 10 danh mục kỹ thuật ưu tiên:
1. **Category A: Cloud Computing Fundamentals** (IaaS, PaaS, SaaS, Scalability, Elasticity, High Availability, Fault Tolerance, Latency, Throughput...)
2. **Category B: AWS Fundamentals & Infrastructure** (AWS Region, Availability Zone, Edge Location, ARN, IAM, Shared Responsibility Model...)
3. **Category C: Networking** (VPC, CIDR, Subnet, Route Table, IGW, NAT GW, Security Group, NACL, ALB, NLB, VPC Endpoint, Direct Connect...)
4. **Category D: Identity & Security** (IAM Role, AssumeRole, Trust Policy, Least Privilege, KMS Envelope Encryption, Secrets Manager, AWS WAF...)
5. **Category E: Compute, Containers & Orchestration** (EC2, AMI, ASG, Lambda, Docker, ECS, Fargate, EKS, Kubernetes, Dynamic Port Mapping...)
6. **Category F: Storage & Databases** (S3, EBS, EFS, RDS, Aurora, DynamoDB, ElastiCache, Redshift, Snapshot, IOPS, Multi-AZ vs Read Replica...)
7. **Category G: DevOps & Infrastructure as Code** (CI/CD, IaC, Terraform, Drift, Idempotency, CloudFormation, Blue/Green, Canary...)
8. **Category H: Monitoring, Logging & Observability** (CloudWatch, CloudTrail, Metric, Log Group, Alarm, Span, Distributed Tracing, X-Ray, SLI/SLO/SLA...)
9. **Category I: Event-Driven Architecture & Integration** (SQS, SNS, EventBridge, DLQ, Exponential Backoff, Kinesis Shard, API Gateway...)
10. **Category J: Reliability, Operations & Cost Optimization** (RPO, RTO, Pilot Light, Warm Standby, AWS DRS, Cost Allocation Tags, Compute Savings Plans...)

---

## 🗺️ 6. Lộ trình Học tập & Ôn thi theo Chuyên đề (Learning Roadmaps)

**Học qua thực hành.** Chọn lộ trình [Hands-on SAA-C03 và DEA-C01](./Hands_On/README.md) để dựng mạng cho ứng dụng, khôi phục dữ liệu sau sự cố hoặc xử lý đơn hàng bị gửi trùng. Mỗi bài có phép thử, kết quả cần quan sát và câu hỏi đổi yêu cầu để luyện cách chọn đáp án.

Để đạt hiệu quả cao nhất trong việc tiếp thu kiến thức và vượt qua kỳ thi SAA-C03 & DEA-C01 với điểm số xuất sắc, khuyến nghị theo học theo 7 chặng lộ trình dưới đây:

```mermaid
flowchart TD
    A[Chặng 1: Nền tảng Điện toán & Hạ tầng cốt lõi] --> B[Chặng 2: Mạng nâng cao & Cân bằng tải]
    B --> C[Chặng 3: Lưu trữ, Dữ liệu lớn & Cơ sở dữ liệu chuyên sâu]
    C --> D[Chặng 4: Serverless, Container & Tách rời hệ thống]
    D --> E[Chặng 5: Bảo mật, Quản trị hạ tầng IaC & Giám sát vận hành]
    E --> F[Chặng 6: Kiến trúc giải pháp, Machine Learning, DR & Thi cử]
    F --> G[Chặng 7: Kỹ Thuật Dữ Liệu Chuyên Sâu & GenAI Data Platforms - DEA-C01]
```

### Chặng 1: Nền tảng Điện toán & Hạ tầng cốt lõi (Core Compute & Infrastructure)
- **Mục tiêu**: Nắm vững mô hình tài nguyên ảo hóa, phương án tính toán và quản lý truy cập cơ bản.
- **Tài liệu học**:
  - Ghi chú: [03_Getting_Started_with_AWS.md](./Lesson_Notes/03_Getting_Started_with_AWS.md), [04_IAM_and_AWS_CLI.md](./Lesson_Notes/04_IAM_and_AWS_CLI.md), [05_EC2_Fundamentals.md](./Lesson_Notes/05_EC2_Fundamentals.md), [06_EC2_Solutions_Architect_Associate.md](./Lesson_Notes/06_EC2_Solutions_Architect_Associate.md).
  - Chuyên đề Master: [EC2_Elastic_Compute_Cloud.md](./AWS_Services/EC2_Elastic_Compute_Cloud.md), [IAM_Identity_and_Access_Management.md](./AWS_Services/IAM_Identity_and_Access_Management.md).

### Chặng 2: Mạng nâng cao & Tính sẵn sàng cao (Networking & High Availability)
- **Mục tiêu**: Thiết kế mạng VPC cô lập an toàn, định tuyến DNS toàn cầu và cân bằng tải đàn hồi.
- **Tài liệu học**:
  - Ghi chú: [08_High_Availability_and_Scalability.md](./Lesson_Notes/08_High_Availability_and_Scalability.md), [10_Route_53.md](./Lesson_Notes/10_Route_53.md), [27_Networking_VPC_Comprehensive.md](./Lesson_Notes/27_Networking_VPC_Comprehensive.md).
  - Chuyên đề Master: [VPC_Networking.md](./AWS_Services/VPC_Networking.md), [ELB_and_ASG_High_Availability.md](./AWS_Services/ELB_and_ASG_High_Availability.md), [Route53_DNS.md](./AWS_Services/Route53_DNS.md).

### Chặng 3: Lưu trữ, Dữ liệu lớn & Cơ sở dữ liệu chuyên sâu (Storage, Big Data & Databases)
- **Mục tiêu**: Lựa chọn đúng loại lưu trữ (Block, File, Object), hệ cơ sở dữ liệu tối ưu theo workload (RDBMS, NoSQL, In-memory Cache) và xây dựng Data Lakehouse xử lý Big Data.
- **Tài liệu học**:
  - Ghi chú: [07_EC2_Instance_Storage.md](./Lesson_Notes/07_EC2_Instance_Storage.md), [09_RDS_Aurora_ElastiCache.md](./Lesson_Notes/09_RDS_Aurora_ElastiCache.md), [12_13_14_Amazon_S3_Comprehensive.md](./Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md), [15_CloudFront_Global_Accelerator.md](./Lesson_Notes/15_CloudFront_Global_Accelerator.md), [16_AWS_Storage_Extras.md](./Lesson_Notes/16_AWS_Storage_Extras.md), [21_Databases_in_AWS.md](./Lesson_Notes/21_Databases_in_AWS.md), [22_Data_and_Analytics.md](./Lesson_Notes/22_Data_and_Analytics.md).
  - Chuyên đề Master: [S3_and_CloudFront_Storage.md](./AWS_Services/S3_and_CloudFront_Storage.md), [EBS_EFS_Storage.md](./AWS_Services/EBS_EFS_Storage.md), [FSx_StorageGateway_HybridStorage.md](./AWS_Services/FSx_StorageGateway_HybridStorage.md), [RDS_Aurora_Databases.md](./AWS_Services/RDS_Aurora_Databases.md), [DynamoDB_NoSQL_Databases.md](./AWS_Services/DynamoDB_NoSQL_Databases.md), [Analytics_Big_Data_Services.md](./AWS_Services/Analytics_Big_Data_Services.md).

### Chặng 4: Serverless, Container & Tách rời hệ thống (Serverless & Microservices)
- **Mục tiêu**: Xây dựng kiến trúc bất đồng bộ hướng sự kiện (Event-Driven) không cần quản lý máy chủ, tối ưu khả năng mở rộng tức thời.
- **Tài liệu học**:
  - Ghi chú: [17_Decoupling_SQS_SNS_Kinesis.md](./Lesson_Notes/17_Decoupling_SQS_SNS_Kinesis.md), [18_Containers_ECS_Fargate_EKS.md](./Lesson_Notes/18_Containers_ECS_Fargate_EKS.md), [19_20_Serverless_Lambda_APIGW_DynamoDB.md](./Lesson_Notes/19_20_Serverless_Lambda_APIGW_DynamoDB.md).
  - Chuyên đề Master: [SQS_SNS_EventBridge_Decoupling.md](./AWS_Services/SQS_SNS_EventBridge_Decoupling.md), [Lambda_Serverless_Architecture.md](./AWS_Services/Lambda_Serverless_Architecture.md), [APIGateway_Cognito_StepFunctions.md](./AWS_Services/APIGateway_Cognito_StepFunctions.md), [ECS_Fargate_Containers.md](./AWS_Services/ECS_Fargate_Containers.md).

### Chặng 5: Bảo mật, Quản trị hạ tầng IaC & Giám sát vận hành (Security, Governance, IaC & Observability)
- **Mục tiêu**: Triển khai phòng thủ đa tầng (Defense in Depth), mã hóa dữ liệu với KMS, tự động hóa hạ tầng bằng CloudFormation và SSM, kiểm toán và giám sát toàn diện hệ thống.
- **Tài liệu học**:
  - Ghi chú: [24_AWS_Monitoring_CloudWatch_CloudTrail_Config.md](./Lesson_Notes/24_AWS_Monitoring_CloudWatch_CloudTrail_Config.md), [25_Identity_and_Access_Management_Advanced.md](./Lesson_Notes/25_Identity_and_Access_Management_Advanced.md), [26_AWS_Security_Encryption_KMS.md](./Lesson_Notes/26_AWS_Security_Encryption_KMS.md), [30_Other_Services_CloudFormation_SSM.md](./Lesson_Notes/30_Other_Services_CloudFormation_SSM.md).
  - Chuyên đề Master: [KMS_Security_Encryption.md](./AWS_Services/KMS_Security_Encryption.md), [CloudWatch_CloudTrail_Observability.md](./AWS_Services/CloudWatch_CloudTrail_Observability.md), [CloudFormation_Systems_Manager.md](./AWS_Services/CloudFormation_Systems_Manager.md).

### Chặng 6: Kiến trúc giải pháp, Machine Learning, Phục hồi sau thảm họa & Thi cử (Architecture, AI/ML, DR & Exam Preparation)
- **Mục tiêu**: Tổng hợp thiết kế kiến trúc toàn diện theo 6 trụ cột Well-Architected, làm chủ các giải pháp Trí tuệ nhân tạo và Machine Learning, xây dựng kế hoạch Disaster Recovery và làm chủ kỹ năng xử lý câu hỏi tình huống thi SAA-C03.
- **Tài liệu học**:
  - Ghi chú: [11_Classic_Solutions_Architecture.md](./Lesson_Notes/11_Classic_Solutions_Architecture.md), [23_Machine_Learning.md](./Lesson_Notes/23_Machine_Learning.md), [28_Disaster_Recovery_and_Migrations.md](./Lesson_Notes/28_Disaster_Recovery_and_Migrations.md), [29_More_Solution_Architectures.md](./Lesson_Notes/29_More_Solution_Architectures.md), [31_WhitePapers_and_Architectures.md](./Lesson_Notes/31_WhitePapers_and_Architectures.md), [32_Preparing_for_the_Exam.md](./Lesson_Notes/32_Preparing_for_the_Exam.md).
  - Chuyên đề Master: [AWS_Well_Architected_Framework.md](./AWS_Services/AWS_Well_Architected_Framework.md), [Disaster_Recovery_Migration.md](./AWS_Services/Disaster_Recovery_Migration.md), [AI_Machine_Learning_Services.md](./AWS_Services/AI_Machine_Learning_Services.md).

### Chặng 7: Kỹ Thuật Dữ Liệu Chuyên Sâu & GenAI Data Platforms (DEA-C01)
- **Mục tiêu**: Làm chủ toàn bộ lộ trình **AWS Certified Data Engineer – Associate (DEA-C01)** từ Data Engineering Fundamentals, Data Lakehouse (S3 Tables / Apache Iceberg / Glue / Lake Formation / Athena), Data Warehousing (Redshift), Real-Time Streaming (Kinesis / Flink / MSK), Xử lý & Điều phối phân tán (EMR / Spark / MWAA), Tìm kiếm & BI (OpenSearch / QuickSight / Grafana), CI/CD DataOps đến GenAI/RAG & Vector Stores.
- **Tài liệu học**:
  - Chuyên đề Master & Data Engineering: [CI_CD_Developer_Tools.md](./AWS_Services/CI_CD_Developer_Tools.md), [Data_Engineering_Fundamentals.md](./AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md), [Redshift_Data_Warehouse_DeepDive.md](./AWS_Services/Data_Engineering/Redshift_Data_Warehouse_DeepDive.md), [Glue_LakeFormation_Athena_Iceberg.md](./AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md), [RealTime_Streaming_Kinesis_MSK_Flink.md](./AWS_Services/Data_Engineering/RealTime_Streaming_Kinesis_MSK_Flink.md), [EMR_Spark_MWAA_Orchestration.md](./AWS_Services/Data_Engineering/EMR_Spark_MWAA_Orchestration.md), [OpenSearch_QuickSight_BI_Analytics.md](./AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md), [GenAI_RAG_VectorStores_SageMaker_Data.md](./AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md).

---

## ⚙️ 7. Nguyên tắc Kỹ thuật & Chuẩn tài liệu

1. **Chuẩn ngữ nghĩa (Technical Semantics)**:
   - Các từ khóa kỹ thuật (ví dụ: `Multi-AZ`, `Read Replica`, `Stateless`, `Idempotency`, `Cold Start`, `Envelope Encryption`, `Dynamic Port Mapping`, `AZ ID Mapping`, `OS-Bypass`) được giải nghĩa cặn kẽ và đặt trong bối cảnh thực tế của kỹ sư Cloud DevOps.
2. **Quyền riêng tư tối thiểu (Principle of Least Privilege)**:
   - Tất cả các chính sách IAM Policy và cấu hình bảo mật đều tuân thủ nguyên tắc giới hạn quyền hạn tối thiểu, không sử dụng quyền quản trị viên (`*`) trừ khi cần chứng minh lỗi cấu hình.
3. **Phân định rõ ràng nguồn dữ liệu**:
   - `Nội dung từ bài giảng`: Kiến thức do giảng viên Stéphane Maarek giảng dạy trực tiếp trong các video bài học.
   - `Bổ trợ kỹ thuật thực tế`: Các phân tích kiến trúc production, kịch bản sự cố và best practices nâng cao được bổ sung từ kinh nghiệm thực chiến và tài liệu chính thức từ AWS Documentation.

---
*Chúc bạn học tập hiệu quả, xây dựng nền tảng kiến thức đám mây vững chắc và đạt chứng chỉ AWS Certified Solutions Architect Associate (SAA-C03)!*
