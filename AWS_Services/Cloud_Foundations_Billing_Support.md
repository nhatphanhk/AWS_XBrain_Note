# Tài Liệu Học Tập Chuyên Sâu: Nền Tảng Đám Mây AWS, Global Infrastructure, Pricing, Billing & Support (Cloud Foundations)

> **Tài liệu chuẩn hóa nền tảng đám mây**: Hướng dẫn toàn diện về Cloud Concepts, AWS Global Infrastructure, Shared Responsibility Model, Well-Architected, AWS CAF, chiến lược migration 7Rs, mô hình giá & purchasing options, Free Tier, bộ công cụ Billing & Cost Management, AWS Support plans, Marketplace, Partner Network, Trusted Advisor, AWS Health và Compliance (cập nhật 11/2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (giữ nguyên 100% thuật ngữ, tên dịch vụ, API và tham số tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ trực tiếp **AWS Certified Cloud Practitioner (CLF-C02)** (cả 4 domain) và **AWS Certified AI Business Strategist (AIB-C01)** (phần CAF, Shared Responsibility cho AI, Pricing Calculator, Cost Explorer, Savings Plans, Marketplace, cấu trúc giá dịch vụ AI). Đồng thời là nền móng cho mọi chứng chỉ Associate/Professional.  
> **Lưu ý cập nhật quan trọng**: AWS Support đã tái cấu trúc (Business Support+, Unified Operations; Developer/Business/Enterprise On-Ramp ngừng ngày 01/01/2027), Free Tier chuyển sang **mô hình credit** (từ 15/07/2025), **Database Savings Plans** ra đời, Migration Hub / Application Discovery Service / Snowball Edge đóng với khách hàng mới. Đề thi và tài liệu cũ có thể vẫn dùng số liệu cũ — tài liệu này ghi rõ cả hai.

---

## 1. Tổng Quan Dịch Vụ (Service Overview)

### 1. Cloud Computing là gì & 6 lợi thế của AWS Cloud

**Cloud computing** = cung cấp tài nguyên IT **theo yêu cầu (on-demand)** qua Internet với mô hình **pay-as-you-go**. Theo NIST có 5 đặc tính: **On-demand self-service**, **Broad network access**, **Resource pooling** (multi-tenancy), **Rapid elasticity**, **Measured service**.

| # | 6 Advantages of Cloud Computing (whitepaper "Overview of AWS") | Từ khóa đề thi |
| :--- | :--- | :--- |
| 1 | **Trade fixed expense for variable expense** (CapEx → OpEx) | "không đầu tư trả trước", "chỉ trả khi dùng" |
| 2 | **Benefit from massive economies of scale** | "giá giảm nhờ quy mô hàng trăm nghìn khách hàng" |
| 3 | **Stop guessing capacity** | "tránh over/under-provisioning", Auto Scaling |
| 4 | **Increase speed and agility** | "tài nguyên mới trong vài phút", thử nghiệm nhanh |
| 5 | **Stop spending money running and maintaining data centers** | "tập trung vào khách hàng, không phải racking/stacking" |
| 6 | **Go global in minutes** | "triển khai đa Region chỉ vài click", độ trễ thấp |

* **Các khái niệm giá trị đi kèm** (Task 1.1 CLF-C02): **High Availability** (chạy liên tục dù hỏng thành phần — Multi-AZ), **Elasticity** (tự co giãn theo tải — Auto Scaling), **Scalability** (vertical: scale up / horizontal: scale out), **Agility** (thời gian từ ý tưởng tới triển khai), **Fault Tolerance**, **Durability** (S3: 11 số 9).

### 2. Cloud Deployment Models & Service Models

| Deployment model (CLF-C02 dùng) | Mô tả | Ví dụ AWS |
| :--- | :--- | :--- |
| **Cloud (all-in / cloud-native)** | Toàn bộ ứng dụng chạy trên cloud | Startup chạy 100% trên Lambda + DynamoDB |
| **Hybrid** | Kết nối hạ tầng on-premises với cloud | Direct Connect, Site-to-Site VPN, Storage Gateway, Outposts |
| **On-premises (private cloud)** | Ảo hóa + công cụ quản lý trong data center riêng | VMware tại chỗ, **AWS Outposts** mang dịch vụ AWS vào DC |

| Service model | Khách hàng quản lý | AWS quản lý | Ví dụ |
| :--- | :--- | :--- | :--- |
| **IaaS** | OS, runtime, app, data, firewall OS | Phần cứng, ảo hóa, mạng vật lý | **Amazon EC2**, EBS, VPC |
| **PaaS** | Code, data, cấu hình | OS, patching, runtime, scaling | **Elastic Beanstalk**, RDS, Fargate, Lightsail (một phần) |
| **SaaS** | Chỉ dữ liệu & người dùng | Toàn bộ ứng dụng | Amazon WorkSpaces Secure Browser, Amazon Connect, AWS Quick |
| **Serverless / FaaS** | Code + cấu hình hàm | Mọi hạ tầng, scale về 0 | **AWS Lambda**, S3, DynamoDB on-demand |

### 3. Bản đồ đề thi mà tài liệu này phục vụ (exam guide chính thức)

| Kỳ thi | Định dạng | Domain & trọng số | Phần liên quan tài liệu này |
| :--- | :--- | :--- | :--- |
| **CLF-C02** (guide v1.3, 29/10/2026) | 65 câu (50 tính điểm + 15 không tính), 90 phút, pass **700/1000**, compensatory scoring | D1 Cloud Concepts **24%** · D2 Security & Compliance **30%** · D3 Cloud Technology & Services **34%** · D4 Billing, Pricing & Support **12%** | Toàn bộ (§2.1–§2.16) |
| **AIB-C01** (Business certification mới) | 130 phút, pass **700/1000**, multiple choice/response | D1 AI Fundamentals & Literacy **24%** · D2 AI Strategy & Business Value **28%** · D3 AI Governance & Responsible AI **24%** · D4 Business Readiness & AI Transformation **24%** | In-scope "Cloud Strategy & Governance" (**AWS CAF**, **Shared Responsibility Model**) + "Pricing & Cost Management" (**AI pricing structures**, **Cost Explorer**, **Marketplace**, **Pricing Calculator**, Savings Plans) |

> [!NOTE]
> CLF-C02 guide bản mới nhất đã thay danh sách Support plans thành **Basic, Business Support+, Enterprise, Unified Operations** và đổi tên **Amazon QuickSight → Amazon Quick**. Đề CLF-C02 **không** kiểm tra coding, thiết kế kiến trúc, troubleshooting, implementation, load testing.

### 4. Khi nào KHÔNG nên (hoặc chưa thể) đưa workload lên public cloud
* ❌ **Yêu cầu dữ liệu phải ở trong cơ sở vật lý của khách hàng với độ trễ < vài ms tới máy móc tại chỗ** → 👉 **AWS Outposts** (dịch vụ AWS trong DC của bạn) hoặc hybrid.
* ❌ **Phần mềm license gắn với socket/core vật lý, không cho phép chạy trên shared tenancy** → 👉 **Dedicated Hosts** (BYOL), không phải On-Demand thông thường.
* ❌ **"Lift-and-shift" mà không rightsizing rồi kỳ vọng giảm chi phí ngay** → 👉 kết hợp **Compute Optimizer**, Savings Plans và chiến lược **Replatform/Refactor**.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 2.1 AWS Global Infrastructure

**Số liệu hiện hành (cập nhật 11/2026)**: **39 Regions**, **124 Availability Zones**, đã công bố thêm 2 Region (Saudi Arabia, Chile) và 7 AZ; **38 metro Local Zones** (41 zone), **33 Wavelength Zones**; **750+ CloudFront PoPs** tại 100+ thành phố/50+ quốc gia + **1,140+ embedded PoPs** + **15 Regional Edge Caches**. *(Tài liệu cũ hay ghi 33 Regions/105 AZ hoặc "400+/600+ edge locations" — đề thi không hỏi con số chính xác, chỉ hỏi mối quan hệ.)*

```mermaid
flowchart TD
    Global["AWS Global Infrastructure"] --> Region["Region (39)\nCụm AZ độc lập về địa lý\nVD: ap-southeast-1"]
    Global --> Edge["Edge Network\n750+ PoPs + 15 Regional Edge Caches\nCloudFront, Route 53, Global Accelerator, Shield, WAF"]
    Region --> AZ1["Availability Zone A\n1+ data center riêng biệt\nnguồn điện, mạng, làm mát dự phòng"]
    Region --> AZ2["Availability Zone B"]
    Region --> AZ3["Availability Zone C (tối thiểu 3 AZ/Region mới)"]
    AZ1 <-->|"Kết nối riêng độ trễ thấp, mã hóa"| AZ2
    AZ2 <--> AZ3
    Region -.-> LZ["Local Zones (38 metro)\nCompute/Storage gần người dùng cuối\nđộ trễ single-digit ms"]
    Region -.-> WL["Wavelength Zones (33)\nNhúng trong mạng 5G nhà mạng"]
    Region -.-> OP["AWS Outposts\nRack 42U / Server 1U-2U\ntại data center khách hàng"]
```

| Thành phần | Định nghĩa chuẩn thi | Use case điển hình | Bẫy thường gặp |
| :--- | :--- | :--- | :--- |
| **Region** | Khu vực địa lý vật lý gồm **nhiều AZ cô lập** (Region mới tối thiểu 3 AZ). Dữ liệu **không tự rời Region** nếu bạn không cấu hình | Data sovereignty, DR đa Region, độ trễ người dùng | Phần lớn dịch vụ là **regional**; IAM, Organizations, Route 53, CloudFront, WAF (cho CloudFront) là **global** |
| **Availability Zone (AZ)** | **1 hoặc nhiều data center rời rạc**, nguồn điện/mạng/kết nối dự phòng; các AZ cách nhau "meaningful distance" (≤ ~100 km) và **không chia sẻ single point of failure** | **High Availability**: triển khai qua ≥ 2 AZ (Multi-AZ RDS, ALB + ASG) | HA trong 1 Region = **Multi-AZ**, không cần Multi-Region |
| **Local Zones** | Mở rộng của Region (một số dịch vụ EC2, EBS, ECS, EKS, ALB...) đặt gần **thành phố lớn** | Render đồ họa, gaming, livestream, y tế cần độ trễ single-digit ms | Phải **opt-in** Local Zone; là "child" của 1 parent Region |
| **Wavelength Zones** | Hạ tầng AWS **nhúng trong mạng 5G** của nhà mạng (Verizon, KDDI, SK Telecom, Vodafone...) | Xe tự hành, AR/VR, IoT di động **độ trễ cực thấp qua 5G** | Từ khóa "5G" / "mobile edge" → Wavelength, không phải Local Zones |
| **AWS Outposts** | Hạ tầng AWS (rack **42U** tới 96 rack, hoặc **server 1U Graviton/2U Intel**) do AWS lắp đặt & quản lý **tại cơ sở khách hàng** | Data residency tại chỗ, xử lý cục bộ, độ trễ thấp tới hệ thống on-prem | Khách hàng chịu trách nhiệm **an ninh vật lý, nguồn điện, mạng** cho Outposts |
| **Edge Locations / PoPs** | Điểm hiện diện cho **CloudFront** (cache), **Route 53** (DNS), **Global Accelerator**, **Shield/WAF**, **Lambda@Edge / CloudFront Functions** | Giảm độ trễ nội dung tĩnh/động toàn cầu | Edge location **≠** AZ; không chạy EC2 tại edge |
| **Regional Edge Caches** | Tầng cache trung gian lớn hơn giữa PoP và origin | Nội dung ít phổ biến vẫn được cache lâu hơn | — |
| **AWS GovCloud (US) / China Regions** | Region cô lập: GovCloud cho ITAR/FedRAMP High; China (Beijing – Sinnet, Ningxia – NWCD) cần **tài khoản riêng** | Cơ quan chính phủ Mỹ; kinh doanh tại Trung Quốc | Tài khoản AWS toàn cầu không dùng được China Regions |

* **4 tiêu chí chọn Region** (rất hay thi): (1) **Compliance & data governance** (luật dữ liệu yêu cầu ở trong nước — ưu tiên số 1), (2) **Proximity / latency** tới khách hàng, (3) **Service availability** (không phải dịch vụ/tính năng nào cũng có ở mọi Region), (4) **Pricing** (giá khác nhau giữa các Region, ví dụ São Paulo thường đắt hơn us-east-1).
* **Khi nào dùng Multi-Region** (Task 3.2): **Disaster recovery / business continuity**, **low latency cho người dùng toàn cầu**, **data sovereignty** (giữ dữ liệu mỗi nước trong Region của nước đó).
* **Cách truy cập & vận hành** (Task 3.1): **AWS Management Console** (web, one-time ops), **AWS CLI** & **SDKs** (programmatic qua API), **AWS CloudShell** (CLI trong trình duyệt), **Infrastructure as Code** (**CloudFormation**, **AWS CDK**, Terraform) cho quy trình **lặp lại được (repeatable)**. Đề: "triển khai giống hệt ở nhiều Region/tài khoản" → **IaC**, không phải Console.

---

### 2.2 AWS Shared Responsibility Model

```mermaid
flowchart TB
    subgraph Customer["KHÁCH HÀNG — Security IN the Cloud"]
        C1["Customer data"]
        C2["Platform, applications, IAM (users, roles, policies, MFA)"]
        C3["OS, network & firewall configuration (Security Groups, NACLs)"]
        C4["Client-side encryption, server-side encryption (lựa chọn), network traffic protection"]
    end
    subgraph AWS["AWS — Security OF the Cloud"]
        A1["Software: Compute, Storage, Database, Networking services"]
        A2["Hardware / AWS Global Infrastructure"]
        A3["Regions, Availability Zones, Edge Locations, an ninh vật lý data center"]
    end
    Customer --> AWS
```

| Loại dịch vụ | Ví dụ | AWS chịu trách nhiệm | Khách hàng chịu trách nhiệm |
| :--- | :--- | :--- | :--- |
| **Infrastructure (IaaS)** | **Amazon EC2**, EBS, VPC | Phần cứng, hypervisor, mạng vật lý, data center | **Guest OS patching**, phần mềm cài đặt, Security Groups, firewall OS, IAM, mã hóa dữ liệu, backup |
| **Container / Managed** | **Amazon RDS**, Elastic Beanstalk, ECS on Fargate | + **Patch OS & database engine**, hạ tầng HA, backup tự động hạ tầng | Cấu hình DB (Multi-AZ, encryption, parameter), **user DB & quyền**, Security Groups, dữ liệu |
| **Abstracted / Serverless** | **AWS Lambda**, S3, DynamoDB, SQS | + OS, runtime platform, scaling, độ bền lưu trữ | **Code**, IAM policy/bucket policy, mã hóa, phân loại dữ liệu, cấu hình public access |
| **SaaS / AI managed** | Amazon Bedrock, Amazon Q, AWS Quick | Hạ tầng model, cách ly dữ liệu, vận hành dịch vụ | **Dữ liệu & prompt**, quyền truy cập, **Guardrails**, kiểm duyệt output, tuân thủ ngành |

| Nhóm kiểm soát | Ý nghĩa | Ví dụ |
| :--- | :--- | :--- |
| **Inherited Controls** | Khách hàng **kế thừa hoàn toàn** từ AWS | Kiểm soát vật lý & môi trường (physical/environmental) |
| **Shared Controls** | Áp dụng ở **cả hai tầng**, mỗi bên làm phần mình | **Patch management** (AWS vá hạ tầng / KH vá guest OS & app), **Configuration management**, **Awareness & training** |
| **Customer Specific** | Chỉ khách hàng | **Service & communications protection / zone security** (định tuyến, phân vùng dữ liệu trong môi trường) |

* **Shared Responsibility cho AI (AIB-C01)**: AWS bảo vệ hạ tầng & dịch vụ FM (Bedrock không dùng prompt/dữ liệu của khách để huấn luyện model gốc, dữ liệu mã hóa, ở trong Region); **khách hàng** chịu trách nhiệm **governance dữ liệu đầu vào**, quản lý truy cập, **Guardrails**, đánh giá bias/hallucination, minh bạch với người dùng cuối, tuân thủ quy định (EU AI Act...). Với model tự huấn luyện trên **SageMaker AI**, khách hàng gánh thêm trách nhiệm chất lượng dữ liệu huấn luyện và vòng đời model. Chi tiết: [AI_ML_Fundamentals_Responsible_AI.md](./AI_ML_Fundamentals_Responsible_AI.md).
* **Câu hỏi "ai làm việc X?"**: Vá **guest OS trên EC2** → khách hàng · Vá **engine RDS** → AWS (khách chọn maintenance window) · **Hủy ổ đĩa vật lý** → AWS · **Mã hóa dữ liệu S3** → khách hàng (bật/chọn key; S3 mặc định SSE-S3 từ 01/2023) · **Cấu hình Security Group** → khách hàng · **An ninh vật lý Outposts** → khách hàng · **Bảo vệ mạng toàn cầu** → AWS.

---

### 2.3 AWS Well-Architected Framework (tóm tắt cho CLF-C02/AIB-C01)

| Pillar | Câu hỏi cốt lõi | Design principles đáng nhớ | Dịch vụ tiêu biểu |
| :--- | :--- | :--- | :--- |
| **Operational Excellence** | Vận hành & cải tiến liên tục thế nào? | Perform operations as code, make frequent small reversible changes, anticipate failure, learn from operational failures | CloudFormation, Systems Manager, CloudWatch |
| **Security** | Bảo vệ dữ liệu, hệ thống, tài sản? | Strong identity foundation (least privilege), enable traceability, security at all layers, automate security, protect data in transit & at rest, prepare for security events | IAM, KMS, CloudTrail, GuardDuty |
| **Reliability** | Phục hồi khi lỗi, đáp ứng nhu cầu? | Automatically recover from failure, test recovery, **scale horizontally**, stop guessing capacity, manage change through automation | Multi-AZ, Auto Scaling, Route 53, Backup |
| **Performance Efficiency** | Dùng tài nguyên hiệu quả? | Democratize advanced technologies, **go global in minutes**, use serverless, experiment more often, consider mechanical sympathy | Lambda, CloudFront, Graviton |
| **Cost Optimization** | Giá trị kinh doanh với chi phí thấp nhất? | Implement **Cloud Financial Management**, adopt consumption model, measure overall efficiency, stop spending on undifferentiated heavy lifting, analyze & attribute expenditure | Cost Explorer, Budgets, Savings Plans |
| **Sustainability** | Giảm tác động môi trường? | Understand impact, establish goals, maximize utilization, adopt new efficient hardware (Graviton), use managed services, reduce downstream impact | Graviton, Customer Carbon Footprint Tool, Spot |

* **AWS Well-Architected Tool**: dịch vụ miễn phí trong console để tự review workload theo các pillar và **Lenses** (Serverless, SaaS, Machine Learning, **Generative AI Lens**, **Responsible AI Lens** — AIB-C01 nhắc đích danh lens này cho governance).
* Chi tiết đầy đủ: [AWS_Well_Architected_Framework.md](./AWS_Well_Architected_Framework.md).

---

### 2.4 AWS Cloud Adoption Framework (AWS CAF)

**AWS CAF** giúp tổ chức lập kế hoạch & thực thi chuyển đổi số lên cloud dựa trên kinh nghiệm của AWS với hàng nghìn khách hàng. Gồm **6 perspectives**, **4 transformation domains**, **4 phases**, và hướng tới **4 business outcomes**.

| Perspective | Nhóm | Stakeholder chính | Capabilities tiêu biểu |
| :--- | :--- | :--- | :--- |
| **Business** | Business | CEO, CFO, COO, CIO, CTO | Strategy management, portfolio management, innovation management, product management, **data monetization**, business insight, data science |
| **People** | Business | CHRO, CIO, CTO, lãnh đạo HR | Culture evolution, transformational leadership, **cloud fluency**, workforce transformation, change acceleration, organization design & alignment |
| **Governance** | Business | CFO, CDO, CRO, CIO | Program & project management, benefits management, **risk management**, **cloud financial management**, application portfolio, data governance, data curation |
| **Platform** | Technical | CTO, technology leaders, architects, engineers | Platform architecture, data architecture, platform engineering, data engineering, provisioning & orchestration, modern app development, CI/CD |
| **Security** | Technical | CISO, CCO, internal audit | Security governance, security assurance, **identity & access management**, threat detection, vulnerability management, infrastructure protection, data protection, application security, incident response |
| **Operations** | Technical | Infrastructure & operations leaders, SRE | Observability, event management, incident & problem management, change & release management, performance & capacity, configuration management, patch management, availability & continuity, application management |

| Thành phần | Nội dung |
| :--- | :--- |
| **4 Transformation Domains** | **Technology** (migrate & modernize) → **Process** (số hóa, tự động hóa, tối ưu quy trình, dùng AI/data) → **Organization** (tái cấu trúc quanh sản phẩm/giá trị) → **Product** (mô hình kinh doanh, sản phẩm/doanh thu mới) |
| **4 Phases (lặp liên tục)** | **Envision** (xác định cơ hội & kết quả kinh doanh) → **Align** (xác định khoảng trống năng lực, stakeholder) → **Launch** (pilot trong production, giá trị tăng dần) → **Scale** (mở rộng pilot ra toàn doanh nghiệp) |
| **4 Business Outcomes** (exam guide CLF Task 1.3) | **Reduced business risk** · **Improved ESG performance** · **Increased revenue** · **Increased operational efficiency** |

* **CAF cho AI (AIB-C01 Domain 4)**: tư duy CAF áp dụng cho lộ trình AI — đánh giá **readiness/maturity** theo **people, process, technology, governance**; lặp **envision → experiment → launch → scale**; lập **AI Center of Excellence (CoE)**. Xem [AI_Business_Strategy_Value.md](./AI_Business_Strategy_Value.md).
* **Mẹo nhớ**: "**B-P-G** là business (Business, People, Governance) / **P-S-O** là technical (Platform, Security, Operations)". Câu hỏi về "đào tạo nhân sự, văn hóa, cơ cấu tổ chức" → **People**; "quản lý chi phí cloud, rủi ro, danh mục dự án" → **Governance**; "IAM, phát hiện mối đe dọa" → **Security**; "giám sát, sự cố, patch" → **Operations**.

---

### 2.5 Chiến lược Migration — 7 Rs & công cụ hỗ trợ

| Chiến lược | Ý nghĩa | Ví dụ / Dịch vụ |
| :--- | :--- | :--- |
| **Retire** | Loại bỏ ứng dụng không còn cần | Tắt hệ thống báo cáo trùng lặp → giảm chi phí ngay |
| **Retain** (revisit) | Giữ lại on-prem (chưa sẵn sàng, mới đầu tư, ràng buộc pháp lý) | Mainframe phụ thuộc phức tạp |
| **Rehost** ("lift and shift") | Chuyển nguyên trạng sang EC2 | **AWS Application Migration Service (MGN)** — nhanh nhất cho quy mô lớn |
| **Relocate** ("hypervisor-level lift and shift") | Chuyển cả nền tảng ảo hóa, không mua phần cứng mới | VMware Cloud on AWS → **Amazon Elastic VMware Service (EVS)** |
| **Replatform** ("lift, tinker and shift") | Tối ưu nhỏ, không đổi kiến trúc cốt lõi | DB tự quản trên EC2 → **Amazon RDS**; app → Elastic Beanstalk |
| **Repurchase** ("drop and shop") | Chuyển sang sản phẩm khác, thường SaaS | CRM tự host → Salesforce; mua qua **AWS Marketplace** |
| **Refactor / Re-architect** | Thiết kế lại cloud-native (microservices, serverless) | Monolith → Lambda + DynamoDB; chi phí/công sức cao nhất, lợi ích dài hạn lớn nhất |

| Công cụ migration (in-scope CLF-C02) | Vai trò | Trạng thái 11/2026 |
| :--- | :--- | :--- |
| **Migration Evaluator** | Business case/TCO dựa trên dữ liệu thực on-prem (trước là TSO Logic) | Hoạt động |
| **AWS Application Discovery Service** | Thu thập cấu hình, hiệu năng, phụ thuộc server on-prem (agent/agentless) | **Không nhận khách hàng mới** → dùng **AWS Transform** |
| **AWS Migration Hub** | Theo dõi tiến độ migration tập trung | **Không nhận khách hàng mới từ 07/11/2025** → **AWS Transform** |
| **AWS Application Migration Service (MGN)** | Rehost tự động (replication block-level liên tục) | Dịch vụ lift-and-shift khuyến nghị |
| **AWS DMS** + **AWS SCT** | Migrate DB (homogeneous / heterogeneous; SCT chuyển schema; DMS Schema Conversion tích hợp AI) | Hoạt động; "database replication" là ví dụ migration strategy trong exam guide |
| **AWS DataSync / Transfer Family** | Chuyển dữ liệu online (NFS/SMB/HDFS → S3/EFS/FSx; SFTP/FTPS) | Hoạt động |
| **AWS Snowball Edge** | Thiết bị vật lý chuyển dữ liệu offline + edge compute | **Không nhận khách hàng mới** (cập nhật 11/2026) → DataSync, **AWS Data Transfer Terminal**, Outposts. *Snowcone & Snowmobile đã ngừng — đề cũ vẫn có thể nhắc* |

Chi tiết: [Disaster_Recovery_Migration.md](./Disaster_Recovery_Migration.md), [Cost_Optimization_Database_Migration.md](./Cost_Optimization_Database_Migration.md).

---

### 2.6 Cloud Economics & Nguyên tắc định giá

* **3 nguyên tắc giá AWS**: (1) **Pay-as-you-go**, (2) **Save when you commit** (Savings Plans/RIs), (3) **Pay less by using more** (giá theo bậc — S3, data transfer out giảm dần theo dung lượng; volume discount gộp qua consolidated billing).
* **3 cost drivers cơ bản**: **Compute**, **Storage**, **Data transfer outbound**.
* **Fixed vs Variable cost**: on-prem = chi phí cố định (CapEx: server, DC, điện, làm mát, nhân sự vận hành, license, chu kỳ thay phần cứng 3–5 năm); cloud = **chi phí biến đổi** theo sử dụng (OpEx).
* **TCO on-prem gồm chi phí ẩn**: không gian DC, điện & làm mát, phần cứng dự phòng, nhân sự IT, bảo trì, giấy phép, chi phí cơ hội do over-provisioning.
* **Licensing strategies**: **BYOL** (mang license sẵn có — thường cần **Dedicated Hosts** nếu license tính theo socket/core; quản lý bằng **AWS License Manager**) vs **License Included** (giá EC2/RDS đã gồm license Windows/SQL Server/Oracle SE2).
* **Rightsizing**: chọn instance type/size đúng với nhu cầu thực (**AWS Compute Optimizer**, Cost Optimization Hub) — đòn bẩy tiết kiệm đầu tiên trước khi mua cam kết.
* **Automation** giảm chi phí: tắt môi trường dev ngoài giờ (**Instance Scheduler**), IaC giảm lỗi người, Auto Scaling.

| Data transfer (Task 4.1 — rất hay hỏi) | Chi phí |
| :--- | :--- |
| **Inbound từ Internet vào AWS** | **Miễn phí** |
| **Outbound từ AWS ra Internet** | **Tính phí** theo bậc (100 GB/tháng đầu miễn phí — tổng hợp mọi dịch vụ & Region, trừ China/GovCloud) |
| **Giữa các AZ trong cùng Region** (private IP) | Tính phí **cả hai chiều** (thường ~\$0.01/GB mỗi chiều) |
| **Trong cùng AZ qua private IP** | **Miễn phí** |
| **Giữa các Region** (inter-Region) | Tính phí ở Region nguồn |
| **S3 → CloudFront (origin fetch)** | **Miễn phí**; CloudFront → người dùng tính phí (thường rẻ hơn S3 trực tiếp ra Internet) |
| **Direct Connect** | Data transfer out giá thấp hơn Internet; inbound miễn phí |

| Pricing của storage tiers (Task 4.1) | Đặc điểm giá |
| :--- | :--- |
| **S3 Standard** | Giá lưu trữ cao nhất, **không phí retrieval**, không thời gian lưu tối thiểu |
| **S3 Intelligent-Tiering** | Phí monitoring nhỏ/object, tự chuyển tier, **không phí retrieval** — khi pattern truy cập không đoán được |
| **S3 Standard-IA / One Zone-IA** | Rẻ hơn, **phí retrieval/GB**, tối thiểu 30 ngày, object tối thiểu 128 KB tính phí |
| **S3 Glacier Instant / Flexible Retrieval / Deep Archive** | Rẻ dần; tối thiểu **90 / 90 / 180 ngày**; Deep Archive rẻ nhất (retrieval tới 12–48 giờ) |
| **EBS** | Trả theo **GB provisioned** (dù không dùng hết) + IOPS/throughput (gp3, io2) |
| **EFS** | Trả theo **GB thực dùng**; lớp IA/Archive rẻ hơn |
| **S3 Lifecycle policies** | Tự chuyển object sang lớp rẻ hơn / xóa theo tuổi → công cụ tối ưu chi phí lưu trữ chính |

---

### 2.7 Purchasing Options (Compute) — Task 4.1 CLF-C02

| Tùy chọn | Mức giảm tối đa vs On-Demand | Cam kết | Đặc điểm & khi nào dùng |
| :--- | :--- | :--- | :--- |
| **On-Demand** | 0% | Không | Trả theo giây/giờ; workload ngắn hạn, không dự đoán, không được gián đoạn; dev/test, thử nghiệm |
| **Compute Savings Plans** | **Tới 66%** | \$/giờ trong **1 hoặc 3 năm** | Linh hoạt nhất: mọi **instance family, size, Region, OS, tenancy**; áp dụng cả **Fargate & Lambda** |
| **EC2 Instance Savings Plans** | **Tới 72%** | \$/giờ, 1/3 năm | Cố định **instance family trong 1 Region** (vd m7g ở us-east-1); tự đổi size/OS/tenancy |
| **SageMaker AI Savings Plans** | **Tới 64%** | \$/giờ, 1/3 năm | Mọi instance SageMaker AI, mọi Region & component (Notebook, Training, Inference) |
| **Database Savings Plans** *(mới, cập nhật 11/2026)* | **Tới 35%** | \$/giờ (**1 năm**, No Upfront) | Aurora, RDS, DynamoDB, ElastiCache, DocumentDB, Neptune, Keyspaces, Timestream, DMS, OpenSearch; linh hoạt engine/family/size/Region, cả serverless. *Đề cũ: "DB chỉ có Reserved Instances"* |
| **Standard Reserved Instances** | **Tới 72%** | 1/3 năm | Cố định thuộc tính; **có thể bán trên RI Marketplace**; đổi được AZ/size (Linux, cùng family) |
| **Convertible Reserved Instances** | **Tới 66%** *(tài liệu cũ: 54%)* | 1/3 năm | **Đổi được** family/OS/tenancy sang RI giá trị ≥; **không bán** trên Marketplace |
| **Spot Instances** | **Tới 90%** | Không | Dùng capacity dư; AWS thu hồi với **cảnh báo 2 phút**; batch, CI/CD, big data, HPC, stateless, fault-tolerant |
| **Dedicated Hosts** | (Có On-Demand & Reservation) | Tùy chọn | **Toàn bộ máy chủ vật lý** cho bạn, thấy socket/core → **BYOL** (Windows Server, SQL Server, Oracle), compliance; **đắt nhất** |
| **Dedicated Instances** | — | Không | Instance chạy trên phần cứng riêng cho tài khoản, **không** kiểm soát/nhìn thấy host |
| **On-Demand Capacity Reservations (ODCR)** | **Không giảm giá** | Không cần cam kết dài hạn | **Đảm bảo capacity** trong 1 AZ (vd sự kiện, DR); kết hợp **regional RI / Savings Plans** để có giảm giá |
| **Capacity Blocks for ML** | — | Đặt trước theo khoảng thời gian | Đặt trước GPU (P5/Trn) cho training ngắn hạn |

* **Payment options** (RI & Savings Plans): **All Upfront** (giảm nhiều nhất) > **Partial Upfront** > **No Upfront**.
* **RI scope**: **Zonal RI** = giảm giá + **đặt trước capacity** trong 1 AZ; **Regional RI** = giảm giá linh hoạt mọi AZ & size (instance size flexibility với Linux) nhưng **không** đặt trước capacity.
* **RI/Savings Plans trong AWS Organizations**: consolidated billing coi cả organization như **một tài khoản** → giảm giá RI/SP **được chia sẻ (sharing) mặc định** sang các tài khoản khác khi tài khoản mua không dùng hết; tài khoản mua được ưu tiên trước. **Management account** có thể **tắt RI/SP discount sharing** trong Billing Preferences. Với **Billing transfer**, RI/SP chỉ áp dụng trong Organization đã mua.
* Ngoài EC2: RIs cho **RDS, ElastiCache, OpenSearch, Redshift, MemoryDB**; **DynamoDB reserved capacity**; **Bedrock Provisioned Throughput** (cam kết 1 hoặc 6 tháng).

---

### 2.8 AWS Free Tier — mô hình credit (thay đổi lớn từ 15/07/2025)

| Tiêu chí | **Free Tier mới** (tài khoản tạo **từ 15/07/2025**) | **Legacy Free Tier** (tài khoản tạo trước 15/07/2025) |
| :--- | :--- | :--- |
| Cơ chế | **Credits**: **\$100** khi đăng ký + tới **\$100** từ activities (**\$20/activity**, tối đa \$100) = tối đa **\$200** | **12-month free** (vd 750 giờ t2/t3.micro/tháng, 5 GB S3 Standard, 750 giờ RDS db.t*.micro) + Always Free + Trials |
| Activities | Launch EC2 instance · dùng FM trong **Bedrock playground** · tạo **AWS Budgets** cost budget · tạo web app **Lambda** (function URL) · tạo **RDS/Aurora** DB · tạo bảng **DynamoDB** | — |
| Account plan | **Free plan** (không bao giờ bị tính tiền; chỉ dịch vụ chọn lọc) hoặc **Paid plan** (mọi dịch vụ, trả phí khi vượt credit) | Một loại tài khoản |
| Thời hạn | **Free plan kết thúc sau 6 tháng hoặc khi hết credit** (cái nào trước) → **tài khoản tự đóng**; AWS giữ dữ liệu **90 ngày**; nâng cấp Paid trong 90 ngày để giữ tài khoản, credit còn lại chuyển sang | 12 tháng kể từ ngày tạo; sau đó tính giá On-Demand |
| Hạn chế Free plan | Không mua được **Savings Plans, RIs**, một số offer **Marketplace**, phần cứng; không nhận promotional credits khác | — |
| Tự động nâng cấp Paid | Khi **join AWS Organizations**, tạo **Control Tower landing zone**, gia nhập APN, ký Professional Services/Enterprise Agreement, đánh dấu tài khoản HIPAA/SEC... | — |
| **Always Free** | **30+ dịch vụ** có hạn mức hàng tháng vĩnh viễn (vd **Lambda 1M requests + 400,000 GB-s**, **DynamoDB 25 GB**, SNS 1M publishes, CloudWatch 10 custom metrics...) | Giống |
| **Short-term trials** | Chỉ trên **Paid plan** (vd trial của một số dịch vụ analytics/AI) | Có |

* Theo dõi: **Free Tier usage widget / Free Tier page** trong Billing console, **Free Tier usage alerts** (email khi tiến gần 85% hạn mức) và **AWS Budgets** (có template "Zero spend budget" / "Monthly cost budget").
* **Bẫy**: "Tài khoản mới chạy EC2 t3.micro 750 giờ/tháng miễn phí 12 tháng" là kiến thức **legacy** — với tài khoản mới, chi phí trừ vào **credit**.

---

### 2.9 Bộ công cụ AWS Billing and Cost Management

| Công cụ | Chức năng chính | Từ khóa nhận diện đề thi | Ghi chú chi phí / giới hạn |
| :--- | :--- | :--- | :--- |
| **Billing console / Bills, Payments, Invoices** | Xem hóa đơn tháng theo dịch vụ/tài khoản, thanh toán, thuế, PO, credits | "xem hóa đơn chi tiết tháng trước", "tải invoice" | Miễn phí; IAM user cần quyền + **bật IAM access to Billing** (root) |
| **AWS Cost Explorer** | **Trực quan hóa & phân tích** chi phí/usage theo thời gian; filter/group theo service, account, tag, Region; **forecast**; báo cáo RI/SP utilization & coverage; **khuyến nghị RI/Savings Plans**; hỏi bằng ngôn ngữ tự nhiên (AWS assistant) | "phân tích xu hướng chi phí", "dự báo chi phí", "dịch vụ nào tốn nhất" | UI miễn phí; API **\$0.01/request**; **13 tháng lịch sử** (bật thêm multi-year data tới 38 tháng, monthly), **forecast 18 tháng** *(cập nhật — tài liệu cũ: 12 tháng)*; dữ liệu refresh ≥ 1 lần/24h; granularity monthly/daily/hourly (hourly tính phí) |
| **AWS Budgets** | Đặt ngưỡng **Cost / Usage / RI utilization & coverage / Savings Plans utilization & coverage**; cảnh báo **actual hoặc forecasted** qua email/SNS/Chatbot; **Budget Actions** (áp IAM policy/SCP, dừng EC2/RDS) | "cảnh báo khi vượt ngân sách", "**chủ động/proactive** trước khi vượt", "tự động chặn khi vượt" | Tạo & theo dõi budget **miễn phí**; **2 action-enabled budgets đầu miễn phí**, sau đó **\$0.10/ngày/budget**; Budget Reports **\$0.01/report** *(tài liệu cũ: 2 budget đầu miễn phí, \$0.02/ngày)* |
| **AWS Cost Anomaly Detection** | **Machine learning** phát hiện chi tiêu bất thường, phân tích **root cause**, cảnh báo (email/SNS) theo monitor (service, account, cost category, tag) | "phát hiện chi phí tăng đột biến bất thường", "không cần đặt ngưỡng thủ công" | Miễn phí; tài khoản mới có monitor mặc định |
| **AWS Data Exports / CUR 2.0** | Dữ liệu chi phí **chi tiết nhất** (theo giờ, theo resource ID, tag, cost category) xuất ra **S3** (CSV/Parquet) → **Athena**, **AWS Quick** (dashboard dựng sẵn), Redshift | "báo cáo chi tiết nhất", "theo từng resource/giờ", "phân tích bằng SQL/BI" | Export types: **CUR 2.0**, **FOCUS 1.2/1.0** (chuẩn FinOps), **Cost optimization recommendations**, **Carbon emissions**; **Legacy CUR** vẫn hỗ trợ nhưng CUR 2.0 được khuyến nghị. Chỉ trả phí S3 |
| **AWS Cost Categories** | Gom chi phí thành nhóm nghiệp vụ theo rule (account, tag, service...) — vd "Team-A", "Prod" | "phân bổ chi phí theo đơn vị kinh doanh không cần tag" | Xuất hiện trong Cost Explorer, Budgets, CUR |
| **Cost allocation tags** | **AWS-generated** (vd `aws:createdBy`, `aws:cloudformation:stack-name`) & **User-defined** (`CostCenter`, `Project`) → phải **Activate** trong Billing console (**management account**) | "theo dõi chi phí theo dự án/phòng ban" | Chỉ có hiệu lực **từ lúc kích hoạt trở đi** (có thể **backfill** tới 12 tháng), hiện trong CUR/Cost Explorer sau tới 24h; tag key phân biệt hoa thường |
| **AWS Pricing Calculator** | **Ước tính chi phí trước khi triển khai** | "ước tính chi phí kiến trúc mới", "lập business case" (AIB-C01) | **Public web** (không cần tài khoản) vs **in-console** (dùng **giá sau chiết khấu**, import usage hiện tại, mô phỏng SP/RI; **Workload estimate** & **Bill estimate**) |
| **AWS Billing Conductor** | Tạo **pro forma billing** (giá tùy chỉnh) theo **billing groups** cho **showback/chargeback** | "partner/reseller hiển thị giá riêng cho khách", "chargeback nội bộ với rate riêng" | Không đổi hóa đơn thực AWS tính |
| **Consolidated billing (AWS Organizations)** | **1 hóa đơn** cho mọi tài khoản; **gộp usage → volume pricing tiers**; **chia sẻ RI/SP**; management account trả tiền | "nhiều tài khoản, một hóa đơn, giảm giá theo khối lượng" | **Miễn phí**; tối đa (mặc định) 10 tài khoản/org có thể tăng quota |
| **Billing transfer** *(mới 2025)* | Chuyển trách nhiệm thanh toán hóa đơn hợp nhất của **một Organization sang management account bên ngoài** (partner/công ty mẹ) mà vẫn giữ quyền quản trị org | "nhiều Organizations, thanh toán tập trung", "partner trả hóa đơn thay khách" | Bill-source chỉ thấy giá do bill-transfer cấu hình qua **Billing Conductor** |
| **Billing View** | Đặt dữ liệu chi phí là resource có ARN, chia sẻ phạm vi xem chi phí có kiểm soát (resource-based policy) | "cho team xem chi phí của mình mà không cần quyền management account" | — |
| **Cost Optimization Hub** | Tập trung & ưu tiên hóa **khuyến nghị tiết kiệm** (rightsizing, idle, Graviton, SP/RI) toàn organization, tính đến chiết khấu riêng | "một nơi xem mọi cơ hội tiết kiệm" | Miễn phí |
| **AWS Compute Optimizer** | ML phân tích CloudWatch metrics → **rightsizing** EC2, ASG, EBS, Lambda, ECS on Fargate, RDS, license | "instance over-provisioned", "chọn size phù hợp" | Gói cơ bản miễn phí |
| **AWS Price List API / Bulk API** | Truy vấn giá dịch vụ bằng chương trình | "lấy bảng giá tự động" | — |
| **AWS License Manager** | Quản lý license BYOL (Microsoft, Oracle, SAP), giới hạn vượt license | "tránh vi phạm license BYOL" | — |

> [!TIP]
> **Phân biệt 1 câu**: **Pricing Calculator** = *trước khi xây* (ước tính) · **Budgets** = *đặt ngưỡng & cảnh báo/hành động* · **Cost Explorer** = *phân tích & dự báo quá khứ/tương lai* · **Cost Anomaly Detection** = *ML phát hiện bất thường* · **CUR/Data Exports** = *dữ liệu thô chi tiết nhất* · **Cost Categories/Tags** = *phân bổ chi phí* · **Billing Conductor** = *giá tùy chỉnh để chargeback*.

---

### 2.10 AWS Support Plans (cấu trúc mới 2025–2027)

> [!IMPORTANT]
> **Thay đổi lớn (cập nhật 11/2026)**: Từ **02/12/2025**, **Developer** và **Business** ngừng nhận đăng ký mới; **Business Support+** thay thế cả hai. **Enterprise On-Ramp** được tự động nâng lên **Enterprise Support** trong năm 2026. **Developer, Business, Enterprise On-Ramp ngừng hoàn toàn ngày 01/01/2027** (vẫn còn ở **AWS GovCloud (US)**). Enterprise Support giảm mức tối thiểu từ **\$15,000 → \$5,000/tháng**. CLF-C02 guide mới liệt kê: **Basic, Business Support+, Enterprise, Unified Operations**.

| Tiêu chí | **Basic** | **Business Support+** | **Enterprise Support** | **Unified Operations** |
| :--- | :--- | :--- | :--- | :--- |
| **Giá** | Miễn phí | Lớn hơn **\$29/tháng/tài khoản** hoặc 9% (≤\$10K) · 7% (\$10K–80K) · 5% (\$80K–250K) · 3% (>\$250K) | Lớn hơn **\$5,000/tháng** hoặc 10% (≤\$150K) · 7% (\$150K–500K) · 5% (\$500K–1M) · 3% (>\$1M) | Lớn hơn **\$50,000/tháng** hoặc 10% (≤\$1M) · 6% (\$1M–5M) · 5% (>\$5M) |
| **Technical cases** | ❌ (chỉ Account/Billing + Service Quota) | ✅ 24/7 phone/chat/web, **AI-assisted troubleshooting** | ✅ 24/7 | ✅ 24/7, follow-the-sun |
| **Critical (Business-critical system down)** | — | **< 30 phút** | **< 15 phút** | **5 phút** (Incident Management Engineer) |
| **Production system down / impaired / System impaired / General guidance** | — | < 1h / < 4h / < 12h / < 24h | < 1h / < 4h / < 12h / < 24h | < 1h / < 4h / < 12h / < 24h |
| **Trusted Advisor** | Core checks (Service Limits + một số Security/Fault tolerance) | **Full checks** + API + EventBridge | Full + **Trusted Advisor Priority** | Full + Trusted Advisor Priority |
| **AWS Health API** | ❌ | ✅ | ✅ | ✅ |
| **TAM** | ❌ | ❌ | ✅ **Designated TAM** (Well-Architected reviews, FinOps guidance) | ✅ TAM + **Domain Specialist Engineers** |
| **Khác** | re:Post, docs, whitepapers, AWS Health Dashboard, customer service 24/7 | Cost optimization recommendations, billing support, credit **AWS DevOps Agent** (30% phí support) | **AWS Countdown** (sự kiện/launch), workshops, GameDays, **AWS Security Incident Response** không thêm phí, hỗ trợ billing/account chuyên sâu (kế thừa **Concierge** của plan cũ), DevOps Agent credit 75%; add-on **Incident Detection and Response (IDR)** | Critical Workload Reviews, 24/7 monitoring, Migrations & Events Engineers, Security IR engineers, DevOps Agent credit 100% |

| Plan **legacy** (đề cũ vẫn có thể hỏi) | Giá cũ | Critical | Điểm nhận diện |
| :--- | :--- | :--- | :--- |
| **Developer** | \$29 hoặc 3% | Không có; General guidance < **24 business hours**, System impaired < **12 business hours** | Email trong giờ hành chính, **1 primary contact**, dev/test |
| **Business** | \$100 hoặc 10%/7%/5%/3% | Production system down **< 1h** (cao nhất) | 24/7, **full Trusted Advisor**, Health API, production workload |
| **Enterprise On-Ramp** | \$5,500 hoặc 10% | Business-critical **< 30 phút** | **Pool of TAMs**, Concierge, Well-Architected review |
| **Enterprise (cũ)** | **\$15,000** hoặc 10%/7%/5%/3% | **< 15 phút** | **Designated TAM**, Concierge, IEM, Infrastructure Event Management |

* **Mẹo thi**: "**TAM riêng** / 15 phút / mission-critical" → **Enterprise**; "**5 phút** + Incident Management Engineer + Domain Specialist" → **Unified Operations**; "24/7 rẻ nhất cho production / 30 phút" → **Business Support+**; "chỉ cần hỗ trợ tài khoản & billing, không technical" → **Basic**. Mọi plan (kể cả Basic) đều mở được **Account & billing case** và **Service quota increase**.
* **Resold Support / Partner-Led Support**: khách mua qua AWS Partner liên hệ **Partner** cho vấn đề billing.

### 2.11 Tài nguyên kỹ thuật & hỗ trợ ngoài Support plans (Task 4.3, 2.4)

| Tài nguyên | Dùng khi |
| :--- | :--- |
| **AWS re:Post** | Cộng đồng hỏi đáp (thay AWS Forums), có trả lời từ AWS experts; **re:Post Knowledge Center** = FAQ/bài viết các câu hỏi phổ biến (AWS Knowledge Center) |
| **AWS Prescriptive Guidance** | Strategies, guides, **patterns** đã kiểm chứng cho migration/modernization |
| **AWS Documentation, Whitepapers, AWS Blogs** | Tài liệu chính thức, best practices (Well-Architected, Overview of AWS) |
| **AWS Security Center, AWS Security Blog, Security Bulletins** | Thông tin bảo mật, bản tin lỗ hổng |
| **AWS Trust & Safety team** | **Báo cáo lạm dụng (abuse)** tài nguyên AWS: spam, port scanning, DDoS từ IP AWS, malware, phishing → form **Report Amazon AWS abuse** / `abuse@amazonaws.com` |
| **AWS Support Center** | Mở/quản lý case, đổi severity (Business Support+ trở lên) |
| **AWS Professional Services** | Đội tư vấn AWS hỗ trợ dự án chuyển đổi lớn (theo CAF) |
| **AWS Solutions Architects / Account team** | Tư vấn kiến trúc trước bán hàng, miễn phí cho khách hàng |
| **AWS Managed Services (AMS)** | AWS vận hành hạ tầng thay khách (patching, backup, monitoring) |
| **AWS Training & Certification, AWS Skill Builder** | Đào tạo, nâng **cloud fluency** (People perspective) |
| **AWS Activate** | Credits & tài nguyên cho **startup** |
| **AWS Solutions Library / Quick Starts** | Kiến trúc tham chiếu & triển khai tự động đã kiểm chứng |

---

### 2.12 AWS Trusted Advisor

* Kiểm tra môi trường theo best practices, đưa khuyến nghị theo **6 category**: **Cost optimization**, **Performance**, **Security**, **Fault tolerance**, **Service limits** (Service Quotas), **Operational excellence**.
* **Basic**: toàn bộ **Service Limits checks** + một số **Security** (vd S3 bucket permissions, Security Groups – specific ports unrestricted, IAM use, **MFA on root account**, EBS/RDS public snapshots) & Fault tolerance checks; phải **refresh thủ công**.
* **Business Support+ / Enterprise / Unified Operations**: **toàn bộ checks** (465+ checks, 56+ dịch vụ), **Trusted Advisor API**, tích hợp **EventBridge**, **organizational view** (toàn Organization), tích hợp **Security Hub CSPM controls**, **Compute Optimizer** & **AWS Config**. **Trusted Advisor Priority** (Enterprise+) = khuyến nghị được account team tuyển chọn.
* Ví dụ checks: **Low utilization EC2**, **idle load balancers**, **unassociated Elastic IP**, **underutilized EBS**, RI/SP optimization, **Amazon S3 bucket permissions**, **exposed access keys**, **EBS snapshots**, **Service quota > 80%**.

### 2.13 AWS Health (Health Dashboard & Health API)

| Thành phần | Nội dung |
| :--- | :--- |
| **Service health** (public, trước là *Service Health Dashboard*) | Trạng thái chung mọi dịch vụ/Region, không cần đăng nhập |
| **Your account health** (trước là *Personal Health Dashboard*) | Sự kiện **ảnh hưởng trực tiếp tài nguyên của bạn**: sự cố, **scheduled maintenance** (vd EC2 retirement), thông báo tài khoản, khuyến nghị khắc phục |
| **Organizational view** | Tổng hợp sự kiện Health của mọi tài khoản trong AWS Organizations |
| **AWS Health API** | Truy cập chương trình — cần **Business Support+/Enterprise/Unified Operations** (legacy: Business, On-Ramp, Enterprise); thiếu plan → `SubscriptionRequiredException` |
| **Tích hợp EventBridge** | Tự động phản ứng (Lambda, SNS, Systems Manager) với Health events — **không cần** Health API/plan trả phí |

### 2.14 Compliance & Governance (Task 2.2)

* **AWS Artifact**: cổng **self-service, miễn phí** tải **báo cáo tuân thủ của AWS** (**Artifact Reports**: SOC 1/2/3, ISO 27001/27017/27018, **PCI DSS AOC**, FedRAMP, C5...) và chấp nhận **thỏa thuận** (**Artifact Agreements**: **BAA** cho HIPAA, NDA, GDPR DPA) cho từng tài khoản hoặc cả Organization. Đề: "auditor cần bằng chứng AWS tuân thủ PCI/SOC" → **Artifact**.
* **AWS Compliance Programs / Customer Compliance Center**: danh mục chương trình tuân thủ, **dịch vụ "in scope"** theo từng chương trình (yêu cầu tuân thủ **khác nhau giữa các dịch vụ** & quốc gia/ngành).
* **AWS Audit Manager**: tự động **thu thập bằng chứng** cho audit của **chính bạn** (khác Artifact = bằng chứng của AWS).
* **AWS Config** (ghi lại cấu hình & đánh giá compliance rules), **AWS CloudTrail** (audit **ai gọi API gì, khi nào**), **Amazon CloudWatch** (metrics, logs, alarms), **IAM access reports** (credential report, Access Advisor, **IAM Access Analyzer**) — nhóm "governance & compliance" trong exam guide.
* **Mã hóa**: **at rest** (KMS, CloudHSM, SSE-S3/SSE-KMS, EBS encryption) vs **in transit** (TLS, **ACM** certificates, VPN). Xem [KMS_Security_Encryption.md](./KMS_Security_Encryption.md), [Data_Protection_Secrets_Certificates.md](./Security/Data_Protection_Secrets_Certificates.md).

### 2.15 AWS Marketplace & AWS Partner Network (APN)

| Chủ đề | Nội dung cần nhớ |
| :--- | :--- |
| **AWS Marketplace** | **Catalog số** hàng nghìn phần mềm/dịch vụ/dữ liệu từ bên thứ ba (ISV) chạy trên AWS: **AMI, SaaS, container, ML models, data products (AWS Data Exchange), professional services, AI agents & tools** |
| **Pricing models** | Free/free trial, **pay-as-you-go** (hourly/usage), **contract** (tháng/năm/nhiều năm), **BYOL**; **Private offers** (giá đàm phán riêng), Express private offers |
| **Lợi ích billing & governance** | Chi phí Marketplace xuất hiện trên **hóa đơn AWS hợp nhất** (dùng cam kết chi tiêu EDP), **Private Marketplace** (danh mục phần mềm được phê duyệt), **License Manager Managed Entitlements**, tích hợp procurement (Coupa, SAP Ariba), Standard Contract (SCMP) |
| **Câu hỏi CLF** | "Mua firewall/WAF rule/antivirus bên thứ ba" → **AWS Marketplace** (exam guide: *third-party security products available from AWS Marketplace*) |
| **AIB-C01 build-buy-partner** | **Build** (Bedrock/SageMaker AI tự phát triển) · **Buy** (SaaS AI trên Marketplace, Amazon Q/AWS Quick) · **Partner** (APN consulting partner, AWS Generative AI Competency partners) |
| **AWS Partner Network (APN)** | Cộng đồng **ISVs** (Software Partners — bán phần mềm), **System Integrators / Consulting / Services Partners** (triển khai, migration), **Managed Service Providers (MSP)**, Distribution, Training Partners. Tiers dịch vụ: **Registered → Select → Advanced → Premier**; chứng nhận **AWS Competency**, **Service Delivery**, **MSP** |
| **Lợi ích làm AWS Partner** | **Partner training & certification**, **partner events**, **co-sell** với AWS, funding (MDF, POC), **partner volume discounts**, niêm yết trên Marketplace & **AWS Partner Solutions Finder** |

---

### 2.16 Tổng quan dịch vụ cốt lõi theo nhóm (CLF-C02 Domain 2 & 3)

| Nhóm | Dịch vụ in-scope & "một câu nhận diện" |
| :--- | :--- |
| **Compute** | **EC2** (VM; instance families: General purpose **M/T**, Compute optimized **C** — batch, gaming, HPC; Memory optimized **R/X** — in-memory DB; Accelerated **P/G/Inf/Trn** — ML/GPU; Storage optimized **I/D/H** — OLTP/NoSQL I/O cao) · **Lightsail** (VPS giá cố định, đơn giản) · **Elastic Beanstalk** (PaaS upload code) · **AWS Batch** (batch jobs) · **Outposts** · **Auto Scaling** (elasticity) · **Elastic Load Balancing** (phân phối tải, health check) |
| **Containers & Serverless** | **ECS** (orchestration của AWS) · **EKS** (Kubernetes) · **ECR** (registry image) · **Fargate** (serverless compute cho container) · **Lambda** (FaaS, tối đa 15 phút/lần chạy) |
| **Storage** | **S3** (object, 11 số 9 durability) · **S3 Glacier** (archive) · **EBS** (block, gắn 1 AZ) · **Instance store** (block tạm thời, mất khi stop) · **EFS** (file NFS Linux, multi-AZ) · **FSx** (Windows File Server, Lustre, NetApp ONTAP, OpenZFS) · **Storage Gateway** (hybrid cached file/volume/tape) · **AWS Backup** (backup tập trung, policy) · **Elastic Disaster Recovery** (DR server) |
| **Database** | **RDS** & **Aurora** (relational managed) · **DynamoDB** (NoSQL key-value, ms) · **ElastiCache** (in-memory cache Redis OSS/Valkey/Memcached) · **DocumentDB** (MongoDB-compatible) · **Neptune** (graph) · DB tự quản trên EC2 khi cần quyền OS/engine đặc thù |
| **Networking & CDN** | **VPC** (subnets public/private, **Internet Gateway**, **NAT Gateway**, route tables, **Security Groups** = stateful/instance, **NACLs** = stateless/subnet) · **Route 53** (DNS, health check, routing policies) · **CloudFront** (CDN) · **Global Accelerator** (anycast IP, mạng AWS) · **Direct Connect** (kết nối riêng) · **Site-to-Site VPN / Client VPN** (IPsec qua Internet) · **Transit Gateway** (hub nhiều VPC) · **PrivateLink** · **API Gateway** |
| **Analytics** | **Athena** (SQL trên S3 serverless) · **EMR** (Spark/Hadoop) · **Glue** (ETL serverless, Data Catalog) · **Kinesis** (streaming real-time) · **Redshift** (data warehouse) · **OpenSearch Service** (search/log analytics) · **AWS Quick** (BI dashboards + AI assistant; trước: QuickSight → Amazon Quick) |
| **AI/ML** | **SageMaker AI** (build/train/deploy custom ML) · **Bedrock** (Foundation Models qua API) · **Amazon Q** (trợ lý GenAI: Q Developer...) · **Comprehend** (NLP, sentiment) · **Lex** (chatbot) · **Polly** (text→speech) · **Transcribe** (speech→text) · **Translate** · **Textract** (trích xuất văn bản/form) · **Rekognition** (ảnh/video). Chi tiết: [AI_Machine_Learning_Services.md](./AI_Machine_Learning_Services.md) |
| **Application Integration** | **SQS** (queue, decoupling) · **SNS** (pub/sub, thông báo email/SMS) · **EventBridge** (event bus, scheduler) · **Step Functions** (workflow) |
| **Business Apps** | **Amazon Connect** (contact center cloud) · **Amazon SES** (gửi email marketing/transactional) |
| **End User Computing** | **WorkSpaces** (virtual desktop DaaS) · **AppStream 2.0** (stream ứng dụng) · **WorkSpaces Secure Browser** (trình duyệt an toàn) |
| **Frontend & IoT** | **AWS Amplify** (web/mobile full-stack) · **AWS IoT Core** (kết nối & quản lý thiết bị IoT) |
| **Developer Tools** | **AWS CLI**, **CodeBuild** (build/test), **CodePipeline** (CI/CD), **X-Ray** (tracing, troubleshoot), CloudShell |
| **Management & Governance** | **CloudFormation** (IaC) · **CloudTrail** · **CloudWatch** · **Config** · **Organizations** (multi-account, **SCPs**, consolidated billing) · **Control Tower** (landing zone, guardrails) · **Service Catalog** (danh mục sản phẩm được phê duyệt) · **Systems Manager** (vận hành fleet, Parameter Store, Session Manager) · **Service Quotas** · **License Manager** · **Well-Architected Tool** · **Trusted Advisor** · **Health Dashboard** · **Compute Optimizer** |
| **Security, Identity & Compliance** | **IAM** · **IAM Identity Center** (SSO đa tài khoản) · **Cognito** (đăng nhập người dùng app) · **Directory Service** (Managed Microsoft AD) · **RAM** (chia sẻ tài nguyên) · **KMS** / **CloudHSM** (khóa mã hóa; HSM single-tenant FIPS 140-3 L3) · **Secrets Manager** (secret + **rotation tự động**) · **ACM** (chứng chỉ TLS) · **WAF** (lớp 7: SQLi, XSS) · **Shield** (DDoS; Standard miễn phí, Advanced trả phí + **Shield Response Team**) · **Firewall Manager** (quản lý WAF/Shield/SG tập trung) · **GuardDuty** (phát hiện mối đe dọa bằng ML từ logs) · **Inspector** (quét lỗ hổng EC2/ECR/Lambda) · **Macie** (phát hiện PII trong S3) · **Detective** (điều tra nguyên nhân) · **Security Hub** (tổng hợp findings, CSPM) · **Artifact** |

* **IAM essentials (Task 2.3)**: **Root user** — bật **MFA**, không tạo access key, chỉ dùng cho tác vụ đặc biệt; **least privilege**; **groups** gán policy cho users; **roles** (tạm thời, cho dịch vụ/cross-account/federation); **AWS managed vs customer managed vs inline policies**; **password policy**; lưu credential trong **Secrets Manager** hoặc **Systems Manager Parameter Store**; **federation** qua IAM Identity Center (SAML 2.0/OIDC, IdP ngoài).
* **Tác vụ CHỈ root user làm được**: đổi **account settings** (tên tài khoản, email, mật khẩu root), **đóng tài khoản AWS**, **khôi phục quyền IAM** khi admin bị khóa, **đăng ký GovCloud**, đăng ký **seller trên Reserved Instance Marketplace**, cấu hình **S3 bucket MFA Delete**, **bật IAM access to Billing console**, khôi phục bucket policy tự chặn chính mình (SQS/S3), xem **một số tax invoice** đặc thù. *(Tài liệu cũ còn liệt kê "đổi/hủy Support plan" — nay IAM principal có quyền `supportplans:*` cũng làm được.)* Chi tiết: [IAM_Identity_and_Access_Management.md](./IAM_Identity_and_Access_Management.md).

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn

**Kịch bản 1 — Startup ra mắt sản phẩm toàn cầu, ngân sách nhỏ**
* Tài khoản mới (Free plan → nâng **Paid plan** khi cần production) · **AWS Budgets** zero-spend/monthly budget + **Cost Anomaly Detection** · kiến trúc serverless (Lambda, DynamoDB, S3 + CloudFront) tận dụng **Always Free** · **Business Support+** khi chạy production (24/7, \$29 tối thiểu) · **AWS Activate** credits.

**Kịch bản 2 — Doanh nghiệp 50 tài khoản cần một hóa đơn & phân bổ chi phí theo phòng ban**
* **AWS Organizations** + **consolidated billing** (volume tiers + chia sẻ RI/SP) · bắt buộc tag `CostCenter` (Tag Policies + SCP) → **activate cost allocation tags** ở management account · **Cost Categories** cho nhóm không tag được · **CUR 2.0** → S3 → **Athena/AWS Quick** · **Billing Conductor** nếu cần chargeback với rate nội bộ.

**Kịch bản 3 — Workload ổn định 24/7 trên EC2 + RDS, muốn giảm chi phí tối đa**
* **Rightsizing** trước (**Compute Optimizer**) → **Compute Savings Plans** (linh hoạt) hoặc **EC2 Instance Savings Plans** (giảm sâu hơn nếu chắc chắn family) cho EC2 · **Database Savings Plans** hoặc **RDS Reserved Instances** cho DB · phần batch không quan trọng → **Spot** · dev/test → lịch tắt ngoài giờ.

**Kịch bản 4 — Ứng dụng game/AR cần độ trễ cực thấp**
* Người dùng tại một thành phố lớn → **Local Zones**; người dùng di động qua **5G** → **Wavelength Zones**; nhà máy cần xử lý tại chỗ + data residency → **Outposts**; nội dung tĩnh toàn cầu → **CloudFront**.

**Kịch bản 5 — Lập business case AI (AIB-C01)**
* Ước tính bằng **Pricing Calculator** (Bedrock on-demand tokens vs Provisioned Throughput; SageMaker AI instance-hours; Amazon Q/AWS Quick theo **seat**) → baseline chi phí hiện tại trong **Cost Explorer** → KPI & ROI → cân nhắc **build-buy-partner** (Marketplace/APN) → kiểm soát chi phí bằng **Budgets**, **SageMaker AI Savings Plans**, Bedrock **Batch** (−50%) / **Flex tier** (−50%) / **prompt caching**.

---

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai

| # | Tình huống đề | Đáp án đúng | Phương án sai hay bị chọn & lý do sai |
| :--- | :--- | :--- | :--- |
| 1 | "Cảnh báo khi chi phí **dự kiến** vượt \$1,000 trong tháng" | **AWS Budgets** (forecasted alert) | **Cost Explorer** — chỉ phân tích/dự báo, **không gửi cảnh báo ngưỡng**; **CloudWatch billing alarm** chỉ dựa trên chi phí ước tính thực tế (và chỉ ở us-east-1) |
| 2 | "Phát hiện **chi tiêu bất thường** mà không cần đặt ngưỡng" | **Cost Anomaly Detection** | Budgets — cần ngưỡng cố định |
| 3 | "Ước tính chi phí kiến trúc **chưa xây**" | **Pricing Calculator** | Cost Explorer — chỉ có dữ liệu usage đã phát sinh (forecast dựa trên lịch sử) |
| 4 | "Báo cáo **chi tiết nhất** theo giờ/resource để nạp vào BI" | **CUR 2.0 / Data Exports** | Cost Explorer (tổng hợp, không đủ chi tiết); Billing console invoices |
| 5 | "Auditor cần **báo cáo SOC 2 / PCI** của AWS" | **AWS Artifact** | **Audit Manager** (thu bằng chứng cho workload của bạn); AWS Config |
| 6 | "Ai vá OS trên RDS?" | **AWS** | Khách hàng — sai vì RDS là managed; nhưng **EC2 guest OS** thì khách vá |
| 7 | "Cần **TAM riêng** với chi phí thấp nhất" | **Enterprise Support** (hiện tại) | Business Support+ — không có TAM; *đề cũ*: Enterprise On-Ramp có **pool of TAMs**, Enterprise có **designated TAM** |
| 8 | "Đảm bảo capacity EC2 trong 1 AZ cho sự kiện, **không cam kết 1 năm**" | **On-Demand Capacity Reservation** | **Regional RI / Savings Plans** — giảm giá nhưng **không** đặt capacity; Zonal RI cần cam kết 1–3 năm |
| 9 | "Workload chịu gián đoạn, rẻ nhất" | **Spot** | Savings Plans (cần cam kết); Dedicated Hosts |
| 10 | "License Oracle/Windows theo **socket/core** vật lý" | **Dedicated Hosts** | **Dedicated Instances** — không cho thấy/kiểm soát socket, core, host ID |
| 11 | "Linh hoạt chuyển EC2 → Fargate/Lambda, đổi Region" | **Compute Savings Plans** | EC2 Instance SP (khóa family + Region); Standard RI |
| 12 | "Muốn đổi family sau khi mua RI" | **Convertible RI** | Standard RI (chỉ đổi size/AZ, nhưng **bán được** trên RI Marketplace) |
| 13 | "Phí khi upload 10 TB dữ liệu vào S3" | **Không tính phí data transfer IN** (chỉ phí request/lưu trữ) | Tính phí inbound |
| 14 | "HA cho ứng dụng trong một Region" | **Multi-AZ** | Multi-Region (đó là DR/latency/sovereignty); nhiều edge locations |
| 15 | "Báo cáo IP AWS đang tấn công/spam" | **AWS Trust & Safety** (abuse report) | AWS Support case, GuardDuty, Shield |
| 16 | "Mua phần mềm bảo mật bên thứ ba, tính vào hóa đơn AWS" | **AWS Marketplace** | APN (đó là mạng đối tác, không phải nơi mua phần mềm) |
| 17 | "Xem sự kiện bảo trì **ảnh hưởng EC2 của tôi**" | **AWS Health Dashboard – Your account health** | Service health (chung, không cá nhân hóa); CloudWatch |
| 18 | "Đào tạo nhân sự, thay đổi văn hóa khi lên cloud" | **CAF People perspective** | Governance (đó là rủi ro, chi phí, danh mục chương trình) |
| 19 | "Tài khoản mới có 750 giờ EC2 free 12 tháng" | **Sai với tài khoản từ 15/07/2025** → credit tới \$200, Free plan 6 tháng | Legacy 12-month Free Tier |
| 20 | "Chuyển lên RDS không đổi code" | **Replatform** | Rehost (vẫn chạy DB tự quản trên EC2); Refactor (thiết kế lại) |

---

### 📊 III. Ma Trận Quyết Định Nhanh

| Nếu đề nói... | Chọn ngay |
| :--- | :--- |
| "Trade CapEx for OpEx", "không đầu tư trả trước" | **Trade fixed expense for variable expense** |
| "Không cần đoán dung lượng" | **Stop guessing capacity** (+ Auto Scaling) |
| "Triển khai toàn cầu vài phút" | **Go global in minutes** (Regions + CloudFront) |
| "Độ trễ single-digit ms tại thành phố X" | **Local Zones** |
| "5G, thiết bị di động" | **Wavelength** |
| "Dịch vụ AWS chạy trong DC của tôi" | **Outposts** |
| "Một hóa đơn nhiều tài khoản + volume discount" | **Organizations consolidated billing** |
| "Phân bổ chi phí theo dự án" | **Cost allocation tags** (+ Cost Categories) |
| "Showback/chargeback với giá tùy chỉnh" | **Billing Conductor** |
| "Khuyến nghị tiết kiệm tập trung toàn org" | **Cost Optimization Hub** |
| "Instance quá lớn so với nhu cầu" | **Compute Optimizer** / Trusted Advisor cost checks |
| "Kiểm tra best practices bảo mật, giới hạn quota, chi phí" | **Trusted Advisor** |
| "Review kiến trúc theo 6 pillar" | **Well-Architected Tool** |
| "Lập kế hoạch chuyển đổi tổ chức lên cloud" | **AWS CAF** |
| "TCO/business case migration từ dữ liệu on-prem" | **Migration Evaluator** (+ Pricing Calculator) |
| "Lift-and-shift hàng trăm server" | **AWS Application Migration Service** |
| "Chuyển DB Oracle → Aurora PostgreSQL" | **DMS + SCT** (DMS Schema Conversion) |
| "Báo cáo tuân thủ của AWS / ký BAA" | **AWS Artifact** |
| "Ai làm gì trên tài khoản (API)" | **CloudTrail** |
| "Lịch sử cấu hình & compliance tài nguyên" | **AWS Config** |
| "Hỏi đáp cộng đồng" | **AWS re:Post** |
| "Patterns migration đã kiểm chứng" | **AWS Prescriptive Guidance** |
| "Critical 5 phút + Incident Management Engineer" | **Unified Operations** |
| "Critical 15 phút + designated TAM" | **Enterprise Support** |
| "24/7, AI-assisted, critical 30 phút, rẻ" | **Business Support+** |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### 3.1 Luồng FinOps đa tài khoản chuẩn doanh nghiệp

```mermaid
flowchart LR
    subgraph Org["AWS Organizations (Management / Payer account)"]
        Mgmt["Management account\nConsolidated billing\nActivate cost allocation tags\nRI/SP sharing preferences"]
        Prod["Prod accounts"]
        Dev["Dev/Test accounts"]
        Sandbox["Sandbox accounts"]
    end
    Prod --> Mgmt
    Dev --> Mgmt
    Sandbox --> Mgmt
    Mgmt --> Tags["Cost allocation tags\n+ Cost Categories"]
    Tags --> CE["Cost Explorer\n(phân tích, forecast 18 tháng,\nkhuyến nghị SP/RI)"]
    Tags --> Budgets["AWS Budgets\n(actual/forecast alerts,\nBudget Actions: SCP/IAM, stop EC2)"]
    Mgmt --> CAD["Cost Anomaly Detection\n(ML, root cause)"]
    Mgmt --> Exports["Data Exports: CUR 2.0 / FOCUS\n→ Amazon S3 (Parquet)"]
    Exports --> Athena["Athena / AWS Quick\nCost & usage dashboard"]
    Mgmt --> COH["Cost Optimization Hub\n+ Compute Optimizer + Trusted Advisor"]
    COH --> Act["Hành động: rightsizing, xóa idle,\nmua Savings Plans/RIs, Spot"]
    Budgets --> SNS["SNS / Email / Chat"]
    CAD --> SNS
```

**Quy trình vận hành (Inform → Optimize → Operate theo FinOps Framework)**:
1. **Inform**: Bật **Cost Explorer**, tạo **Data Exports (CUR 2.0)**, chuẩn hóa tag (`Environment`, `CostCenter`, `Owner`) và **activate** trong management account; dựng dashboard **AWS Quick**.
2. **Govern**: **Budgets** theo team/tài khoản (cảnh báo 80% actual, 100% forecasted), **Budget Actions** áp **SCP** chặn tạo tài nguyên mới khi vượt ngân sách sandbox; **Cost Anomaly Detection** monitor theo linked account.
3. **Optimize**: Hàng tháng review **Cost Optimization Hub**, **Trusted Advisor** cost checks; rightsizing → mua **Savings Plans** theo khuyến nghị Cost Explorer (bắt đầu với coverage 60–80% baseline ổn định).
4. **Operate**: Báo cáo showback/chargeback (Cost Categories hoặc **Billing Conductor**), đo **unit economics** (chi phí/giao dịch, chi phí/người dùng).

### 3.2 Luồng giám sát sức khỏe & hỗ trợ

```mermaid
flowchart LR
    Health["AWS Health\n(Your account health / Org view)"] -->|Health events| EB["Amazon EventBridge rule"]
    TA["Trusted Advisor checks"] -->|Check status change| EB
    EB --> SNS["SNS → email/Slack"]
    EB --> Lambda["Lambda / Systems Manager Automation\n(tự khắc phục)"]
    Ops["Đội vận hành"] -->|Sự cố production| Case["AWS Support Center\nTechnical case (Business Support+ trở lên)"]
    Case -->|Critical| TAM["Enterprise: TAM + 15 phút\nUnified Ops: IME 5 phút"]
```

### 3.3 Luồng lập business case & migration (CLF-C02 Task 1.3 / AIB-C01 Task 2.2)

1. **Envision (CAF)**: xác định business outcomes (giảm rủi ro, ESG, doanh thu, hiệu quả vận hành).
2. **Assess**: **Migration Evaluator** / **AWS Transform** discovery → TCO; **Pricing Calculator** cho kiến trúc đích.
3. **Mobilize**: landing zone (**Control Tower**), chọn **7Rs** cho từng ứng dụng, đào tạo nhân sự (People perspective).
4. **Migrate & Modernize**: **MGN** (rehost), **DMS/SCT** (DB), refactor dần sang serverless.
5. **Measure**: Cost Explorer + KPI (baseline trước/sau), mua Savings Plans khi usage ổn định.

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ nền tảng | Tích hợp với | Mục đích |
| :--- | :--- | :--- |
| **AWS Budgets** | **SNS**, email, AWS Chatbot (Amazon Q Developer in chat apps) | Gửi cảnh báo vượt ngưỡng |
| **AWS Budgets Actions** | **IAM policies**, **SCPs (Organizations)**, **EC2/RDS** (stop) | Tự động kiểm soát chi tiêu |
| **Cost Explorer** | **Savings Plans / RI** recommendations, Cost Categories, tags | Phân tích & khuyến nghị cam kết |
| **Data Exports (CUR 2.0)** | **S3**, **Athena**, **Glue Data Catalog**, **Redshift**, **AWS Quick** | Phân tích chi phí chi tiết bằng SQL/BI |
| **Cost Anomaly Detection** | **SNS**, Cost Categories, tags, linked accounts | Cảnh báo bất thường có root cause |
| **AWS Organizations** | Consolidated billing, **SCP**, **Tag Policies**, Control Tower, RAM, Trusted Advisor/Health org view | Quản trị & billing đa tài khoản |
| **Trusted Advisor** | **EventBridge**, Security Hub CSPM, **Compute Optimizer**, **AWS Config**, Service Quotas | Khuyến nghị best practices hợp nhất |
| **AWS Health** | **EventBridge**, Organizations, Systems Manager OpsCenter | Phản ứng tự động với sự kiện dịch vụ |
| **AWS Artifact** | **AWS Organizations** (chấp nhận agreement cho cả org) | Tuân thủ & thỏa thuận pháp lý |
| **AWS Marketplace** | **Billing** hợp nhất, **License Manager**, **Organizations** (Private Marketplace), **Service Catalog**, **Data Exchange** | Mua & quản trị phần mềm bên thứ ba |
| **Billing Conductor** | **Billing transfer**, CUR per billing group, Cost Explorer pro forma | Showback/chargeback, partner reselling |
| **Pricing Calculator (in-console)** | Usage lịch sử, **Savings Plans/RI** hiện có, rate preferences | Ước tính sát giá thực tế sau chiết khấu |
| **Well-Architected Tool** | **Trusted Advisor** (gắn kết quả check vào review), Lenses (GenAI, Responsible AI) | Review kiến trúc có dữ liệu |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

### 5.1 Công cụ chi phí

| Tiêu chí | **Pricing Calculator** | **Cost Explorer** | **Budgets** | **Cost Anomaly Detection** | **CUR 2.0 / Data Exports** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Thời điểm | **Trước** khi triển khai | Quá khứ + **forecast** | Hiện tại & dự báo | Liên tục | Quá khứ (chi tiết) |
| Câu hỏi trả lời | "Sẽ tốn bao nhiêu?" | "Đã tốn vào đâu, xu hướng?" | "Có vượt ngưỡng không?" | "Có gì bất thường?" | "Chi tiết từng resource/giờ?" |
| Cảnh báo | ❌ | ❌ | ✅ | ✅ | ❌ |
| Hành động tự động | ❌ | ❌ | ✅ Budget Actions | ❌ (cảnh báo) | ❌ |
| Chi phí | Miễn phí | UI miễn phí, API \$0.01/req | Miễn phí (action budgets thứ 3+ tính phí) | Miễn phí | Phí S3 |

### 5.2 Công cụ khuyến nghị & giám sát

| Tiêu chí | **Trusted Advisor** | **Compute Optimizer** | **Cost Optimization Hub** | **AWS Health Dashboard** | **CloudWatch** | **CloudTrail** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Mục đích | Best-practice checks 6 category | Rightsizing bằng ML | Tổng hợp & ưu tiên khuyến nghị tiết kiệm | Sự kiện **dịch vụ AWS** ảnh hưởng bạn | Metrics/logs/alarms **tài nguyên của bạn** | Audit **API calls** |
| Phạm vi | Cost, perf, security, FT, limits, ops | EC2, ASG, EBS, Lambda, ECS, RDS | Toàn org, tính chiết khấu | Account/Org | Ứng dụng & hạ tầng | Account/Org |

### 5.3 Hạ tầng biên & hybrid

| Tiêu chí | **Region/AZ** | **Local Zones** | **Wavelength Zones** | **Outposts** | **Edge Locations** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Vị trí | Data center AWS | Thành phố lớn gần người dùng | Trong mạng 5G nhà mạng | **DC của khách hàng** | PoPs toàn cầu |
| Dịch vụ | Đầy đủ | Tập con (EC2, EBS, ECS, EKS, ELB...) | Tập con EC2, EBS, ECS, EKS | Tập con (EC2, EBS, S3 on Outposts, RDS, ECS, EKS) | CloudFront, Route 53, Global Accelerator, Shield, WAF |
| Ai lo an ninh vật lý | AWS | AWS | AWS/nhà mạng | **Khách hàng** (cơ sở) | AWS |

### 5.4 Các mô hình mua compute

| Tiêu chí | On-Demand | Savings Plans | Reserved Instances | Spot | Dedicated Hosts | Capacity Reservation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Giảm tối đa | 0% | 72% (EC2 SP) / 66% (Compute SP) | 72% (Standard) / 66% (Convertible) | **90%** | Có reservation | 0% |
| Cam kết | Không | \$/giờ 1–3 năm | Instance 1–3 năm | Không | Tùy | Không (tính phí dù không chạy) |
| Đặt trước capacity | ❌ | ❌ | Chỉ **Zonal RI** | ❌ | ✅ (host) | ✅ |
| Có thể bị gián đoạn | ❌ | ❌ | ❌ | ✅ (2 phút) | ❌ | ❌ |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **Rightsize trước, cam kết sau**: dùng **Compute Optimizer**/**Cost Optimization Hub** để xóa tài nguyên idle (EIP không gắn, EBS unattached, snapshot cũ, load balancer idle), hạ size; **sau đó** mới mua **Savings Plans** cho baseline ổn định.
2. **Phối hợp purchasing options**: baseline 24/7 → **Savings Plans/RIs**; đỉnh tải → **On-Demand** + Auto Scaling; batch/stateless → **Spot**; DB → **Database Savings Plans**/RDS RIs; ML → **SageMaker AI Savings Plans**.
3. **Chọn kiến trúc tiết kiệm**: **Graviton** (giá/hiệu năng tốt hơn tới ~40%, cũng tốt cho Sustainability), **serverless** (trả theo request, scale về 0), **S3 Lifecycle / Intelligent-Tiering**, **CloudFront** giảm data transfer out & tải origin, **VPC Gateway Endpoint** cho S3/DynamoDB (miễn phí, tránh phí NAT Gateway).
4. **Quản trị & trách nhiệm chi phí**: tag bắt buộc (Tag Policies), **Budgets** cho từng team, **Cost Anomaly Detection**, **showback/chargeback** → thay đổi hành vi (Governance perspective — *Cloud Financial Management*).
5. **Tận dụng consolidated billing**: gộp volume (S3, data transfer tiers), **chia sẻ RI/SP** giữa các tài khoản; tắt sharing chỉ khi cần cô lập ngân sách.
6. **Licensing**: so sánh **BYOL + Dedicated Hosts** vs **License Included**; chuyển sang engine mã nguồn mở (Aurora PostgreSQL thay Oracle) để loại phí license.
7. **Cấu trúc giá dịch vụ AI (AIB-C01)**:

| Cấu trúc giá | Dịch vụ / ví dụ | Đòn bẩy tối ưu |
| :--- | :--- | :--- |
| **Consumption-based (theo token/request)** | **Bedrock On-Demand** (giá theo 1M input/output tokens), Comprehend, Textract, Rekognition (theo đơn vị xử lý) | **Batch inference −50%**, service tier **Flex −50%** (Priority +75%), **prompt caching** (cache read rẻ hơn nhiều), chọn model nhỏ hơn, giới hạn max tokens, **cross-Region inference** |
| **Capacity/Instance-based** | **SageMaker AI** endpoints/training (instance-hours), **Bedrock Provisioned Throughput** (model units/giờ; không cam kết, 1 tháng hoặc 6 tháng) | **SageMaker AI Savings Plans (−64%)**, Spot training, serverless/async inference, tắt endpoint idle |
| **Seat-based (theo người dùng)** | **Amazon Q Business/Q Developer Pro**, **AWS Quick** (gói theo người dùng) | Gán đúng gói theo vai trò, thu hồi seat không dùng |

Chi tiết GenAI: [GenAI_Bedrock_Agents_AgentCore.md](./GenAI_Bedrock_Agents_AgentCore.md) · chiến lược giá trị AI: [AI_Business_Strategy_Value.md](./AI_Business_Strategy_Value.md).

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề (Problem) | Nguyên nhân khả dĩ | Cách kiểm tra | Giải pháp xử lý |
| :--- | :--- | :--- | :--- |
| **IAM admin không xem được Billing console** | Chưa bật **IAM user/role access to Billing information** | Đăng nhập root → Account settings | Root bật "IAM access to Billing", gán policy `Billing`/`AWSBillingReadOnlyAccess` |
| **Tag mới không xuất hiện trong Cost Explorer/CUR** | Chưa **activate** tag trong management account, hoặc chưa qua 24h; tag không hồi tố | Billing → Cost allocation tags | Activate tag ở management account; yêu cầu **backfill** nếu cần dữ liệu cũ; chuẩn hóa tag key (phân biệt hoa thường) |
| **Hóa đơn tăng đột biến** | Tài nguyên quên tắt, NAT Gateway data processing, data transfer inter-AZ/Internet, log ingestion | **Cost Explorer** group by service/usage type; **Cost Anomaly Detection** root cause | Xóa tài nguyên, thêm VPC Endpoint, Budgets + Actions, CloudFront |
| **Tài khoản Free plan bị đóng / dịch vụ bị chặn** | Hết **6 tháng** hoặc hết credit; dịch vụ không hỗ trợ trên Free plan | Billing home → Free Tier/credits | **Upgrade to Paid plan** (trong 90 ngày sau khi đóng để khôi phục) |
| **Không mua được Savings Plans/RIs** | Tài khoản đang ở **Free plan** | Billing → account plan | Nâng cấp Paid plan |
| **Không mở được technical support case** | Đang ở **Basic Support** | Support Center → plan | Nâng cấp **Business Support+** trở lên (root hoặc IAM có quyền `supportplans:*`) |
| **Gọi AWS Health API lỗi `SubscriptionRequiredException`** | Plan không đủ | Kiểm tra support plan | Nâng lên Business Support+; hoặc dùng **EventBridge** nhận Health events |
| **RI/Savings Plan không giảm giá cho tài khoản B** | **Discount sharing** bị tắt, RI khác Region/family/OS, hoặc khác Organization (billing transfer) | Cost Explorer RI/SP utilization & coverage reports | Bật sharing trong Billing preferences; mua đúng thuộc tính hoặc chuyển sang **Compute SP** |
| **Trusted Advisor ít checks** | Basic Support chỉ có core checks | Trusted Advisor console | Nâng cấp plan; với Basic phải **Refresh thủ công** |
| **Chi phí AI (Bedrock) vượt dự kiến** | Prompt dài, model lớn, không cache, traffic on-demand đỉnh | Cost Explorer filter service Bedrock, CloudWatch invocation metrics | Prompt caching, model nhỏ hơn, Batch/Flex, Budgets riêng cho AI, Guardrails giới hạn output |

---

## 8. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 10 Nguyên Tắc Vàng Cloud Foundations
1. **6 advantages**: fixed → variable expense, economies of scale, stop guessing capacity, speed & agility, ngừng chi cho data center, go global in minutes.
2. **Region** (39) ⊃ **AZ** (124, không chung single point of failure) — HA = **Multi-AZ**; DR/latency/sovereignty = **Multi-Region**; chọn Region theo **compliance → latency → service availability → pricing**.
3. **Local Zones** = thành phố; **Wavelength** = 5G; **Outposts** = DC khách hàng; **Edge** = CloudFront/Route 53/Global Accelerator.
4. **Shared Responsibility**: AWS = security **OF** the cloud; khách hàng = security **IN** the cloud; trách nhiệm dịch chuyển theo **EC2 → RDS → Lambda**; patch/config/training là **shared controls**.
5. **CAF**: 6 perspectives (**Business, People, Governance** | **Platform, Security, Operations**), 4 phases **Envision → Align → Launch → Scale**.
6. **7 Rs**: Retire, Retain, Rehost, Relocate, Replatform, Repurchase, Refactor.
7. **Purchasing**: Spot 90% · EC2 SP/Standard RI 72% · Compute SP/Convertible RI 66% · SageMaker AI SP 64% · Database SP 35% · ODCR 0% nhưng đảm bảo capacity · Dedicated Hosts cho BYOL.
8. **Billing tools**: Calculator (ước tính) · Explorer (phân tích, forecast 18 tháng) · Budgets (ngưỡng + actions) · Anomaly Detection (ML) · CUR 2.0 (chi tiết nhất) · Tags/Cost Categories (phân bổ) · Billing Conductor (chargeback) · Organizations (1 hóa đơn, volume discount, RI/SP sharing).
9. **Support 2026**: Basic (free, không technical case) · **Business Support+** (\$29, 30 phút) · **Enterprise** (\$5K, 15 phút, TAM) · **Unified Operations** (\$50K, 5 phút); legacy Developer/Business/On-Ramp hết hạn **01/01/2027**.
10. **Free Tier mới**: tới **\$200 credit**, Free plan **6 tháng**, tự đóng tài khoản khi hết hạn/credit; **Always Free** 30+ dịch vụ; tài khoản trước 15/07/2025 dùng legacy 12-month.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Giải thích 6 advantages, 5 đặc tính NIST, IaaS/PaaS/SaaS và 3 deployment models (cloud, hybrid, on-premises).
- [ ] Mô tả quan hệ Region – AZ – Edge Location; 4 tiêu chí chọn Region; khi nào dùng Local Zones / Wavelength / Outposts.
- [ ] Phân định trách nhiệm AWS vs khách hàng cho EC2, RDS, Lambda, S3, Bedrock; nêu ví dụ inherited/shared/customer-specific controls.
- [ ] Kể tên 6 pillars Well-Architected và design principles chính; biết Well-Architected Tool & Lenses (GenAI, Responsible AI).
- [ ] Phân loại 6 CAF perspectives, 4 transformation domains, 4 phases, 4 business outcomes.
- [ ] Ánh xạ 7Rs với ví dụ & công cụ (MGN, DMS/SCT, Migration Evaluator, AWS Transform); biết dịch vụ đã đóng với khách mới (Migration Hub, ADS, Snowball Edge).
- [ ] So sánh On-Demand, 4 loại Savings Plans, Standard/Convertible RI (regional vs zonal), Spot, Dedicated Hosts/Instances, Capacity Reservations; RI/SP sharing trong Organizations.
- [ ] Hiểu chi phí data transfer (in miễn phí, out tính phí, inter-AZ, inter-Region, CloudFront) và pricing các S3 storage classes.
- [ ] Nắm Free Tier mới (credit, Free vs Paid plan, 6 tháng, 90 ngày giữ dữ liệu) vs legacy.
- [ ] Phân biệt Pricing Calculator, Cost Explorer, Budgets, Cost Anomaly Detection, CUR 2.0/Data Exports, Cost Categories, cost allocation tags, Billing Conductor, Billing transfer, Cost Optimization Hub, Compute Optimizer.
- [ ] Nhớ bảng Support plans mới (giá, response time, TAM, Trusted Advisor, Health API) và giá trị legacy cho đề cũ.
- [ ] Biết tài nguyên: re:Post, Knowledge Center, Prescriptive Guidance, Trust & Safety, Professional Services, SAs, Marketplace, APN (ISV, SI, MSP, lợi ích partner).
- [ ] Phân biệt Trusted Advisor (Basic vs full), AWS Health (service vs account health, API, EventBridge), Artifact vs Audit Manager vs Config vs CloudTrail.
- [ ] Liệt kê tác vụ chỉ root user làm được và best practices bảo vệ root.
- [ ] (AIB-C01) Giải thích cấu trúc giá AI: consumption, instance, seat-based; dùng Pricing Calculator + Cost Explorer + Savings Plans + Marketplace cho business case và quyết định build-buy-partner.

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [AWS Well-Architected Framework](./AWS_Well_Architected_Framework.md)
- 📖 [Cost Optimization & Database Migration](./Cost_Optimization_Database_Migration.md)
- 📖 [Disaster Recovery & Migration](./Disaster_Recovery_Migration.md)
- 📖 [IAM — Identity and Access Management](./IAM_Identity_and_Access_Management.md)
- 📖 [Multi-Account Governance & Control Tower](./Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)
- 📖 [Security Detection & Response Services](./Security/Security_Detection_Response_Services.md)
- 📖 [Network Security: WAF, Shield, Firewall](./Security/Network_Security_WAF_Shield_Firewall.md)
- 📖 [CloudWatch, CloudTrail & Observability](./CloudWatch_CloudTrail_Observability.md)
- 📖 [EC2 — Elastic Compute Cloud](./EC2_Elastic_Compute_Cloud.md) · [S3 & CloudFront](./S3_and_CloudFront_Storage.md) · [VPC Networking](./VPC_Networking.md)
- 📖 [AI & Machine Learning Services](./AI_Machine_Learning_Services.md) · [AI/ML Fundamentals & Responsible AI](./AI_ML_Fundamentals_Responsible_AI.md) · [AI Business Strategy & Value](./AI_Business_Strategy_Value.md)
- 📖 [Keyword Quick Select — Cost](../KEYWORD_QUICK_SELECT/09_COST.md) · [Master Reflex](../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [Service Updates 2024–2026](../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md)
- 🎓 Lộ trình chứng chỉ: [CLF-C02 Cloud Practitioner](../Certifications/01_CLF-C02_Cloud_Practitioner/) · [AIB-C01 AI Business Strategist](../Certifications/03_AIB-C01_AI_Business_Strategist/)
- 📖 [Bản Đồ Tri Thức Master](./_KNOWLEDGE_MAP.md)
- 🌐 Nguồn chính thức: AWS Certification Exam Guides (CLF-C02 v1.3, AIB-C01), AWS Support Plans & FAQs, AWS Billing and Cost Management User Guide, Savings Plans User Guide, AWS Global Infrastructure, AWS Free Tier.
