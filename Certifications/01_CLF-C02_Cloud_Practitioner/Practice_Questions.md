# AWS Certified Cloud Practitioner (CLF-C02) - Original Practice Set 1

> **Tổng số câu hỏi:** 65 câu  
> **Nguồn:** Tự biên soạn bởi AWS_XBrain_Note (không sao chép đề thi thật / đề thương mại), bám theo exam guide chính thức CLF-C02  
> **Chế độ:** Review Mode (Kèm đáp án & lời giải chi tiết vì sao đúng / sai)  

## Phân bổ câu hỏi theo Domain

| Domain | Tỷ trọng chính thức | Số câu trong bộ đề | Task statements được bao phủ |
|---|---|---|---|
| Domain 1 – Cloud Concepts | 24% | 16 | 1.1, 1.2, 1.3, 1.4 |
| Domain 2 – Security and Compliance | 30% | 19 | 2.1, 2.2, 2.3, 2.4 |
| Domain 3 – Cloud Technology and Services | 34% | 22 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8 |
| Domain 4 – Billing, Pricing, and Support | 12% | 8 | 4.1, 4.2, 4.3 |
| **Tổng** | **100%** | **65** | |

**Ghi chú về định dạng đề thi (theo exam guide CLF-C02, phiên bản 1.3 – 29/10/2026):**
- 65 câu: **50 câu tính điểm** + **15 câu không tính điểm** (không được đánh dấu). Thang điểm 100–1,000, **điểm đạt 700**, mô hình chấm **compensatory** (không cần đạt từng domain).
- Chỉ có 2 dạng câu hỏi: **Multiple choice** (1 đáp án đúng, 3 phương án nhiễu) và **Multiple response** (≥ 2 đáp án đúng trong ≥ 5 lựa chọn). Không có dạng ordering/matching. Bộ đề này có **12 câu multiple response** (~18%).
- Câu hỏi được trộn ngẫu nhiên giữa các domain giống đề thật; vị trí đáp án đúng được phân bổ đều giữa A–D.

**Cập nhật 11/2026 cần lưu ý khi ôn (đề/tài liệu cũ có thể dùng tên cũ):**

| Tên hiện tại | Tên cũ |
|---|---|
| Amazon Quick / Amazon Quick Sight | Amazon QuickSight |
| Amazon WorkSpaces Applications | Amazon AppStream 2.0 |
| Amazon SageMaker AI | Amazon SageMaker |
| AWS Security Hub CSPM (kiểm tra posture) + AWS Security Hub mới | AWS Security Hub |
| Support plans: Basic, Business Support+, Enterprise Support, Unified Operations | Basic, Developer, Business, Enterprise On-Ramp, Enterprise (Developer/Business/Enterprise On-Ramp ngừng từ 01/01/2027) |

---

## Câu 1 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A factory must keep its production-line control systems in its on-premises data center because they require single-digit millisecond latency to local equipment. The company runs its customer-facing website and data analytics on AWS, and the two environments are connected to each other.

Which cloud deployment model is the company using?

### Các lựa chọn (Choices)
- [ ] **A.** Multi-Region active-active
- [ ] **B.** On-premises (private cloud)
- [x] **C.** Hybrid
- [ ] **D.** Cloud (all-in cloud)

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Hybrid

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Hybrid deployment** kết nối hạ tầng **on-premises** với tài nguyên **cloud** (qua AWS Site-to-Site VPN hoặc AWS Direct Connect), thường do yêu cầu độ trễ, dữ liệu cục bộ hoặc hệ thống legacy.

> Liên quan: **AWS Outposts** mang hạ tầng và dịch vụ AWS vào data center của khách hàng – một cách triển khai hybrid với cùng API/công cụ AWS.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Multi-Region active-active** — Multi-Region là chiến lược triển khai **trong cloud** trên nhiều Region, không phải mô hình triển khai kết nối on-premises với cloud.
- **B. On-premises (private cloud)** — On-premises nghĩa là toàn bộ chạy trong data center của công ty bằng công nghệ ảo hóa/quản lý tài nguyên – ở đây website và analytics chạy trên AWS.
- **D. Cloud (all-in cloud)** — Mô hình cloud (all-in / cloud-native) nghĩa là toàn bộ workload chạy trên cloud – ở đây vẫn còn hệ thống on-premises.

#### 3. Tài liệu liên quan
- [Hybrid & Advanced Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 2 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A company with 900 on-premises servers wants to build a data-driven business case for migrating to AWS. The company wants to collect actual server utilization data from its data center and receive a projected cost comparison between staying on premises and running the same workloads on AWS.

Which AWS offering should the company use?

### Các lựa chọn (Choices)
- [x] **A.** Migration Evaluator
- [ ] **B.** AWS Application Migration Service
- [ ] **C.** AWS Cost Explorer
- [ ] **D.** AWS Pricing Calculator

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Migration Evaluator

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Migration Evaluator** (trước đây là TSO Logic) là dịch vụ giúp xây dựng **business case** dựa trên dữ liệu: dùng **agentless collector** thu thập inventory và utilization thực tế của server on-premises, sau đó đưa ra dự báo chi phí khi chạy trên AWS (right-sized, có tính các mô hình license/mua sắm).

> Liên quan: **AWS Application Discovery Service** thu thập thông tin cấu hình, hiệu năng và **dependency** giữa các server để **lập kế hoạch** migration (kết quả xem trong AWS Migration Hub).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. AWS Application Migration Service** — AWS Application Migration Service (MGN) **thực hiện** việc rehost server lên AWS, không dùng để xây dựng business case trước khi quyết định.
- **C. AWS Cost Explorer** — Cost Explorer phân tích chi phí **AWS đã/đang phát sinh** trong tài khoản – không có dữ liệu on-premises.
- **D. AWS Pricing Calculator** — AWS Pricing Calculator cho phép **tự nhập** cấu hình để ước tính chi phí AWS, nhưng **không thu thập** dữ liệu sử dụng thực tế từ data center và không tạo business case so sánh on-premises.

#### 3. Tài liệu liên quan
- [Disaster Recovery & Migration](../../AWS_Services/Disaster_Recovery_Migration.md)
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)

---

## Câu 3 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A company has set a corporate goal to reduce the carbon emissions associated with its IT workloads. The architecture team plans to maximize the utilization of provisioned resources, adopt newer and more energy-efficient instance types such as AWS Graviton-based instances, and prefer managed services over self-managed fleets.

Which pillar of the AWS Well-Architected Framework MOST directly addresses these goals?

### Các lựa chọn (Choices)
- [x] **A.** Sustainability
- [ ] **B.** Cost Optimization
- [ ] **C.** Reliability
- [ ] **D.** Performance Efficiency

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Sustainability

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Sustainability pillar** (pillar thứ 6, bổ sung năm 2021) tập trung vào **giảm thiểu tác động môi trường** của workload. Design principles gồm: Understand your impact; Establish sustainability goals; **Maximize utilization**; **Anticipate and adopt new, more efficient hardware and software offerings**; **Use managed services**; Reduce the downstream impact of your cloud workloads.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Cost Optimization** — Các hành động này thường **cũng** giảm chi phí, nhưng mục tiêu được nêu là **giảm phát thải carbon / tác động môi trường** → pillar trực tiếp là Sustainability, không phải Cost Optimization.
- **C. Reliability** — Reliability tập trung vào khả năng phục hồi và hoạt động đúng, không liên quan tới carbon footprint.
- **D. Performance Efficiency** — Performance Efficiency tập trung vào hiệu năng (latency, throughput) chứ không lấy tác động môi trường làm mục tiêu chính.

#### 3. Tài liệu liên quan
- [AWS Well-Architected Framework](../../AWS_Services/AWS_Well_Architected_Framework.md)

---

## Câu 4 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
According to the AWS Cloud Adoption Framework (AWS CAF), which TWO are business outcomes that organizations can achieve through digital transformation in the cloud? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Elimination of the need for any internal IT staff
- [x] **B.** Reduced business risk
- [x] **C.** Improved environmental, social, and governance (ESG) performance
- [ ] **D.** Higher upfront capital expenditure in exchange for lower operating expense
- [ ] **E.** Automatic compliance certification for every application deployed on AWS

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, C**
> - **B.** Reduced business risk
> - **C.** Improved environmental, social, and governance (ESG) performance

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Theo AWS CAF, chuyển đổi số trên cloud giúp đạt 4 **business outcomes**:
1. **Reduced business risk**
2. **Improved ESG performance**
3. **Increased revenue**
4. **Increased operational efficiency**

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Elimination of the need for any internal IT staff** — Cloud thay đổi vai trò của đội IT (ít "heavy lifting" hơn) nhưng không loại bỏ nhu cầu nhân sự IT; CAF còn có hẳn People perspective để chuyển đổi đội ngũ.
- **D. Higher upfront capital expenditure in exchange for lower operating expense** — Ngược lại: cloud giúp **giảm CapEx** trả trước và chuyển sang chi phí biến đổi.
- **E. Automatic compliance certification for every application deployed on AWS** — AWS có nhiều chứng nhận cho **hạ tầng** của AWS, nhưng ứng dụng của khách hàng không tự động được chứng nhận – khách hàng vẫn chịu trách nhiệm tuân thủ phần của mình (shared responsibility).

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)
- [Disaster Recovery & Migration](../../AWS_Services/Disaster_Recovery_Migration.md)

---

## Câu 5 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company wants to provide 500 remote employees with persistent, fully managed Windows desktops that they can access from their own laptops and tablets. Each user's installed applications, settings, and files must persist between sessions.

Which AWS service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Lightsail
- [ ] **B.** Amazon WorkSpaces Secure Browser
- [ ] **C.** Amazon WorkSpaces Applications (formerly Amazon AppStream 2.0)
- [x] **D.** Amazon WorkSpaces

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon WorkSpaces

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon WorkSpaces** là **Desktop-as-a-Service (DaaS)**: cung cấp **virtual desktops** Windows/Linux **persistent** (mỗi user có desktop riêng với user volume lưu dữ liệu, ứng dụng, cài đặt), truy cập từ nhiều thiết bị (Windows, macOS, iPad, Android, web browser).

| End-user computing | Đặc điểm |
|---|---|
| **Amazon WorkSpaces** | Full persistent virtual desktop |
| Amazon WorkSpaces Applications (AppStream 2.0) | Streaming ứng dụng |
| Amazon WorkSpaces Secure Browser | Trình duyệt an toàn tới web nội bộ/SaaS |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Lightsail** — Lightsail cung cấp VPS đơn giản giá cố định cho web/app nhỏ, không phải giải pháp **Desktop-as-a-Service** cho nhân viên.
- **B. Amazon WorkSpaces Secure Browser** — WorkSpaces Secure Browser (trước đây WorkSpaces Web) cung cấp **trình duyệt an toàn** để truy cập website nội bộ/SaaS, không phải desktop Windows đầy đủ.
- **C. Amazon WorkSpaces Applications (formerly Amazon AppStream 2.0)** — WorkSpaces Applications (AppStream 2.0) **stream từng ứng dụng** desktop tới trình duyệt/client từ fleet dùng chung, thường **non-persistent** – không cung cấp desktop cá nhân đầy đủ cho mỗi người dùng.

#### 3. Tài liệu liên quan
- [Other Services – Deployment & Management](../../AWS_Services/Other_Services_Deployment_Management.md)

---

## Câu 6 (Chọn nhiều đáp án (Multiple Choice) - Chọn 3)
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company runs a web application on Amazon EC2 instances.

According to the AWS shared responsibility model, which THREE tasks are the responsibility of the company? (Choose THREE.)

### Các lựa chọn (Choices)
- [x] **A.** Applying security patches to the guest operating system
- [ ] **B.** Patching the hypervisor that hosts the instances
- [ ] **C.** Securing physical access to the data center
- [x] **D.** Configuring security group rules for the instances
- [ ] **E.** Decommissioning failed storage devices
- [x] **F.** Managing IAM permissions and encrypting data stored on Amazon EBS volumes

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, D, F**
> - **A.** Applying security patches to the guest operating system
> - **D.** Configuring security group rules for the instances
> - **F.** Managing IAM permissions and encrypting data stored on Amazon EBS volumes

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Với **Amazon EC2** (dịch vụ dạng IaaS), khách hàng chịu nhiều trách nhiệm nhất: **guest OS** (cập nhật, patch), phần mềm/ứng dụng cài trên instance, cấu hình **security groups**, **IAM**, **mã hóa dữ liệu** (EBS encryption, TLS), dữ liệu của khách hàng.

AWS chịu trách nhiệm hạ tầng: phần cứng, hypervisor, mạng vật lý, cơ sở vật chất, Regions/AZs/edge locations.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Patching the hypervisor that hosts the instances** — Hypervisor/virtualization layer thuộc trách nhiệm của **AWS** (security *of* the cloud).
- **C. Securing physical access to the data center** — Bảo mật vật lý data center là trách nhiệm của **AWS**.
- **E. Decommissioning failed storage devices** — Hủy thiết bị lưu trữ hỏng theo quy trình an toàn (media sanitization) là trách nhiệm của **AWS**.

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)
- [Amazon EC2](../../AWS_Services/EC2_Elastic_Compute_Cloud.md)

---

## Câu 7 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company must protect sensitive data at rest in AWS.

Which TWO actions encrypt data at rest? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Require HTTPS (TLS) connections to an Application Load Balancer
- [ ] **B.** Connect the on-premises network to the VPC through an AWS Site-to-Site VPN
- [x] **C.** Enable server-side encryption with AWS KMS keys (SSE-KMS) for an Amazon S3 bucket
- [ ] **D.** Attach an AWS Certificate Manager (ACM) certificate to an Amazon CloudFront distribution
- [x] **E.** Create encrypted Amazon EBS volumes by using an AWS KMS key

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, E**
> - **C.** Enable server-side encryption with AWS KMS keys (SSE-KMS) for an Amazon S3 bucket
> - **E.** Create encrypted Amazon EBS volumes by using an AWS KMS key

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Encryption at rest** bảo vệ dữ liệu khi đang **lưu trữ**:
- **Amazon S3**: SSE-S3 (mặc định cho mọi object mới từ 01/2023), **SSE-KMS**, DSSE-KMS, SSE-C, hoặc client-side encryption.
- **Amazon EBS**: encrypted volumes dùng **AWS KMS** keys (có thể bật *EBS encryption by default* theo Region).

**Encryption in transit**: TLS/HTTPS (ACM certificates), VPN (IPsec), MACsec trên Direct Connect.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Require HTTPS (TLS) connections to an Application Load Balancer** — TLS/HTTPS bảo vệ dữ liệu **in transit** (khi đang truyền), không phải at rest.
- **B. Connect the on-premises network to the VPC through an AWS Site-to-Site VPN** — Site-to-Site VPN dùng **IPsec** để mã hóa lưu lượng **in transit** giữa on-premises và AWS.
- **D. Attach an AWS Certificate Manager (ACM) certificate to an Amazon CloudFront distribution** — Certificate ACM dùng cho **TLS** → mã hóa **in transit**.

#### 3. Tài liệu liên quan
- [KMS & Encryption](../../AWS_Services/KMS_Security_Encryption.md)
- [Data Protection – Secrets & Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md)

---

## Câu 8 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company has containerized applications that are orchestrated with Kubernetes on premises. The company wants to move the applications to AWS, continue to use Kubernetes APIs and tools, and avoid managing both the Kubernetes control plane and the underlying servers.

Which TWO AWS services should the company use together? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Amazon EC2 instances with a self-installed Kubernetes cluster
- [ ] **B.** AWS Batch
- [x] **C.** Amazon Elastic Kubernetes Service (Amazon EKS)
- [x] **D.** AWS Fargate
- [ ] **E.** Amazon Elastic Container Service (Amazon ECS)

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, D**
> - **C.** Amazon Elastic Kubernetes Service (Amazon EKS)
> - **D.** AWS Fargate

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Amazon EKS**: Kubernetes **managed control plane** (AWS vận hành API server, etcd trên nhiều AZ), tương thích Kubernetes chuẩn.
- **AWS Fargate**: **serverless compute** cho containers – chạy pods/tasks mà **không cần quản lý EC2 servers** (dùng được với cả EKS và ECS).

> Liên quan: **Amazon ECR** lưu trữ container images (registry) – không phải nơi chạy containers. Ngoài ra **EKS Auto Mode** (từ 12/2024) cũng có thể để AWS quản lý nodes.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon EC2 instances with a self-installed Kubernetes cluster** — Tự cài Kubernetes trên EC2 buộc công ty **tự quản lý control plane và servers** – trái với yêu cầu.
- **B. AWS Batch** — AWS Batch dùng để chạy **batch computing jobs**, không phải nền tảng Kubernetes cho ứng dụng.
- **E. Amazon Elastic Container Service (Amazon ECS)** — ECS là container orchestrator **riêng của AWS**, không dùng Kubernetes APIs – công ty sẽ phải chuyển đổi định nghĩa và công cụ.

#### 3. Tài liệu liên quan
- [ECS, EKS & Fargate Containers](../../AWS_Services/ECS_Fargate_Containers.md)

---

## Câu 9 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company's web application runs on several Amazon EC2 instances in two Availability Zones. The instances are managed by an EC2 Auto Scaling group.

Which AWS service should the company use to distribute incoming traffic across the healthy instances and to stop sending requests to instances that fail health checks?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon CloudWatch alarms
- [ ] **B.** Amazon EC2 Auto Scaling scaling policies
- [ ] **C.** AWS Lambda
- [x] **D.** Elastic Load Balancing

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Elastic Load Balancing

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Elastic Load Balancing (ELB)** – gồm Application Load Balancer (layer 7), Network Load Balancer (layer 4), Gateway Load Balancer – **phân phối traffic** tới nhiều targets trên **nhiều AZ**, thực hiện **health checks** và chỉ gửi request tới target healthy. Kết hợp với **EC2 Auto Scaling** (cung cấp **elasticity**: tự thêm/bớt instance) → kiến trúc highly available và elastic.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon CloudWatch alarms** — CloudWatch alarms theo dõi metric và kích hoạt hành động (ví dụ scaling), không định tuyến traffic.
- **B. Amazon EC2 Auto Scaling scaling policies** — Scaling policies quyết định **thêm/bớt** instances (elasticity) dựa trên metric; chúng **không phân phối traffic** tới instances.
- **C. AWS Lambda** — Lambda là serverless compute chạy code theo sự kiện, không phải load balancer.

#### 3. Tài liệu liên quan
- [ELB & Auto Scaling – High Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md)

---

## Câu 10 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A company notices that an IP address that belongs to AWS is repeatedly attempting to log in to the company's servers and is sending spam to the company's mail servers.

Whom should the company contact to report this suspected abuse of AWS resources?

### Các lựa chọn (Choices)
- [ ] **A.** The AWS re:Post community
- [x] **B.** The AWS Trust & Safety team
- [ ] **C.** AWS Professional Services
- [ ] **D.** An AWS Partner Network (APN) consulting partner

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** The AWS Trust & Safety team

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Trust & Safety team** xử lý báo cáo khi tài nguyên AWS bị dùng cho mục đích lạm dụng: **spam, port scanning, DoS/DDoS, intrusion attempts (brute-force login), phát tán malware, phishing, nội dung vi phạm**… Báo cáo qua **Report Amazon AWS abuse form** (hoặc email abuse@amazonaws.com), kèm logs/bằng chứng.

> Tài nguyên khác của AWS: **AWS re:Post** (cộng đồng), **AWS Knowledge Center** (FAQ/hướng dẫn), **AWS Prescriptive Guidance** (pattern, chiến lược), **AWS Professional Services** & **AWS solutions architects** (hỗ trợ kỹ thuật/tư vấn), **AWS Partner Network** & **AWS Marketplace** (ISVs, SIs, phần mềm bên thứ ba).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. The AWS re:Post community** — AWS re:Post là cộng đồng hỏi đáp kỹ thuật, không phải kênh báo cáo lạm dụng chính thức.
- **C. AWS Professional Services** — AWS Professional Services là đội tư vấn giúp khách hàng **triển khai dự án** trên AWS, không xử lý báo cáo lạm dụng.
- **D. An AWS Partner Network (APN) consulting partner** — APN partners (system integrators, ISVs) hỗ trợ khách hàng của họ, không có thẩm quyền xử lý tài nguyên AWS bị lạm dụng.

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 11 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A company wants to view its AWS costs broken down by department, such as Marketing and Engineering, in AWS Cost Explorer and in the AWS Cost and Usage Report. The company's resources are already tagged with a Department key.

What must the company do?

### Các lựa chọn (Choices)
- [ ] **A.** Deploy each department's resources in a different AWS Region
- [x] **B.** Activate the Department tag as a user-defined cost allocation tag in the AWS Billing and Cost Management console
- [ ] **C.** Use AWS Pricing Calculator to group costs by department
- [ ] **D.** Create a separate IAM group for each department

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Activate the Department tag as a user-defined cost allocation tag in the AWS Billing and Cost Management console

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Cost allocation tags** phải được **kích hoạt (activate)** trong Billing and Cost Management console (từ management account nếu dùng Organizations) thì mới xuất hiện trong **Cost Explorer**, **AWS Budgets** và **Cost and Usage Report** để lọc/nhóm chi phí.

- **AWS-generated tags** (ví dụ `aws:createdBy`) và **user-defined tags** (ví dụ `Department`).
- Tag sau khi activate có thể mất tới 24 giờ để xuất hiện; từ 2024 có thể **backfill** trạng thái activation tối đa 12 tháng trước (chỉ có tác dụng nếu tài nguyên thực sự đã được gắn tag trong khoảng thời gian đó).

> Liên quan: **AWS Cost Categories** nhóm chi phí theo quy tắc (account, tag, service…).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Deploy each department's resources in a different AWS Region** — Tách Region không phải cơ chế phân bổ chi phí và có thể ảnh hưởng latency, compliance, chi phí data transfer.
- **C. Use AWS Pricing Calculator to group costs by department** — Pricing Calculator chỉ ước tính chi phí tương lai, không phân tích chi phí thực tế theo tag.
- **D. Create a separate IAM group for each department** — IAM groups quản lý **quyền truy cập**, không phân bổ chi phí.

#### 3. Tài liệu liên quan
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 12 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company is moving its MySQL database to Amazon RDS.

Under the AWS shared responsibility model, which task remains the company's responsibility?

### Các lựa chọn (Choices)
- [ ] **A.** Providing physical security for the facility that houses the DB instance
- [x] **B.** Creating database users and granting them only the privileges that they need
- [ ] **C.** Installing operating system patches on the database host
- [ ] **D.** Replacing failed hardware that the DB instance runs on

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Creating database users and granting them only the privileges that they need

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Với dịch vụ managed như **Amazon RDS**, AWS đảm nhận thêm OS, cài đặt và patch database engine, automated backups, hạ tầng. Khách hàng vẫn chịu trách nhiệm về: **quản lý database users và quyền** (least privilege), cấu hình **security groups**/network access, bật **encryption** at rest/in transit, quản lý dữ liệu và cấu hình parameter.

> Trách nhiệm **dịch chuyển theo dịch vụ**: EC2 (khách hàng làm nhiều nhất) → RDS → Lambda/DynamoDB (AWS làm nhiều nhất).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Providing physical security for the facility that houses the DB instance** — Bảo mật vật lý là trách nhiệm của **AWS**.
- **C. Installing operating system patches on the database host** — Với Amazon RDS, **AWS** quản lý OS của DB host và áp dụng patch (khách hàng chỉ chọn **maintenance window**).
- **D. Replacing failed hardware that the DB instance runs on** — Phần cứng là trách nhiệm của **AWS**.

#### 3. Tài liệu liên quan
- [RDS & Aurora](../../AWS_Services/RDS_Aurora_Databases.md)
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 13 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A research company runs large image-rendering batch jobs that can be stopped and restarted at any time without affecting the results. The jobs have flexible start and end times.

Which EC2 purchasing option is the MOST cost-effective for these jobs?

### Các lựa chọn (Choices)
- [x] **A.** Spot Instances
- [ ] **B.** Dedicated Hosts
- [ ] **C.** On-Demand Instances
- [ ] **D.** Standard Reserved Instances with a 3-year term

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Spot Instances

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Spot Instances** dùng capacity EC2 dư thừa với mức giảm **tới 90%** so với On-Demand; AWS có thể thu hồi với **cảnh báo 2 phút**. Phù hợp workload **fault-tolerant, stateless, linh hoạt thời gian**: batch processing, rendering, big data, CI/CD, HPC.

| Purchasing option | Khi nào dùng |
|---|---|
| On-Demand | Ngắn hạn, không đoán trước, không được gián đoạn |
| Reserved Instances / Savings Plans | Ổn định, dài hạn (1 hoặc 3 năm) |
| **Spot** | **Chịu được gián đoạn, linh hoạt** |
| Dedicated Hosts | BYOL theo socket/core, compliance cần server vật lý riêng |
| Dedicated Instances | Phần cứng không chia sẻ với account khác |
| On-Demand Capacity Reservations | Đảm bảo capacity trong một AZ cụ thể, tính theo giá On-Demand |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Dedicated Hosts** — Dedicated Hosts là server vật lý riêng, dùng cho yêu cầu **license theo socket/core** hoặc compliance – đắt hơn, không tối ưu chi phí cho batch.
- **C. On-Demand Instances** — On-Demand linh hoạt, không cam kết nhưng **giá cao hơn nhiều** so với Spot cho workload chịu được gián đoạn.
- **D. Standard Reserved Instances with a 3-year term** — RIs phù hợp workload **ổn định, chạy liên tục** dài hạn; batch jobs linh hoạt, không liên tục thì cam kết 3 năm không hiệu quả.

#### 3. Tài liệu liên quan
- [Amazon EC2](../../AWS_Services/EC2_Elastic_Compute_Cloud.md)
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)

---

## Câu 14 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
An application running on Amazon EC2 connects to an Amazon RDS database. The security team requires that the database password not be hard-coded in the application and that the password be rotated automatically every 30 days.

Which AWS service BEST meets these requirements?

### Các lựa chọn (Choices)
- [x] **A.** AWS Secrets Manager
- [ ] **B.** AWS Systems Manager Parameter Store
- [ ] **C.** AWS Key Management Service (AWS KMS)
- [ ] **D.** AWS Certificate Manager (ACM)

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** AWS Secrets Manager

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Secrets Manager** lưu trữ secrets được mã hóa bằng KMS, ứng dụng lấy secret qua API/SDK lúc runtime (không hard-code), và hỗ trợ **automatic rotation** theo lịch (tích hợp sẵn cho Amazon RDS, Aurora, Redshift, DocumentDB; hoặc dùng Lambda rotation function). RDS còn hỗ trợ **managed master user password** do Secrets Manager quản lý.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. AWS Systems Manager Parameter Store** — Parameter Store (SecureString) lưu được giá trị mã hóa, nhưng **không có tính năng rotation tự động tích hợp sẵn** – phải tự xây dựng (ví dụ bằng Lambda). Vì vậy không phải lựa chọn BEST.
- **C. AWS Key Management Service (AWS KMS)** — AWS KMS quản lý **encryption keys**, không lưu trữ mật khẩu database. (Secrets Manager dùng KMS để mã hóa secrets.)
- **D. AWS Certificate Manager (ACM)** — ACM cấp và quản lý **TLS/SSL certificates**, không lưu mật khẩu database.

#### 3. Tài liệu liên quan
- [Data Protection – Secrets & Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md)
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 15 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
Hundreds of Linux-based Amazon EC2 instances across multiple Availability Zones must concurrently read from and write to the same file system by using standard file system semantics over NFS. Storage capacity must grow and shrink automatically as files are added and removed.

Which AWS storage service meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon S3 Glacier Flexible Retrieval
- [ ] **B.** Amazon Elastic Block Store (Amazon EBS)
- [ ] **C.** Amazon EC2 instance store
- [x] **D.** Amazon Elastic File System (Amazon EFS)

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon Elastic File System (Amazon EFS)

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon EFS** là **file storage** serverless, **elastic** (tự tăng/giảm dung lượng), dùng giao thức **NFSv4**, cho phép **hàng nghìn** EC2 instances (và containers, Lambda) truy cập đồng thời từ **nhiều AZ** (Regional file system).

| Loại | Dịch vụ |
|---|---|
| Object | Amazon S3 |
| Block | Amazon EBS, instance store |
| File | **Amazon EFS** (Linux/NFS), Amazon FSx (Windows File Server, Lustre, NetApp ONTAP, OpenZFS) |
| Hybrid/cached | AWS Storage Gateway |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon S3 Glacier Flexible Retrieval** — Đây là **object storage** lưu trữ lâu dài, không mount như file system NFS.
- **B. Amazon Elastic Block Store (Amazon EBS)** — EBS là **block storage** gắn với instance trong **một AZ**; Multi-Attach (io1/io2) chỉ giới hạn trong cùng AZ và số lượng instance nhỏ – không phải shared file system NFS cho hàng trăm instance đa AZ.
- **C. Amazon EC2 instance store** — Instance store là ổ lưu trữ **tạm thời (ephemeral)** gắn vật lý với host, mất dữ liệu khi instance stop/terminate, không chia sẻ giữa các instance.

#### 3. Tài liệu liên quan
- [EBS & EFS Storage](../../AWS_Services/EBS_EFS_Storage.md)

---

## Câu 16 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A retail startup based in Brazil has validated its web application with local customers. Leadership now wants to offer the application to customers in Japan and Germany within the next two weeks, with low latency for those users, and without signing contracts for new data center space.

Which advantage of cloud computing does this scenario BEST illustrate?

### Các lựa chọn (Choices)
- [ ] **A.** Trade fixed expense for variable expense
- [x] **B.** Go global in minutes
- [ ] **C.** Benefit from massive economies of scale
- [ ] **D.** Stop guessing capacity

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Go global in minutes

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Go global in minutes** là một trong 6 lợi ích của cloud computing (theo whitepaper *Overview of Amazon Web Services*). Nhờ **AWS Global Infrastructure** gồm nhiều **Region** trên toàn thế giới, công ty có thể triển khai ứng dụng vào Region Asia Pacific (Tokyo) và Europe (Frankfurt) chỉ trong vài phút (bằng console hoặc IaC), giúp người dùng ở Nhật và Đức có **độ trễ thấp** mà không phải thuê/xây data center.

| 6 lợi ích của cloud | Từ khóa nhận diện |
|---|---|
| Trade fixed expense for variable expense | CapEx → OpEx, pay-as-you-go |
| Benefit from massive economies of scale | Giá thấp hơn, AWS giảm giá liên tục |
| Stop guessing capacity | Không over/under-provision |
| Increase speed and agility | Tài nguyên sẵn sàng trong vài phút, thử nghiệm nhanh |
| Stop spending money running and maintaining data centers | Không "racking, stacking, powering" |
| **Go global in minutes** | **Nhiều Region, người dùng toàn cầu, độ trễ thấp** |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Trade fixed expense for variable expense** — Lợi ích này nói về việc chuyển từ đầu tư trả trước (CapEx) sang chi trả theo mức dùng (OpEx). Kịch bản không nhấn mạnh mô hình chi phí mà nhấn mạnh **mở rộng địa lý nhanh**.
- **C. Benefit from massive economies of scale** — Economies of scale giải thích vì sao AWS có **giá thấp hơn** nhờ gộp nhu cầu của rất nhiều khách hàng, không liên quan tới việc triển khai sang quốc gia mới.
- **D. Stop guessing capacity** — Lợi ích này nói về việc không phải dự đoán **dung lượng/năng lực** (scale lên/xuống theo nhu cầu), không nói về **vị trí địa lý** của người dùng.

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 17 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company wants to migrate an on-premises Oracle database to Amazon Aurora PostgreSQL-Compatible Edition with minimal downtime.

Which TWO AWS tools should the company use? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** AWS Schema Conversion Tool (AWS SCT)
- [x] **B.** AWS Database Migration Service (AWS DMS)
- [ ] **C.** AWS Application Migration Service
- [ ] **D.** AWS Backup
- [ ] **E.** AWS DataSync

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, B**
> - **A.** AWS Schema Conversion Tool (AWS SCT)
> - **B.** AWS Database Migration Service (AWS DMS)

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Migration **heterogeneous** (Oracle → PostgreSQL) cần hai bước:
1. **AWS SCT** (hoặc tính năng **DMS Schema Conversion** trong console AWS DMS): chuyển đổi **schema** và code (stored procedures, views…) sang engine đích.
2. **AWS DMS**: di chuyển **dữ liệu**, hỗ trợ **full load + ongoing replication (CDC)** để source vẫn hoạt động trong lúc migrate → **downtime tối thiểu**.

Migration **homogeneous** (ví dụ MySQL → Aurora MySQL) thường chỉ cần DMS hoặc công cụ native.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **C. AWS Application Migration Service** — Application Migration Service **rehost** toàn bộ server (block-level replication) lên EC2 – không chuyển đổi Oracle sang PostgreSQL.
- **D. AWS Backup** — AWS Backup quản lý **sao lưu** tập trung, không chuyển đổi engine database.
- **E. AWS DataSync** — DataSync di chuyển **file/object data** (NFS, SMB, HDFS, S3…), không migrate database.

#### 3. Tài liệu liên quan
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)
- [RDS & Aurora](../../AWS_Services/RDS_Aurora_Databases.md)

---

## Câu 18 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company needs to run a MySQL database on AWS.

Which deployment option requires the company to install database software updates and operating system patches itself?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Aurora Serverless v2 with MySQL compatibility
- [ ] **B.** Amazon Aurora MySQL-Compatible Edition
- [x] **C.** MySQL installed on an Amazon EC2 instance
- [ ] **D.** Amazon RDS for MySQL

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** MySQL installed on an Amazon EC2 instance

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khi **tự cài MySQL trên Amazon EC2**, khách hàng quản lý toàn bộ: guest OS, cài đặt/patch DB engine, backup, replication, high availability. Lựa chọn này phù hợp khi cần **toàn quyền kiểm soát** (ví dụ cần quyền OS-level hoặc phiên bản/cấu hình không được RDS hỗ trợ); ngược lại, **managed databases** (RDS, Aurora) giảm gánh nặng vận hành.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Aurora Serverless v2 with MySQL compatibility** — Aurora Serverless v2 còn tự động scale capacity; OS và engine do AWS quản lý.
- **B. Amazon Aurora MySQL-Compatible Edition** — Aurora là managed relational database; AWS quản lý OS, engine patching, storage.
- **D. Amazon RDS for MySQL** — RDS là managed service: AWS patch OS và DB engine (trong maintenance window khách hàng chọn).

#### 3. Tài liệu liên quan
- [RDS & Aurora](../../AWS_Services/RDS_Aurora_Databases.md)
- [Amazon EC2](../../AWS_Services/EC2_Elastic_Compute_Cloud.md)

---

## Câu 19 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A manufacturing company is comparing the total cost of ownership (TCO) of its on-premises data center with running the same workloads on AWS.

Which cost would the company no longer pay directly after it fully migrates to AWS?

### Các lựa chọn (Choices)
- [x] **A.** Electricity and cooling for the server room
- [ ] **B.** Charges for data transferred from AWS to the internet
- [ ] **C.** Salaries of developers who build the company's applications
- [ ] **D.** Licenses for third-party software that the company brings to AWS under a BYOL model

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Electricity and cooling for the server room

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khi chạy trên AWS, các chi phí **cơ sở vật chất data center** – điện, làm mát, không gian rack, bảo vệ vật lý, mua và thay thế phần cứng – được AWS đảm nhận và đã nằm trong giá dịch vụ. Đây là một phần quan trọng của phân tích **TCO** (chi phí on-premises gồm cả chi phí ẩn như facilities, power, cooling, hardware refresh, nhân sự vận hành hạ tầng).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Charges for data transferred from AWS to the internet** — Đây là chi phí **mới phát sinh** trên AWS (data transfer out), không phải chi phí bị loại bỏ.
- **C. Salaries of developers who build the company's applications** — Phát triển ứng dụng vẫn là trách nhiệm của khách hàng; cloud không loại bỏ chi phí đội phát triển.
- **D. Licenses for third-party software that the company brings to AWS under a BYOL model** — Với **BYOL** (Bring Your Own License), công ty vẫn sở hữu và chi trả license phần mềm – chi phí này không mất đi.

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)

---

## Câu 20 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company stores data in Amazon S3. The access patterns are unknown and change over time: some objects are read daily, while others are not accessed for months. The company wants to automatically optimize storage costs without performance impact, operational overhead, or retrieval fees.

Which S3 storage class should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** S3 One Zone-Infrequent Access (S3 One Zone-IA)
- [ ] **B.** S3 Glacier Deep Archive
- [ ] **C.** S3 Standard-Infrequent Access (S3 Standard-IA)
- [x] **D.** S3 Intelligent-Tiering

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** S3 Intelligent-Tiering

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**S3 Intelligent-Tiering** tự động di chuyển object giữa các access tiers (Frequent, Infrequent, Archive Instant Access; tùy chọn Archive Access và Deep Archive Access) dựa trên mẫu truy cập thực tế. **Không có phí truy xuất** và không ảnh hưởng hiệu năng; chỉ có một khoản **phí monitoring & automation** nhỏ theo object (object < 128 KB không được monitor và luôn ở Frequent Access tier). Đây là lựa chọn lý tưởng khi **access patterns unknown/changing**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. S3 One Zone-Infrequent Access (S3 One Zone-IA)** — One Zone-IA lưu ở **một AZ** (độ bền thấp hơn khi AZ mất), có phí truy xuất, phù hợp dữ liệu có thể tái tạo.
- **B. S3 Glacier Deep Archive** — Deep Archive dành cho lưu trữ lâu dài, truy xuất mất **nhiều giờ** và có phí truy xuất – không phù hợp object đọc hằng ngày.
- **C. S3 Standard-Infrequent Access (S3 Standard-IA)** — Standard-IA có **phí truy xuất theo GB** và phù hợp dữ liệu **biết trước** là ít truy cập; object được đọc hằng ngày sẽ tốn kém hơn.

#### 3. Tài liệu liên quan
- [S3 & CloudFront](../../AWS_Services/S3_and_CloudFront_Storage.md)

---

## Câu 21 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
Over the years, AWS has reduced the prices of many of its services, and customers automatically benefit from these lower prices without renegotiating contracts. This is possible because AWS aggregates usage from a very large number of customers.

Which advantage of cloud computing does this describe?

### Các lựa chọn (Choices)
- [ ] **A.** Stop spending money running and maintaining data centers
- [ ] **B.** Go global in minutes
- [ ] **C.** Increase speed and agility
- [x] **D.** Benefit from massive economies of scale

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Benefit from massive economies of scale

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Benefit from massive economies of scale**: nhờ gộp nhu cầu của hàng trăm nghìn khách hàng, AWS đạt quy mô lớn → **chi phí biến đổi (variable cost) thấp hơn** so với khi khách hàng tự làm, và AWS chuyển phần tiết kiệm này cho khách hàng qua các đợt **giảm giá**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Stop spending money running and maintaining data centers** — Lợi ích này nói về việc không phải tự vận hành data center, không giải thích vì sao **giá giảm** nhờ quy mô.
- **B. Go global in minutes** — Go global in minutes nói về việc triển khai ở nhiều Region trên thế giới.
- **C. Increase speed and agility** — Speed and agility nói về việc **cung cấp tài nguyên nhanh** (vài phút), không nói về giá.

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 22 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company runs a web application on Amazon EC2 instances in a single Availability Zone. The company wants the application to remain available if that Availability Zone experiences an outage, while keeping latency between application tiers low.

Which solution meets these requirements MOST cost-effectively?

### Các lựa chọn (Choices)
- [ ] **A.** Deploy a full copy of the application in a second AWS Region and keep it running at full capacity
- [ ] **B.** Move to larger instance types in the same Availability Zone
- [ ] **C.** Deploy the application to multiple edge locations
- [x] **D.** Deploy the instances across multiple Availability Zones in the same Region behind an Elastic Load Balancing load balancer

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Deploy the instances across multiple Availability Zones in the same Region behind an Elastic Load Balancing load balancer

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Mỗi **Availability Zone** gồm một hoặc nhiều data center tách biệt với nguồn điện, mạng, kết nối dư thừa; các AZ **không chia sẻ single point of failure** nhưng được nối với nhau bằng mạng **độ trễ thấp, băng thông cao**. Triển khai **Multi-AZ** (EC2 Auto Scaling group trải trên nhiều AZ + load balancer) là cách tiêu chuẩn đạt **high availability** trong một Region.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Deploy a full copy of the application in a second AWS Region and keep it running at full capacity** — Multi-Region active-active chịu được sự cố AZ nhưng **tốn kém hơn nhiều** và phức tạp hơn; không phải cách cost-effective nhất cho yêu cầu chịu lỗi AZ.
- **B. Move to larger instance types in the same Availability Zone** — Scale up trong cùng AZ vẫn là **single point of failure** – AZ bị sự cố thì ứng dụng ngừng.
- **C. Deploy the application to multiple edge locations** — Edge locations dùng cho CloudFront/Route 53/Global Accelerator – **không chạy EC2 instances**.

#### 3. Tài liệu liên quan
- [ELB & Auto Scaling – High Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 23 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company has just created a new AWS account.

Which TWO actions are recommended best practices for protecting the AWS account root user? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Share the root user password with all administrators so that someone can always respond to incidents
- [ ] **B.** Use the root user for daily administrative tasks to avoid permission errors
- [ ] **C.** Attach an IAM policy to the root user to limit its permissions
- [x] **D.** Enable multi-factor authentication (MFA) for the root user
- [x] **E.** Avoid creating access keys for the root user, and delete any root access keys that exist

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D, E**
> - **D.** Enable multi-factor authentication (MFA) for the root user
> - **E.** Avoid creating access keys for the root user, and delete any root access keys that exist

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Best practices cho **root user**: bật **MFA** (ưu tiên passkey/FIDO hoặc hardware MFA), **không tạo access keys** cho root, dùng mật khẩu mạnh, đảm bảo email/điện thoại liên hệ an toàn, chỉ dùng root cho các tác vụ đặc biệt.

> Cập nhật (2024–2025): AWS đã **bắt buộc MFA cho root user** theo từng giai đoạn; và từ 11/2024, **centralized root access management** trong AWS Organizations cho phép xóa hẳn root credentials của member accounts và thực hiện các "privileged root actions" từ management account.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Share the root user password with all administrators so that someone can always respond to incidents** — Không bao giờ chia sẻ credentials của root user. Quản trị viên nên dùng identity riêng (IAM Identity Center hoặc IAM roles) với quyền phù hợp.
- **B. Use the root user for daily administrative tasks to avoid permission errors** — Root user có toàn quyền và **không thể bị giới hạn bằng IAM policy** – chỉ dùng cho các tác vụ bắt buộc cần root.
- **C. Attach an IAM policy to the root user to limit its permissions** — Không thể gắn IAM policy cho root user. (Trong AWS Organizations, **SCP** có thể giới hạn root user của **member accounts**, nhưng không phải IAM policy.)

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 24 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A bank wants to add a conversational chatbot to its website and contact center so that customers can check account balances by using natural-language text or voice.

Which AWS service is designed to build these conversational interfaces?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Rekognition
- [x] **B.** Amazon Lex
- [ ] **C.** Amazon Polly
- [ ] **D.** Amazon Textract

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Amazon Lex

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Lex** dùng để xây dựng **conversational interfaces (chatbots/voice bots)** với automatic speech recognition (ASR) và natural language understanding (NLU) – nhận diện **intent** và **slots**, tích hợp với **Amazon Connect** (contact center) và Lambda để xử lý nghiệp vụ.

| Dịch vụ | Chức năng |
|---|---|
| Amazon Lex | Chatbot/voice bot |
| Amazon Polly | Text → speech |
| Amazon Transcribe | Speech → text |
| Amazon Translate | Dịch ngôn ngữ |
| Amazon Comprehend | NLP: sentiment, entities, PII trong text |
| Amazon Textract | OCR tài liệu (forms, tables) |
| Amazon Rekognition | Phân tích ảnh/video |
| Amazon SageMaker AI | Build, train, deploy ML models |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Rekognition** — Rekognition phân tích **hình ảnh và video** (nhận diện đối tượng, khuôn mặt, nội dung không phù hợp).
- **C. Amazon Polly** — Polly chuyển **text thành giọng nói (text-to-speech)**; nó không hiểu ý định (intent) của người dùng hay quản lý hội thoại.
- **D. Amazon Textract** — Textract **trích xuất văn bản, forms, tables** từ tài liệu scan/ảnh.

#### 3. Tài liệu liên quan
- [AI/ML Services](../../AWS_Services/AI_Machine_Learning_Services.md)

---

## Câu 25 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company wants to register a new domain name, route users to its application endpoints, and automatically redirect traffic to a standby site if health checks detect that the primary site is unhealthy.

Which AWS service provides all of these capabilities?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon API Gateway
- [ ] **B.** AWS Global Accelerator
- [ ] **C.** Amazon CloudFront
- [x] **D.** Amazon Route 53

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon Route 53

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Route 53** là dịch vụ DNS có tính sẵn sàng cao, cung cấp 3 chức năng chính: **domain registration**, **DNS routing** (routing policies: simple, weighted, latency-based, **failover**, geolocation, geoproximity, multivalue answer, IP-based) và **health checking**. Failover routing tự động chuyển traffic sang standby khi primary unhealthy.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon API Gateway** — API Gateway dùng để tạo, publish và quản lý **APIs**, không đăng ký domain hay làm DNS failover.
- **B. AWS Global Accelerator** — Global Accelerator cung cấp static anycast IPs và chuyển traffic giữa endpoints dựa trên health, nhưng **không đăng ký domain**.
- **C. Amazon CloudFront** — CloudFront là CDN (có origin failover), nhưng **không đăng ký domain name** và không phải dịch vụ DNS.

#### 3. Tài liệu liên quan
- [Route 53 DNS](../../AWS_Services/Route53_DNS.md)

---

## Câu 26 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A small team of frontend developers wants to quickly build and host a full-stack web and mobile application with built-in user authentication, connect the application to a Git repository for continuous deployment, and avoid managing backend infrastructure.

Which AWS service is designed for this purpose?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Connect
- [ ] **B.** AWS CodeBuild
- [x] **C.** AWS Amplify
- [ ] **D.** AWS IoT Core

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** AWS Amplify

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Amplify** là bộ công cụ và dịch vụ giúp developer frontend/mobile **xây dựng, kết nối backend và hosting** ứng dụng full-stack: **Amplify Hosting** (CI/CD từ Git, hosting SSR/SPA), backend với authentication (Amazon Cognito), data/API (AppSync, DynamoDB), storage (S3), functions (Lambda), hỗ trợ React, Next.js, Vue, Angular, iOS, Android, Flutter, React Native.

> Developer tools liên quan: **AWS CodeBuild** (build/test), **AWS CodePipeline** (CI/CD orchestration), **AWS X-Ray** (tracing, troubleshoot).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Connect** — Amazon Connect là **cloud contact center** (gọi thoại, chat, IVR), không phải nền tảng xây dựng web/mobile app.
- **B. AWS CodeBuild** — CodeBuild là dịch vụ **build và test** code (CI) – không hosting ứng dụng, không cung cấp authentication hay backend.
- **D. AWS IoT Core** — IoT Core dùng để **kết nối và quản lý thiết bị IoT** (MQTT, device shadows, rules engine).

#### 3. Tài liệu liên quan
- [Other Services – Deployment & Management](../../AWS_Services/Other_Services_Deployment_Management.md)

---

## Câu 27 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
Which TWO are valid reasons for a company to deploy workloads in more than one AWS Region? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** To continue operating if an entire Region becomes unavailable (disaster recovery and business continuity)
- [ ] **B.** To get free data transfer between application components
- [x] **C.** To meet data sovereignty requirements in the different countries where the company serves customers
- [ ] **D.** To obtain a higher quota for the number of IAM users in the account
- [ ] **E.** To reduce network latency between EC2 instances that belong to the same application tier

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, C**
> - **A.** To continue operating if an entire Region becomes unavailable (disaster recovery and business continuity)
> - **C.** To meet data sovereignty requirements in the different countries where the company serves customers

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khi nào dùng **nhiều Region**:
- **Disaster recovery / business continuity** khi cả Region gặp sự cố.
- **Data sovereignty / compliance**: lưu dữ liệu trong quốc gia/khu vực theo luật định.
- **Low latency cho người dùng cuối** ở nhiều châu lục.
- Ngoài ra: một số dịch vụ/tính năng mới chỉ có ở Region nhất định.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. To get free data transfer between application components** — Data transfer **giữa các Region** bị tính phí; Multi-Region thường **tăng** chi phí data transfer.
- **D. To obtain a higher quota for the number of IAM users in the account** — IAM là dịch vụ **global** – quota IAM tính theo account, không phụ thuộc số Region sử dụng.
- **E. To reduce network latency between EC2 instances that belong to the same application tier** — Các instance cùng tier nên ở **cùng Region** (thậm chí cùng AZ/placement group) để độ trễ thấp nhất; tách Region làm **tăng** độ trễ.

#### 3. Tài liệu liên quan
- [Disaster Recovery & Migration](../../AWS_Services/Disaster_Recovery_Migration.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 28 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
An external auditor asks a company to provide AWS's System and Organization Controls (SOC) 2 report and its PCI DSS Attestation of Compliance as part of an annual audit.

Where can the company download these documents on demand?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Security Hub
- [ ] **B.** AWS Trusted Advisor
- [x] **C.** AWS Artifact
- [ ] **D.** AWS Config

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** AWS Artifact

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Artifact** là cổng self-service, miễn phí, cung cấp **on-demand** các **báo cáo bảo mật và tuân thủ của AWS** (Artifact Reports: SOC 1/2/3, PCI DSS AOC, ISO certifications…) và **thỏa thuận** (Artifact Agreements: ví dụ Business Associate Addendum – BAA cho HIPAA).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS Security Hub** — Security Hub tổng hợp findings và kiểm tra cấu hình **tài nguyên của khách hàng** theo tiêu chuẩn (CIS, AWS FSBP, PCI DSS…). Nó không cung cấp báo cáo audit **của AWS**. *(Cập nhật 11/2026: chức năng kiểm tra cấu hình nay mang tên **AWS Security Hub CSPM**; "AWS Security Hub" mới (GA 12/2025) tập trung tương quan và ưu tiên rủi ro.)*
- **B. AWS Trusted Advisor** — Trusted Advisor đưa ra khuyến nghị best practice (cost, security, resilience…), không cung cấp báo cáo SOC/PCI.
- **D. AWS Config** — AWS Config ghi lại và đánh giá cấu hình tài nguyên của khách hàng, không chứa báo cáo tuân thủ của AWS.

#### 3. Tài liệu liên quan
- [Security Detection & Response Services](../../AWS_Services/Security/Security_Detection_Response_Services.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 29 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company runs a distributed NoSQL database and a data warehousing workload on Amazon EC2. Both workloads require very high, sequential read and write access to very large datasets on local storage.

Which EC2 instance category is MOST appropriate?

### Các lựa chọn (Choices)
- [x] **A.** Storage optimized
- [ ] **B.** Compute optimized
- [ ] **C.** Memory optimized
- [ ] **D.** General purpose

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Storage optimized

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Storage optimized** instances (họ **I, D, H**) được thiết kế cho workload cần **truy cập đọc/ghi tuần tự rất cao tới tập dữ liệu lớn trên local storage** (NVMe instance store), đạt hàng chục nghìn đến hàng triệu IOPS độ trễ thấp: NoSQL (Cassandra, MongoDB), data warehousing, distributed file systems, Elasticsearch/OpenSearch, log processing.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Compute optimized** — Compute optimized (họ **C**) dành cho workload cần **CPU hiệu năng cao**: batch processing, web servers hiệu năng cao, HPC, game servers, ML inference.
- **C. Memory optimized** — Memory optimized (họ **R, X, z**…) dành cho xử lý **tập dữ liệu lớn trong bộ nhớ** (in-memory databases, real-time big data analytics) – không phải nhu cầu I/O lưu trữ cục bộ tuần tự.
- **D. General purpose** — General purpose (họ **M, T**) cân bằng compute/memory/network cho web servers, code repositories – không tối ưu cho I/O lưu trữ cục bộ rất cao.

#### 3. Tài liệu liên quan
- [Amazon EC2](../../AWS_Services/EC2_Elastic_Compute_Cloud.md)

---

## Câu 30 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A large insurance company is starting its cloud migration. Executives are concerned that employees lack cloud skills and that existing team structures will slow adoption. They want guidance on culture evolution, workforce transformation, and organizational change management.

Which perspective of the AWS Cloud Adoption Framework (AWS CAF) addresses these concerns?

### Các lựa chọn (Choices)
- [ ] **A.** Platform
- [ ] **B.** Governance
- [x] **C.** People
- [ ] **D.** Operations

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** People

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
AWS CAF có **6 perspectives**: Business, **People**, Governance (nhóm năng lực nghiệp vụ) và Platform, Security, Operations (nhóm năng lực kỹ thuật).

**People perspective** đóng vai trò cầu nối giữa công nghệ và nghiệp vụ, với các capabilities như **culture evolution**, transformational leadership, cloud fluency, **workforce transformation**, **change acceleration**, organization design và organizational alignment → khớp hoàn toàn với lo ngại về kỹ năng và cơ cấu đội ngũ.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Platform** — Platform perspective tập trung vào xây dựng **nền tảng kỹ thuật** hybrid cloud có khả năng mở rộng (platform architecture, data architecture, CI/CD…).
- **B. Governance** — Governance perspective giúp **điều phối các sáng kiến cloud**, tối đa hóa lợi ích và giảm rủi ro (program/project management, risk management, cloud financial management).
- **D. Operations** — Operations perspective đảm bảo dịch vụ cloud được **vận hành** đáp ứng nhu cầu nghiệp vụ (observability, incident & problem management…).

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)
- [Disaster Recovery & Migration](../../AWS_Services/Disaster_Recovery_Migration.md)

---

## Câu 31 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company needs to connect its on-premises data center network to an Amazon VPC within a few days. The connection must be encrypted, must use the company's existing internet connection, and must have the lowest cost.

Which option meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Direct Connect
- [ ] **B.** AWS Client VPN
- [x] **C.** AWS Site-to-Site VPN
- [ ] **D.** Amazon CloudFront

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** AWS Site-to-Site VPN

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Site-to-Site VPN** tạo các **IPsec tunnels mã hóa** giữa customer gateway (on-premises) và virtual private gateway/transit gateway của AWS, chạy **qua internet hiện có** → triển khai nhanh (vài giờ/ngày), chi phí thấp.

| | Site-to-Site VPN | Direct Connect |
|---|---|---|
| Đường truyền | Internet công cộng | Kết nối vật lý riêng |
| Mã hóa | IPsec (có sẵn) | Không mặc định (MACsec/VPN tùy chọn) |
| Thời gian thiết lập | Nhanh | Thường vài tuần |
| Hiệu năng | Phụ thuộc internet | Ổn định, băng thông cao |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS Direct Connect** — Direct Connect là kết nối **riêng, chuyên dụng** không đi qua internet, băng thông ổn định – nhưng thường mất **nhiều tuần** để thiết lập, chi phí cao hơn, và mặc định **không mã hóa** (cần MACsec hoặc VPN chạy trên DX).
- **B. AWS Client VPN** — Client VPN dành cho **người dùng cá nhân** (laptop) kết nối từ xa vào AWS, không phải kết nối cả mạng data center.
- **D. Amazon CloudFront** — CloudFront là CDN phân phối nội dung, không phải giải pháp kết nối mạng hybrid.

#### 3. Tài liệu liên quan
- [Hybrid & Advanced Networking](../../AWS_Services/Enterprise_Architecture/Hybrid_Advanced_Networking.md)
- [VPC Networking](../../AWS_Services/VPC_Networking.md)

---

## Câu 32 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A company is preparing a business case for moving its on-premises applications to AWS.

Which TWO statements accurately describe benefits of the AWS Cloud? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Teams can provision new resources in minutes, which shortens the time needed to experiment and innovate.
- [ ] **B.** AWS guarantees 100% availability for every workload regardless of architecture.
- [ ] **C.** AWS becomes responsible for securing the company's application code and customer data.
- [x] **D.** The company can redirect spending from racking, stacking, and powering servers toward projects that differentiate its business.
- [ ] **E.** The company must commit to a minimum 3-year contract before using any AWS service.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, D**
> - **A.** Teams can provision new resources in minutes, which shortens the time needed to experiment and innovate.
> - **D.** The company can redirect spending from racking, stacking, and powering servers toward projects that differentiate its business.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Increase speed and agility**: tài nguyên IT chỉ cách vài cú click/API call, giảm thời gian đưa tài nguyên tới developer từ hàng tuần xuống vài phút → chi phí và thời gian thử nghiệm thấp hơn.
- **Stop spending money running and maintaining data centers**: tập trung vào sản phẩm/khách hàng thay vì "heavy lifting" hạ tầng (racking, stacking, powering servers).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. AWS guarantees 100% availability for every workload regardless of architecture.** — AWS không cam kết 100% uptime. Mỗi dịch vụ có **SLA** riêng (ví dụ 99.99%), và tính sẵn sàng thực tế phụ thuộc vào **kiến trúc** của khách hàng (Multi-AZ, Multi-Region…).
- **C. AWS becomes responsible for securing the company's application code and customer data.** — Sai theo **AWS shared responsibility model**: AWS chịu trách nhiệm *security **of** the cloud*; khách hàng luôn chịu trách nhiệm *security **in** the cloud* – gồm dữ liệu, mã ứng dụng, IAM, cấu hình.
- **E. The company must commit to a minimum 3-year contract before using any AWS service.** — Mô hình mặc định là **pay-as-you-go / On-Demand**, không cần cam kết. Cam kết 1 hoặc 3 năm (Reserved Instances, Savings Plans) chỉ là **tùy chọn** để được giảm giá.

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 33 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company stores application log files in Amazon S3 Standard. The logs are analyzed frequently for 30 days, are rarely accessed afterward, and must be retained for 7 years for compliance. When an old log is needed, a retrieval time of up to 12 hours is acceptable.

What is the MOST cost-effective solution?

### Các lựa chọn (Choices)
- [x] **A.** Create an S3 Lifecycle configuration that transitions the objects to S3 Glacier Deep Archive after 30 days and expires them after 7 years
- [ ] **B.** Copy the logs to Amazon EBS Cold HDD (sc1) volumes attached to an EC2 instance
- [ ] **C.** Create an S3 Lifecycle configuration that transitions the objects to S3 Glacier Flexible Retrieval after 30 days and expires them after 7 years
- [ ] **D.** Keep the logs in S3 Standard and delete them manually after 7 years

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Create an S3 Lifecycle configuration that transitions the objects to S3 Glacier Deep Archive after 30 days and expires them after 7 years

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**S3 Lifecycle** policies tự động **transition** object sang storage class rẻ hơn và **expire** (xóa) khi hết hạn lưu trữ. **S3 Glacier Deep Archive** là storage class **rẻ nhất** của S3, phù hợp lưu trữ dài hạn (7–10 năm) cho compliance; **Standard retrieval trong vòng 12 giờ**, Bulk retrieval trong vòng 48 giờ. (Thời gian lưu trữ tối thiểu tính phí: 180 ngày.)

| Storage class | Truy xuất |
|---|---|
| Glacier Instant Retrieval | Milliseconds |
| Glacier Flexible Retrieval | Phút → vài giờ (Expedited 1–5 phút, Standard 3–5 giờ, Bulk 5–12 giờ) |
| **Glacier Deep Archive** | **Standard ≤ 12 giờ, Bulk ≤ 48 giờ** |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Copy the logs to Amazon EBS Cold HDD (sc1) volumes attached to an EC2 instance** — EBS là block storage gắn với EC2, đắt hơn nhiều cho lưu trữ lâu dài, cần quản lý instance và không có độ bền/khả năng lifecycle như S3.
- **C. Create an S3 Lifecycle configuration that transitions the objects to S3 Glacier Flexible Retrieval after 30 days and expires them after 7 years** — Glacier Flexible Retrieval đáp ứng yêu cầu truy xuất nhưng có **giá lưu trữ cao hơn** Deep Archive → không phải MOST cost-effective khi chấp nhận được 12 giờ.
- **D. Keep the logs in S3 Standard and delete them manually after 7 years** — S3 Standard có giá lưu trữ **cao nhất** trong các lựa chọn và xóa thủ công tạo thêm công việc vận hành.

#### 3. Tài liệu liên quan
- [S3 & CloudFront](../../AWS_Services/S3_and_CloudFront_Storage.md)

---

## Câu 34 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
An online ticketing company experiences traffic that increases 20 times when popular concerts go on sale and then drops back to normal within a few hours. The company wants its infrastructure to add resources automatically during the surge and release them afterward so that it pays only for what it uses.

Which cloud concept does this requirement describe?

### Các lựa chọn (Choices)
- [ ] **A.** Durability
- [ ] **B.** High availability
- [x] **C.** Elasticity
- [ ] **D.** Fault tolerance

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Elasticity

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Elasticity** là khả năng **tự động tăng (scale out) và giảm (scale in)** tài nguyên để khớp với nhu cầu thực tế, nhờ đó chỉ trả tiền cho tài nguyên đang dùng. Trên AWS, elasticity thường được hiện thực bằng **Amazon EC2 Auto Scaling**, **AWS Auto Scaling**, hoặc dịch vụ serverless như **AWS Lambda**, **Amazon DynamoDB on-demand**.

> Phân biệt nhanh: *Scalability* = khả năng **có thể** mở rộng; *Elasticity* = mở rộng **và thu hẹp tự động** theo tải.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Durability** — **Durability** là khả năng dữ liệu **không bị mất** theo thời gian (ví dụ Amazon S3 thiết kế cho 99.999999999% – 11 số 9). Không liên quan tới co giãn tài nguyên.
- **B. High availability** — **High availability** là khả năng hệ thống tiếp tục phục vụ khi một thành phần gặp sự cố (ví dụ triển khai **Multi-AZ**). Nó không mô tả việc tự động thêm/bớt tài nguyên theo tải.
- **D. Fault tolerance** — **Fault tolerance** là khả năng tiếp tục hoạt động **không gián đoạn** khi có thành phần hỏng (dự phòng hoàn toàn). Kịch bản không nói về lỗi mà về **biến động tải**.

#### 3. Tài liệu liên quan
- [ELB & Auto Scaling – High Availability](../../AWS_Services/ELB_and_ASG_High_Availability.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 35 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
An e-commerce application repeatedly runs the same expensive queries against its Amazon RDS database, which causes high read latency. The company wants to store frequently accessed query results in memory to deliver sub-millisecond response times and reduce the load on the database.

Which service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** An Amazon RDS Multi-AZ standby instance
- [ ] **B.** Amazon DocumentDB
- [x] **C.** Amazon ElastiCache
- [ ] **D.** Amazon Neptune

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Amazon ElastiCache

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon ElastiCache** (engines: **Valkey**, Redis OSS, Memcached) là **in-memory data store** độ trễ **sub-millisecond/microsecond**, dùng làm **cache** trước database (pattern lazy loading / write-through), lưu session store, leaderboard… → giảm tải và giảm latency cho RDS.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. An Amazon RDS Multi-AZ standby instance** — Với RDS Multi-AZ **DB instance deployment**, standby chỉ dùng cho **failover** và **không phục vụ read traffic** – không giảm tải đọc. (Read replicas hoặc Multi-AZ DB cluster mới phục vụ đọc, nhưng vẫn không phải cache in-memory.)
- **B. Amazon DocumentDB** — DocumentDB là **document database** (tương thích MongoDB), không phải lớp cache in-memory.
- **D. Amazon Neptune** — Neptune là **graph database**.

#### 3. Tài liệu liên quan
- [RDS & Aurora](../../AWS_Services/RDS_Aurora_Databases.md)
- [DynamoDB & NoSQL](../../AWS_Services/DynamoDB_NoSQL_Databases.md)

---

## Câu 36 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A media company has experienced several large distributed denial of service (DDoS) attacks against applications behind Amazon CloudFront and Application Load Balancers. The company wants 24/7 access to AWS DDoS response specialists and protection from scaling charges that result from DDoS attacks.

Which service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** AWS WAF
- [ ] **B.** Amazon GuardDuty
- [ ] **C.** AWS Shield Standard
- [x] **D.** AWS Shield Advanced

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** AWS Shield Advanced

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Shield Advanced** (trả phí, cam kết 1 năm) cung cấp: bảo vệ nâng cao cho CloudFront, Route 53, ELB, Global Accelerator, Elastic IP; **24/7 access tới Shield Response Team (SRT)**; **DDoS cost protection** (bù phí scaling do tấn công); visibility/diagnostics chi tiết; AWS WAF được bao gồm cho tài nguyên được bảo vệ; tích hợp AWS Firewall Manager.

> Lưu ý: để liên hệ SRT, tài khoản cần gói support cấp Business trở lên (hiện là **Business Support+** hoặc **Enterprise Support** – xem câu về Support plans).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS WAF** — AWS WAF lọc request HTTP(S) ở layer 7 (SQLi, XSS, rate-based rules). Nó là một phần của chiến lược chống DDoS nhưng không cung cấp đội phản ứng DDoS hay bảo vệ chi phí.
- **B. Amazon GuardDuty** — GuardDuty phát hiện mối đe dọa trong tài khoản (threat detection), không phải dịch vụ giảm thiểu DDoS.
- **C. AWS Shield Standard** — Shield Standard **tự động, miễn phí** bảo vệ trước các tấn công DDoS phổ biến ở layer 3/4, nhưng **không** có Shield Response Team (SRT) và **không** có DDoS cost protection.

#### 3. Tài liệu liên quan
- [Network Security – WAF, Shield, Firewall Manager](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md)

---

## Câu 37 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
Which Amazon VPC component acts as a stateless firewall at the subnet level and supports both allow and deny rules?

### Các lựa chọn (Choices)
- [x] **A.** Network ACL
- [ ] **B.** Security group
- [ ] **C.** Internet gateway
- [ ] **D.** NAT gateway

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Network ACL

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
| | **Network ACL** | **Security group** |
|---|---|---|
| Phạm vi | **Subnet** | Instance / ENI |
| Trạng thái | **Stateless** (phải cho phép cả chiều về) | Stateful (tự cho phép traffic trả về) |
| Loại rule | **Allow và Deny** | Chỉ Allow |
| Thứ tự | Đánh giá theo số thứ tự rule | Đánh giá tất cả rules |

Kết hợp cả hai tạo **defense in depth** trong VPC. **Amazon Inspector** bổ sung bằng cách đánh giá network reachability và lỗ hổng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Security group** — Security group là firewall **stateful** ở mức **instance/ENI**, chỉ hỗ trợ **allow rules**.
- **C. Internet gateway** — Internet gateway cho phép VPC giao tiếp với internet, không phải firewall.
- **D. NAT gateway** — NAT gateway cho phép tài nguyên trong private subnet **đi ra** internet (outbound) mà không nhận kết nối inbound khởi tạo từ internet; nó không phải firewall có rules.

#### 3. Tài liệu liên quan
- [VPC Networking](../../AWS_Services/VPC_Networking.md)

---

## Câu 38 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A finance team wants to receive an email alert when the company's forecasted monthly AWS spend is expected to exceed USD 10,000. The team also wants an alert when actual Reserved Instance utilization drops below 80%.

Which AWS service should the team use?

### Các lựa chọn (Choices)
- [x] **A.** AWS Budgets
- [ ] **B.** AWS Pricing Calculator
- [ ] **C.** AWS Cost and Usage Reports
- [ ] **D.** AWS Cost Explorer

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** AWS Budgets

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Budgets** cho phép đặt **custom budgets** (cost, usage, **RI utilization/coverage**, **Savings Plans utilization/coverage**) và gửi **alerts** (email, Amazon SNS, Amazon Q Developer in chat applications (trước đây AWS Chatbot)) khi chi phí **thực tế hoặc dự báo (forecasted)** vượt ngưỡng. **Budget actions** còn có thể tự động áp IAM policy/SCP hoặc dừng EC2/RDS.

| Công cụ | Mục đích |
|---|---|
| **AWS Budgets** | **Đặt ngưỡng + cảnh báo (thực tế & dự báo)** |
| AWS Cost Explorer | Phân tích, biểu đồ, dự báo, rightsizing/Savings Plans recommendations |
| AWS Cost and Usage Report (CUR 2.0 qua Data Exports) | Dữ liệu chi tiết nhất |
| AWS Pricing Calculator | Ước tính trước khi triển khai |
| AWS Cost Anomaly Detection | Phát hiện chi tiêu bất thường bằng ML |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. AWS Pricing Calculator** — Pricing Calculator chỉ **ước tính** chi phí trước khi triển khai, không theo dõi chi tiêu thực tế.
- **C. AWS Cost and Usage Reports** — CUR cung cấp **dữ liệu chi tiết nhất** về chi phí/usage (xuất ra S3 để phân tích bằng Athena/Quick Sight), không gửi cảnh báo theo ngưỡng.
- **D. AWS Cost Explorer** — Cost Explorer dùng để **trực quan hóa, phân tích** chi phí và có dự báo, nhưng việc **đặt ngưỡng và gửi cảnh báo** theo budget là chức năng của AWS Budgets.

#### 3. Tài liệu liên quan
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 39 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
Which TWO of the following are design principles of the Security pillar of the AWS Well-Architected Framework? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Analyze and attribute expenditure
- [x] **B.** Implement a strong identity foundation
- [ ] **C.** Use long-term static credentials so that applications never lose access
- [ ] **D.** Stop guessing capacity
- [x] **E.** Maintain traceability

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, E**
> - **B.** Implement a strong identity foundation
> - **E.** Maintain traceability

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
7 design principles của **Security pillar**: **Implement a strong identity foundation** (least privilege, separation of duties, tập trung quản lý identity); **Maintain traceability** (giám sát, cảnh báo, audit theo thời gian thực – CloudTrail, CloudWatch, AWS Config); Apply security at all layers; Automate security best practices; Protect data in transit and at rest; Keep people away from data; Prepare for security events.

> Tài liệu/đề cũ có thể gọi là "**Enable traceability**" – cùng một nguyên tắc.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Analyze and attribute expenditure** — Đây là design principle của **Cost Optimization** pillar.
- **C. Use long-term static credentials so that applications never lose access** — Trái với best practice: AWS khuyến nghị dùng **temporary credentials** (IAM roles) và tránh long-term credentials.
- **D. Stop guessing capacity** — Đây là design principle của **Reliability** pillar (và cũng là một lợi ích của cloud).

#### 3. Tài liệu liên quan
- [AWS Well-Architected Framework](../../AWS_Services/AWS_Well_Architected_Framework.md)
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 40 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A company runs mission-critical workloads on AWS and wants a designated Technical Account Manager (TAM) who provides proactive guidance and strategic business reviews. The company wants the LOWEST-cost AWS Support plan that includes a designated TAM.

Which plan should the company choose?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Unified Operations
- [x] **B.** AWS Enterprise Support
- [ ] **C.** Basic Support
- [ ] **D.** AWS Business Support+

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** AWS Enterprise Support

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Enterprise Support** là gói **thấp nhất** có **designated Technical Account Manager (TAM)**, cùng với: phản hồi **< 15 phút** cho business/mission-critical system down, strategic business reviews, AWS Countdown (event management), **Trusted Advisor Priority**, truy cập **AWS Security Incident Response**.

> **Cập nhật 11/2026**: AWS hiện có 4 gói: **Basic, Business Support+, Enterprise Support, Unified Operations**. Các gói **Developer, Business và Enterprise On-Ramp sẽ ngừng vào 01/01/2027** (vẫn còn trong AWS GovCloud (US)); khách hàng Enterprise On-Ramp được tự động nâng lên Enterprise Support, với mức tối thiểu Enterprise giảm từ USD 15,000 xuống **USD 5,000/tháng**. Tài liệu/đề cũ: Enterprise On-Ramp có **pool of TAMs**, còn Enterprise có **designated TAM** → đáp án "Enterprise" vẫn đúng ở cả hai phiên bản.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS Unified Operations** — Unified Operations bao gồm designated TAM **cộng thêm** Domain Specialist Engineers, 24/7 workload monitoring, critical workload reviews, Incident Management Engineers – là gói **cao hơn và đắt hơn** Enterprise Support.
- **C. Basic Support** — Basic chỉ gồm customer service cho account/billing, tài liệu, AWS re:Post, core Trusted Advisor checks, AWS Health Dashboard – **không có technical support cases và không có TAM**.
- **D. AWS Business Support+** — Business Support+ (từ USD 29/tháng/tài khoản) cung cấp hỗ trợ 24/7 qua phone/web/chat, AI-powered assistance, toàn bộ Trusted Advisor checks, AWS Support API, phản hồi < 30 phút cho business-critical system down – nhưng **không có designated TAM**.

#### 3. Tài liệu liên quan
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 41 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A company is launching new Windows Server workloads on Amazon EC2. The company does not own any Windows Server licenses and does not want to purchase licenses up front or track license compliance itself.

Which licensing approach should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Bring Your Own License (BYOL) on Amazon EC2 Dedicated Hosts
- [x] **B.** Launch EC2 instances from license-included Windows Server AMIs provided by AWS
- [ ] **C.** Use AWS License Manager to generate Windows Server license keys
- [ ] **D.** Purchase perpetual licenses from Microsoft and import them by using VM Import/Export

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Launch EC2 instances from license-included Windows Server AMIs provided by AWS

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Với **license-included** AMIs, chi phí license Windows Server được tính **gộp vào giá theo giây/giờ của EC2 instance**. AWS chịu trách nhiệm về license compliance cho phần license này, khách hàng không cần mua trước → phù hợp mô hình chi phí biến đổi.

| Mô hình | Khi nào dùng |
|---|---|
| **License included** | Không có license sẵn, muốn trả theo mức dùng |
| **BYOL** | Đã có license (ví dụ có Software Assurance / License Mobility); một số license gắn với socket/core vật lý cần **Dedicated Hosts** |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Bring Your Own License (BYOL) on Amazon EC2 Dedicated Hosts** — BYOL chỉ phù hợp khi công ty **đã sở hữu** license đủ điều kiện. Công ty không có license nào và không muốn mua trước.
- **C. Use AWS License Manager to generate Windows Server license keys** — AWS License Manager giúp **theo dõi và quản lý** việc sử dụng license (đặc biệt cho BYOL), không bán hay sinh license key.
- **D. Purchase perpetual licenses from Microsoft and import them by using VM Import/Export** — Đây vẫn là mô hình BYOL và yêu cầu **mua license trả trước** – trái với yêu cầu.

#### 3. Tài liệu liên quan
- [Amazon EC2](../../AWS_Services/EC2_Elastic_Compute_Cloud.md)
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)

---

## Câu 42 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A DevOps team wants to deploy application updates as frequent, small, and reversible changes, continuously refine its runbooks, and learn from every operational event by holding post-incident reviews.

Which pillar of the AWS Well-Architected Framework do these practices align with?

### Các lựa chọn (Choices)
- [ ] **A.** Security
- [ ] **B.** Reliability
- [x] **C.** Operational Excellence
- [ ] **D.** Sustainability

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Operational Excellence

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Design principles của **Operational Excellence pillar** (phiên bản hiện hành): Organize teams around business outcomes; Implement observability for actionable insights; Safely automate where possible; **Make frequent, small, reversible changes**; **Refine operations procedures frequently**; Anticipate failure; **Learn from all operational events and metrics**; Use managed services.

> Tài liệu cũ dùng nguyên tắc "Perform operations as code" – nay được thể hiện trong "Safely automate where possible".

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Security** — Security tập trung vào bảo vệ dữ liệu, hệ thống và tài sản (identity, traceability, encryption).
- **B. Reliability** — Reliability tập trung vào khả năng **phục hồi** sau lỗi và đáp ứng nhu cầu (recover from failure, test recovery, scale horizontally) – không phải quy trình vận hành/cải tiến liên tục.
- **D. Sustainability** — Sustainability tập trung vào giảm tác động môi trường.

#### 3. Tài liệu liên quan
- [AWS Well-Architected Framework](../../AWS_Services/AWS_Well_Architected_Framework.md)

---

## Câu 43 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
An order-processing application has a web tier that receives orders and a backend tier that processes them. During peak periods, the backend cannot keep up and orders are lost. The company wants to decouple the tiers so that each order is stored durably until the backend is ready to process it.

Which AWS service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Simple Email Service (Amazon SES)
- [ ] **B.** Amazon EventBridge
- [ ] **C.** Amazon Simple Notification Service (Amazon SNS)
- [x] **D.** Amazon Simple Queue Service (Amazon SQS)

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon Simple Queue Service (Amazon SQS)

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon SQS** là **message queue** fully managed: producer (web tier) gửi message vào queue; message được **lưu trữ bền vững** (mặc định 4 ngày, tối đa 14 ngày) cho tới khi consumer (backend) **poll** và xử lý → **decoupling**, hấp thụ tải đột biến, không mất đơn hàng. Hai loại: Standard (throughput gần như không giới hạn, at-least-once) và FIFO (thứ tự, exactly-once processing).

> Mẹo: **queue/buffer/decouple** → SQS; **notification/fan-out/alert** → SNS; **event routing theo rules, SaaS events, scheduling** → EventBridge.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Simple Email Service (Amazon SES)** — SES dùng để **gửi/nhận email** (transactional, marketing), không phải hàng đợi giữa các tier ứng dụng.
- **B. Amazon EventBridge** — EventBridge là **event bus** định tuyến sự kiện theo rules tới targets (push-based); không phải hàng đợi để backend **poll** và xử lý theo tốc độ riêng.
- **C. Amazon Simple Notification Service (Amazon SNS)** — SNS là dịch vụ **pub/sub push**: gửi ngay message tới các subscribers (fan-out), **không giữ message** để consumer xử lý dần theo tốc độ của mình.

#### 3. Tài liệu liên quan
- [SQS, SNS & EventBridge](../../AWS_Services/SQS_SNS_EventBridge_Decoupling.md)

---

## Câu 44 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A company's operations team manually creates development environments for each project and leaves them running 24 hours a day. The environments are often configured inconsistently.

Which outcome BEST describes the economic benefit the company can gain by provisioning environments with infrastructure as code (IaC) and automatically stopping non-production resources outside business hours?

### Các lựa chọn (Choices)
- [ ] **A.** Elimination of all AWS charges for stopped resources, including Amazon EBS volumes
- [ ] **B.** Removal of the need to monitor the environments
- [ ] **C.** Automatic conversion of all On-Demand Instances into Reserved Instances
- [x] **D.** Lower operational labor costs, fewer configuration errors, and lower compute charges because resources run only when they are needed

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Lower operational labor costs, fewer configuration errors, and lower compute charges because resources run only when they are needed

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Lợi ích kinh tế của **automation**:
- **Giảm chi phí nhân công vận hành** và **lỗi do con người** (môi trường được tạo nhất quán, lặp lại được từ template – AWS CloudFormation, AWS CDK).
- **Giảm chi phí compute**: tự động dừng tài nguyên non-production ngoài giờ (ví dụ AWS Systems Manager, Amazon EventBridge Scheduler, Instance Scheduler on AWS) → chỉ trả cho thời gian thực sự sử dụng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Elimination of all AWS charges for stopped resources, including Amazon EBS volumes** — Khi EC2 instance ở trạng thái **stopped**, khách hàng không trả phí compute nhưng **vẫn trả phí lưu trữ EBS volumes** (và Elastic IP nếu có).
- **B. Removal of the need to monitor the environments** — Tự động hóa không loại bỏ nhu cầu **giám sát** (monitoring/observability vẫn cần thiết).
- **C. Automatic conversion of all On-Demand Instances into Reserved Instances** — Tự động hóa không chuyển đổi mô hình mua. Reserved Instances/Savings Plans là cam kết phải **mua riêng**.

#### 3. Tài liệu liên quan
- [CloudFormation & Systems Manager](../../AWS_Services/CloudFormation_Systems_Manager.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 45 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
Which type of data transfer is generally free of charge on AWS?

### Các lựa chọn (Choices)
- [ ] **A.** Data transferred between Amazon EC2 instances in different Availability Zones in the same Region
- [ ] **B.** Data transferred out from Amazon EC2 to the internet
- [x] **C.** Data transferred into AWS from the internet
- [ ] **D.** Data transferred between two AWS Regions

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Data transferred into AWS from the internet

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Nguyên tắc chung về data transfer trên AWS:
- **Inbound từ internet → AWS: miễn phí.**
- Outbound từ AWS ra internet: tính phí (có mức miễn phí hằng tháng – 100 GB/tháng gộp toàn tài khoản từ 2021).
- Giữa các Region: tính phí.
- Giữa các AZ trong cùng Region: tính phí mỗi chiều.
- Trong cùng AZ qua private IP: thường miễn phí.

> Ghi chú: từ 03/2024, AWS miễn phí data transfer out khi khách hàng **rời khỏi AWS** (chuyển dữ liệu sang nhà cung cấp khác/on-premises) theo yêu cầu qua AWS Support.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Data transferred between Amazon EC2 instances in different Availability Zones in the same Region** — Data transfer **giữa các AZ** (qua private IP) bị tính phí theo GB **ở mỗi chiều**.
- **B. Data transferred out from Amazon EC2 to the internet** — Data transfer **out** ra internet bị tính phí theo GB (sau mức miễn phí hằng tháng được gộp trên tài khoản).
- **D. Data transferred between two AWS Regions** — Data transfer **inter-Region** bị tính phí theo GB.

#### 3. Tài liệu liên quan
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 46 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A small company that has the Basic Support plan wants a service that checks its AWS account for Amazon S3 buckets with open access permissions, security groups that allow unrestricted access to specific ports, and whether multi-factor authentication (MFA) is enabled on the root user. The service should also be able to provide cost optimization recommendations if the company upgrades its support plan.

Which service meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Macie
- [ ] **B.** Amazon Inspector
- [ ] **C.** Amazon GuardDuty
- [x] **D.** AWS Trusted Advisor

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** AWS Trusted Advisor

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Trusted Advisor** kiểm tra môi trường theo best practices ở các nhóm: **Cost optimization, Performance, Security, Fault tolerance (Resilience), Service limits (Service quotas), Operational excellence**.

- **Basic Support**: các **core security checks** (S3 bucket permissions, Security groups – specific ports unrestricted, IAM use, **MFA on root account**, EBS/RDS public snapshots…) và service limits checks.
- **Business Support+ trở lên**: **toàn bộ** Trusted Advisor checks (bao gồm cost optimization) và truy cập qua AWS Support API.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Macie** — Macie tìm dữ liệu nhạy cảm trong S3, không kiểm tra security groups, MFA root hay chi phí.
- **B. Amazon Inspector** — Inspector quét lỗ hổng phần mềm (CVE) trên EC2/ECR/Lambda, không kiểm tra MFA root hay đưa ra khuyến nghị chi phí.
- **C. Amazon GuardDuty** — GuardDuty phát hiện **hoạt động độc hại** từ logs, không kiểm tra best practice cấu hình hay chi phí.

#### 3. Tài liệu liên quan
- [Security Detection & Response Services](../../AWS_Services/Security/Security_Detection_Response_Services.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 47 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company has 40 AWS accounts that are managed with AWS Organizations. Employees already sign in to corporate applications with Microsoft Entra ID. The company wants employees to use their existing corporate credentials to access the AWS accounts they are assigned to from a single portal, without creating IAM users in each account.

Which AWS service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** IAM users with access keys created in every account
- [x] **B.** AWS IAM Identity Center
- [ ] **C.** Amazon Cognito
- [ ] **D.** AWS Secrets Manager

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** AWS IAM Identity Center

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS IAM Identity Center** (trước đây là AWS SSO) là dịch vụ khuyến nghị cho **workforce identities**: kết nối với **external identity provider** (Microsoft Entra ID, Okta… qua SAML 2.0 và SCIM) hoặc Active Directory, cung cấp **AWS access portal** để đăng nhập một lần vào nhiều tài khoản trong AWS Organizations, phân quyền bằng **permission sets** và cấp **temporary credentials**.

> Đây là một dạng **federated identity**. Bên dưới, permission sets được triển khai thành IAM roles trong từng account – tương tự cơ chế **cross-account IAM roles**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. IAM users with access keys created in every account** — Tạo IAM users ở 40 tài khoản trái với yêu cầu, tạo ra long-term credentials khó quản lý và kém an toàn.
- **C. Amazon Cognito** — Amazon Cognito dùng cho **customer identities** (người dùng cuối của ứng dụng web/mobile – sign-up/sign-in), không dùng cho nhân viên truy cập nhiều AWS accounts.
- **D. AWS Secrets Manager** — Secrets Manager lưu trữ và rotate **secrets** (mật khẩu DB, API keys), không cung cấp single sign-on.

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)
- [Multi-Account Governance & Control Tower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)

---

## Câu 48 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A solutions team is reviewing a workload against the AWS Well-Architected Framework. The review focuses on whether the workload automatically recovers from component failures, whether recovery procedures are tested regularly, and whether the workload scales horizontally to reduce the impact of a single failure.

Which pillar is the team reviewing?

### Các lựa chọn (Choices)
- [ ] **A.** Cost Optimization
- [ ] **B.** Operational Excellence
- [ ] **C.** Performance Efficiency
- [x] **D.** Reliability

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Reliability

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các design principles của **Reliability pillar**:
1. **Automatically recover from failure**
2. **Test recovery procedures**
3. **Scale horizontally to increase aggregate workload availability**
4. Stop guessing capacity
5. Manage change through automation

Kịch bản nhắc đúng ba nguyên tắc đầu → **Reliability**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Cost Optimization** — Cost Optimization tập trung vào **tránh chi phí không cần thiết** (consumption model, đo lường hiệu quả, phân bổ chi phí).
- **B. Operational Excellence** — Operational Excellence tập trung vào **vận hành và cải tiến quy trình** (observability, frequent small reversible changes, refine operations procedures). Dù có nguyên tắc "Anticipate failure", bộ nguyên tắc *tự động phục hồi – test recovery – scale horizontally* thuộc Reliability.
- **C. Performance Efficiency** — Performance Efficiency tập trung vào việc **dùng tài nguyên hiệu quả** để đáp ứng yêu cầu hiệu năng (chọn đúng loại tài nguyên, dùng serverless, experiment more often, go global in minutes).

#### 3. Tài liệu liên quan
- [AWS Well-Architected Framework](../../AWS_Services/AWS_Well_Architected_Framework.md)

---

## Câu 49 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
Which statement correctly describes AWS edge locations?

### Các lựa chọn (Choices)
- [x] **A.** They are sites that services such as Amazon CloudFront and Amazon Route 53 use to serve content and DNS responses closer to end users with lower latency
- [ ] **B.** They exist only inside AWS Regions, with exactly one edge location per Region
- [ ] **C.** They provide the isolated data centers that make up an Availability Zone
- [ ] **D.** They are Availability Zones that customers select when they launch Amazon EC2 instances

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** They are sites that services such as Amazon CloudFront and Amazon Route 53 use to serve content and DNS responses closer to end users with lower latency

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Edge locations** (Points of Presence) được **Amazon CloudFront** dùng để cache nội dung, **Route 53** dùng để trả lời DNS, và **AWS Global Accelerator**, **AWS Shield**, **AWS WAF** (trên CloudFront) dùng để đưa traffic vào mạng AWS gần người dùng nhất → giảm độ trễ và tăng khả năng chống DDoS.

Quan hệ: **Region** ⊃ nhiều **Availability Zones** ⊃ data centers; **edge locations** phân bố rộng hơn, độc lập với Regions.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. They exist only inside AWS Regions, with exactly one edge location per Region** — Có **nhiều edge locations hơn rất nhiều** so với Regions, đặt tại nhiều thành phố trên thế giới, kể cả nơi không có Region.
- **C. They provide the isolated data centers that make up an Availability Zone** — AZ gồm các data center riêng; edge locations là điểm hiện diện (Points of Presence) khác biệt với AZ.
- **D. They are Availability Zones that customers select when they launch Amazon EC2 instances** — Khi launch EC2, khách hàng chọn **Region và AZ (subnet)**, không chọn edge location.

#### 3. Tài liệu liên quan
- [S3 & CloudFront](../../AWS_Services/S3_and_CloudFront_Storage.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 50 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A company has steady, predictable compute usage that it expects to continue for the next 3 years. The workloads run on Amazon EC2, AWS Fargate, and AWS Lambda. The company plans to change instance families and to move some workloads to a different AWS Region during that period.

Which purchasing option provides savings while offering the MOST flexibility?

### Các lựa chọn (Choices)
- [ ] **A.** Standard Reserved Instances
- [ ] **B.** EC2 Instance Savings Plans
- [ ] **C.** Spot Instances
- [x] **D.** Compute Savings Plans

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Compute Savings Plans

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Compute Savings Plans**: cam kết **mức chi tiêu compute theo giờ (USD/giờ)** trong 1 hoặc 3 năm, giảm tới ~66%, áp dụng **tự động** cho **EC2 (mọi family, size, AZ, Region, OS, tenancy), AWS Fargate và AWS Lambda** → linh hoạt nhất.

| Tùy chọn | Mức giảm tối đa (tham khảo) | Linh hoạt |
|---|---|---|
| **Compute Savings Plans** | ~66% | Mọi family/Region; EC2 + Fargate + Lambda |
| EC2 Instance Savings Plans | ~72% | Cố định family + Region |
| Standard RI | ~72% | Cố định; có thể bán trên RI Marketplace |
| Convertible RI | ~66% | Đổi family/OS/tenancy được |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Standard Reserved Instances** — Standard RIs gắn với instance family/Region (có thể đổi size trong cùng family với Regional RI Linux), **không áp dụng cho Fargate hay Lambda**, không đổi được instance family.
- **B. EC2 Instance Savings Plans** — EC2 Instance Savings Plans giảm giá sâu hơn nhưng **gắn với một instance family trong một Region** và chỉ áp dụng cho EC2 – không áp dụng cho Fargate/Lambda.
- **C. Spot Instances** — Spot không phải cam kết dài hạn và có thể bị gián đoạn; không áp dụng cho Lambda; không phù hợp workload ổn định cần chạy liên tục.

#### 3. Tài liệu liên quan
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 51 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company discovered that an Amazon S3 bucket was deleted yesterday. The security team needs to determine which IAM identity made the request, when the request was made, and from which source IP address.

Which AWS service provides this information?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon CloudWatch
- [x] **B.** AWS CloudTrail
- [ ] **C.** Amazon Inspector
- [ ] **D.** AWS Trusted Advisor

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** AWS CloudTrail

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS CloudTrail** ghi lại **API activity** (management events mặc định 90 ngày trong Event history; có thể tạo **trail** để lưu lâu dài vào Amazon S3). Mỗi event có: **ai** (userIdentity), **làm gì** (eventName – ví dụ DeleteBucket), **khi nào** (eventTime), **từ đâu** (sourceIPAddress), trên tài nguyên nào → dùng cho **auditing** và điều tra sự cố.

> Mẹo: "Who did what, when, from where" → **CloudTrail**; "What did the resource configuration look like over time / is it compliant" → **AWS Config**; "Performance metrics, logs, alarms" → **CloudWatch**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon CloudWatch** — CloudWatch thu thập **metrics, logs, alarms** về hiệu năng/vận hành; nó không phải nơi ghi lịch sử API call với danh tính người gọi (dù có thể nhận CloudTrail logs để tạo alarm).
- **C. Amazon Inspector** — Amazon Inspector quét lỗ hổng phần mềm và network exposure, không ghi lại hoạt động API.
- **D. AWS Trusted Advisor** — Trusted Advisor kiểm tra best practice, không ghi lại ai đã làm gì.

#### 3. Tài liệu liên quan
- [CloudWatch, CloudTrail & Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md)

---

## Câu 52 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
An operations manager notices that a fleet of Amazon EC2 instances has averaged less than 10% CPU utilization for the past three months. The manager wants an AWS service that analyzes historical utilization metrics by using machine learning and recommends smaller or different instance types to rightsize the fleet.

Which service meets this requirement?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Pricing Calculator
- [ ] **B.** Amazon Inspector
- [x] **C.** AWS Compute Optimizer
- [ ] **D.** AWS Budgets

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** AWS Compute Optimizer

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Rightsizing** là việc chọn loại và kích thước tài nguyên phù hợp với nhu cầu thực tế với chi phí thấp nhất. **AWS Compute Optimizer** dùng **machine learning** phân tích metric lịch sử (Amazon CloudWatch) và đưa ra khuyến nghị cho EC2 instances, Auto Scaling groups, EBS volumes, Lambda functions, ECS on Fargate, RDS… (ví dụ: instance "Over-provisioned" → đề xuất instance nhỏ hơn hoặc Graviton).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS Pricing Calculator** — Pricing Calculator dùng để **ước tính chi phí trước khi triển khai**, không phân tích utilization thực tế.
- **B. Amazon Inspector** — Amazon Inspector quét **lỗ hổng bảo mật** (CVE) và network exposure, không liên quan tới rightsizing.
- **D. AWS Budgets** — AWS Budgets dùng để **đặt ngưỡng và cảnh báo** chi phí/sử dụng, không phân tích metric hiệu năng để đề xuất instance type.

#### 3. Tài liệu liên quan
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)
- [Amazon EC2](../../AWS_Services/EC2_Elastic_Compute_Cloud.md)

---

## Câu 53 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A data analyst needs to run ad hoc SQL queries directly against CSV and Apache Parquet files stored in Amazon S3. The analyst does not want to set up or manage any servers or load the data into a database, and wants to pay only for the queries that are run.

Which AWS service should the analyst use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Quick Sight (formerly Amazon QuickSight)
- [x] **B.** Amazon Athena
- [ ] **C.** Amazon RDS for MySQL
- [ ] **D.** Amazon Kinesis Data Streams

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Amazon Athena

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Athena** là dịch vụ truy vấn **serverless**, dùng **standard SQL** để phân tích dữ liệu **trực tiếp trong Amazon S3** (CSV, JSON, Parquet, ORC, Iceberg…), dùng **AWS Glue Data Catalog** làm metastore, tính phí **theo lượng dữ liệu được quét** (dùng định dạng columnar/nén/partition để giảm chi phí).

| Analytics service | Dùng cho |
|---|---|
| **Athena** | SQL serverless trên S3 |
| AWS Glue | Serverless ETL + Data Catalog |
| Amazon Kinesis | Streaming data |
| Amazon EMR | Big data frameworks (Spark, Hadoop) |
| Amazon Redshift | Data warehouse |
| Amazon OpenSearch Service | Search, log analytics |
| Amazon Quick (Quick Sight) | BI dashboards |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Quick Sight (formerly Amazon QuickSight)** — Quick Sight là dịch vụ **BI/dashboard** để trực quan hóa dữ liệu (có thể dùng Athena làm nguồn), không phải engine truy vấn SQL serverless trên S3. *(Cập nhật: QuickSight đã được hợp nhất vào **Amazon Quick** từ 10/2025.)*
- **C. Amazon RDS for MySQL** — RDS yêu cầu **load dữ liệu vào database** và quản lý DB instance – trái với yêu cầu.
- **D. Amazon Kinesis Data Streams** — Kinesis Data Streams dùng để thu thập và xử lý **dữ liệu streaming real-time**, không truy vấn SQL ad hoc trên file trong S3.

#### 3. Tài liệu liên quan
- [Analytics & Big Data](../../AWS_Services/Analytics_Big_Data_Services.md)

---

## Câu 54 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A mobile gaming company needs a fully managed, serverless database to store player profiles and session state as key-value items. The database must deliver single-digit millisecond performance at any scale and must handle sudden traffic spikes without capacity planning.

Which AWS service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Redshift
- [ ] **B.** Amazon RDS for PostgreSQL
- [x] **C.** Amazon DynamoDB
- [ ] **D.** Amazon Neptune

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Amazon DynamoDB

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon DynamoDB** là **NoSQL key-value và document database**, fully managed, **serverless**, hiệu năng **single-digit millisecond** ở mọi quy mô. Chế độ **on-demand capacity** tự động đáp ứng traffic tăng đột biến mà không cần lập kế hoạch capacity. Có thêm DAX (in-memory cache, microsecond), Global Tables (multi-Region).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Redshift** — Redshift là **data warehouse** cho analytics (OLAP), không dùng cho truy cập key-value độ trễ thấp của ứng dụng (OLTP).
- **B. Amazon RDS for PostgreSQL** — RDS là **relational database**, cần chọn instance class và lập kế hoạch capacity; không phải serverless key-value database.
- **D. Amazon Neptune** — Neptune là **graph database** cho dữ liệu nhiều quan hệ (social network, fraud detection).

#### 3. Tài liệu liên quan
- [DynamoDB & NoSQL](../../AWS_Services/DynamoDB_NoSQL_Databases.md)

---

## Câu 55 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 4 – Billing, Pricing, and Support*

### Đề bài (Question)
A company uses AWS Organizations with consolidated billing for 15 member accounts.

Which TWO benefits does consolidated billing provide? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** One bill for all of the accounts in the organization
- [ ] **B.** Service control policies automatically delete unused resources to reduce cost
- [ ] **C.** Data transfer between member accounts becomes free of charge
- [ ] **D.** Each member account receives AWS Business Support+ at no additional cost
- [x] **E.** Usage is combined across all accounts to qualify for volume pricing tiers

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, E**
> - **A.** One bill for all of the accounts in the organization
> - **E.** Usage is combined across all accounts to qualify for volume pricing tiers

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Consolidated billing** (miễn phí, có sẵn trong AWS Organizations):
- **Một hóa đơn duy nhất** cho tất cả accounts, payer là **management account**, vẫn xem được chi phí từng account.
- **Gộp usage** để đạt **volume pricing tiers** (ví dụ S3, data transfer).
- **Chia sẻ Reserved Instances và Savings Plans discounts** giữa các accounts (có thể tắt **RI/SP discount sharing** cho từng account nếu muốn).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Service control policies automatically delete unused resources to reduce cost** — SCPs chỉ giới hạn **quyền tối đa** cho accounts, không xóa tài nguyên hay tối ưu chi phí tự động.
- **C. Data transfer between member accounts becomes free of charge** — Data transfer vẫn tính phí theo **vị trí** (giữa AZ, giữa Region…), không phụ thuộc việc các tài khoản cùng tổ chức.
- **D. Each member account receives AWS Business Support+ at no additional cost** — Support plans được tính **theo từng tài khoản**; consolidated billing không cung cấp support miễn phí.

#### 3. Tài liệu liên quan
- [Multi-Account Governance & Control Tower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)
- [Cost Optimization & Database Migration](../../AWS_Services/Cost_Optimization_Database_Migration.md)

---

## Câu 56 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Cloud Technology and Services*

### Đề bài (Question)
A company must create identical environments that include a VPC, subnets, Amazon EC2 instances, and databases for development, testing, and production in three AWS Regions. The environment definitions must be version controlled and deployed repeatedly without manual steps.

Which approach meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Create the resources manually in the AWS Management Console for each environment
- [ ] **B.** Use AWS Trusted Advisor to replicate the configuration across Regions
- [x] **C.** Define the resources in AWS CloudFormation templates and deploy them as stacks
- [ ] **D.** Use AWS X-Ray to record the existing resources and recreate them in other Regions

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Define the resources in AWS CloudFormation templates and deploy them as stacks

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Infrastructure as Code (IaC)** với **AWS CloudFormation** mô tả tài nguyên trong template (YAML/JSON) → có thể lưu trong Git (version control), review, và triển khai **lặp lại, nhất quán** thành **stacks** ở nhiều môi trường/Region (**StackSets** cho nhiều account/Region).

| Cách truy cập | Phù hợp |
|---|---|
| AWS Management Console | Tác vụ một lần, trực quan |
| AWS CLI / SDKs / APIs | Truy cập lập trình, scripting, tích hợp ứng dụng |
| **IaC (CloudFormation, AWS CDK)** | **Quy trình lặp lại, nhất quán, version-controlled** |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Create the resources manually in the AWS Management Console for each environment** — Console phù hợp cho **tác vụ một lần** hoặc khám phá; thao tác thủ công không version control được và dễ sai lệch giữa các môi trường.
- **B. Use AWS Trusted Advisor to replicate the configuration across Regions** — Trusted Advisor chỉ đưa ra khuyến nghị best practice, không triển khai tài nguyên.
- **D. Use AWS X-Ray to record the existing resources and recreate them in other Regions** — AWS X-Ray dùng để **trace request** và phân tích hiệu năng ứng dụng phân tán, không tạo tài nguyên.

#### 3. Tài liệu liên quan
- [CloudFormation & Systems Manager](../../AWS_Services/CloudFormation_Systems_Manager.md)

---

## Câu 57 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company must continuously verify that all Amazon EBS volumes are encrypted and must keep a history of how each resource's configuration has changed over time for its auditors.

Which AWS service meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** AWS CloudTrail
- [x] **B.** AWS Config
- [ ] **C.** Amazon GuardDuty
- [ ] **D.** AWS Artifact

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** AWS Config

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Config** liên tục **ghi lại cấu hình** tài nguyên (configuration items, configuration history/timeline) và đánh giá chúng với **AWS Config rules** (ví dụ managed rule `encrypted-volumes`). Kết quả compliant/non-compliant có thể dùng cho audit, và có thể kèm **remediation** tự động (SSM Automation). **Conformance packs** gom nhiều rules theo một khung tuân thủ.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS CloudTrail** — CloudTrail ghi lại **API calls** (ai đã gọi API gì), nhưng không đánh giá liên tục trạng thái cấu hình theo **rules** và không cung cấp configuration timeline của tài nguyên. CloudTrail và Config bổ trợ cho nhau.
- **C. Amazon GuardDuty** — GuardDuty phát hiện **mối đe dọa** (threat detection) từ logs, không đánh giá compliance cấu hình.
- **D. AWS Artifact** — Artifact cung cấp báo cáo tuân thủ **của AWS**, không đánh giá tài nguyên của khách hàng.

#### 3. Tài liệu liên quan
- [CloudWatch, CloudTrail & Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md)
- [Multi-Account Governance & Control Tower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)

---

## Câu 58 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
Which task requires signing in as the AWS account root user?

### Các lựa chọn (Choices)
- [x] **A.** Restoring permissions for the only IAM administrator after that administrator accidentally removed their own permissions
- [ ] **B.** Creating an AWS Budgets alert for monthly spend
- [ ] **C.** Creating IAM users and attaching AWS managed policies to them
- [ ] **D.** Launching Amazon EC2 instances in a new Region

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Restoring permissions for the only IAM administrator after that administrator accidentally removed their own permissions

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Một số tác vụ **chỉ root user** thực hiện được, ví dụ:
- **Restore IAM user permissions** khi IAM administrator duy nhất tự thu hồi quyền của mình.
- Thay đổi account settings như root user email, root password, root access keys.
- **Close** AWS account (standalone).
- Bật **MFA Delete** trên S3 bucket.
- Sửa/xóa S3 bucket policy (hoặc SQS queue policy) đang **deny tất cả principals**.
- Đăng ký làm seller trên **Reserved Instance Marketplace**; đăng ký **AWS GovCloud (US)**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Creating an AWS Budgets alert for monthly spend** — IAM identity có quyền Billing/Budgets đều tạo được budget.
- **C. Creating IAM users and attaching AWS managed policies to them** — IAM user/role có quyền IAM phù hợp (ví dụ AdministratorAccess hoặc IAMFullAccess) có thể làm việc này.
- **D. Launching Amazon EC2 instances in a new Region** — Bất kỳ IAM identity nào có quyền `ec2:RunInstances` đều làm được.

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 59 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Cloud Concepts*

### Đề bài (Question)
A company runs a self-managed Oracle database on physical servers in its data center. The company wants to move the database to AWS, reduce the time its database administrators spend on patching and backups, and avoid changing the application code or the database engine.

Which migration strategy BEST describes moving the database to Amazon RDS for Oracle?

### Các lựa chọn (Choices)
- [x] **A.** Replatform
- [ ] **B.** Refactor
- [ ] **C.** Repurchase
- [ ] **D.** Rehost

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Replatform

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Replatform** ("lift, tinker, and shift") là di chuyển lên cloud kèm **một vài tối ưu hóa** mà không thay đổi kiến trúc lõi. Chuyển Oracle tự quản sang **Amazon RDS for Oracle** giữ nguyên engine và code, nhưng AWS đảm nhận patching, automated backups, Multi-AZ… → giảm công việc quản trị.

| 7 Rs | Ý nghĩa ngắn |
|---|---|
| Retire | Tắt bỏ |
| Retain | Giữ lại on-premises |
| Rehost | Lift-and-shift lên EC2 |
| Relocate | Chuyển nền tảng ảo hóa (ví dụ VMware Cloud on AWS) |
| **Replatform** | **Lift, tinker, and shift (ví dụ → RDS)** |
| Repurchase | Chuyển sang SaaS |
| Refactor | Re-architect cloud-native |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Refactor** — **Refactor / Re-architect** là thay đổi kiến trúc để dùng tính năng cloud-native (ví dụ chuyển sang Aurora PostgreSQL hoặc DynamoDB, sửa code) – kịch bản yêu cầu **không đổi engine và code**.
- **C. Repurchase** — **Repurchase** là chuyển sang sản phẩm khác, thường là **SaaS** (ví dụ từ CRM tự host sang Salesforce).
- **D. Rehost** — **Rehost** (lift-and-shift) là chuyển nguyên trạng lên Amazon EC2 (thường dùng **AWS Application Migration Service**). DBA vẫn phải tự patch và backup → không đạt mục tiêu giảm công việc quản trị.

#### 3. Tài liệu liên quan
- [Disaster Recovery & Migration](../../AWS_Services/Disaster_Recovery_Migration.md)
- [RDS & Aurora](../../AWS_Services/RDS_Aurora_Databases.md)

---

## Câu 60 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A security team wants to (1) continuously detect malicious activity, such as an Amazon EC2 instance communicating with known cryptocurrency-mining domains, and (2) automatically discover personally identifiable information (PII) stored in Amazon S3 buckets.

Which TWO AWS services should the team use? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Detective
- [x] **B.** Amazon GuardDuty
- [ ] **C.** Amazon Inspector
- [x] **D.** Amazon Macie
- [ ] **E.** AWS Shield Standard

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D**
> - **B.** Amazon GuardDuty
> - **D.** Amazon Macie

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Amazon GuardDuty**: **threat detection** liên tục, dùng ML/threat intelligence phân tích **CloudTrail management events, VPC Flow Logs, DNS query logs** (và các protection plans như S3, EKS, Malware Protection, RDS, Lambda, Runtime Monitoring) → phát hiện crypto-mining, truy cập từ IP độc hại, credential bị lộ…
- **Amazon Macie**: dùng ML và pattern matching để **phát hiện dữ liệu nhạy cảm (PII, financial data…) trong Amazon S3**, đồng thời đánh giá bucket public/không mã hóa.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Amazon Detective** — Detective giúp **điều tra nguyên nhân gốc** (root cause) sau khi đã có finding (từ GuardDuty…), bằng behavior graph – không phải công cụ phát hiện chính.
- **C. Amazon Inspector** — Inspector quét **lỗ hổng phần mềm** (CVE) và network reachability của EC2, container images (ECR), Lambda – không phát hiện hành vi độc hại đang diễn ra, không tìm PII.
- **E. AWS Shield Standard** — Shield Standard chỉ bảo vệ DDoS.

#### 3. Tài liệu liên quan
- [Security Detection & Response Services](../../AWS_Services/Security/Security_Detection_Response_Services.md)

---

## Câu 61 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A European bank must ensure that its customer data is stored only within Germany to comply with local regulations.

How can the bank meet this requirement on AWS?

### Các lựa chọn (Choices)
- [ ] **A.** Enable Multi-AZ deployments in any Region, because Multi-AZ keeps data within a single country
- [x] **B.** Store the data in AWS resources in the Europe (Frankfurt) Region, because AWS does not move customer content out of the selected Region unless the customer chooses to
- [ ] **C.** Request a data residency certificate from AWS Artifact that restricts data to Germany
- [ ] **D.** Store the data in Amazon CloudFront edge locations in Germany

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Store the data in AWS resources in the Europe (Frankfurt) Region, because AWS does not move customer content out of the selected Region unless the customer chooses to

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khách hàng **kiểm soát vị trí lưu trữ dữ liệu** bằng cách chọn **AWS Region**. AWS không di chuyển hoặc sao chép nội dung của khách hàng ra ngoài Region đã chọn trừ khi khách hàng thực hiện (ví dụ cấu hình Cross-Region Replication) hoặc khi pháp luật yêu cầu. Region **Europe (Frankfurt) – eu-central-1** nằm tại Đức → đáp ứng yêu cầu **data sovereignty/residency**.

> Có thể tăng cường thêm bằng **SCP** trong AWS Organizations (điều kiện `aws:RequestedRegion`) hoặc **AWS Control Tower Region deny** để chặn tạo tài nguyên ở Region khác.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Enable Multi-AZ deployments in any Region, because Multi-AZ keeps data within a single country** — Multi-AZ phục vụ **high availability** trong **một Region**. Yếu tố quyết định nơi lưu dữ liệu là **Region được chọn**, không phải Multi-AZ – chọn Region ngoài Đức sẽ vi phạm yêu cầu.
- **C. Request a data residency certificate from AWS Artifact that restricts data to Germany** — AWS Artifact cung cấp báo cáo/thỏa thuận tuân thủ, không có chức năng "khóa" dữ liệu vào một quốc gia.
- **D. Store the data in Amazon CloudFront edge locations in Germany** — CloudFront edge locations dùng để **cache** nội dung gần người dùng, không phải nơi lưu trữ dữ liệu gốc, và không kiểm soát được data residency theo cách này.

#### 3. Tài liệu liên quan
- [Multi-Account Governance & Control Tower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 62 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
In the AWS shared responsibility model, some controls are "shared controls," where AWS and the customer each have responsibilities in their own context.

Which TWO are examples of shared controls? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Maintenance of storage hardware in AWS data centers
- [x] **B.** Patch management
- [ ] **C.** Physical and environmental controls
- [x] **D.** Awareness and training
- [ ] **E.** Service and communications protection or zone security

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D**
> - **B.** Patch management
> - **D.** Awareness and training

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Theo AWS, có 3 loại **shared controls**:
- **Patch management**: AWS patch hạ tầng; khách hàng patch guest OS và ứng dụng.
- **Configuration management**: AWS cấu hình thiết bị hạ tầng; khách hàng cấu hình OS, database, ứng dụng.
- **Awareness & training**: AWS đào tạo nhân viên AWS; khách hàng đào tạo nhân viên của mình.

**Inherited controls**: physical and environmental controls. **Customer-specific controls**: service and communications protection or zone security.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. Maintenance of storage hardware in AWS data centers** — Bảo trì phần cứng trong data center là trách nhiệm của **AWS**.
- **C. Physical and environmental controls** — Đây là **inherited control** – khách hàng kế thừa hoàn toàn từ AWS.
- **E. Service and communications protection or zone security** — Đây là **customer-specific control** – hoàn toàn thuộc trách nhiệm khách hàng (ví dụ định tuyến, phân vùng dữ liệu trong môi trường bảo mật riêng).

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 63 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company's web application behind an Application Load Balancer is receiving requests that contain SQL injection and cross-site scripting (XSS) patterns. The company also wants to block IP addresses that send more than a specified number of requests within a short time window.

Which AWS service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Shield Standard
- [x] **B.** AWS WAF
- [ ] **C.** Network ACLs
- [ ] **D.** Security groups

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** AWS WAF

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS WAF** là web application firewall (layer 7) gắn với **CloudFront, Application Load Balancer, API Gateway, AppSync, Cognito user pool, App Runner, Verified Access**. Web ACL có thể dùng **AWS Managed Rules** (Core rule set, SQL database – chống SQLi, XSS…), **rate-based rules** (chặn IP vượt ngưỡng request trong một khoảng thời gian), geo match, IP sets, Bot Control.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A. AWS Shield Standard** — Shield Standard bảo vệ DDoS ở layer 3/4, không kiểm tra nội dung request HTTP để phát hiện SQLi/XSS.
- **C. Network ACLs** — Network ACLs lọc ở **subnet level** theo IP/port, không phân tích payload HTTP.
- **D. Security groups** — Security groups lọc theo **IP/port/protocol** (layer 3/4), không đọc được nội dung HTTP và không có rate limiting.

#### 3. Tài liệu liên quan
- [Network Security – WAF, Shield, Firewall Manager](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md)

---

## Câu 64 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company has 25 data analysts who all need read-only access to specific Amazon S3 buckets and to Amazon Athena. New analysts join every month. The company manages these users with IAM.

Which approach follows the principle of least privilege and is the EASIEST to manage?

### Các lựa chọn (Choices)
- [x] **A.** Create an IAM group, attach a policy that grants only the required S3 and Athena permissions, and add each analyst's IAM user to the group
- [ ] **B.** Attach the AdministratorAccess AWS managed policy to each analyst's IAM user
- [ ] **C.** Attach a separate inline policy with the same permissions to each analyst's IAM user
- [ ] **D.** Create a single IAM user and share its credentials with all analysts

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Create an IAM group, attach a policy that grants only the required S3 and Athena permissions, and add each analyst's IAM user to the group

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**IAM groups** giúp quản lý quyền cho nhiều user cùng vai trò: gắn một policy (ví dụ **customer managed policy** chỉ cho phép `s3:GetObject`/`s3:ListBucket` trên các bucket cụ thể và các action Athena cần thiết) vào group, user mới chỉ cần thêm vào group.

| Loại policy | Đặc điểm |
|---|---|
| **AWS managed policy** | Do AWS tạo/cập nhật, dùng chung, thường rộng |
| **Customer managed policy** | Do khách hàng tạo, tái sử dụng, kiểm soát chi tiết → phù hợp least privilege |
| **Inline policy** | Gắn trực tiếp 1-1 với một identity |

> Với tổ chức nhiều tài khoản, AWS khuyến nghị dùng **IAM Identity Center** (groups + permission sets) thay cho IAM users.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. Attach the AdministratorAccess AWS managed policy to each analyst's IAM user** — AdministratorAccess cấp **toàn quyền** – vi phạm nguyên tắc least privilege.
- **C. Attach a separate inline policy with the same permissions to each analyst's IAM user** — Inline policy cho từng user có thể đạt least privilege nhưng **khó quản lý** (phải sửa 25+ policy khi thay đổi) – không phải cách EASIEST.
- **D. Create a single IAM user and share its credentials with all analysts** — Chia sẻ credentials làm mất khả năng **truy vết (traceability)** từng người và vi phạm best practice bảo mật.

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 65 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Security and Compliance*

### Đề bài (Question)
A company uses AWS Organizations with more than 60 accounts. The security team must centrally define AWS WAF rules and security group policies and automatically apply them to existing and newly created accounts and resources.

Which service should the team use?

### Các lựa chọn (Choices)
- [x] **A.** AWS Firewall Manager
- [ ] **B.** AWS WAF configured separately in each account
- [ ] **C.** AWS Security Hub
- [ ] **D.** Amazon Detective

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** AWS Firewall Manager

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Firewall Manager** quản lý **tập trung** các chính sách bảo mật trên toàn bộ AWS Organizations: **AWS WAF** rules, **AWS Shield Advanced** protections, **security group** policies, **AWS Network Firewall**, **Route 53 Resolver DNS Firewall**, third-party firewalls. Chính sách được **tự động áp dụng** cho tài khoản và tài nguyên mới phù hợp phạm vi. Yêu cầu: AWS Organizations và AWS Config được bật.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B. AWS WAF configured separately in each account** — Cấu hình riêng từng tài khoản **không tập trung**, dễ sai lệch và không tự động áp dụng cho tài khoản/tài nguyên mới.
- **C. AWS Security Hub** — Security Hub **tổng hợp findings** và kiểm tra posture, không triển khai/ép buộc WAF rules hay security group policies.
- **D. Amazon Detective** — Detective dùng để điều tra sự cố bảo mật, không quản lý firewall rules.

#### 3. Tài liệu liên quan
- [Network Security – WAF, Shield, Firewall Manager](../../AWS_Services/Security/Network_Security_WAF_Shield_Firewall.md)
- [Multi-Account Governance & Control Tower](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)

---

## Bảng đáp án (Answer Key)

| Câu | Đáp án | Domain | Task | Dạng |
|---|---|---|---|---|
| 1 | C | Domain 3 | 3.1 | Single |
| 2 | A | Domain 1 | 1.3 | Single |
| 3 | A | Domain 1 | 1.2 | Single |
| 4 | B, C | Domain 1 | 1.3 | Chọn 2 |
| 5 | D | Domain 3 | 3.8 | Single |
| 6 | A, D, F | Domain 2 | 2.1 | Chọn 3 |
| 7 | C, E | Domain 2 | 2.2 | Chọn 2 |
| 8 | C, D | Domain 3 | 3.3 | Chọn 2 |
| 9 | D | Domain 3 | 3.3 | Single |
| 10 | B | Domain 4 | 4.3 | Single |
| 11 | B | Domain 4 | 4.2 | Single |
| 12 | B | Domain 2 | 2.1 | Single |
| 13 | A | Domain 4 | 4.1 | Single |
| 14 | A | Domain 2 | 2.3 | Single |
| 15 | D | Domain 3 | 3.6 | Single |
| 16 | B | Domain 1 | 1.1 | Single |
| 17 | A, B | Domain 3 | 3.4 | Chọn 2 |
| 18 | C | Domain 2 | 2.1 | Single |
| 19 | A | Domain 1 | 1.4 | Single |
| 20 | D | Domain 3 | 3.6 | Single |
| 21 | D | Domain 1 | 1.4 | Single |
| 22 | D | Domain 3 | 3.2 | Single |
| 23 | D, E | Domain 2 | 2.3 | Chọn 2 |
| 24 | B | Domain 3 | 3.7 | Single |
| 25 | D | Domain 3 | 3.5 | Single |
| 26 | C | Domain 3 | 3.8 | Single |
| 27 | A, C | Domain 3 | 3.2 | Chọn 2 |
| 28 | C | Domain 2 | 2.2 | Single |
| 29 | A | Domain 3 | 3.3 | Single |
| 30 | C | Domain 1 | 1.3 | Single |
| 31 | C | Domain 3 | 3.5 | Single |
| 32 | A, D | Domain 1 | 1.1 | Chọn 2 |
| 33 | A | Domain 3 | 3.6 | Single |
| 34 | C | Domain 1 | 1.1 | Single |
| 35 | C | Domain 3 | 3.4 | Single |
| 36 | D | Domain 2 | 2.4 | Single |
| 37 | A | Domain 3 | 3.5 | Single |
| 38 | A | Domain 4 | 4.2 | Single |
| 39 | B, E | Domain 1 | 1.2 | Chọn 2 |
| 40 | B | Domain 4 | 4.3 | Single |
| 41 | B | Domain 1 | 1.4 | Single |
| 42 | C | Domain 1 | 1.2 | Single |
| 43 | D | Domain 3 | 3.8 | Single |
| 44 | D | Domain 1 | 1.4 | Single |
| 45 | C | Domain 4 | 4.1 | Single |
| 46 | D | Domain 2 | 2.4 | Single |
| 47 | B | Domain 2 | 2.3 | Single |
| 48 | D | Domain 1 | 1.2 | Single |
| 49 | A | Domain 3 | 3.2 | Single |
| 50 | D | Domain 4 | 4.1 | Single |
| 51 | B | Domain 2 | 2.2 | Single |
| 52 | C | Domain 1 | 1.4 | Single |
| 53 | B | Domain 3 | 3.7 | Single |
| 54 | C | Domain 3 | 3.4 | Single |
| 55 | A, E | Domain 4 | 4.2 | Chọn 2 |
| 56 | C | Domain 3 | 3.1 | Single |
| 57 | B | Domain 2 | 2.2 | Single |
| 58 | A | Domain 2 | 2.3 | Single |
| 59 | A | Domain 1 | 1.3 | Single |
| 60 | B, D | Domain 2 | 2.4 | Chọn 2 |
| 61 | B | Domain 2 | 2.2 | Single |
| 62 | B, D | Domain 2 | 2.1 | Chọn 2 |
| 63 | B | Domain 2 | 2.4 | Single |
| 64 | A | Domain 2 | 2.3 | Single |
| 65 | A | Domain 2 | 2.4 | Single |
