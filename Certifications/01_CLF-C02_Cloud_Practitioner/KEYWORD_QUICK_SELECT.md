# ⚡ CLF-C02 — Keyword Quick Select

> **Cách dùng**: Nhấn `Ctrl + F` tìm từ khóa trong đề $\rightarrow$ đọc ✅ **CHỌN** $\rightarrow$ đọc 💡 **Vì Sao / Móc Nhớ** $\rightarrow$ gạch ❌ **KHÔNG CHỌN** (~~đáp án nhiễu~~).
> Bảng bám sát exam guide CLF-C02 v1.3 (29/10/2026), sắp theo 4 domain: D1 24% · D2 30% · D3 34% · D4 12%. Chỗ có số liệu đổi gần đây được đánh dấu **(cập nhật 11/2026)** kèm giá trị cũ vì đề có thể còn dùng số cũ.
> Xem bản đồ kỳ thi: [README.md](./README.md).

---

## 🟦 DOMAIN 1: CLOUD CONCEPTS (24%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"trade upfront capital expense for variable expense"** | **Trade fixed expense for variable expense** (CapEx → OpEx) | Trả theo mức dùng thực tế thay vì mua máy trước. | ~~Economies of scale~~ |
| **"lower pay-as-you-go prices because AWS aggregates usage of many customers"** | **Benefit from massive economies of scale** | Hàng trăm nghìn khách gộp lại $\rightarrow$ AWS mua rẻ hơn $\rightarrow$ giảm giá. | ~~Variable expense~~ ~~Elasticity~~ |
| **"no need to predict infrastructure needs / avoid idle or over-provisioned capacity"** | **Stop guessing capacity** | Scale theo nhu cầu thực, không đoán trước. | ~~High availability~~ |
| **"deploy to multiple Regions in minutes", "reach customers worldwide"** | **Go global in minutes** (global reach) | Hạ tầng toàn cầu sẵn có. | ~~Agility~~ (gần đúng nhưng kém cụ thể) |
| **"automatically add/remove resources to match demand"** | **Elasticity** | Elastic = co giãn **tự động** cả hai chiều theo tải. | ~~Scalability~~ (chỉ khả năng mở rộng) ~~High availability~~ |
| **"system keeps running when a component fails"** | **High availability / fault tolerance** | Dùng nhiều AZ, không single point of failure. | ~~Elasticity~~ ~~Agility~~ |
| **"pillar: automatically recover from failure, test recovery procedures"** | **Reliability** | Reliability = phục hồi, scale ngang, quản lý thay đổi bằng automation. | ~~Performance Efficiency~~ ~~Operational Excellence~~ |
| **"pillar: perform operations as code, make frequent small reversible changes"** | **Operational Excellence** | Ops as code, học từ sự cố, runbook. | ~~Reliability~~ |
| **"pillar: implement strong identity foundation, traceability, protect data"** | **Security** | IAM least privilege, bật traceability (log), mã hóa. | ~~Reliability~~ |
| **"pillar: use serverless, go global in minutes, experiment more often"** | **Performance Efficiency** | Chọn đúng loại & kích thước tài nguyên, dùng công nghệ tiên tiến dưới dạng dịch vụ. | ~~Cost Optimization~~ |
| **"pillar: adopt consumption model, measure overall efficiency, stop spending on undifferentiated heavy lifting"** | **Cost Optimization** | Trả theo dùng, phân bổ chi phí (tags). | ~~Sustainability~~ |
| **"pillar: minimize environmental impact, maximize utilization, reduce downstream impact"** | **Sustainability** (pillar thứ 6) | Pillar mới nhất (2021) — tối đa hóa utilization, dùng phần cứng hiệu quả (vd Graviton). | ~~Cost Optimization~~ |
| **"review workload against best practices, free tool"** | **AWS Well-Architected Tool** | Tool trong console đánh giá theo 6 pillar & lenses. | ~~Trusted Advisor~~ (kiểm tra tài nguyên, không review kiến trúc) |
| **"CAF perspective: skills, training, organizational change, culture"** | **People** perspective | 6 perspective: Business, People, Governance (business-side); Platform, Security, Operations (technical). | ~~Governance~~ |
| **"CAF business outcomes"** | **Reduced business risk, improved ESG performance, increased revenue, increased operational efficiency** | Đúng 4 ví dụ exam guide nêu (task 1.3). | ~~Lower headcount~~ |
| **"move app to AWS with no code changes, fastest" (lift-and-shift)** | **Rehost** → **AWS Application Migration Service (MGN)** | Rehost = chuyển nguyên VM, không sửa code. | ~~Refactor~~ ~~Replatform~~ |
| **"move to managed DB with minor optimization, no core architecture change" (lift-tinker-shift)** | **Replatform** (vd DB on-prem → RDS) | Sửa nhỏ để tận dụng managed service. | ~~Rehost~~ ~~Refactor~~ |
| **"re-architect to cloud-native / microservices / serverless"** | **Refactor / Re-architect** | Tốn công nhất, lợi nhiều nhất. | ~~Replatform~~ |
| **"migrate database with minimal downtime, keep source in sync"** | **AWS DMS** (ongoing replication / CDC) | "Database replication" là chiến lược migration exam guide nêu. | ~~SCT~~ (chỉ chuyển schema) ~~Backup/restore~~ |
| **"bring existing Windows/SQL Server license"** | **BYOL** (+ Dedicated Hosts nếu license theo socket/core) | BYOL tận dụng license sẵn có; License Included = giá đã gồm license. | ~~License Included~~ |
| **"match instance size to actual workload to reduce cost"** | **Rightsizing** (dùng **AWS Compute Optimizer**) | Downsize instance dư tài nguyên. | ~~Scale out~~ |

---

## 🟥 DOMAIN 2: SECURITY AND COMPLIANCE (30%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"physical security of data centers", "hypervisor", "hardware"** | **AWS responsibility** (security OF the cloud) | AWS lo từ hạ tầng vật lý đến virtualization layer. | ~~Customer~~ |
| **"guest OS patching on EC2", "security group config", "customer data"** | **Customer responsibility** (security IN the cloud) | EC2 là IaaS — khách lo OS trở lên. | ~~AWS~~ |
| **"patch DB engine / OS of Amazon RDS"** | **AWS** | RDS managed: AWS patch OS + engine; khách lo DB user, SG, encryption option. | ~~Customer~~ |
| **"shared controls"** | **Patch management, configuration management, awareness & training** | AWS làm phần hạ tầng, khách làm phần của mình. | ~~Physical security~~ |
| **"download SOC 2, PCI DSS, ISO reports", "accept BAA agreement"** | **AWS Artifact** | Cổng tài liệu compliance tự phục vụ, miễn phí. | ~~Trusted Advisor~~ ~~AWS Config~~ ~~Security Hub~~ |
| **"who made this API call / which user deleted the resource"** | **AWS CloudTrail** | CloudTrail = "camera an ninh" ghi API activity. | ~~CloudWatch~~ ~~Config~~ |
| **"history of resource configuration, compliance rules"** | **AWS Config** | Config = "nhật ký cấu hình" + đánh giá rule. | ~~CloudTrail~~ |
| **"CPU metrics, alarms, application logs"** | **Amazon CloudWatch** | Monitoring hiệu năng & log. | ~~CloudTrail~~ |
| **"intelligent threat detection from CloudTrail, VPC Flow Logs, DNS logs"** | **Amazon GuardDuty** | ML phát hiện hành vi bất thường, crypto-mining, credential bị lộ. | ~~Inspector~~ ~~Macie~~ |
| **"scan EC2, ECR images, Lambda for software vulnerabilities (CVE), network exposure"** | **Amazon Inspector** | Inspector = "khám bệnh" lỗ hổng phần mềm. | ~~GuardDuty~~ |
| **"discover PII / sensitive data in S3"** | **Amazon Macie** | Macie = ML tìm dữ liệu nhạy cảm trong S3. | ~~GuardDuty~~ ~~Inspector~~ |
| **"single dashboard aggregating security findings, security standards score"** | **AWS Security Hub** | Gom finding từ GuardDuty/Inspector/Macie… (cập nhật 11/2026: bản chấm điểm tiêu chuẩn đổi tên **Security Hub CSPM**). | ~~CloudWatch dashboard~~ |
| **"DDoS protection, free, automatic, L3/L4"** | **AWS Shield Standard** | Miễn phí cho mọi khách. | ~~Shield Advanced~~ ~~WAF~~ |
| **"DDoS 24/7 response team (SRT), cost protection for scaling during attack"** | **AWS Shield Advanced** | Trả phí; có DDoS cost protection. | ~~Shield Standard~~ |
| **"block SQL injection / XSS / by IP or country, L7"** | **AWS WAF** | Firewall tầng ứng dụng cho CloudFront/ALB/API Gateway. | ~~Security Group~~ ~~Shield~~ |
| **"centrally manage WAF/Shield rules across accounts in Organizations"** | **AWS Firewall Manager** | Quản lý tập trung policy bảo mật đa account. | ~~WAF~~ (từng account) |
| **"buy third-party firewall / security software"** | **AWS Marketplace** | Catalog sản phẩm bên thứ ba. | ~~AWS Artifact~~ |
| **"managed encryption keys, integrated with S3/EBS"** | **AWS KMS** | Multi-tenant, quản lý & audit key qua CloudTrail. | ~~CloudHSM~~ |
| **"dedicated single-tenant hardware HSM, customer full control of keys"** | **AWS CloudHSM** | FIPS 140-3 Level 3 (cập nhật 11/2026; tài liệu cũ: 140-2 Level 3). | ~~KMS~~ |
| **"store & automatically rotate DB credentials / API keys"** | **AWS Secrets Manager** | Rotation tự động tích hợp RDS. | ~~Parameter Store~~ (không auto-rotate native) ~~hard-code~~ |
| **"temporary credentials, cross-account access, EC2 accessing S3"** | **IAM role** | Role cấp credential tạm thời qua STS — không dùng access key dài hạn. | ~~IAM user access keys~~ |
| **"single sign-on to multiple AWS accounts with corporate identity"** | **AWS IAM Identity Center** | SSO + federated identity (SAML/IdP). | ~~IAM users per account~~ ~~Cognito~~ |
| **"protect root user"** | **Bật MFA, không tạo/xóa root access keys, dùng root chỉ cho root-only tasks** | Root có toàn quyền, không giới hạn được bằng IAM policy trong account. | ~~Share root password~~ |
| **"task only root user can do"** | **Đổi email/password root, close account (standalone), restore IAM admin permission, activate IAM access to Billing, register RI Marketplace seller, enable S3 MFA Delete** | Theo IAM docs 11/2026. "Change/cancel Support plan" có trong tài liệu cũ, **không còn** trong danh sách hiện tại. | ~~Create IAM user~~ ~~Launch EC2~~ |
| **"report AWS resources used for spam/phishing/DDoS"** | **AWS Trust & Safety team** | Báo cáo lạm dụng tài nguyên AWS. | ~~AWS Support case~~ ~~Shield~~ |

---

## 🟩 DOMAIN 3: CLOUD TECHNOLOGY AND SERVICES (34%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"repeatable, version-controlled infrastructure deployment"** | **AWS CloudFormation** (IaC) | Template JSON/YAML $\rightarrow$ stack lặp lại được. | ~~Management Console~~ (one-time) |
| **"isolated location within a Region, independent power/network"** | **Availability Zone** | ≥ 1 data center, không chung single point of failure. | ~~Edge location~~ ~~Region~~ |
| **"high availability within a Region"** | **Deploy across multiple AZs** | Multi-AZ = HA; multi-Region = DR / latency / sovereignty. | ~~Multiple edge locations~~ |
| **"cache content close to users globally"** | **Amazon CloudFront** (edge locations) | CDN. | ~~Route 53~~ ~~Global Accelerator~~ |
| **"machine learning / HPC / batch high CPU"** | **Compute optimized (C)** | C = Compute; M = general; R = memory (RAM); I/D = storage; P/G/Inf/Trn = accelerated. | ~~Memory optimized~~ |
| **"run containers without managing servers"** | **AWS Fargate** (với ECS/EKS) | Serverless compute cho container. | ~~EC2 launch type~~ |
| **"run code on event, no servers, ≤ 15 min"** | **AWS Lambda** | Trả theo request + thời gian chạy. | ~~EC2~~ ~~Batch~~ |
| **"upload code, AWS handles capacity, load balancing, scaling (PaaS)"** | **AWS Elastic Beanstalk** | Developer chỉ upload code. | ~~CloudFormation~~ ~~Lightsail~~ |
| **"distribute incoming traffic across targets, health checks"** | **Elastic Load Balancing** | Mục đích load balancer (task 3.3). | ~~Auto Scaling~~ |
| **"add/remove EC2 automatically by demand"** | **Auto Scaling** | Auto scaling = elasticity. | ~~ELB~~ |
| **"managed relational DB, less admin"** | **Amazon RDS** / **Aurora** (MySQL/PostgreSQL-compatible, hiệu năng cao hơn) | AWS lo patch, backup, Multi-AZ. | ~~DynamoDB~~ |
| **"NoSQL key-value, single-digit ms, serverless"** | **Amazon DynamoDB** | Scale gần như vô hạn. | ~~RDS~~ |
| **"in-memory cache to reduce DB load, microsecond"** | **Amazon ElastiCache** | Redis OSS / Valkey / Memcached. | ~~DynamoDB~~ ~~MemoryDB~~ (out-of-scope) |
| **"convert Oracle schema to PostgreSQL" (heterogeneous)** | **AWS SCT** + DMS | SCT chuyển schema; DMS chuyển dữ liệu. | ~~DMS alone~~ |
| **"stateless subnet-level firewall with allow & deny rules"** | **Network ACL** | NACL: stateless, có Allow + Deny, gắn subnet. Ngược lại **Security group**: stateful, chỉ Allow, gắn ENI/instance. | ~~Security group~~ |
| **"DNS, domain registration, health-check routing"** | **Amazon Route 53** | DNS toàn cầu, nhiều routing policy. | ~~CloudFront~~ |
| **"dedicated private connection, consistent performance, not over internet"** | **AWS Direct Connect** | Đường riêng; triển khai lâu (tuần–tháng). | ~~Site-to-Site VPN~~ |
| **"quick encrypted connection over internet to on-prem"** | **AWS Site-to-Site VPN** | IPsec qua internet, dựng nhanh. | ~~Direct Connect~~ |
| **"object storage for unlimited files, static website, data lake"** | **Amazon S3** | Object storage; block = EBS; file = EFS/FSx. | ~~EBS~~ ~~EFS~~ |
| **"unknown or changing access patterns"** | **S3 Intelligent-Tiering** | Tự chuyển tầng, không phí retrieval. | ~~S3 Standard-IA~~ |
| **"archive, retrieval in milliseconds"** / **"minutes–hours"** / **"lowest cost, 12–48 h, 7–10 years retention"** | **Glacier Instant Retrieval** / **Glacier Flexible Retrieval** / **Glacier Deep Archive** | Deep Archive rẻ nhất. | ~~S3 Standard~~ |
| **"automatically move objects to cheaper class after 30/90 days, delete old"** | **S3 Lifecycle policy** | Use case lifecycle (task 3.6). | ~~Manual scripts~~ |
| **"block storage attached to one EC2, persists after stop"** | **Amazon EBS** | Gắn trong 1 AZ. | ~~Instance store~~ |
| **"shared Linux file system for many EC2 (NFS)"** | **Amazon EFS** | Elastic, nhiều AZ. | ~~EBS~~ |
| **"on-prem apps access cloud storage with local cache"** | **AWS Storage Gateway** | Cached file system (hybrid). | ~~Direct Connect~~ |
| **"centralize & automate backups across services"** | **AWS Backup** | Backup plan cho EBS/RDS/DynamoDB/EFS… | ~~S3 lifecycle~~ |
| **"build, train, deploy custom ML models"** | **Amazon SageMaker AI** | Nền tảng ML đầy đủ (cập nhật 11/2026: tên cũ Amazon SageMaker). | ~~Rekognition~~ |
| **"chatbot / conversational interface (voice & text)"** | **Amazon Lex** | Công nghệ của Alexa. | ~~Polly~~ ~~Connect~~ |
| **"text to speech"** / **"speech to text"** | **Amazon Polly** / **Amazon Transcribe** | Polly nói; Transcribe chép lời. | Đảo ngược nhau |
| **"generative AI assistant for business data / developers"** | **Amazon Q** (Q Business / Q Developer) | Trợ lý GenAI in-scope. | ~~Lex~~ |
| **"SQL query directly on S3, serverless"** | **Amazon Athena** | Trả theo dữ liệu quét. | ~~Redshift~~ |
| **"data warehouse, petabyte-scale analytics"** | **Amazon Redshift** | OLAP. | ~~RDS~~ |
| **"real-time streaming data ingestion"** | **Amazon Kinesis** | Clickstream, IoT telemetry. | ~~SQS~~ ~~MSK~~ (out-of-scope) |
| **"serverless ETL, data catalog"** | **AWS Glue** | ETL + Data Catalog. | ~~EMR~~ |
| **"BI dashboards & visualizations"** | **Amazon Quick** (cập nhật 11/2026; tên cũ **Amazon QuickSight**) | Exam guide v1.3 dùng tên Amazon Quick. | ~~CloudWatch dashboards~~ |
| **"decouple components with message queue"** | **Amazon SQS** | Pull-based, buffer. | ~~SNS~~ |
| **"send alerts/notifications to many subscribers (email, SMS, Lambda)"** | **Amazon SNS** | Pub/sub push. | ~~SQS~~ ~~SES~~ |
| **"event bus, route events between SaaS & AWS services, schedule"** | **Amazon EventBridge** | Event-driven. | ~~SNS~~ |
| **"send marketing/transactional emails"** | **Amazon SES** | Email service. | ~~SNS~~ |
| **"cloud contact center"** | **Amazon Connect** | Call center omnichannel. | ~~Lex~~ (chỉ là bot) |
| **"build & compile code, run tests"** / **"automate release pipeline"** | **AWS CodeBuild** / **AWS CodePipeline** | CI vs CD orchestration. | ~~CodeDeploy~~ (out-of-scope CLF) |
| **"trace requests, find performance bottlenecks in distributed app"** | **AWS X-Ray** | Tool troubleshoot ứng dụng. | ~~CloudTrail~~ |
| **"virtual desktop for employees (DaaS)"** | **Amazon WorkSpaces** | Desktop Windows/Linux. | ~~AppStream 2.0~~ |
| **"stream a single desktop application to browser"** | **Amazon AppStream 2.0** (cập nhật 11/2026: đổi tên **Amazon WorkSpaces Applications**) | Chỉ stream app, không phải cả desktop. | ~~WorkSpaces~~ |
| **"secure browser access to internal websites/SaaS"** | **Amazon WorkSpaces Secure Browser** | Tên cũ WorkSpaces Web. | ~~Client VPN~~ |
| **"build & host full-stack web/mobile app quickly"** | **AWS Amplify** | Frontend web & mobile. | ~~Elastic Beanstalk~~ |
| **"connect & manage IoT devices, MQTT"** | **AWS IoT Core** | Exam guide chỉ yêu cầu IoT Core (Greengrass out-of-scope). | ~~Kinesis~~ |

---

## 🟨 DOMAIN 4: BILLING, PRICING, AND SUPPORT (12%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"short-term, unpredictable, cannot be interrupted"** | **On-Demand** | Không cam kết. | ~~Spot~~ ~~RI~~ |
| **"steady-state, 1 or 3 years, specific instance type"** | **Reserved Instances / EC2 Instance Savings Plans** (tới 72%) | Cam kết dài hạn. | ~~Spot~~ |
| **"flexible across instance family, Region, Fargate & Lambda"** | **Compute Savings Plans** (tới 66%) | Linh hoạt nhất trong cam kết. | ~~Standard RI~~ |
| **"fault-tolerant, can be interrupted, cheapest"** | **Spot Instances** (tới 90%) | Bị thu hồi với cảnh báo 2 phút. | ~~On-Demand~~ |
| **"BYOL per-socket/core, physical server visibility"** | **Dedicated Hosts** | Thấy socket/core. | ~~Dedicated Instances~~ |
| **"guarantee capacity in specific AZ, no long-term commitment"** | **On-Demand Capacity Reservations** | Giữ chỗ capacity, tính giá On-Demand. | ~~Savings Plans~~ (không giữ chỗ) |
| **"change instance family/OS during RI term"** | **Convertible RI** | Standard RI chỉ đổi size (trong family), AZ, network. | ~~Standard RI~~ |
| **"RI discount applies to other accounts"** | **Consolidated billing (AWS Organizations)** — chiết khấu RI/SP chia sẻ trong org | Có thể tắt RI sharing. | ~~Mua RI cho từng account~~ |
| **"data transfer IN to AWS"** | **Miễn phí** | Inbound từ internet không tính phí. | ~~Charged~~ |
| **"data transfer OUT to internet / between Regions"** | **Tính phí** | Outbound & inter-Region trả tiền; cross-AZ cũng tính phí; cùng AZ qua private IP miễn phí. | ~~Free~~ |
| **"alert when cost/usage forecast exceeds threshold"** | **AWS Budgets** | Budget + alert (email/SNS), budget actions. | ~~Cost Explorer~~ |
| **"visualize & analyze past spending, forecast trends"** | **AWS Cost Explorer** | Phân tích chi phí 13 tháng + forecast. | ~~Budgets~~ |
| **"estimate cost of planned architecture before deploying"** | **AWS Pricing Calculator** | Ước tính trước. | ~~Cost Explorer~~ ~~TCO Calculator~~ (đã ngừng) |
| **"most detailed hourly/line-item billing data, export to S3, Athena"** | **AWS Cost and Usage Report (CUR)** | Dữ liệu billing chi tiết nhất. | ~~Cost Explorer~~ |
| **"allocate cost by department/project"** | **Cost allocation tags** (user-defined + AWS-generated, phải *activate*) | Tag hiện trong CUR/Cost Explorer. | ~~Separate credit cards~~ |
| **"single bill for multiple accounts, volume discounts"** | **AWS Organizations — consolidated billing** | Gộp usage $\rightarrow$ tier giá rẻ hơn. | ~~Control Tower~~ (governance) |
| **"recommendations for cost, security, fault tolerance, performance, service limits, operational excellence"** | **AWS Trusted Advisor** | Basic: service limits + một số check Security/Fault tolerance; gói trả phí: toàn bộ check (Business Support+: 500+ check). | ~~Config~~ ~~Inspector~~ |
| **"AWS service events affecting YOUR resources"** | **AWS Health Dashboard** (account-specific) + **AWS Health API** | Thông báo sự kiện có ảnh hưởng tới tài nguyên của bạn. | ~~CloudWatch~~ ~~status page chung~~ |
| **"lowest-cost plan with 24/7 technical support for production"** | **Business Support+** (min \$29/tháng/account — cập nhật 11/2026) | Gói cũ: Developer (giờ hành chính, email) & Business (24/7) — **ngừng 01/01/2027**. | ~~Basic~~ ~~Enterprise~~ |
| **"designated Technical Account Manager (TAM)"** | **Enterprise Support** (min \$5,000/tháng, cũ \$15,000) hoặc **Unified Operations** | Enterprise On-Ramp (TAM pool) ngừng 01/01/2027. | ~~Business Support+~~ ~~Basic~~ |
| **"< 15 min response business/production-critical system down"** | **Enterprise Support** | Business Support+: < 30 phút; Unified Operations: < 5 phút. | ~~Business Support+~~ |
| **"mission-critical, < 5 min response, 24/7 workload monitoring, Incident Management Engineer"** | **AWS Unified Operations** (min \$50K/tháng) | Gói cao nhất (cập nhật 11/2026). | ~~Enterprise Support~~ |
| **"community Q&A forum by AWS"** | **AWS re:Post** | Thay AWS Forums. | ~~Knowledge Center~~ |
| **"prescriptive migration/modernization patterns, guides"** | **AWS Prescriptive Guidance** | Hướng dẫn chiến lược & pattern. | ~~Whitepapers~~ |
| **"consulting firm to help migrate (implementation)"** | **AWS Partner — System Integrator (SI) / consulting partner** | APN: ISV (bán phần mềm) vs SI (dịch vụ). | ~~ISV~~ |
| **"software vendor selling on AWS"** | **Independent Software Vendor (ISV)** qua **AWS Marketplace** | Marketplace: mua/bán, quản lý entitlement, private offer. | ~~SI~~ |
| **"try AWS free for new account"** | **AWS Free Tier** — Free plan tới \$200 credits, tối đa 6 tháng (cập nhật 11/2026; từ 15/07/2025) | Tài liệu cũ: "12-month free tier" + always free + trials. | ~~Always paid~~ |

---

## 🎯 Top Bẫy CLF-C02

1. **CloudTrail vs CloudWatch vs Config** — *who did* (CloudTrail) · *how is it performing* (CloudWatch) · *what changed in config / compliant?* (Config).
2. **Budgets vs Cost Explorer vs Pricing Calculator vs CUR** — cảnh báo · phân tích quá khứ · ước tính tương lai · dữ liệu chi tiết nhất.
3. **Shared Responsibility thay đổi theo dịch vụ** — EC2 (khách patch OS) ≠ RDS (AWS patch) ≠ Lambda (khách chỉ lo code).
4. **AWS Artifact** là nơi lấy báo cáo compliance — không phải Trusted Advisor/Security Hub.
5. **GuardDuty (threat) vs Inspector (vulnerability) vs Macie (PII trong S3) vs Detective (điều tra)**.
6. **Security group stateful / NACL stateless**.
7. **Elasticity ≠ Scalability ≠ High availability** — elasticity là tự động co giãn *cả hai chiều*.
8. **Savings Plans không giữ chỗ capacity** — cần chắc chắn có capacity ở 1 AZ → **Capacity Reservations**.
9. **Support plan mới (cập nhật 11/2026)**: Basic · Business Support+ · Enterprise · Unified Operations. Đề/tài liệu cũ: Developer · Business · Enterprise On-Ramp · Enterprise → logic chọn vẫn theo *TAM / thời gian phản hồi / 24-7*.
10. **Tên dịch vụ đổi**: QuickSight → **Amazon Quick**; SageMaker → **SageMaker AI**; WorkSpaces Web → **WorkSpaces Secure Browser**; AppStream 2.0 → **WorkSpaces Applications**.
11. **Dịch vụ out-of-scope làm nhiễu**: Wavelength, Network Firewall, CodeDeploy, Transfer Family, MSK, MemoryDB, Personalize — thường không phải đáp án.
12. **Data transfer**: vào miễn phí, ra internet & giữa Region tính phí.

➡️ Phản xạ tổng hợp mọi chứng chỉ: [00_MASTER_REFLEX.md](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · Chi phí: [09_COST.md](../../KEYWORD_QUICK_SELECT/09_COST.md) · Bảo mật: [05_SECURITY.md](../../KEYWORD_QUICK_SELECT/05_SECURITY.md)
