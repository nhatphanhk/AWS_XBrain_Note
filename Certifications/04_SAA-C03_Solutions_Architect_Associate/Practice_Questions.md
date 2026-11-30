# AWS Certified Solutions Architect – Associate (SAA-C03) — Hướng Dẫn Luyện Đề

> **Vì sao file này khác CLF-C02?** Với CLF-C02, repo chưa có đề luyện nên [Practice_Questions của CLF](../01_CLF-C02_Cloud_Practitioner/Practice_Questions.md) là bộ 65 câu tự biên soạn. SAA-C03 thì repo **đã có sẵn 1,129 câu** (18 bộ đề Dojo / Cloud Mentor / Udemy, đã chuẩn hóa tiếng Việt + giải thích đúng/sai) trong [`Practices_Test/`](../../Practices_Test/README.md). Viết thêm 65 câu sẽ trùng lặp, nên file này là **hướng dẫn luyện**: danh mục bộ đề, lịch luyện, ánh xạ **task statement → câu đại diện** và phương pháp chấm/ôn câu sai.
> **Định dạng đề thật (exam guide SAA-C03 v1.1):** 65 câu (50 tính điểm + 15 không tính điểm), multiple choice + multiple response, thang 100–1,000, đậu **720**, chấm **compensatory**; thời gian **130 phút** (trang chứng chỉ). Xem [README.md](./README.md).

---

## 1. Danh Mục 18 Bộ Đề

Số câu và nhãn domain được đếm trực tiếp từ các file (30/11/2026). Nhãn domain là nhãn **của nguồn đề**, có thể lệch so với cách phân loại của bạn.

| # | Bộ đề | Nguồn | Số câu | D1 Secure | D2 Resilient | D3 High-Perf | D4 Cost | Ghi chú |
|:-:|---|---|:-:|:-:|:-:|:-:|:-:|---|
| 1 | [Dojo Set 1](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Tutorials Dojo | **65** | 22 | 19 | 21 | 3 | — |
| 2 | [Dojo Set 2](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Tutorials Dojo | **65** | 21 | 18 | 15 | 11 | — |
| 3 | [Dojo Set 3](../../Practices_Test/Dojo/03_Review_Mode_Set_3.md) | Tutorials Dojo | **65** | 17 | 18 | 21 | 9 | — |
| 4 | [Dojo Set 4](../../Practices_Test/Dojo/04_Review_Mode_Set_4.md) | Tutorials Dojo | **65** | 18 | 17 | 22 | 8 | — |
| 5 | [Dojo Set 5](../../Practices_Test/Dojo/05_Review_Mode_Set_5.md) | Tutorials Dojo | **65** | 23 | 12 | 26 | 4 | — |
| 6 | [Dojo Set 6](../../Practices_Test/Dojo/06_Review_Mode_Set_6.md) | Tutorials Dojo | **65** | 15 | 22 | 23 | 5 | — |
| 7 | [Dojo Set 8 (Bonus)](../../Practices_Test/Dojo/08_Bonus_Review_Mode_Set_8.md) | Tutorials Dojo | **24** | 0 | 0 | 0 | 0 | 24 (chưa gắn domain) |
| 8 | [Cloud Mentor PT1](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Cloud Mentor | **65** | 21 | 14 | 18 | 12 | — |
| 9 | [Cloud Mentor PT2](../../Practices_Test/Cloud_Mentor/saa/pt_2.md) | Cloud Mentor | **65** | 21 | 18 | 13 | 13 | — |
| 10 | [Cloud Mentor PT3](../../Practices_Test/Cloud_Mentor/saa/pt_3.md) | Cloud Mentor | **65** | 27 | 16 | 13 | 9 | — |
| 11 | [Cloud Mentor PT4](../../Practices_Test/Cloud_Mentor/saa/pt_4.md) | Cloud Mentor | **65** | 23 | 21 | 6 | 15 | — |
| 12 | [Cloud Mentor PT5](../../Practices_Test/Cloud_Mentor/saa/pt_5.md) | Cloud Mentor | **65** | 23 | 23 | 9 | 10 | — |
| 13 | [Cloud Mentor PT6](../../Practices_Test/Cloud_Mentor/saa/pt_6.md) | Cloud Mentor | **65** | 25 | 18 | 12 | 10 | — |
| 14 | [Udemy PT1](../../Practices_Test/Udemy/udemy_pt1.md) | Udemy (Stephane Maarek) | **65** | 17 | 13 | 24 | 11 | — |
| 15 | [Udemy PT2](../../Practices_Test/Udemy/udemy_pt2.md) | Udemy (Stephane Maarek) | **65** | 27 | 12 | 16 | 10 | — |
| 16 | [Udemy PT3](../../Practices_Test/Udemy/udemy_pt3.md) | Udemy (Stephane Maarek) | **65** | 19 | 13 | 25 | 8 | — |
| 17 | [Udemy PT4](../../Practices_Test/Udemy/udemy_pt4.md) | Udemy (Stephane Maarek) | **65** | 18 | 16 | 21 | 10 | — |
| 18 | [Udemy PT6](../../Practices_Test/Udemy/udemy_pt6.md) | Udemy (Stephane Maarek) | **65** | 19 | 19 | 13 | 14 | — |
| | **Tổng** | | **1,129** | **356** (32%) | **289** (26%) | **298** (26%) | **162** (14%) | 24 câu chưa gắn domain |

> 📊 So với trọng số đề thật (30 / 26 / 24 / 20%), kho đề **dư D3** và **thiếu D4** (14% so với 20%). Khi ôn D4, ưu tiên các câu D4 của Cloud Mentor và Udemy (tỷ lệ D4 cao hơn Dojo) và bổ sung bằng bảng D4 trong [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md).
> Định dạng file: **Dojo** = `## Câu N` + đáp án đánh dấu `[x]`; **Cloud Mentor / Udemy** = `### Question NN: <tiêu đề>` + đáp án trong khối `<details>` (bấm để mở). Hai nguồn sau có sẵn bảng kết quả theo domain ở đầu file — đó là kết quả của người soạn, **không phải** của bạn.

---

## 2. Lịch Luyện Đề Khuyến Nghị (khớp lộ trình 6 tuần trong README)

| Tuần | Bộ đề | Chế độ | Mục tiêu |
|:-:|---|---|---|
| 1 | Dojo Set 1 | Review mode, không bấm giờ, đọc kỹ giải thích từng phương án | Biết điểm xuất phát; ghi lại domain yếu |
| 2 | Dojo Set 2, Set 3 | Theo cụm 20–25 câu, bấm ~2 phút/câu | ≥ 65% |
| 3 | Dojo Set 4, Set 5 | Theo cụm, ôn câu sai ngay sau mỗi cụm | ≥ 70% |
| 4 | Dojo Set 6 + Bonus Set 8; Cloud Mentor PT1–PT2 | **Full 65 câu / 130 phút** từ PT1 | ≥ 72% (ngưỡng ~720) |
| 5 | Cloud Mentor PT3–PT6 | Full exam, bấm giờ | ≥ 75% ổn định |
| 6 | Udemy PT1, PT2, PT3, PT4, PT6 | Full exam, bấm giờ; 2 ngày cuối chỉ làm lại câu sai | ≥ 80% ở ít nhất 3 bộ liên tiếp |

> 💡 Đề Dojo có lời giải dài kèm tài liệu AWS → hợp để **học**; Cloud Mentor/Udemy hợp để **thi thử** bấm giờ. Đừng làm lại cùng một bộ trong vòng 1 tuần — điểm sẽ bị "thuộc đáp án" làm sai lệch.

---

## 3. Ánh Xạ Task Statement → Câu Đại Diện

Mỗi task chọn ~6 câu trải đều 3 nguồn, tìm bằng cách grep tên dịch vụ/khái niệm của task trong 18 file đề và đối chiếu đáp án. Làm câu trước, rồi mới đọc cột 🔑.

### Domain 1: Design Secure Architectures (30%)

#### Task 1.1 — Design secure access to AWS resources

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Cloud Mentor PT1 – Câu 37](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Cấm dùng một số dịch vụ trong toàn bộ account của OU production | SCP gắn vào OU |
| [Cloud Mentor PT4 – Câu 45](../../Practices_Test/Cloud_Mentor/saa/pt_4.md) | Vendor bên ngoài cần truy cập tài nguyên trong account công ty | IAM role ủy quyền cross-account (trust vendor) |
| [Udemy PT1 – Câu 3](../../Practices_Test/Udemy/udemy_pt1.md) | Nhân viên dùng AD on-prem để đăng nhập nhiều AWS account | AD Connector + IAM Identity Center + permission sets |
| [Udemy PT1 – Câu 9](../../Practices_Test/Udemy/udemy_pt1.md) | Cho dev tạo role nhưng không vượt quá mức quyền cho phép | Permissions boundary |
| [Udemy PT1 – Câu 63](../../Practices_Test/Udemy/udemy_pt1.md) | Best practice bảo vệ root user (chọn 2) | Mật khẩu mạnh + MFA cho root |
| [Dojo Set 2 – Câu 16](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Tạo account mới hàng loạt theo cấu hình đã duyệt của security team | Control Tower landing zone + guardrails |

#### Task 1.2 — Design secure workloads and applications

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 16](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | ALB public bị tấn công kiểu SQL injection | AWS WAF managed rules (+ Firewall Manager) |
| [Dojo Set 1 – Câu 43](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Phát hiện và giảm thiểu DDoS cho ứng dụng sau ELB | Shield Advanced |
| [Udemy PT1 – Câu 60](../../Practices_Test/Udemy/udemy_pt1.md) | Bảo vệ ALB khỏi khai thác Layer 7 | AWS WAF trên ALB |
| [Udemy PT2 – Câu 54](../../Practices_Test/Udemy/udemy_pt2.md) | Kiến trúc 2 tầng: chỉ web tier được vào DB | Security group tham chiếu security group |
| [Cloud Mentor PT1 – Câu 3](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Credential RDS phải tự động xoay vòng định kỳ | Secrets Manager + automatic rotation |
| [Cloud Mentor PT1 – Câu 32](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Tìm dữ liệu PII trong nhiều S3 bucket | Amazon Macie |

#### Task 1.3 — Determine appropriate data security controls

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 64](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Mã hóa at rest, tích hợp dịch vụ AWS nhưng toàn quyền kiểm soát key trong HSM | KMS custom key store trên CloudHSM |
| [Dojo Set 2 – Câu 45](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Bắt buộc upload object có mã hóa SSE-S3 | Header `x-amz-server-side-encryption` trong bucket policy |
| [Udemy PT1 – Câu 38](../../Practices_Test/Udemy/udemy_pt1.md) | Đặc điểm retention của S3 Object Lock (chọn 2) | Object Lock theo từng version, Retain Until Date |
| [Udemy PT2 – Câu 26](../../Practices_Test/Udemy/udemy_pt2.md) | Chia sẻ snapshot RDS mã hóa sang account khác | Snapshot mã hóa bằng customer managed key + share key |
| [Cloud Mentor PT1 – Câu 58](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Backup phải bất biến, không ai xóa được | AWS Backup Vault Lock – compliance mode |
| [Cloud Mentor PT2 – Câu 31](../../Practices_Test/Cloud_Mentor/saa/pt_2.md) | Mã hóa dữ liệu đa Region, kiểm soát truy cập key bằng tag | KMS multi-Region keys + ABAC |

### Domain 2: Design Resilient Architectures (26%)

#### Task 2.1 — Design scalable and loosely coupled architectures

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 5 – Câu 61](../../Practices_Test/Dojo/05_Review_Mode_Set_5.md) | Worker SQS trên Spot xử lý trùng message | Visibility timeout |
| [Dojo Set 3 – Câu 58](../../Practices_Test/Dojo/03_Review_Mode_Set_3.md) | Ứng dụng ECS Fargate + Aurora chịu tải đọc lớn | Aurora reader endpoint |
| [Udemy PT1 – Câu 18](../../Practices_Test/Udemy/udemy_pt1.md) | Form submission phải giữ thứ tự, không trùng | SQS FIFO |
| [Udemy PT2 – Câu 55](../../Practices_Test/Udemy/udemy_pt2.md) | Dữ liệu vị trí từ thiết bị đến dồn dập không đoán trước | SQS làm buffer, backend poll |
| [Cloud Mentor PT1 – Câu 50](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Lambda async thất bại lặp lại với một số record | Dead-letter queue (SQS) |
| [Cloud Mentor PT1 – Câu 36](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Microservice container cần storage bền vững dùng chung | ECS Fargate + EFS volume |

#### Task 2.2 — Design highly available and/or fault-tolerant architectures

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 1](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | RDS cần replication đồng bộ sang instance khác | RDS Multi-AZ |
| [Dojo Set 1 – Câu 29](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | DB quan hệ chịu được sự cố cả Region với RPO/RTO thấp | Aurora Global Database |
| [Udemy PT2 – Câu 52](../../Practices_Test/Udemy/udemy_pt2.md) | DR active-passive giữa 2 Region, tự chuyển khi lỗi | Route 53 failover record + health check |
| [Udemy PT2 – Câu 37](../../Practices_Test/Udemy/udemy_pt2.md) | Mất 1 AZ vẫn phải giữ 100% capacity | Phân bổ EC2 đủ capacity trên nhiều AZ + RDS Multi-AZ |
| [Cloud Mentor PT1 – Câu 24](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | DR multi-Region với RPO dưới 1 giây | Aurora global database + AMI + CloudFormation ở Region DR |
| [Cloud Mentor PT5 – Câu 5](../../Practices_Test/Cloud_Mentor/saa/pt_5.md) | Aurora bị quá tải kết nối / cần failover nhanh | RDS Proxy |

> ⚠️ Kho đề có **rất ít** câu về pilot light / warm standby (chỉ 1 câu nhắc tới, vd [Dojo Set 2 – Câu 64](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md)). Ôn bổ sung bằng [08_MIGRATION_DR](../../KEYWORD_QUICK_SELECT/08_MIGRATION_DR.md) và TRAP 27 trong [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md).

### Domain 3: Design High-Performing Architectures (24%)

#### Task 3.1 — Determine high-performing and/or scalable storage solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 3 – Câu 1](../../Practices_Test/Dojo/03_Review_Mode_Set_3.md) | File share SMB on-prem, chỉ truy cập dữ liệu gần đây, phần còn lại lên cloud | Storage Gateway |
| [Dojo Set 1 – Câu 55](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Ứng dụng IIS Windows dùng file share | FSx for Windows File Server |
| [Udemy PT1 – Câu 39](../../Practices_Test/Udemy/udemy_pt1.md) | Loại EBS HDD (chọn 2) | st1 và sc1 |
| [Udemy PT1 – Câu 40](../../Practices_Test/Udemy/udemy_pt1.md) | Workload EDA/HPC cần file system cực nhanh | FSx for Lustre |
| [Udemy PT1 – Câu 26](../../Practices_Test/Udemy/udemy_pt1.md) | Storage tạm thời hiệu năng cao nhất, mất dữ liệu chấp nhận được | EC2 Instance Store |
| [Cloud Mentor PT2 – Câu 51](../../Practices_Test/Cloud_Mentor/saa/pt_2.md) | Workload đọc tuần tự throughput cao giá hợp lý | EBS st1 |

#### Task 3.2 — Design high-performing and elastic compute solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 4](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Ứng dụng chậm mỗi sáng vì tải tăng giờ làm việc | Scheduled scaling |
| [Dojo Set 2 – Câu 55](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Di chuyển container on-prem, cần chuẩn mở, không phụ thuộc cloud | Amazon EKS |
| [Udemy PT1 – Câu 54](../../Practices_Test/Udemy/udemy_pt1.md) | Giữ CPU trung bình của ASG ở 50% | Target tracking policy |
| [Udemy PT1 – Câu 7](../../Practices_Test/Udemy/udemy_pt1.md) | HPC cần độ trễ mạng giữa node thấp nhất | Cluster placement group |
| [Cloud Mentor PT1 – Câu 30](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Traffic tăng đột ngột không đoán trước | Step scaling policy + CloudWatch alarm |
| [Cloud Mentor PT3 – Câu 44](../../Practices_Test/Cloud_Mentor/saa/pt_3.md) | Tải cao điểm biết trước theo chu kỳ | Recurring scheduled action |

#### Task 3.3 — Determine high-performing database solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 47](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Aurora read replica quá tải khi số người dùng tăng | Aurora Auto Scaling cho replicas |
| [Dojo Set 1 – Câu 37](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | ECS dùng DynamoDB nhiều, cần cải thiện hiệu năng DB | Partition key high-cardinality |
| [Udemy PT2 – Câu 32](../../Practices_Test/Udemy/udemy_pt2.md) | RPO < 1 phút + đọc độ trễ thấp toàn cầu | Aurora Global Database |
| [Udemy PT1 – Câu 61](../../Practices_Test/Udemy/udemy_pt1.md) | Migrate SQL Server sang Aurora PostgreSQL (chọn 2) | SCT + DMS, Babelfish |
| [Cloud Mentor PT1 – Câu 48](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Tăng tốc đọc DB bằng cache in-memory | ElastiCache (Redis OSS) write-through |
| [Cloud Mentor PT1 – Câu 29](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Báo cáo nặng làm chậm RDS PostgreSQL | Read replica |

#### Task 3.4 — Determine high-performing and/or scalable network architectures

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 4 – Câu 18](../../Practices_Test/Dojo/04_Review_Mode_Set_4.md) | Hàng trăm VPC + VPN trên 5 Region cần kết nối đơn giản | Transit Gateway mỗi Region + TGW peering |
| [Dojo Set 2 – Câu 54](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Client on-prem cần whitelist IP cố định của API sau ELB | NLB + Elastic IP |
| [Udemy PT1 – Câu 58](../../Practices_Test/Udemy/udemy_pt1.md) | Game toàn cầu cần tối ưu traffic và failover nhanh | Global Accelerator |
| [Udemy PT1 – Câu 42](../../Practices_Test/Udemy/udemy_pt1.md) | Kết nối hybrid băng thông cao và phải mã hóa | Direct Connect + VPN |
| [Cloud Mentor PT1 – Câu 60](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Nhiều VPC + Direct Connect cần scale kết nối | Transit Gateway + Direct Connect gateway + transit VIF |
| [Cloud Mentor PT1 – Câu 40](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Ứng dụng TCP/UDP toàn cầu, tránh DNS cache | Global Accelerator listeners + endpoint groups |

#### Task 3.5 — Determine high-performing data ingestion and transformation solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 2](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Truy vấn dữ liệu từ nhiều account trong data lake trung tâm | Lake Formation |
| [Dojo Set 1 – Câu 36](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | File .csv đổ vào S3 hằng giờ cần chuyển sang định dạng hiệu quả | Glue ETL → Parquet + EventBridge trigger |
| [Dojo Set 3 – Câu 6](../../Practices_Test/Dojo/03_Review_Mode_Set_3.md) | Thu thập GB/giây dữ liệu từ web & social media | Kinesis Data Streams |
| [Udemy PT2 – Câu 27](../../Practices_Test/Udemy/udemy_pt2.md) | Dữ liệu quảng cáo trên S3 cần query ad hoc serverless | Glue crawler + Athena |
| [Udemy PT2 – Câu 31](../../Practices_Test/Udemy/udemy_pt2.md) | Chuyển dữ liệu NFS on-prem lên S3 tự động, nhanh | DataSync qua Direct Connect |
| [Cloud Mentor PT1 – Câu 43](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Nhiều consumer Kinesis tranh nhau throughput | Enhanced fan-out |

### Domain 4: Design Cost-Optimized Architectures (20%)

#### Task 4.1 — Design cost-optimized storage solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 2 – Câu 34](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Thay tape backup on-prem bằng cloud rẻ nhất | Storage Gateway → Glacier Deep Archive |
| [Dojo Set 2 – Câu 52](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Import ~250 TB video lưu trữ từ thiết bị on-prem | AWS Data Transfer Terminal |
| [Udemy PT1 – Câu 28](../../Practices_Test/Udemy/udemy_pt1.md) | Truy cập không thường xuyên nhưng cần lấy ngay (ms) | S3 Standard-IA |
| [Udemy PT1 – Câu 41](../../Practices_Test/Udemy/udemy_pt1.md) | Lifecycle transition nào KHÔNG hợp lệ (chọn 2) | Không transition ngược tầng |
| [Cloud Mentor PT1 – Câu 20](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Pattern truy cập thay đổi liên tục, muốn tự tối ưu | S3 Intelligent-Tiering |
| [Cloud Mentor PT1 – Câu 46](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Sau 30 ngày ít truy cập nhưng vẫn cần ms | Lifecycle → Glacier Instant Retrieval |

#### Task 4.2 — Design cost-optimized compute solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 3 – Câu 41](../../Practices_Test/Dojo/03_Review_Mode_Set_3.md) | Batch không ưu tiên, bị gián đoạn cũng được | Spot Instances |
| [Udemy PT1 – Câu 62](../../Practices_Test/Udemy/udemy_pt1.md) | Workflow batch chịu lỗi, muốn tối thiểu chi phí | EC2 Spot |
| [Udemy PT1 – Câu 16](../../Practices_Test/Udemy/udemy_pt1.md) | So sánh cách tính phí ECS on EC2 vs Fargate | EC2 launch type trả theo EC2/EBS; Fargate theo vCPU/memory |
| [Udemy PT2 – Câu 63](../../Practices_Test/Udemy/udemy_pt2.md) | Tải nền ổn định + đột biến | RI cho baseline + On-Demand/Spot cho phần tăng |
| [Cloud Mentor PT3 – Câu 5](../../Practices_Test/Cloud_Mentor/saa/pt_3.md) | Giảm chi phí cho Lambda, Fargate, EC2 và SageMaker (chọn 2) | Compute Savings Plan + SageMaker Savings Plan |
| [Cloud Mentor PT1 – Câu 16](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Tắt EC2 non-production ngoài giờ | Instance Scheduler on AWS |

#### Task 4.3 — Design cost-optimized database solutions

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 4 – Câu 14](../../Practices_Test/Dojo/04_Review_Mode_Set_4.md) | RDS lớn chỉ dùng test 2 lần/tuần | Snapshot → terminate → restore khi cần |
| [Dojo Set 2 – Câu 56](../../Practices_Test/Dojo/02_Review_Mode_Set_2.md) | Lambda serverless mở quá nhiều kết nối tới RDS | RDS Proxy |
| [Udemy PT2 – Câu 8](../../Practices_Test/Udemy/udemy_pt2.md) | Chi phí data transfer của read replica | Cross-Region có phí, cùng Region không |
| [Udemy PT6 – Câu 36](../../Practices_Test/Udemy/udemy_pt6.md) | Dữ liệu Redshift cũ ít truy cập (chọn 2) | Đưa ra S3 Standard-IA + query bằng Athena |
| [Cloud Mentor PT1 – Câu 45](../../Practices_Test/Cloud_Mentor/saa/pt_1.md) | Analytics ban ngày + job đêm, tải không đều | Redshift Serverless |
| [Cloud Mentor PT3 – Câu 39](../../Practices_Test/Cloud_Mentor/saa/pt_3.md) | DB cho môi trường dev dùng thất thường | Aurora Serverless (+ Service Catalog) |

#### Task 4.4 — Design cost-optimized network architectures

| Câu | Tình huống | 🔑 Khái niệm then chốt (đọc sau khi làm) |
|---|---|---|
| [Dojo Set 1 – Câu 5](../../Practices_Test/Dojo/01_Review_Mode_Set_1.md) | Nhiều AZ nhưng chỉ 1 NAT Gateway | NAT Gateway mỗi AZ + route table cùng AZ |
| [Udemy PT6 – Câu 29](../../Practices_Test/Udemy/udemy_pt6.md) | Thiết kế NAT HA cho private subnet ở 2 AZ | 2 NAT Gateway, mỗi AZ một cái |
| [Dojo Set 3 – Câu 47](../../Practices_Test/Dojo/03_Review_Mode_Set_3.md) | EC2 phải chuyển vào private subnet nhưng vẫn dùng S3 | S3 gateway endpoint |
| [Udemy PT3 – Câu 25](../../Practices_Test/Udemy/udemy_pt3.md) | Chỉ cho EC2 private truy cập S3 qua đường riêng | Gateway endpoint + endpoint policy + route table |
| [Cloud Mentor PT2 – Câu 9](../../Practices_Test/Cloud_Mentor/saa/pt_2.md) | Workload IPv6 dùng NAT gateway tốn phí | Egress-only internet gateway, bỏ NAT |
| [Cloud Mentor PT4 – Câu 25](../../Practices_Test/Cloud_Mentor/saa/pt_4.md) | Kết nối VPC giữa 2 account rẻ và đơn giản | VPC peering |

> Một số câu NAT Gateway nguồn gắn nhãn D2 (Resilient) — chúng vẫn kiểm tra kỹ năng "NAT gateway topology" của task 4.4.

---

## 4. Phương Pháp Chấm & Ôn Câu Sai

### 4.1 Chấm điểm
- **Quy đổi gần đúng:** điểm % × 10 ≈ scaled score. Đề thật dùng scaled scoring và có 15 câu không tính điểm nên chỉ là ước lượng; lấy **72%** làm ngưỡng tối thiểu, **≥ 80%** mới coi là sẵn sàng.
- **Theo domain:** đếm đúng/sai theo nhãn domain của từng câu. Domain nào < 70% → quay lại các task tương ứng trong [README.md](./README.md#3-task-statements-chi-tiết--tài-liệu-trong-repo).

### 4.2 Sổ câu sai (mẫu)

| Bộ đề – Câu | Task | Vì sao sai (đọc sót ràng buộc / nhầm dịch vụ / thiếu kiến thức) | Phản xạ đúng | Ôn lại ở |
|---|---|---|---|---|
| Dojo Set 1 – Câu 1 | 2.2 | Nhầm Read Replica là sync | Sync HA = **Multi-AZ** | [RDS_Aurora_Databases](../../AWS_Services/RDS_Aurora_Databases.md) |

### 4.3 Quy trình ôn 4 bước
1. **Phân loại lỗi**: (a) đọc sót ràng buộc (*cost-effective*, *least overhead*…), (b) nhầm 2 dịch vụ gần nhau, (c) chưa biết kiến thức.
2. Lỗi (a) → luyện bảng "Quy tắc chọn nhanh theo ràng buộc" cuối [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md).
3. Lỗi (b) → tra cặp dễ nhầm trong [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md) và [EXAM_VOCABULARY_INDEX.md](../../Practices_Test/EXAM_VOCABULARY_INDEX.md).
4. Lỗi (c) → đọc file chuyên đề trong README mục 3, rồi làm lại câu sau **≥ 3 ngày**.

---

## 5. Liên Kết

- 🗺️ Exam Guide Map: [README.md](./README.md) · ⚡ Phản xạ: [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md)
- 📚 Kho đề: [Practices_Test/README.md](../../Practices_Test/README.md) · [Dojo/README.md](../../Practices_Test/Dojo/README.md)
- 📖 Từ vựng: [EXAM_VOCABULARY.md](../../EXAM_VOCABULARY.md) · [EXAM_VOCABULARY_INDEX.md](../../Practices_Test/EXAM_VOCABULARY_INDEX.md)
- 🎓 Hub chứng chỉ: [../README.md](../README.md)
