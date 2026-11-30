# 🎓 AWS Certified Cloud Practitioner (CLF-C02) — Exam Guide Map

> **Kiểm tra lần cuối:** 30/11/2026 theo [exam guide chính thức CLF-C02](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) (bản sửa đổi **1.3 — 29/10/2026**) và [trang chứng chỉ](https://aws.amazon.com/certification/certified-cloud-practitioner/).
> Cấp độ **Foundational**: kiểm tra hiểu biết **tổng quan** về AWS Cloud, không gắn với vai trò công việc cụ thể. Đề **không** đòi hỏi viết code, thiết kế kiến trúc, troubleshooting, triển khai hay load testing (out-of-scope theo guide).

---

## 1. Thông Tin Kỳ Thi

| Hạng mục | Giá trị | Nguồn |
|---|---|---|
| Mã đề | **CLF-C02** | Exam guide |
| Cấp độ | Foundational | Trang chứng chỉ |
| Số câu | **65 câu** = **50 câu tính điểm** + **15 câu không tính điểm** (không được đánh dấu, không biết câu nào) | Exam guide |
| Thời gian | **90 phút** | Trang chứng chỉ (exam guide không ghi thời gian) |
| Thang điểm / điểm đậu | Scaled score **100–1,000**, đậu từ **700** | Exam guide |
| Mô hình chấm | **Compensatory** — chỉ cần đậu tổng, không cần đậu từng domain | Exam guide |
| Dạng câu hỏi | **Multiple choice** (1 đúng / 3 nhiễu) và **Multiple response** (≥ 2 đúng trong ≥ 5 lựa chọn) | Exam guide |
| Dạng câu mới (ordering / matching / case study) | **Không có** — exam guide CLF-C02 chỉ liệt kê 2 dạng trên | Exam guide |
| Câu bỏ trống | Tính là sai, **không trừ điểm khi đoán** → luôn chọn đáp án | Exam guide |
| Lệ phí | **100 USD** (+ thuế/phí tỷ giá tùy quốc gia) | Trang chứng chỉ |
| Hình thức thi | Trung tâm Pearson VUE hoặc online proctored | Trang chứng chỉ |
| Ngôn ngữ | English, Japanese, Korean, Simplified/Traditional Chinese, French, German, Italian, Portuguese (Brazil), Spanish (LatAm & Spain), Arabic | Trang chứng chỉ |
| Thông báo | Bản tiếng **Italian** và **German** nghỉ hưu sau **31/12/2026** | Trang chứng chỉ |
| Điều kiện tiên quyết | Không có; khuyến nghị **≤ 6 tháng** tiếp xúc AWS | Exam guide |
| Hiệu lực | **3 năm**; tái chứng nhận bằng thi lại CLF bản mới nhất, khóa *AWS Cloud Quest: Recertify Cloud Practitioner*, hoặc đậu một chứng chỉ Associate/Professional | Trang chứng chỉ |

> ⚠️ Exam guide **không** nêu thời gian thi và lệ phí — 2 giá trị này lấy từ trang chứng chỉ AWS và có thể thay đổi; kiểm tra lại khi đăng ký.

---

## 2. Domain & Trọng Số

| Domain | Tên | Trọng số | ≈ Số câu tính điểm (/50) |
|:-:|---|:-:|:-:|
| 1 | Cloud Concepts | **24%** | ~12 |
| 2 | Security and Compliance | **30%** | ~15 |
| 3 | Cloud Technology and Services | **34%** | ~17 |
| 4 | Billing, Pricing, and Support | **12%** | ~6 |
| | **Tổng** | **100%** | 50 |

```mermaid
pie showData
    title CLF-C02 — Trọng số domain (% scored content)
    "D1 Cloud Concepts" : 24
    "D2 Security and Compliance" : 30
    "D3 Cloud Technology and Services" : 34
    "D4 Billing, Pricing, and Support" : 12
```

> 💡 **Domain 2 + 3 = 64%** → trọng tâm là **nhận diện dịch vụ theo use case** và **mô hình trách nhiệm chung / bảo mật**. Domain 4 chỉ 12% nhưng toàn câu "học thuộc là ăn điểm" (Support plans, pricing models, công cụ billing).

---

## 3. Task Statements Chi Tiết

### Domain 1: Cloud Concepts (24%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **1.1** Define the benefits of the AWS Cloud | **Value proposition** của AWS Cloud; lợi ích của **global infrastructure** (tốc độ triển khai, *go global in minutes*); ưu điểm của **high availability**, **elasticity**, **agility**. Nắm 6 lợi ích kinh điển: đổi CapEx → OpEx (variable expense), economies of scale, *stop guessing capacity*, tăng tốc độ & agility, không tốn tiền vận hành data center, mở rộng toàn cầu trong vài phút. | [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) |
| **1.2** Identify design principles of the AWS Cloud | **AWS Well-Architected Framework**: 6 pillar — **Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability**; phân biệt pillar nào chứa nguyên tắc nào (vd: "*automatically recover from failure*" = Reliability; "*maximize utilization*" = Sustainability; "*use managed services / go global*" = Performance Efficiency). | [AWS_Well_Architected_Framework](../../AWS_Services/AWS_Well_Architected_Framework.md) |
| **1.3** Understand the benefits of and strategies for migration to the AWS Cloud | Chiến lược **cloud adoption**; tài nguyên hỗ trợ migration; **AWS CAF**: 6 perspective (Business, People, Governance, Platform, Security, Operations), 4 business outcome (**giảm rủi ro kinh doanh**, **cải thiện ESG**, **tăng doanh thu**, **tăng hiệu quả vận hành**); chọn **chiến lược migration** phù hợp (7 Rs; *database replication* bằng DMS). | [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) |
| **1.4** Understand concepts of cloud economics | Khía cạnh **cloud economics** & tiết kiệm khi lên cloud; **fixed cost vs variable cost**; chi phí ẩn on-premises (điện, làm mát, mặt bằng, nhân sự, phần cứng dư thừa); **BYOL vs License Included**; khái niệm **rightsizing**; lợi ích **automation**; **economies of scale**. | [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) |

### Domain 2: Security and Compliance (30%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **2.1** Understand the AWS shared responsibility model | Thành phần của **Shared Responsibility Model**: AWS = "security **OF** the cloud" (phần cứng, hạ tầng vật lý, Region/AZ/edge, hypervisor, phần mềm của managed service); khách hàng = "security **IN** the cloud" (dữ liệu, IAM, cấu hình, mã hóa, guest OS trên EC2); trách nhiệm **chung** (patch management, configuration management, awareness & training); trách nhiệm **dịch chuyển theo dịch vụ** (EC2 → khách patch OS; **RDS** → AWS patch OS + DB engine; **Lambda** → khách chỉ lo code + quyền). | [IAM_Identity_and_Access_Management](../../AWS_Services/IAM_Identity_and_Access_Management.md) · [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |
| **2.2** Understand AWS Cloud security, governance, and compliance concepts | Khái niệm **compliance & governance**; lợi ích bảo mật cloud (vd **encryption**); **nơi thu thập log bảo mật**; tìm thông tin compliance ở **AWS Artifact**; yêu cầu compliance khác nhau theo **địa lý/ngành** (AWS Compliance Programs); cách khách bảo vệ tài nguyên (**Inspector, Security Hub, GuardDuty, Shield**); **encryption in transit vs at rest**; dịch vụ governance: **CloudWatch** (monitoring), **CloudTrail** + **Config** (auditing), **access reports** (vd IAM credential report / IAM Access Analyzer) (reporting); yêu cầu compliance **khác nhau giữa các dịch vụ** (không phải dịch vụ nào cũng HIPAA/PCI eligible). | [CloudWatch_CloudTrail_Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) · [KMS_Security_Encryption](../../AWS_Services/KMS_Security_Encryption.md) · [Security_Detection_Response_Services](../../AWS_Services/Security/Security_Detection_Response_Services.md) · [Multi_Account_Governance_ControlTower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) |
| **2.3** Identify AWS access management capabilities | **IAM**; bảo vệ **root user**; **least privilege**; **IAM Identity Center**; access keys, **password policy**, lưu credential (**Secrets Manager**, **Systems Manager Parameter Store**); phương thức xác thực (**MFA**, Identity Center, **cross-account IAM role**); định nghĩa **group, user, custom policy, managed policy**; **tác vụ chỉ root làm được**; cách bảo vệ root (MFA, xóa access key, không dùng hằng ngày, centralized root access trong Organizations); **federated identity**. | [IAM_Identity_and_Access_Management](../../AWS_Services/IAM_Identity_and_Access_Management.md) · [Data_Protection_Secrets_Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) · [Multi_Account_Governance_ControlTower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) |
| **2.4** Identify components and resources for security | Năng lực bảo mật AWS cung cấp & tài liệu bảo mật; dịch vụ: **AWS WAF, Firewall Manager, Shield, GuardDuty**; sản phẩm bảo mật bên thứ ba trên **AWS Marketplace**; nguồn thông tin: **AWS Knowledge Center, AWS Security Center, AWS Security Blog**; dùng **Trusted Advisor** để phát hiện vấn đề bảo mật. | [Network_Security_WAF_Shield_Firewall](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md) · [Security_Detection_Response_Services](../../AWS_Services/Security/Security_Detection_Response_Services.md) · [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |

### Domain 3: Cloud Technology and Services (34%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **3.1** Define methods of deploying and operating in the AWS Cloud | Các cách provision & vận hành; cách truy cập dịch vụ: **Management Console**, **programmatic** (API, SDK, CLI), **IaC** (CloudFormation); chọn **one-time operation** (Console) vs **repeatable process** (IaC/script); **deployment models**: cloud (all-in), **hybrid**, **on-premises** (private cloud). | [CloudFormation_Systems_Manager](../../AWS_Services/CloudFormation_Systems_Manager.md) · [CI_CD_Developer_Tools](../../AWS_Services/CI_CD_Developer_Tools.md) |
| **3.2** Define the AWS global infrastructure | **Region, Availability Zone, edge location** và quan hệ giữa chúng; **HA bằng nhiều AZ**; **AZ không chia sẻ single point of failure** (nguồn điện, mạng, làm mát riêng); khi nào dùng **multi-Region** (DR, business continuity, low latency cho người dùng, **data sovereignty**); lợi ích edge location (CloudFront, Route 53, Global Accelerator). | [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Route53_DNS](../../AWS_Services/Route53_DNS.md) · [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) |
| **3.3** Identify AWS compute services | Dịch vụ compute; **EC2 instance types** (general purpose, compute optimized, memory optimized, accelerated computing, storage optimized); container (**ECS, EKS**, ECR); serverless compute (**Fargate, Lambda**); **Auto Scaling = elasticity**; mục đích **load balancer** (phân phối traffic, health check). Thêm: Elastic Beanstalk, Lightsail, Batch, Outposts (in-scope). | [EC2_Elastic_Compute_Cloud](../../AWS_Services/EC2_Elastic_Compute_Cloud.md) · [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) · [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) · [ELB_and_ASG_High_Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md) · [Other_Services_Deployment_Management](../../AWS_Services/Other_Services_Deployment_Management.md) |
| **3.4** Identify AWS database services | Database services & database migration; **DB tự quản trên EC2 vs managed DB**; relational (**RDS, Aurora**); NoSQL (**DynamoDB**); in-memory (**ElastiCache**); công cụ migration (**DMS, SCT**). Thêm: DocumentDB, Neptune (in-scope). | [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) · [DynamoDB_NoSQL_Databases](../../AWS_Services/DynamoDB_NoSQL_Databases.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) |
| **3.5** Identify AWS network services | Thành phần **VPC** (subnet, Internet Gateway, NAT Gateway…); bảo mật trong VPC (**network ACL, security group, Amazon Inspector**); mục đích **Route 53**; kết nối tới AWS (**AWS VPN, Direct Connect**). Thêm: CloudFront, Global Accelerator, PrivateLink, Transit Gateway, API Gateway (in-scope). | [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Route53_DNS](../../AWS_Services/Route53_DNS.md) · [Hybrid_Advanced_Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md) |
| **3.6** Identify AWS storage services | **Object storage** (S3) dùng khi nào; khác biệt **S3 storage classes**; block storage (**EBS, instance store**); file (**EFS, FSx**); cached file system (**Storage Gateway**); use case **lifecycle policy**; use case **AWS Backup**. Thêm: Elastic Disaster Recovery (in-scope). | [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [EBS_EFS_Storage](../../AWS_Services/EBS_EFS_Storage.md) · [FSx_StorageGateway_HybridStorage](../../AWS_Services/FSx_StorageGateway_HybridStorage.md) · [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) |
| **3.7** Identify AWS AI/ML services and analytics services | Dịch vụ AI/ML và tác vụ chúng làm (**SageMaker AI**, **Lex**, Comprehend, Polly, Rekognition, Textract, Transcribe, Translate, **Amazon Q**); dịch vụ analytics (**Athena, Kinesis, Glue, Amazon Quick**; thêm EMR, OpenSearch Service, Redshift). | [AI_Machine_Learning_Services](../../AWS_Services/AI_Machine_Learning_Services.md) · [AI_ML_Fundamentals_Responsible_AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [Analytics_Big_Data_Services](../../AWS_Services/Analytics_Big_Data_Services.md) · [Data_Engineering_Fundamentals](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) |
| **3.8** Identify services from other in-scope AWS service categories | Application integration (**EventBridge, SNS, SQS**); business application (**Amazon Connect, SES**); customer enablement (**AWS Support**); developer tools (**CodeBuild, CodePipeline, X-Ray**); end-user computing (**AppStream 2.0, WorkSpaces, WorkSpaces Secure Browser**); frontend web & mobile (**Amplify**); IoT (**IoT Core**). Kỹ năng: chọn dịch vụ gửi message/alert/notification; chọn dịch vụ cho nhu cầu business app; chọn hỗ trợ business; công cụ develop/deploy/troubleshoot; dịch vụ hiển thị **VM lên máy người dùng**; dịch vụ build frontend/mobile; dịch vụ quản lý thiết bị IoT. | [SQS_SNS_EventBridge_Decoupling](../../AWS_Services/SQS_SNS_EventBridge_Decoupling.md) · [Other_Services_Deployment_Management](../../AWS_Services/Other_Services_Deployment_Management.md) · [CI_CD_Developer_Tools](../../AWS_Services/CI_CD_Developer_Tools.md) · [CloudWatch_CloudTrail_Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) · [APIGateway_Cognito_StepFunctions](../../AWS_Services/APIGateway_Cognito_StepFunctions.md) |

### Domain 4: Billing, Pricing, and Support (12%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **4.1** Compare AWS pricing models | Compute purchasing options: **On-Demand, Reserved Instances, Spot, Savings Plans, Dedicated Hosts, Dedicated Instances, Capacity Reservations** — khi nào dùng loại nào; **RI flexibility** (Regional RI: linh hoạt AZ + instance size trong cùng family; **Convertible RI** đổi family/OS/tenancy); **RI trong AWS Organizations** (chiết khấu RI/Savings Plans được **chia sẻ** giữa các account trong consolidated billing, có thể tắt sharing); chi phí **data transfer** vào (inbound miễn phí) / ra (outbound internet tính phí; inter-Region tính phí; cross-AZ tính phí; cùng AZ qua private IP miễn phí); pricing của storage options & tiers. | [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [EC2_Elastic_Compute_Cloud](../../AWS_Services/EC2_Elastic_Compute_Cloud.md) · [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |
| **4.2** Understand resources for billing, budget, and cost management | Billing support & pricing info; **AWS Organizations**; **cost allocation tags**; **AWS Budgets** (cảnh báo trước/khi vượt ngưỡng) vs **Cost Explorer** (phân tích quá khứ, forecast); **AWS Pricing Calculator** (ước tính trước khi triển khai); **consolidated billing** & phân bổ chi phí; loại tag (**AWS-generated** vs **user-defined**, phải *activate* trong Billing) và quan hệ với **AWS Cost and Usage Report (CUR)**. | [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [Multi_Account_Governance_ControlTower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) · [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) |
| **4.3** Identify AWS technical resources and AWS Support options | Tài liệu/website chính thức (whitepapers, blogs, docs); **AWS Prescriptive Guidance, Knowledge Center, re:Post**; **Support plans**: Basic, **Business Support+**, **Enterprise Support**, **Unified Operations** (cập nhật 11/2026); **AWS Support Center**; vai trò **Trusted Advisor, AWS Health Dashboard, AWS Health API**; **AWS Trust & Safety** (báo cáo lạm dụng tài nguyên AWS); **AWS Partner Network** (ISV, System Integrator), lợi ích partner (training & certification, events, volume discounts); **AWS Marketplace** (cost management, governance & entitlement); hỗ trợ kỹ thuật: **AWS Professional Services**, **AWS solutions architects**. | [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |

---

## 4. Dịch Vụ In-Scope Theo Nhóm (exam guide v1.3)

| Nhóm | Dịch vụ in-scope |
|---|---|
| Analytics | Athena, EMR, Glue, Kinesis, OpenSearch Service, **Amazon Quick**, Redshift |
| Application Integration | EventBridge, SNS, SQS, Step Functions |
| Business Applications | Amazon Connect, Amazon SES |
| Cloud Financial Management | AWS Budgets, AWS Cost and Usage Reports, AWS Cost Explorer, AWS Marketplace |
| Compute | AWS Batch, EC2, Elastic Beanstalk, Lightsail, Outposts |
| Containers | ECR, ECS, EKS |
| Customer Enablement | AWS Support |
| Database | Aurora, DocumentDB, DynamoDB, ElastiCache, Neptune, RDS |
| Developer Tools | AWS CLI, CodeBuild, CodePipeline, X-Ray |
| End User Computing | AppStream 2.0, WorkSpaces, WorkSpaces Secure Browser |
| Frontend Web and Mobile | Amplify |
| IoT | AWS IoT Core |
| Machine Learning | Comprehend, Lex, Polly, **Amazon Q**, Rekognition, **SageMaker AI**, Textract, Transcribe, Translate |
| Management and Governance | Auto Scaling, CloudFormation, CloudTrail, CloudWatch, Compute Optimizer, Config, Control Tower, Health Dashboard, License Manager, Management Console, Organizations, Service Catalog, Service Quotas, Systems Manager, Trusted Advisor, Well-Architected Tool |
| Migration and Transfer | Application Discovery Service, Application Migration Service (MGN), DMS, Migration Evaluator, Migration Hub, SCT |
| Networking and Content Delivery | API Gateway, CloudFront, Direct Connect, Global Accelerator, PrivateLink, Route 53, Transit Gateway, VPC, AWS VPN (Site-to-Site VPN, Client VPN) |
| Security, Identity, and Compliance | Artifact, ACM, CloudHSM, Cognito, Detective, Directory Service, Firewall Manager, GuardDuty, IAM, IAM Identity Center, Inspector, KMS, Macie, RAM, Secrets Manager, Security Hub, Shield, WAF |
| Serverless | Fargate, Lambda |
| Storage | AWS Backup, EBS, EFS, Elastic Disaster Recovery, FSx, S3, S3 Glacier, Storage Gateway |

**Out-of-scope** (danh sách không đầy đủ theo guide):

| Nhóm | Dịch vụ out-of-scope |
|---|---|
| Analytics | AppFlow, Clean Rooms, Data Exchange, DataZone, MSK |
| Application Integration | AppFabric, Simple Workflow Service (SWF) |
| Compute | Copilot, **Wavelength** |
| Cost / Cloud Financial Management | Application Cost Profiler, DevPay, **Billing Conductor** |
| Customer Enablement | Activate, IQ, Amazon Managed Services (AMS) |
| Database | Keyspaces, MemoryDB, AppConfig |
| Developer Tools | Application Composer, CodeArtifact, **CodeDeploy**, CodeGuru, CloudShell, Device Farm |
| Game Tech / IoT | GameLift; IoT Device Defender, IoT Greengrass |
| Machine Learning | Fraud Detector, Personalize |
| Management and Governance | Chatbot, Data Lifecycle Manager, Launch Wizard |
| Media | Elemental (Appliances, MediaConnect, MediaConvert, MediaLive, MediaPackage, MediaTailor), IVS |
| Migration and Transfer | Migration Hub Refactor Spaces, **Transfer Family** |
| Networking | Cloud Map, Network Access Analyzer, Ground Station, VPC Lattice |
| Security | Cloud Directory, **Network Firewall** |
| Storage | **FSx for Lustre** (FSx nói chung vẫn in-scope) |

> ⚠️ **Lưu ý dịch vụ không có trong cả 2 danh sách**: Snow Family, DataSync, Audit Manager, Bedrock… không được liệt kê. Guide nói danh sách là *non-exhaustive*, nên vẫn có thể gặp ở mức nhận diện, nhưng không phải trọng tâm.

---

## 5. Thay Đổi So Với Phiên Bản Trước & So Sánh Chứng Chỉ Gần Nhất

### 5.1 CLF-C01 → CLF-C02 (thay đổi lớn, 2023)

| Domain | CLF-C01 (cũ) | CLF-C02 |
|---|:-:|:-:|
| Cloud Concepts | 26% | **24%** |
| Security and Compliance | 25% | **30%** |
| Technology / Cloud Technology and Services | 33% | **34%** |
| Billing and Pricing / Billing, Pricing, and Support | 16% | **12%** |

> Trọng số CLF-C01 là số tham khảo từ exam guide cũ (không còn trên trang AWS). CLF-C02 thêm: **AWS CAF**, **Well-Architected** sâu hơn (6 pillar gồm Sustainability), **migration strategies**, **AI/ML & analytics**, end-user computing, IoT.

### 5.2 Các cập nhật của exam guide CLF-C02 năm 2026 (v1.0 → v1.3, 24/06–29/10/2026)

| Điểm thay đổi | Chi tiết (cập nhật 11/2026) | Tài liệu cũ có thể ghi |
|---|---|---|
| Tên dịch vụ BI | **Amazon Quick** | Amazon QuickSight |
| Tên dịch vụ ML | **Amazon SageMaker AI** | Amazon SageMaker |
| End-user computing | **WorkSpaces Secure Browser** | WorkSpaces Web |
| Support plans (task 4.3) | Basic, **Business Support+**, **Enterprise Support**, **Unified Operations** | Basic, Developer, Business, Enterprise On-Ramp, Enterprise |
| Amazon Q | In-scope (ML) | Không có |
| Out-of-scope | Gỡ các dịch vụ đã ngừng khỏi danh sách: Elastic Transcoder, Elemental MediaStore, Lookout for Metrics, Lumberyard, Monitron, Panorama, RoboMaker, WorkDocs | Vẫn liệt kê |

> 🆕 **Thực tế dịch vụ 11/2026 (guide chưa phản ánh hết):**
> - **Developer Support** và **Business Support** (cũ) ngừng **01/01/2027**; **Enterprise On-Ramp** ngừng **01/01/2027** (khách được nâng lên Enterprise Support). Enterprise Support giảm mức tối thiểu còn **\$5,000/tháng** (cũ \$15,000). Business Support+ tối thiểu **\$29/tháng/account**. Ba gói cũ vẫn còn ở GovCloud (US).
> - **AppStream 2.0** đã đổi tên thành **Amazon WorkSpaces Applications** (guide vẫn ghi AppStream 2.0).
> - **Migration Hub / Application Discovery Service** không nhận khách mới từ 07/11/2025 (thay bằng **AWS Transform**) nhưng vẫn in-scope trong guide.
> - **Free Tier** mới (từ 15/07/2025): Free plan tới **\$200 credits** (\$100 khi đăng ký + tới \$100 khi khám phá dịch vụ), tối đa **6 tháng**; 30+ dịch vụ *always free*. Tài liệu cũ: "12-month free tier".
> - **Đổi/hủy Support plan** không còn nằm trong danh sách "root-user-only tasks" của IAM docs (tài liệu cũ vẫn liệt kê).

### 5.3 So sánh với chứng chỉ gần nhất

| Tiêu chí | **CLF-C02** | AIF-C01 (AI Practitioner) | SAA-C03 |
|---|---|---|---|
| Cấp độ | Foundational | Foundational | Associate |
| Phạm vi | Toàn bộ AWS Cloud ở mức "nhận diện" | AI/ML/GenAI, Bedrock, Responsible AI | Thiết kế kiến trúc |
| Thời gian / câu / phí | 90 phút · 65 · 100 USD | 90 phút · 65 · 100 USD | 130 phút · 65 · 150 USD |
| Điểm đậu | 700 | 700 | 720 |
| Độ sâu | "Dịch vụ X làm gì?" | "Kỹ thuật/dịch vụ AI nào phù hợp?" | "Kiến trúc nào tối ưu theo ràng buộc?" |

Xem [../README.md](../README.md) để chọn lộ trình CLF → SAA hoặc CLF → AIF.

---

## 6. Lộ Trình Học (4 tuần, ~1–1.5 giờ/ngày)

| Tuần | Chủ đề | Tài liệu | Mục tiêu đầu ra |
|:-:|---|---|---|
| **1** | D1 Cloud Concepts + Global Infrastructure | [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [AWS_Well_Architected_Framework](../../AWS_Services/AWS_Well_Architected_Framework.md) · [Disaster_Recovery_Migration](../../AWS_Services/Disaster_Recovery_Migration.md) | Thuộc 6 lợi ích cloud, 6 pillar WAF, 6 perspective CAF, 7 Rs; Region/AZ/edge |
| **2** | D2 Security & Compliance | [IAM_Identity_and_Access_Management](../../AWS_Services/IAM_Identity_and_Access_Management.md) · [KMS_Security_Encryption](../../AWS_Services/KMS_Security_Encryption.md) · [Security_Detection_Response_Services](../../AWS_Services/Security/Security_Detection_Response_Services.md) · [Network_Security_WAF_Shield_Firewall](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md) · [Data_Protection_Secrets_Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) · [CloudWatch_CloudTrail_Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) | Vẽ lại Shared Responsibility cho EC2/RDS/Lambda; phân biệt GuardDuty/Inspector/Macie/Detective/Security Hub; root-only tasks |
| **3a** | D3 Compute, Network, Storage, Database | [EC2_Elastic_Compute_Cloud](../../AWS_Services/EC2_Elastic_Compute_Cloud.md) · [ECS_Fargate_Containers](../../AWS_Services/ECS_Fargate_Containers.md) · [Lambda_Serverless_Architecture](../../AWS_Services/Lambda_Serverless_Architecture.md) · [VPC_Networking](../../AWS_Services/VPC_Networking.md) · [Route53_DNS](../../AWS_Services/Route53_DNS.md) · [S3_and_CloudFront_Storage](../../AWS_Services/S3_and_CloudFront_Storage.md) · [EBS_EFS_Storage](../../AWS_Services/EBS_EFS_Storage.md) · [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) · [DynamoDB_NoSQL_Databases](../../AWS_Services/DynamoDB_NoSQL_Databases.md) | Bảng "use case → dịch vụ" cho từng nhóm |
| **3b** | D3 AI/ML, Analytics, Integration, Dev tools, EUC, IoT | [AI_Machine_Learning_Services](../../AWS_Services/AI_Machine_Learning_Services.md) · [Analytics_Big_Data_Services](../../AWS_Services/Analytics_Big_Data_Services.md) · [SQS_SNS_EventBridge_Decoupling](../../AWS_Services/SQS_SNS_EventBridge_Decoupling.md) · [Other_Services_Deployment_Management](../../AWS_Services/Other_Services_Deployment_Management.md) · [CI_CD_Developer_Tools](../../AWS_Services/CI_CD_Developer_Tools.md) | Nhận diện 9 dịch vụ AI in-scope bằng 1 câu; SNS vs SQS vs EventBridge vs SES |
| **4** | D4 Billing, Pricing, Support + ôn tập | [Cost_Optimization_Database_Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md) · [Cloud_Foundations_Billing_Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [Multi_Account_Governance_ControlTower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) · [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md) · [Practice_Questions.md](./Practice_Questions.md) | Phân biệt Budgets/Cost Explorer/Pricing Calculator/CUR; Support plans; làm 65 câu luyện tập ≥ 80% |

> Ôn chéo phản xạ từ khóa tổng: [00_MASTER_REFLEX](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [09_COST](../../KEYWORD_QUICK_SELECT/09_COST.md) · [05_SECURITY](../../KEYWORD_QUICK_SELECT/05_SECURITY.md) · [SERVICE_DEFINITIONS](../../KEYWORD_QUICK_SELECT/SERVICE_DEFINITIONS.md) · [15_SERVICE_UPDATES_2024_2026](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md).

---

## 7. Chiến Thuật Làm Bài & Bẫy Thường Gặp

### 7.1 Chiến thuật
1. **~83 giây/câu** (90 phút / 65 câu). Câu CLF ngắn — làm vòng 1 trong ~55 phút, flag câu phân vân, vòng 2 rà lại.
2. **Không bỏ trống** — không trừ điểm khi đoán.
3. Câu **multiple response** ghi rõ "Choose TWO/THREE" — chọn **đúng số lượng**.
4. Gặp câu hỏi "**MOST cost-effective / LEAST operational overhead**" → ưu tiên **managed / serverless**.
5. 15 câu unscored lẫn trong đề — gặp câu lạ (dịch vụ ít gặp) đừng hoảng, có thể là câu thử nghiệm.
6. Đọc **động từ chính**: *monitor* (CloudWatch) ≠ *audit API* (CloudTrail) ≠ *record config* (Config) ≠ *recommend* (Trusted Advisor).

### 7.2 Bẫy thường gặp

| # | Bẫy | Đáp án đúng |
|:-:|---|---|
| 1 | "Ai patch OS của RDS?" | **AWS** (khách chỉ lo DB users, SG, mã hóa, backup window). EC2 → **khách** patch guest OS |
| 2 | "Tải báo cáo SOC/PCI/ISO" | **AWS Artifact** — không phải Trusted Advisor, không phải Config |
| 3 | "Ai gọi API xóa bucket?" | **CloudTrail** — CloudWatch chỉ là metric/log/alarm |
| 4 | "Cảnh báo khi chi phí *sắp* vượt ngân sách" | **AWS Budgets** — Cost Explorer chỉ phân tích/forecast, không đặt ngưỡng cảnh báo chủ động |
| 5 | "Ước tính chi phí **trước khi** lên AWS" | **AWS Pricing Calculator** — không phải Cost Explorer (cần dữ liệu đã dùng) |
| 6 | "Workload có thể bị gián đoạn, rẻ nhất" | **Spot** (tới 90%) — không phải Reserved |
| 7 | "Steady-state 1–3 năm, linh hoạt family/Region/compute (EC2+Fargate+Lambda)" | **Compute Savings Plans** — không phải Standard RI |
| 8 | "Designated TAM" | **Enterprise Support** trở lên (Unified Operations cũng có). Basic/Business Support+ **không** có TAM |
| 9 | "AZ là 1 data center" | Sai — AZ gồm **một hoặc nhiều** data center rời rạc, nguồn/mạng dư thừa |
| 10 | "Edge location chạy EC2" | Sai — edge location phục vụ CloudFront/Route 53/Global Accelerator; low latency compute gần user là Local Zones/Outposts |
| 11 | "Security group stateless" | Sai — **SG stateful**, **NACL stateless**; SG chỉ có Allow, NACL có Allow + Deny |
| 12 | "Dịch vụ nào out-of-scope nhưng hay xuất hiện làm nhiễu" | Wavelength, Network Firewall, CodeDeploy, Transfer Family — thường là **đáp án nhiễu** |
| 13 | Support plan tên cũ (Developer/Business/Enterprise On-Ramp) | Đề cũ vẫn có thể hỏi — nhớ quy tắc: TAM → Enterprise; phản hồi < 15 phút critical → Enterprise; < 5 phút → Unified Operations (mới) |
| 14 | "Đổi Support plan cần root" | Tài liệu cũ: đúng; IAM docs 11/2026 **không còn** liệt kê. Nếu đề vẫn hỏi theo đáp án cũ, xét các lựa chọn khác trước (close account, đổi email root, MFA Delete S3…) |

---

## 8. Liên Kết

- ⚡ Phản xạ từ khóa CLF-C02: [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md)
- 📝 65 câu luyện tập tự soạn: [Practice_Questions.md](./Practice_Questions.md)
- 🎓 Hub toàn bộ chứng chỉ: [../README.md](../README.md)
- 🗺️ Bản đồ kiến thức: [_KNOWLEDGE_MAP.md](../../AWS_Services/_KNOWLEDGE_MAP.md)
