# Tài Liệu Học Tập Chuyên Sâu: Khắc Phục Thảm Họa (Disaster Recovery) & Di Chuyển Lên Đám Mây (Cloud Migration)

> **Tài liệu chuẩn hóa kiến trúc đám mây**: Hướng dẫn toàn diện theo tiêu chuẩn Senior AWS Solutions Architect & Cloud DevOps Engineer (cập nhật mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt (Bảo lưu toàn bộ thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Các dịch vụ liên quan**: AWS Elastic Disaster Recovery (AWS DRS), AWS Database Migration Service (AWS DMS), AWS Application Migration Service (AWS MGN), AWS Backup, AWS DataSync, AWS Snow Family.

---

## 1. Tổng Quan Dịch Vụ (Service Overview)

### Dịch vụ gì?
Khắc phục thảm họa (**Disaster Recovery - DR**) và di chuyển hạ tầng lên đám mây (**Cloud Migration**) là các bài toán kiến trúc sống còn đối với sự tồn vong và tính liên tục trong hoạt động kinh doanh (Business Continuity) của doanh nghiệp. AWS cung cấp bộ giải pháp toàn diện:
1. **AWS Elastic Disaster Recovery (AWS DRS)**: Dịch vụ khắc phục thảm họa thế hệ mới, liên tục sao chép dữ liệu ở cấp độ khối ổ đĩa (Block-level replication) từ các máy chủ vật lý, máy ảo On-Premises (VMware, Hyper-V) hoặc từ các AWS Region khác sang một vùng lưu trữ chi phí thấp (Staging Area) trên AWS, cho phép phục hồi hệ thống nhanh chóng trong vài phút khi có sự cố.
2. **AWS Database Migration Service (AWS DMS)**: Dịch vụ di chuyển cơ sở dữ liệu lên AWS nhanh chóng và an toàn, hỗ trợ cả di chuyển đồng nhất (Homogeneous) và không đồng nhất (Heterogeneous kết hợp với **AWS Schema Conversion Tool - SCT**), duy trì cơ chế sao chép dữ liệu thay đổi liên tục (**Change Data Capture - CDC**) giúp quá trình chuyển đổi không gây gián đoạn hoạt động (Near-zero downtime).
3. **AWS Application Migration Service (AWS MGN)**: Dịch vụ di chuyển máy chủ chuyên dụng (Lift-and-Shift Migration) tự động chuyển đổi các máy chủ vật lý và máy ảo on-premises thành các máy chủ EC2 nguyên bản trên AWS.
4. **AWS Backup**: Dịch vụ quản trị và tự động hóa sao lưu dữ liệu tập trung dựa trên chính sách (Policy-based backup) cho toàn bộ hệ sinh thái AWS (EBS, RDS, Aurora, DynamoDB, EFS, S3, EC2) với tính năng bảo vệ chống mã độc tống tiền **AWS Backup Vault Lock**.
5. **AWS Snow Family & AWS DataSync**: Bộ giải pháp di chuyển khối lượng dữ liệu khổng lồ (Terabytes đến Petabytes) từ trung tâm dữ liệu lên AWS an toàn và bảo mật.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts, Security & Day-2 Operations)

### 1. Hai Chỉ Số Sống Còn Của Disaster Recovery: RPO & RTO

```mermaid
flowchart LR
    subgraph DR_Metrics[Hai Chỉ Số Đo Lường Khắc Phục Thảm Họa]
        direction TB
        RPO["RPO (Recovery Point Objective)\nMục tiêu điểm phục hồi\n'Doanh nghiệp chấp nhận mất bao nhiêu dữ liệu?'\nĐo bằng: Thời gian dữ liệu bị mất (Giây / Phút / Giờ)"]
        RTO["RTO (Recovery Time Objective)\nMục tiêu thời gian phục hồi\n'Hệ thống ngừng hoạt động (Downtime) trong bao lâu?'\nĐo bằng: Thời gian khôi phục dịch vụ (Phút / Giờ / Ngày)"]
    end
```

---

### 2. 4 Chiến Lược Khắc Phục Thảm Họa Kinh Điển Trên AWS

```mermaid
flowchart TD
    subgraph Strategies[4 Chiến Lược Disaster Recovery Trên AWS]
        direction TB
        S1["1. Backup & Restore\nChi phí: Rẻ nhất ($)\nRPO: Vài giờ | RTO: 24 giờ+"]
        S2["2. Pilot Light\nChi phí: Thấp ($$)\nRPO: Vài phút | RTO: 10 - 30 phút"]
        S3["3. Warm Standby\nChi phí: Trung bình ($$$)\nRPO: Gần bằng 0 | RTO: Vài phút"]
        S4["4. Multi-Site Active-Active\nChi phí: Đắt nhất ($$$$)\nRPO: Bằng 0 (Real-time) | RTO: Bằng 0 (Tức thì)"]
    end
```

| Chiến lược DR | Cơ chế hoạt động của dữ liệu | Trạng thái máy chủ tính toán (Compute) | RPO | RTO | Mức chi phí đánh đổi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Backup & Restore** | Định kỳ sao lưu dữ liệu (Snapshot, S3 backup) và gửi sang Region dự phòng. | **Hoàn toàn KHÔNG CHẠY máy chủ nào**. Khi có thảm họa mới dùng script tạo máy mới. | **Cao nhất** (Vài giờ đến 24 giờ). | **Cao nhất** (Nhiều giờ để tải dữ liệu và dựng lại hạ tầng). | **Rẻ nhất ($)** (Chỉ tốn tiền lưu trữ dữ liệu sao lưu). |
| **Pilot Light** | Dữ liệu cốt lõi (Database) được **sao chép liên tục theo thời gian thực** sang Region phụ. | Máy chủ ứng dụng (Web/App) **TẮT HOÀN TOÀN** (chỉ lưu sẵn Golden AMI hoặc template IaC). | **Thấp** (Vài giây đến vài phút). | **Trung bình** (10 - 30 phút để Auto Scaling khởi chạy máy ảo lên). | **Thấp ($$)** (Chỉ tốn tiền nuôi 1 máy chủ DB nhỏ hoặc Standby). |
| **Warm Standby** | Dữ liệu được đồng bộ hóa liên tục thời gian thực sang Region phụ. | Chạy sẵn một phiên bản hệ thống thu nhỏ (**Scaled-down minimal version**) phục vụ tải nhỏ. | **Rất thấp** (Gần bằng 0). | **Rất nhanh** (Vài phút: chỉ cần scale-out cụm máy ảo và đổi Route 53 DNS). | **Trung bình ($$$)** (Nuôi cả cụm server nhỏ chạy 24/7). |
| **Multi-Site Active-Active** | Dữ liệu đồng bộ 2 chiều thời gian thực (Aurora Global, DynamoDB Global Tables). | Hệ thống chạy ở **quy mô sản xuất đầy đủ (Full production scale)** đồng thời ở cả 2 Region. | **Bằng 0** (Zero data loss). | **Tức thì (Zero downtime)**: Route 53 tự động chuyển hướng traffic ngay lập tức. | **Đắt nhất ($$$$)** (Gấp đôi chi phí hạ tầng). |

---

### 3. AWS Elastic Disaster Recovery (AWS DRS)

```mermaid
flowchart LR
    subgraph OnPrem[Hạ Tầng Nguồn: On-Prem / Cloud]
        Agent[AWS Replication Agent]
        Disk[(Ổ đĩa máy chủ nguồn)]
        Disk --> Agent
    end

    subgraph AWSStaging[AWS Region Đích - Staging Area Subnet]
        StagingServer[Replication Server: t3.small]
        LowCostEBS[(Low-cost EBS Volumes: gp3/st1)]
        Agent -.->|TCP 1500 Encrypted| StagingServer
        StagingServer --> LowCostEBS
    end

    subgraph AWSRecovery[Khi Có Thảm Họa: Recovery Instance]
        EC2Recovery[Máy Chủ EC2 Production: m5.xlarge]
        LowCostEBS -.->|Tự động chuyển đổi trong vài phút| EC2Recovery
    end
```

- **Nguyên lý hoạt động**: Cài đặt **AWS Replication Agent** lên các máy chủ nguồn. Agent liên tục bắt các khối thay đổi (Block-level delta) nén và mã hóa gửi qua cổng **TCP 1500** về một máy chủ sao chép siêu nhỏ (`t3.small`) trong vùng đệm (**Staging Area Subnet**) trên AWS.
- **Tối ưu chi phí FinOps**: Trong trạng thái bình thường, bạn không cần phải trả tiền cho các máy chủ EC2 mạnh mẽ; dữ liệu chỉ được ghi vào các ổ đĩa EBS giá rẻ. Chỉ khi thảm họa xảy ra (hoặc khi tổ chức diễn tập DR Drill), AWS DRS mới tự động khởi chạy hàng loạt máy chủ EC2 mạnh mẽ trong vòng vài phút.

---

### 4. AWS Application Migration Service (AWS MGN) — Di Chuyển Máy Chủ Toàn Diện (Lift-and-Shift / Rehost)

```mermaid
flowchart LR
    subgraph OnPrem[Hạ Tầng Nguồn: Physical / VMware / Hyper-V / Cloud Khác]
        direction TB
        SrcServer[Máy Chủ Nguồn\nWindows / Linux]
        Agent[AWS Replication Agent]
        SrcDisk[(Ổ đĩa máy chủ nguồn)]
        SrcDisk --> Agent
    end

    subgraph AWSStaging[AWS Region Đích - Staging Area Subnet]
        direction TB
        StagingServer[Replication Server: t3.small]
        LowCostEBS[(Low-cost EBS Volumes: gp3/st1)]
        Agent -.->|TCP 1500 Encrypted TLS\nBlock-level continuous replication| StagingServer
        StagingServer --> LowCostEBS
    end

    subgraph AWSProduction[VPC Đích: Chuyển Giao & Hoàn Tất]
        direction TB
        Template[EC2 Launch Template\nSubnet, SG, Instance Type, IAM]
        TestEC2[Test Instance\nDiễn tập kiểm thử không gián đoạn]
        CutoverEC2[Cutover Instance\nProduction chính thức - Downtime vài phút]
        LowCostEBS --> Template
        Template -->|Test Mode| TestEC2
        Template -->|Cutover Mode| CutoverEC2
    end
```

#### 4.1. Bản Chất Dịch Vụ & Vị Trí Trong Chiến Lược Di Chuyển
- **Dịch vụ Rehost chủ lực**: **AWS Application Migration Service (AWS MGN)** là dịch vụ di chuyển máy chủ vật lý (Bare-metal) và máy ảo chính thức được AWS khuyến nghị hàng đầu cho chiến lược **Lift-and-Shift (Rehost)**.
- **Lịch sử & Thay thế**:
  - Kế thừa và phát triển từ nền tảng **CloudEndure Migration** (AWS mua lại năm 2019).
  - Thay thế chính thức và toàn diện dịch vụ cũ **AWS Server Migration Service (SMS)** (đã chính thức bị khai tử/deprecated).
- **Hỗ trợ đa nền tảng toàn diện**: Hỗ trợ di chuyển từ máy chủ vật lý On-Premises, cụm máy ảo VMware vSphere, Microsoft Hyper-V, KVM, Nutanix, hoặc từ các đám mây công cộng khác (Google Cloud Platform, Microsoft Azure, Oracle Cloud Infrastructure) sang máy chủ **Amazon EC2** native mà không làm gián đoạn hệ điều hành nguồn.

#### 4.2. Vòng Đời Di Chuyển 4 Giai Đoạn Chuẩn Mực (Migration Lifecycle)
1. **Giai đoạn 1: Cài đặt Agent & Đồng bộ dữ liệu ban đầu (Installation & Initial Sync)**:
   - Cài đặt `AWS Replication Agent` trực tiếp lên từng máy chủ nguồn (hỗ trợ Windows Server và hầu hết các bản phân phối Linux lớn).
   - **Không cần khởi động lại máy chủ (Non-disruptive)**: Ứng dụng production vẫn chạy bình thường.
   - Agent đọc các block dữ liệu vật lý và truyền qua cổng **TCP 1500 (mã hóa TLS)** về máy chủ sao chép siêu nhỏ (`Replication Server - t3.small`) đặt trong **Staging Area Subnet** trên AWS.
2. **Giai đoạn 2: Sao chép dữ liệu liên tục (Continuous Data Replication)**:
   - Sau khi hoàn thành bản quét ban đầu (Initial sync 100%), Agent chuyển sang chế độ theo dõi và bắt các khối thay đổi (Block-level data changes) theo thời gian thực.
   - Trạng thái máy chủ chuyển sang **Healthy / Continuous Data Replication**. Dữ liệu trên Staging EBS luôn tiệm cận với máy chủ nguồn (RPO tính bằng giây).
3. **Giai đoạn 3: Khởi chạy máy chủ kiểm thử (Launch Test Instances)**:
   - **Bắt buộc trước khi Cutover**: AWS MGN yêu cầu chạy kiểm thử để xác thực trước ngày chuyển đổi chính thức.
   - MGN sử dụng **EC2 Launch Template (Test Template)** để tự động tạo máy chủ EC2 thử nghiệm trong một VPC đích tách biệt.
   - Quá trình này **KHÔNG ảnh hưởng đến máy chủ nguồn** và **KHÔNG ngắt quãng luồng sao chép liên tục**. Kỹ sư kiểm tra tính tương thích, network, database connection và hiệu năng ứng dụng.
4. **Giai đoạn 4: Chuyển giao chính thức & Hoàn tất (Cutover & Finalize)**:
   - Đến cửa sổ bảo trì (Maintenance Window): Dừng ứng dụng/dịch vụ tại nguồn để đảm bảo không phát sinh giao dịch mới và nạp nốt các khối dữ liệu cuối cùng sang Staging Area.
   - Khởi chạy máy chủ chuyển đổi chính thức (**Launch Cutover Instances**) bằng Cutover Launch Template (RTO chỉ tính bằng vài phút).
   - Cập nhật Route 53 DNS hoặc Load Balancer để chuyển hướng người dùng sang hệ thống EC2 mới trên AWS.
   - Sau khi hệ thống vận hành ổn định, nhấn **Finalize Cutover**: AWS MGN tự động ngắt kết nối với máy chủ nguồn, dừng tiến trình replication, giải phóng máy chủ Replication Server và xóa các ổ đĩa Staging EBS để dừng phát sinh chi phí.

#### 4.3. Các Tính Năng Nâng Cao Cần Nhớ Trong Đề Thi SAA-C03
- **Post-Launch Actions**: Tích hợp với **AWS Systems Manager (SSM) Automation** để tự động thực thi các tác vụ sau khi EC2 được khởi chạy (tự động cài SSM Agent, cài đặt CloudWatch Agent, cập nhật driver ảo hóa AWS, đổi hostname, gỡ cài đặt các phần mềm quản trị on-premise cũ).
- **Staging Area Optimization**: Nhiều máy chủ nguồn có thể chia sẻ chung một Replication Server trong Staging Area Subnet, và sử dụng ổ đĩa EBS dung lượng thấp (gp3/st1) nhằm tiết kiệm chi phí tối đa trong giai đoạn đồng bộ.
- **Tích hợp AWS Migration Hub**: Toàn bộ trạng thái của từng máy chủ (Replicating, Ready for testing, Test in progress, Ready for cutover, Cutover complete) được hiển thị tập trung trên giao diện AWS Migration Hub (**Single Pane of Glass**).
- **Chính sách miễn phí**: AWS MGN cho phép sao chép miễn phí trong vòng **90 ngày** cho mỗi máy chủ nguồn (doanh nghiệp chỉ trả tiền cho tài nguyên Staging EBS và Replication Server t3.small phát sinh trong VPC AWS).

#### 4.4. Bảng So Sánh Cốt Lõi: AWS MGN vs AWS DRS vs VM Import/Export

| Tiêu chí | AWS Application Migration Service (MGN) | AWS Elastic Disaster Recovery (DRS) | VM Import/Export |
| :--- | :--- | :--- | :--- |
| **Mục đích sử dụng** | **Di chuyển máy chủ vĩnh viễn (One-way Migration)** lên AWS. | **Duy trì khả năng phục hồi thảm họa liên tục (Ongoing DR 24/7)**. | **Export/Import ảnh máy ảo thủ công (Offline file transfer)**. |
| **Cơ chế sao chép** | Continuous block-level replication (TCP 1500 qua AWS Replication Agent). | Continuous block-level replication (TCP 1500 qua AWS Replication Agent). | Tạo snapshot VMDK/VHD/OVA, upload lên S3, gọi API `ec2-import-instance`. |
| **Downtime khi chuyển đổi** | **Tối thiểu (Vài phút)**: Chỉ cần dừng app nguồn vài phút để sync nốt delta blocks. | **RTO tính bằng phút**: Tự động spin-up EC2 khi thảm họa xảy ra. | **Rất cao (Nhiều giờ đến nhiều ngày)**: Phải tắt máy ảo nguồn trước khi export để tránh mất dữ liệu. |
| **Khả năng diễn tập** | Cho phép launch **Test Instance** không gián đoạn để xác thực trước khi Cutover. | Cho phép launch **DR Drill Instance** định kỳ để kiểm tra sẵn sàng DR. | Không có cơ chế diễn tập tự động; phải tự import thử nghiệm thủ công. |
| **Khả năng quay về (Failback)** | **Không hỗ trợ Failback**: Là dịch vụ di chuyển 1 chiều. Sau khi Finalize là kết thúc. | **Hỗ trợ Failback 2 chiều**: Tự động sao chép ngược dữ liệu từ AWS về lại On-Premises khi DC phục hồi. | Phải dùng VM Export thủ công tải AMI về lại on-premise rất phức tạp. |
| **Mô hình chi phí** | **Miễn phí 90 ngày đầu tiên** cho mỗi server di chuyển (chỉ trả phí Staging EBS/EC2). | **\$0.03 / giờ / server** duy trì bảo vệ liên tục + phí Staging EBS/EC2. | Miễn phí dịch vụ API (chỉ trả phí lưu trữ S3 và EBS/EC2 khi import). |

---

### 5. AWS Database Migration Service (AWS DMS) & AWS SCT

- **Homogeneous Migration (Di chuyển đồng nhất)**: Chuyển giữa hai cơ sở dữ liệu cùng loại (ví dụ: Oracle sang Oracle, PostgreSQL sang Aurora PostgreSQL). Không cần thay đổi cấu trúc bảng.
- **Heterogeneous Migration (Di chuyển không đồng nhất)**: Chuyển giữa hai cơ sở dữ liệu khác loại (ví dụ: Oracle sang Aurora PostgreSQL hoặc SQL Server sang MySQL). Bắt buộc phải sử dụng công cụ **AWS Schema Conversion Tool (AWS SCT)** để tự động chuyển đổi các câu lệnh DDL, bảng, views, stored procedures và triggers sang cú pháp của engine đích.
- **Change Data Capture (CDC)**: DMS liên tục đọc các transaction logs của database nguồn để đồng bộ các bản ghi mới nhất sang database đích. Ứng dụng nguồn vẫn hoạt động bình thường cho đến thời điểm chuyển đổi chính thức (Cut-over) với downtime chỉ tính bằng phút.

---

### 6. Chiến Lược Chuyển Dữ Liệu Dung Lượng Lớn (Snow Family & DataSync)

> ⚠️ **Cập nhật 11/2026**: Snowcone đã ngừng cung cấp; **Snowball Edge không nhận khách mới từ 07/11/2025** (AWS không còn bán bất kỳ thiết bị Snow nào cho khách mới). Thay thế: **AWS DataSync** (online, một task có thể tận dụng tới ~10 Gbps), **Direct Connect hosted connection** tạm thời cho dự án migration, **AWS Data Transfer Terminal** (upload vật lý tại địa điểm của AWS) và giải pháp Partner trên AWS Marketplace.

| Phương thức | Dung lượng tối ưu | Băng thông mạng yêu cầu | Kịch bản sử dụng chuẩn mực & Trạng thái 2026 |
| :--- | :--- | :--- | :--- |
| **AWS DataSync** | Hàng chục đến hàng trăm TB | Cần kết nối Internet tốc độ cao hoặc Direct Connect | Tự động hóa đồng bộ tệp tin định kỳ từ NAS/SAN (NFS/SMB) lên S3, EFS, FSx với tốc độ nhanh gấp 10 lần các công cụ mã nguồn mở. |
| **AWS Snowcone** | Tối đa **8 TB** (hoặc 14 TB SSD) | Không cần mạng (Thiết bị nhỏ 2.1 kg vận chuyển bưu điện) | Di chuyển dữ liệu ở vùng xa xôi, trên tàu biển, xe cứu hộ hoặc biên giới mạng (Edge Computing). |
| **AWS Snowball Edge** | Lên tới **80 TB** (Storage Optimized) hoặc 210 TB NVMe | Không cần mạng (Thiết bị chống va đập, bảo mật vận chuyển đường bộ) | **Chuẩn mực di chuyển dữ liệu lớn hiện nay**: Di chuyển từ hàng chục TB đến hàng trăm TB dữ liệu khi đường truyền Internet quá chậm hoặc chi phí kéo cáp quá đắt. |
| **AWS Snowmobile** | Lên tới 100 PB (Xe container) | `[CHÍNH THỨC BỊ KHAI TỬ - DEPRECATED]` | **AWS đã chính thức ngừng cung cấp dịch vụ Snowmobile**. Việc di chuyển dữ liệu cấp Petabyte ngày nay được thay thế hoàn toàn bởi cụm nhiều thiết bị **AWS Snowball Edge** kết hợp với đường truyền **AWS Direct Connect 100 Gbps dedicated links**. |

---

### 7. Khung Chiến Lược 7Rs Di Chuyển Lên Mây & Bộ Đôi Khảo Sát/Điều Phối (AWS Migration Hub, Application Discovery Service, Migration Evaluator)

> ⚠️ **Cập nhật 11/2026**: **AWS Migration Hub** và **AWS Application Discovery Service** chuyển sang chế độ maintenance — **không nhận khách hàng mới từ 07/11/2025** (khách cũ vẫn dùng bình thường). AWS định hướng khách mới sang **AWS Transform**. Nội dung dưới đây giữ lại vì đề SAA-C03 vẫn hỏi các dịch vụ này. Với chiến lược **Relocate**, ngoài VMware Cloud on AWS nay có thêm **Amazon Elastic VMware Service (EVS)** (GA 08/2025).

#### 7.1. Khung 7 Chiến Lược Di Chuyển Lên Đám Mây (The 7Rs of Cloud Migration)

```mermaid
flowchart TD
    App[Ứng dụng Doanh Nghiệp Cần Di Chuyển] --> Decision{Đánh giá Kiến trúc & Nghiệp vụ}
    Decision -->|Giữ nguyên VM/OS, chuyển nhanh| Rehost["1. Rehost (Lift-and-Shift)\nAWS MGN / DRS"]
    Decision -->|Tối ưu nhỏ, chuyển DB sang Managed| Replatform["2. Replatform (Lift, Tinker & Shift)\nEC2 -> Elastic Beanstalk / DB -> RDS"]
    Decision -->|Đập đi xây lại theo Cloud-Native| Refactor["3. Refactor / Re-architect\nMicroservices, Lambda, DynamoDB"]
    Decision -->|Bỏ app cũ, mua SaaS thương mại| Repurchase["4. Repurchase (Drop-and-Shop)\nSalesforce, Workday, SaaS"]
    Decision -->|Giữ nguyên On-Premises tạm thời| Retain["5. Retain (Do nothing now)\nLegacy chưa sẵn sàng hoặc tuân thủ"]
    Decision -->|Ứng dụng hết giá trị, khai tử| Retire["6. Retire (Decommission)\nTắt vĩnh viễn máy chủ để tiết kiệm"]
    Decision -->|Di chuyển hạ tầng ảo hóa nguyên bản| Relocate["7. Relocate (Hypervisor Lift)\nVMware Cloud on AWS"]
```

| Chiến lược (7Rs) | Mô tả chi tiết | Công cụ AWS chủ lực | Ưu điểm & Đánh đổi |
| :--- | :--- | :--- | :--- |
| **1. Rehost** *(Lift-and-Shift)* | Di chuyển máy chủ nguyên vẹn (OS, apps, storage) mà không thay đổi mã nguồn. | **AWS Application Migration Service (MGN)** | **Nhanh nhất, rủi ro thấp nhất**, nhưng chưa tận dụng được tính co giãn của cloud. |
| **2. Replatform** *(Lift, Tinker & Shift)* | Tối ưu hóa một vài thành phần cốt lõi (ví dụ chuyển DB tự cài sang RDS, Web sang Beanstalk) mà không đụng chạm kiến trúc chính. | **AWS DMS, Elastic Beanstalk, RDS** | Giảm bớt gánh nặng quản trị OS/DB mà không tốn công viết lại app. |
| **3. Refactor / Re-architect** | Viết lại toàn bộ kiến trúc theo hướng Cloud-Native, Event-Driven, Microservices và Serverless. | **AWS Lambda, ECS/EKS, DynamoDB, Step Functions** | **Chi phí vận hành tối ưu nhất, độ mở rộng cao nhất**, nhưng tốn thời gian và chi phí đầu tư ban đầu lớn. |
| **4. Repurchase** *(Drop-and-Shop)* | Khai tử ứng dụng tự phát triển và chuyển sang dùng gói dịch vụ phần mềm đóng gói (SaaS). | **AWS Marketplace (SaaS solutions)** | Tiết kiệm thời gian phát triển, chuyển giao trách nhiệm vận hành cho nhà cung cấp SaaS. |
| **5. Retain** | Giữ nguyên tại chỗ (On-Premises), hoãn di chuyển vì lý do bảo mật, pháp lý hoặc ứng dụng sắp hết vòng đời. | N/A | Không tốn chi phí phát sinh, nhưng vẫn phải chịu chi phí bảo trì DC cũ. |
| **6. Retire** | Tắt hoàn toàn và hủy bỏ các máy chủ, ứng dụng nhàn rỗi không còn ai sử dụng trong doanh nghiệp. | N/A | **Tiết kiệm ngay lập tức 10% - 20% chi phí vận hành** danh mục IT. |
| **7. Relocate** | Di chuyển trực tiếp máy ảo VMware vSphere lên môi trường đám mây AWS mà không cần đổi format ổ đĩa hay cấu hình mạng. | **VMware Cloud on AWS** | Không cần chuyển đổi định dạng máy ảo, giữ nguyên dải IP và chính sách vSphere. |

---

#### 7.2. Bộ Đôi Khảo Sát & Lập Bản Đồ Phụ Thuộc: AWS Application Discovery Service & Migration Evaluator

```mermaid
flowchart LR
    subgraph OnPremDatacenter["Trung Tâm Dữ Liệu Doanh Nghiệp (On-Premises)"]
        direction TB
        VMware["Môi Trường VMware vCenter\n(Không được phép cài Agent)"] -->|OVA Appliance| Connector["AWS Agentless Discovery Connector\n(Thu thập CPU, RAM, Disk, OS)"]
        BareMetal["Máy Chủ Vật Lý & Máy Ảo Trọng Yếu\n(Cần lập bản đồ phụ thuộc mạng)"] -->|Cài đặt trực tiếp| Agent["AWS Application Discovery Agent\n(Thu thập Inbound/Outbound Connections, Processes)"]
    end

    subgraph AWSCloud["Đám Mây AWS"]
        Connector -->|Dữ liệu cấu hình| ADS["AWS Application Discovery Service"]
        Agent -->|Dữ liệu network topology & performance| ADS
        ADS --> Hub["AWS Migration Hub\n(Dashboard Theo Dõi Tiến Độ Tập Trung)"]
        ADS --> Evaluator["AWS Migration Evaluator (formerly TSO Logic)\n(Phân tích TCO & Ước tính chi phí di chuyển)"]
    end
```

* **AWS Application Discovery Service (ADS)**:
  - **Agentless Discovery (AWS Agentless Discovery Connector)**: Triển khai dưới dạng máy ảo VMware OVA trên vCenter Server. Tự động phát hiện thông tin cấu hình phần cứng (vCPU, RAM, Storage), lịch sử tải và danh sách VM. **Đặc điểm**: Nhanh, không cần cài đặt lên từng OS máy khách; **KHÔNG** xem được các tiến trình (processes) đang chạy và **KHÔNG** lập được bản đồ kết nối mạng (Network Connection Mapping).
  - **Agent-based Discovery (AWS Application Discovery Agent)**: Cài đặt trực tiếp agent lên từng máy chủ Windows / Linux (cả máy ảo lẫn máy chủ vật lý Bare-Metal). Thu thập chi tiết thông tin hệ thống, CPU/RAM utilization theo thời gian thực, danh sách tiến trình đang thực thi, và **toàn bộ luồng kết nối mạng vào/ra (Inbound/Outbound IP:Port connections)**. Đây là công cụ **BẮT BUỘC** khi bài toán yêu cầu **Lập bản đồ phụ thuộc ứng dụng (Application Dependency Mapping)** để xác định nhóm ứng dụng nào phải di chuyển cùng nhau.
* **AWS Migration Evaluator (tiền thân là TSO Logic)**:
  - Công cụ lập kế hoạch kinh doanh và phân tích tổng chi phí sở hữu (**Total Cost of Ownership - TCO**).
  - Sử dụng dữ liệu thực tế thu thập được để dự báo chính xác chi phí vận hành trên AWS (so sánh chi phí On-Demand vs Savings Plans / Reserved Instances), giúp cấp quản lý ra quyết định phê duyệt dự án di chuyển.
* **AWS Migration Hub**:
  - Bảng điều khiển quản trị tập trung duy nhất (**Single Pane of Glass**) cho phép theo dõi toàn bộ tiến độ di chuyển các ứng dụng doanh nghiệp qua nhiều công cụ khác nhau của AWS (AWS MGN, AWS DMS) và các đối tác (Partner tools).

---

### 8. Quản Trị & Bảo Vệ Bản Sao Lưu Tập Trung Doanh Nghiệp: AWS Backup Vault Lock (WORM) & AWS Backup Audit Manager

#### 8.1. AWS Backup Vault Lock — Ngăn Chặn Ransomware Tuyệt Đối với Chuẩn WORM

```mermaid
flowchart TD
    Vault[AWS Backup Vault\nLưu trữ snapshot EBS, RDS, DynamoDB, EFS] --> LockChoice{Chọn Cơ Chế Vault Lock}
    
    LockChoice -->|Thử nghiệm / Nội bộ quản lý| GovMode["Governance Mode\n- User có quyền IAM đặc biệt có thể xóa bản backup\n- Dễ dàng mở khóa hoặc hủy bỏ khi cần"]
    
    LockChoice -->|Quy định Pháp lý & Chống Ransomware| CompMode["Compliance Mode (WORM - Write Once, Read Many)\n- KHÔNG AI có thể xóa hoặc sửa bản backup\n- Kể cả ROOT ACCOUNT và AWS SUPPORT cũng BÓ TAY!"]
    
    CompMode --> CoolOff["Thời Gian Ân Hạn - Grace time: tối thiểu 72 giờ (3 ngày)\n- Trong giai đoạn này vẫn có thể hủy Lock\n- HẾT THỜI GIAN ÂN HẠN: KHÓA VĨNH VIỄN KHÔNG THỂ ĐẢO NGƯỢC!"]
```

- **Mục tiêu**: Bảo vệ doanh nghiệp trước các cuộc tấn công mã độc tống tiền (**Ransomware**) và nhân viên nội bộ bất hảo có ý định xóa sạch các bản sao lưu để phá hoại.
- **Hai Chế Độ Khóa (Lock Modes)**:
  1. **Governance Mode**: Bảo vệ bản sao lưu trước việc vô tình xóa bỏ từ nhân viên. Tuy nhiên, người quản trị sở hữu quyền hạn IAM đặc biệt (`backup:DeleteBackupVaultAccessPolicy`, `backup:PutBackupVaultLockConfiguration`) vẫn có thể xóa bản sao lưu hoặc gỡ bỏ khóa khi có yêu cầu nghiệp vụ.
  2. **Compliance Mode (WORM - Write Once, Read Many)**: Chế độ nghiêm ngặt nhất đáp ứng các tiêu chuẩn tài chính và pháp lý (SEC Rule 17a-4, CFTC, FINRA). Khi đã kích hoạt và qua khỏi thời gian ân hạn:
     - **KHÔNG MỘT AI** (kể cả Root Account, Quản trị viên cao cấp, hay Đội ngũ hỗ trợ kỹ thuật AWS Support) có quyền xóa bản sao lưu trước khi hết thời hạn lưu trữ (Retention Period).
     - **KHÔNG THỂ giảm thời hạn lưu trữ** (chỉ được phép tăng thêm).
     - **KHÔNG THỂ xóa Backup Vault** khi bên trong vẫn còn điểm khôi phục (Recovery Points).
- **Thời Gian Ân Hạn (Cooling-off Period)**: Khi cấu hình Compliance Mode, AWS bắt buộc thiết lập thời gian ân hạn (`ChangeableForDays`) **tối thiểu 3 ngày (72 giờ)**, tối đa 36,500 ngày; nếu không khai báo tham số này thì lock được tạo ở Governance Mode. Trong thời gian này, quản trị viên có thể kiểm tra và hủy bỏ cấu hình khóa. Khi đồng hồ đếm ngược kết thúc, chính sách khóa trở thành **bất khả biến vĩnh viễn (Permanent and irreversible)**.

#### 8.2. AWS Backup Audit Manager — Tự Động Hóa Kiểm Toán & Tuân Thủ Sao Lưu

* **Vấn đề giải quyết**: Doanh nghiệp lớn sở hữu hàng trăm tài khoản AWS gặp khó khăn khi kiểm toán xem toàn bộ máy chủ EC2, cơ sở dữ liệu RDS, bảng DynamoDB có đang được sao lưu đúng quy định (hàng ngày, giữ 30 ngày, mã hóa KMS, sao chép sang Region thứ 2) hay không.
* **Cơ chế hoạt động**:
  - Cung cấp các **Khung kiểm soát dựng sẵn (Pre-built Compliance Frameworks)**.
  - Tự động theo dõi liên tục tình trạng bảo vệ của tài nguyên dựa trên các tiêu chí tuân thủ (ví dụ: `BACKUP_RESOURCES_PROTECTED_BY_PLAN`, `BACKUP_LAST_RECOVERY_POINT_CREATED`).
  - Tự động tạo **Báo cáo kiểm toán tuân thủ chi tiết (Audit-ready compliance reports)** định kỳ gửi tới ban kiểm toán và an ninh mạng thông qua Amazon S3.

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

#### 1. Di Chuyển Máy Chủ Toàn Diện Bằng AWS Application Migration Service (AWS MGN) — (TD-Set4 Q65)
- **Tình huống thi**: Doanh nghiệp sở hữu trung tâm dữ liệu tại bờ Đông Hoa Kỳ vận hành nhiều ứng dụng legacy chạy trên các máy chủ vật lý và máy ảo độc lập thuộc hệ điều hành Linux và Windows. Doanh nghiệp cần kế hoạch di chuyển toàn bộ lên AWS với thời gian gián đoạn chuyển đổi (Cutover Downtime) tối thiểu và có thể kiểm thử trước khi chuyển giao chính thức (`TD-Set4 Q65`).
- **Giải pháp tối ưu chuẩn AWS**:
  - Triển khai **AWS Application Migration Service (AWS MGN)** (dịch vụ kế nhiệm chính thức của CloudEndure Migration).
  - Cài đặt **AWS Replication Agent** lên từng máy chủ nguồn.
  - Dữ liệu ổ đĩa được sao chép liên tục ở cấp độ khối (**Block-level continuous replication**) lên AWS Staging Area qua mạng TLS mà không làm gián đoạn ứng dụng đang chạy.
  - Thực hiện diễn tập chuyển đổi (**Non-disruptive cutover testing**) để xác thực ứng dụng trước khi cutover. Khi đến ngày chuyển giao, kích hoạt Cutover: AWS MGN tự động khởi tạo máy ảo EC2 mới từ dữ liệu đã đồng bộ gần nhất trong vài phút.

#### 2. Di Chuyển Cơ Sở Dữ Liệu Khác Loại Với Bộ Đôi: AWS SCT + AWS DMS — (TD-Set1 Q09, TD-Set1 Q32, TD-Set5 Q34)
- **Tình huống thi**: Doanh nghiệp muốn chuyển đổi hệ quản trị cơ sở dữ liệu thương mại tốn kém bản quyền (Oracle hoặc Microsoft SQL Server tại On-Premises) sang cơ sở dữ liệu mã nguồn mở đám mây trên AWS (Amazon Aurora PostgreSQL / MySQL). Hệ thống Forex trading xử lý dữ liệu tài chính mỗi phút không cho phép thời gian downtime kéo dài (`TD-Set1 Q09`, `TD-Set1 Q32`, `TD-Set5 Q34`).
- **Quy trình 2 bước chuẩn mực**:
  - **Bước 1 (Chuyển đổi Schema)**: Sử dụng **AWS Schema Conversion Tool (AWS SCT)** để tự động phân tích và chuyển đổi cấu trúc bảng, views, stored procedures và triggers từ Oracle/MSSQL sang định dạng tương thích với PostgreSQL/MySQL.
  - **Bước 2 (Chuyển đổi Dữ liệu)**: Sử dụng **AWS Database Migration Service (AWS DMS)**:
    - Thực hiện Full Load dữ liệu ban đầu.
    - Kích hoạt tính năng **Change Data Capture (CDC)** để liên tục bắt các giao dịch thay đổi mới nhất từ database nguồn sang database đích cho đến khi thời điểm cắt chuyển chính thức diễn ra với Zero Downtime.

#### 3. Tối Ưu Tốc Độ Truyền Dữ Liệu Lớn Bằng AWS DataSync
- **Tình huống thi**: Doanh nghiệp cần định kỳ đồng bộ hàng chục Terabytes dữ liệu nghiên cứu từ các hệ thống lưu trữ mạng On-Premises (NFS, SMB) lên Amazon S3 hoặc Amazon EFS.
- **Giải pháp chuẩn**:
  - Cài đặt **AWS DataSync Agent** tại trung tâm dữ liệu On-Premises.
  - DataSync tự động tăng tốc truyền dữ liệu gấp **10 lần** so với rsync/scp truyền thống bằng cách sử dụng giao thức truyền thông đa luồng được thiết kế riêng của AWS.
  - Tự động nén dữ liệu, mã hóa trong quá trình truyền (TLS), và kiểm tra tính toàn vẹn dữ liệu (Data Integrity Verification) tự động sau mỗi lần truyền.

#### 4. Chuyển Đổi Microsoft SQL Server Sang Aurora PostgreSQL Giảm Thiểu Code Sửa Đổi Bằng Babelfish — (TD-Set4 Q26)
- **Tình huống thi**: Doanh nghiệp vận hành hệ thống phần mềm nghiệp vụ viết bằng .NET/C# sử dụng Microsoft SQL Server làm cơ sở dữ liệu backend. Công ty muốn chuyển sang **Amazon Aurora PostgreSQL** để tối ưu chi phí bản quyền, nhưng ngân sách và thời gian không cho phép viết lại toàn bộ mã nguồn ứng dụng đang dùng phương ngữ T-SQL (`TD-Set4 Q26`).
- **Giải pháp chuẩn AWS**:
  - Triển khai **Babelfish for Aurora PostgreSQL**.
  - Babelfish là tính năng mở rộng tích hợp sẵn trên Aurora PostgreSQL cho phép engine hiểu trực tiếp giao thức TDS (Tabular Data Stream) và các câu truy vấn T-SQL của Microsoft SQL Server.
  - Kết hợp sử dụng **AWS SCT** để chuyển đổi schema và **AWS DMS** để di chuyển dữ liệu, ứng dụng chỉ cần trỏ connection string sang endpoint của Babelfish mà hầu như không cần sửa mã nguồn ứng dụng.

#### 5. Di Chuyển 250 TB Tài Liệu Lưu Trữ Bằng Cụm Thiết Bị AWS Snowball Edge — (TD-Set2 Q52)
- **Tình huống thi**: Công ty truyền thông sở hữu khoảng 250 TB tài sản video và audio lưu trữ trên các thiết bị lưu trữ di động tại cơ sở on-premises. Băng thông mạng internet hạn chế và công ty cần chuyển toàn bộ vào Amazon S3 để lưu trữ lâu dài với độ bền cao và bảo mật tuyệt đối (`TD-Set2 Q52`).
- **Giải pháp chuẩn AWS**:
  - Đặt hàng nhiều thiết bị **AWS Snowball Edge Storage Optimized** (mỗi thiết bị hỗ trợ ~80 TB dung lượng khả dụng).
  - Kết nối thiết bị Snowball vào mạng cục bộ qua cổng 10G/40G, sao chép dữ liệu cục bộ bằng công cụ S3 Adapter / AWS CLI với mã hóa AES-256 bắt buộc.
  - Gửi các thiết bị Snowball về AWS qua dịch vụ vận chuyển an toàn có nhãn E-Ink tích hợp; AWS tự động nạp dữ liệu vào Amazon S3 bucket chỉ định.

#### 6. Đồng Bộ Dữ Liệu MySQL On-Premises Lên S3 Dưới Dạng CSV Bằng AWS DMS — (TD-Set2 Q04)
- **Tình huống thi**: Doanh nghiệp có cơ sở dữ liệu MySQL tại trung tâm dữ liệu on-premises cần sao chép liên tục các bảng dữ liệu lên Amazon S3 dưới dạng file CSV để các hệ thống khác đọc và sau đó tải vào Amazon Aurora Serverless cluster (`TD-Set2 Q04`).
- **Giải pháp chuẩn AWS**:
  - Cấu hình một replication instance trong **AWS Database Migration Service (AWS DMS)**.
  - Thiết lập Source Endpoint là on-premises MySQL database.
  - Thiết lập Target Endpoint là **Amazon S3 bucket** với định dạng xuất tệp là **CSV**.
  - DMS tự động trích xuất các bảng dữ liệu thành các file CSV trên S3 và duy trì cập nhật liên tục qua CDC.

---

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

#### 🪤 Bẫy 1: Nâng Cấp Amazon FSx for Windows Từ Single-AZ Lên Multi-AZ — (CM-PT1 Q05)
- **Tình huống đề thi**: *"Doanh nghiệp thử nghiệm Amazon FSx for Windows File Server trên một Availability Zone duy nhất (Single-AZ). Sau giai đoạn thử nghiệm thành công, công ty quyết định nâng cấp hệ thống này lên cấu hình Multi-AZ để đảm bảo tính chịu lỗi cao. Giải pháp nào đúng và không gây gián đoạn hoạt động?"*
- **Các phương án bẫy**:
  - ❌ *Tắt file system cũ và đổi cấu hình sang Multi-AZ*: AWS **KHÔNG hỗ trợ** sửa đổi trực tiếp (in-place modification) một hệ thống FSx từ Single-AZ thành Multi-AZ. Lựa chọn này là bất khả thi về mặt kỹ thuật.
  - ❌ *Dùng AWS DMS để chuyển dữ liệu*: DMS chỉ dùng cho cơ sở dữ liệu quan hệ/NoSQL, hoàn toàn không hỗ trợ hệ thống tệp tin mạng FSx.
  - ❌ *Dùng AWS Transfer Family*: Transfer Family là cổng kết nối SFTP/FTPS, không phải công cụ đồng bộ tệp tin đám mây.
- **Giải pháp ĐÚNG**:
  - Khởi tạo một hệ thống **Amazon FSx for Windows File Server MỚI** với kiểu triển khai **Multi-AZ**.
  - Sử dụng **AWS DataSync** để đồng bộ toàn bộ dữ liệu từ hệ thống Single-AZ cũ sang hệ thống Multi-AZ mới. Sau khi đồng bộ xong, cập nhật DNS/DFS trỏ sang hệ thống mới.

#### 🪤 Bẫy 2: Di Chuyển Hệ Thống Tệp Tin Windows DFS Doanh Nghiệp — (U-PT2 Q10, U-PT1 Q64)
- **Tình huống đề thi**: *"Ứng dụng doanh nghiệp chạy trên máy chủ Windows yêu cầu chia sẻ tệp tin thông qua giao thức SMB, tích hợp xác thực với Microsoft Active Directory hiện có, và hỗ trợ Microsoft Distributed File System (DFS) Namespaces."*
- **Giải pháp ĐÚNG DUY NHẤT**: **Amazon FSx for Windows File Server**.
  - Xây dựng trên nền tảng Windows Server native của AWS.
  - Hỗ trợ đầy đủ các tính năng nâng cao của hệ sinh thái Windows: SMB v2/v3, AD Domain Join, DFS Namespaces, DFS Replication, NTFS permissions (ACLs), và tự động sao lưu Volume Shadow Copy (VSS).

#### 🪤 Bẫy 3: Phân Biệt 4 Chiến Lược Disaster Recovery Theo RPO và RTO
- **Bẫy thi kinh điển**: Đề bài đưa ra yêu cầu về RPO (thời gian mất mát dữ liệu tối đa chấp nhận được) và RTO (thời gian phục hồi dịch vụ tối đa chấp nhận được) cùng ngân sách chi phí để bắt thí sinh chọn đúng chiến lược:

```
Chi Phí Rẻ Nhất / RTO-RPO Lâu Nhất                Chi Phí Đắt Nhất / RTO-RPO Tức Thì
┌──────────────────┐    ┌──────────────┐    ┌──────────────┐    ┌─────────────────────────┐
│ Backup & Restore │───▶│ Pilot Light  │───▶│ Warm Standby │───▶│ Multi-Region Act-Act    │
└──────────────────┘    └──────────────┘    └──────────────┘    └─────────────────────────┘
  RPO: Hàng giờ           RPO: Vài phút       RPO: Vài giây       RPO: Gần như bằng 0 (Real-time)
  RTO: 24h+               RTO: Hàng chục phút RTO: Vài phút       RTO: Tức thì (Dưới 1 giây)
  Compute: Tắt 100%       Compute: Tắt 100%   Compute: Chạy 20%   Compute: Chạy 100% ở cả 2 vùng
```

- **Quy tắc thi cử**:
  - *"Chi phí thấp nhất, chấp nhận RTO/RPO tính bằng giờ"* -> **Backup & Restore**.
  - *"Dữ liệu được nhân bản liên tục, tài nguyên tính toán tắt hoàn toàn chỉ bật khi sự cố"* -> **Pilot Light**.
  - *"Một phiên bản thu nhỏ (scaled-down copy) luôn chạy 24/7 ở Region thứ hai, sẵn sàng tăng tải"* -> **Warm Standby**.
  - *"Hệ thống chạy song song 100% công suất ở 2 Region, RTO/RPO dưới 1 phút"* -> **Multi-Region Active-Active** (Aurora Global DB + Route 53 / Global Accelerator).

#### 🪤 Bẫy 4: Kết Nối SFTP Bên Thứ Ba Với Ít Công Quản Lý Nhất Bằng AWS Transfer Family — (CM-PT2 Q05)
- **Tình huống đề thi**: *"Doanh nghiệp cần truyền và nhận các tệp tin qua giao thức SFTP từ một máy chủ SFTP bên ngoài thông qua VPN kết nối sẵn có. Yêu cầu giải pháp phải có ít chi phí quản lý vận hành nhất (LEAST management overhead) và sử dụng dịch vụ managed hoàn toàn thay vì tự dựng hạ tầng."*
- **Các phương án bẫy**:
  - ❌ *Tự cài OpenSSH/SFTP server trên EC2 trong private subnet*: Tốn công vá lỗi hệ điều hành, cấu hình HA và quản trị người dùng.
  - ❌ *Viết script Lambda kết hợp VPN*: Khó duy trì kết nối SFTP dài hạn và dễ gặp giới hạn 15 phút của Lambda.
- **Giải pháp ĐÚNG**: Sử dụng **AWS Transfer Family (SFTP Connectors / Endpoints)**.
  - Dịch vụ Fully-Managed của AWS: Cho phép kết nối và trao đổi tệp tin qua giao thức SFTP/FTPS/FTP trực tiếp với các máy chủ bên ngoài, tự động lưu trữ dữ liệu vào Amazon S3 hoặc EFS mà không cần quản lý máy chủ hay cài đặt phần mềm.

#### 🪤 Bẫy 5: Di Chuyển Cụm Dữ Liệu Hadoop HDFS Lên S3 Bằng AWS DataSync — (CM-PT2 Q06)
- **Tình huống đề thi**: *"Doanh nghiệp cần di chuyển một cụm dữ liệu phân tán Hadoop Distributed File System (HDFS) từ On-Premises lên Amazon S3 với chi phí tối ưu nhất, đồng thời đáp ứng yêu cầu mã hóa khi truyền tải và tự động xác thực tính toàn vẹn của dữ liệu."*
- **Giải pháp ĐÚNG**: Triển khai **AWS DataSync**.
  - AWS DataSync tích hợp sẵn location type hỗ trợ **HDFS**, cho phép kết nối trực tiếp vào DataNode của cụm Hadoop on-premise.
  - Tự động nén, mã hóa bằng TLS trong suốt quá trình truyền tải và thực hiện đối soát mã băm (Checksum verification) trước khi ghi vào S3 bucket.

#### 🪤 Bẫy 6: Di Chuyển File Giữa Các Hệ Thống Tệp NFS Xuyên Regions Cho Mục Đích DR — (CM-PT6 Q51)
- **Tình huống đề thi**: *"Doanh nghiệp cần sao chép định kỳ khối lượng lớn tệp tin giữa hai hệ thống tệp tin NFS đặt tại 2 AWS Regions khác nhau phục vụ kịch bản Disaster Recovery (DR) với ít công sức quản trị nhất."*
- **Giải pháp ĐÚNG**: Sử dụng **AWS DataSync** để đồng bộ NFS-to-NFS liên vùng.
  - Tốc độ truyền tải nhanh gấp 10 lần các công cụ truyền thống (như rsync hoặc script copy), hỗ trợ lập lịch định kỳ và tự động khôi phục khi đường truyền mạng bị gián đoạn.

#### 🪤 Bẫy 7: Di Chuyển Database Đòi Hỏi Quyền Can Thiệp Hệ Điều Hành Bằng RDS Custom — (CM-PT3 Q42)
- **Tình huống đề thi**: *"Doanh nghiệp muốn di chuyển cơ sở dữ liệu Oracle từ On-Premises lên AWS. Ứng dụng kế thừa bắt buộc phải cài đặt các thư viện phần mềm chuyên dụng và tiện ích trực tiếp vào hệ điều hành của máy chủ database (OS-level access). Giải pháp nào đáp ứng yêu cầu mà vẫn giữ được tính năng tự động hóa của AWS?"*
- **Các phương án bẫy**:
  - ❌ *Dùng Amazon RDS for Oracle tiêu chuẩn*: RDS tiêu chuẩn là dịch vụ hộp đen (black-box), AWS cấm hoàn toàn quyền root/admin vào OS và cấm cài phần mềm ngoài.
  - ❌ *Cài Oracle lên EC2*: Mất toàn bộ các tính năng managed tự động (automated backups, point-in-time recovery).
- **Giải pháp ĐÚNG**: Sử dụng **Amazon RDS Custom for Oracle**.
  - Cho phép người dùng toàn quyền truy cập mức hệ điều hành (SSH/RDP với quyền root/administrator) và can thiệp file system của database server, trong khi vẫn duy trì các tính năng quản lý sao lưu và vá lỗi tự động của Amazon RDS.

#### 🪤 Bẫy 8: Di Chuyển Máy Chủ Đa Nền Tảng Với Downtime Tối Thiểu: AWS MGN vs VM Import/Export — (U-PT6 Q60, TD-Set4 Q65)
- **Tình huống đề thi**: *"Doanh nghiệp cần di chuyển hàng trăm máy chủ vật lý và máy ảo VMware/Hyper-V chạy nhiều phiên bản hệ điều hành khác nhau lên Amazon EC2. Yêu cầu thời gian gián đoạn chuyển đổi (Cutover downtime) phải dưới vài phút và không làm ảnh hưởng đến hệ thống sản xuất tại chỗ trong suốt quá trình đồng bộ dữ liệu."*
- **Các phương án bẫy**:
  - ❌ *Dùng VM Import/Export*: Quá trình xuất file OVA/VMDK thủ công rất lâu, bắt buộc phải tắt máy ảo nguồn khi export để tránh lệch dữ liệu (thời gian downtime kéo dài nhiều giờ tới nhiều ngày).
  - ❌ *Dùng AWS DMS*: DMS chỉ hỗ trợ cơ sở dữ liệu quan hệ, không thể di chuyển toàn bộ hệ điều hành, cấu hình mạng và ứng dụng của máy chủ!
- **Giải pháp ĐÚNG**: Sử dụng **AWS Application Migration Service (AWS MGN)** (`TD-Set4 Q65`).
  - Cài đặt phần mềm **AWS Replication Agent** trực tiếp trên từng máy chủ nguồn.
  - Dữ liệu ổ đĩa được nhân bản liên tục ở cấp độ khối (**Block-level continuous replication**) lên vùng lưu trữ đệm AWS Staging Area qua mạng TLS mà không làm gián đoạn máy chủ đang hoạt động.
  - Hỗ trợ diễn tập chuyển đổi (**Non-disruptive cutover testing**) trước ngày chuyển giao. Khi cutover chính thức, AWS MGN tự động khởi chạy các máy chủ EC2 mới chỉ trong vòng vài phút (RPO tính bằng giây, RTO tính bằng phút).

#### 🪤 Bẫy 9: Babelfish for Aurora PostgreSQL: Giảm Thiểu Sửa Đổi Code T-SQL Khi Chuyển Từ SQL Server — (TD-Set4 Q26)
- **Tình huống đề thi**: *"Chuyển từ Microsoft SQL Server sang Aurora PostgreSQL mà không muốn tốn nhiều tháng để viết lại các câu truy vấn T-SQL và stored procedures trong ứng dụng."*
- **Các phương án bẫy**:
  - ❌ *Chỉ dùng AWS SCT và DMS*: SCT chỉ chuyển đổi schema và SQL code sang PL/pgSQL, nhưng mã nguồn ứng dụng (C#/.NET) gọi stored procedures và syntax T-SQL vẫn phải viết lại thủ công!
- **Giải pháp ĐÚNG**: Kích hoạt **Babelfish for Aurora PostgreSQL**.
  - Cho phép Aurora PostgreSQL trực tiếp lắng nghe cổng 1433 của SQL Server và hiểu cú pháp T-SQL, giúp chuyển đổi ứng dụng nhanh chóng với code modification tối thiểu.

#### 🪤 Bẫy 10: AWS DMS Homogeneous vs Heterogeneous: Khi Nào Bắt Buộc Cần AWS SCT — (TD-Set1 Q09, TD-Set5 Q34)
- **Tình huống đề thi**: *"Phân biệt khi nào chỉ cần AWS DMS và khi nào bắt buộc phải kết hợp AWS Schema Conversion Tool (AWS SCT)."*
- **Quy tắc bất biến**:
  - **Homogeneous (Cùng Engine)**: Ví dụ Oracle sang RDS Oracle, MySQL sang Aurora MySQL $\rightarrow$ Chỉ cần **AWS DMS** (hoặc native tools như mysqldump / Oracle Data Pump). DMS tự động tạo bảng và nạp dữ liệu.
  - **Heterogeneous (Khác Engine)**: Ví dụ Oracle sang Aurora PostgreSQL, SQL Server sang MySQL $\rightarrow$ Bắt buộc dùng **AWS SCT** trước để chuyển đổi schema/DDL, sau đó mới dùng **AWS DMS** để nạp và đồng bộ dữ liệu.

#### 🪤 Bẫy 11: Di Chuyển 100 TB Dữ Liệu Ngoại Tuyến Lên S3 Glacier Bằng AWS Snowball Edge — (U-PT4 Q20)
- **Tình huống đề thi**: *"Doanh nghiệp có 100 TB dữ liệu lưu trữ tại trung tâm dữ liệu On-Premises cần chuyển lên Amazon S3 Glacier để lưu kho dài hạn với chi phí thấp nhất và thời gian ngắn nhất. Đường truyền Internet của doanh nghiệp có băng thông khả dụng là 100 Mbps."*
- **Phân tích bẫy tính toán thời gian**:
  - Truyền 100 TB qua đường truyền 100 Mbps:
    $$\text{Thời gian} = \frac{100 \times 10^{12} \times 8 \text{ bits}}{100 \times 10^6 \text{ bps}} = 8{,}000{,}000 \text{ giây} \approx 92.6 \text{ ngày (hơn 3 tháng!)}$$
  - Việc truyền trực tiếp qua Internet làm nghẽn đường truyền doanh nghiệp và mất quá nhiều thời gian. Kéo đường truyền AWS Direct Connect chỉ để chuyển 1 lần là cực kỳ lãng phí chi phí thiết lập ban đầu.
- **Giải pháp ĐÚNG**: Yêu cầu thiết bị phần cứng **AWS Snowball Edge Storage Optimized (80 TB hoặc 210 TB)**.
  - Sao chép dữ liệu cục bộ qua mạng LAN nội bộ lên thiết bị Snowball Edge chỉ trong vòng 1-2 ngày, sau đó gửi trả thiết bị về AWS qua đường bưu điện.
  - AWS nạp dữ liệu vào Amazon S3, sau đó áp dụng **S3 Lifecycle Rule** để chuyển đổi đối tượng sang **Amazon S3 Glacier Flexible / Deep Archive** nhằm tối ưu chi phí lưu kho dài hạn.

#### 🪤 Bẫy 12: Chuyển Đổi Dự Phòng Active-Passive Sang Website Tĩnh S3 Bằng Route 53 — (U-PT4 Q48)
- **Tình huống đề thi**: *"Doanh nghiệp vận hành một website thương mại điện tử chính chạy trên cụm EC2 nằm sau Application Load Balancer. Khi xảy ra sự cố ngừng hoạt động (outage), doanh nghiệp muốn người dùng tự động được chuyển hướng sang một trang web tĩnh hiển thị thông báo bảo trì lưu trữ trên Amazon S3 với chi phí rẻ nhất."*
- **Các phương án bẫy**:
  - ❌ *Dựng cụm EC2 Warm Standby tại Region khác*: Quá tốn kém chi phí máy chủ chạy chờ sẵn chỉ để phục vụ một trang thông báo tĩnh.
  - ❌ *Dùng Route 53 Weighted Routing*: Weighted routing chia tỉ lệ phần trăm traffic ngẫu nhiên giữa 2 endpoint, không có cơ chế tự động chuyển hướng 100% khi hệ thống chính hỏng hóc.
- **Giải pháp ĐÚNG**: Sử dụng **Amazon Route 53 Failover Routing Policy kết hợp Route 53 Health Checks**.
  - Cấu hình bản ghi chính (**Primary Record**) trỏ tới Application Load Balancer kèm theo Route 53 Health Check giám sát endpoint chính.
  - Cấu hình bản ghi dự phòng (**Secondary Record**) trỏ tới **Amazon S3 Bucket configured as a static website** (hoặc CloudFront distribution).
  - Khi Health Check của Primary thất bại, Route 53 sẽ tự động chuyển đổi 100% truy vấn DNS sang Secondary (S3 static website) trong vòng vài giây.

#### 🪤 Bẫy 13: Đồng Bộ Hóa Cơ Sở Dữ Liệu Tự Động Không Cần Quản Trị Server Bằng AWS DMS Serverless — (U-PT4 Q55)
- **Tình huống đề thi**: *"Doanh nghiệp cần di chuyển dữ liệu ban đầu (Full Load) và sao chép liên tục các thay đổi (Change Data Capture - CDC) theo thời gian thực từ cơ sở dữ liệu Oracle tại chỗ lên Amazon RDS for Oracle. Doanh nghiệp muốn giải pháp hoàn toàn tự động mở rộng theo lưu lượng, không phải tự quản trị, cấu hình dung lượng máy chủ hay lo lắng về việc cấp phát tài nguyên replication instance."*
- **Các phương án bẫy**:
  - ❌ *Sử dụng AWS Glue*: AWS Glue là công cụ ETL serverless theo lô (batch-oriented), không chuyên dùng cho việc đồng bộ CDC thời gian thực từng transaction của cơ sở dữ liệu OLTP.
  - ❌ *Tự cấu hình cụm AWS DMS Replication Instance truyền thống*: Đòi hỏi kỹ sư phải tự ước tính dung lượng CPU/RAM, chọn loại instance (`dms.c5` hay `dms.t3`) và tự giám sát điều chỉnh tài nguyên khi tải thay đổi.
- **Giải pháp ĐÚNG**: Triển khai **AWS DMS Serverless**.
  - AWS DMS Serverless tự động cấp phát, giám sát và co giãn dung lượng máy chủ nhân bản (tính bằng đơn vị DMS Capacity Units - DCU) dựa trên khối lượng dữ liệu thực tế di chuyển.
  - Hỗ trợ đầy đủ cả 2 giai đoạn: Full Load và Ongoing Replication (CDC) mà không yêu cầu người dùng phải quản lý bất kỳ hạ tầng máy chủ nào.

#### 🪤 Bẫy 14: AWS Backup Vault Lock: Phân Biệt Governance Mode vs Compliance Mode & Phòng Chống Ransomware — (CM-PT1 Q58)
- **Tình huống đề thi**: *"Doanh nghiệp tài chính cần đảm bảo tất cả các bản sao lưu cơ sở dữ liệu và ổ đĩa máy chủ (EBS, RDS) tuân thủ quy chuẩn WORM (Write Once, Read Many). Để ngăn chặn mã độc tống tiền (Ransomware) hoặc tài khoản Root bị xâm phạm xóa các bản sao lưu, chính sách phải đảm bảo rằng KHÔNG AI, kể cả tài khoản AWS Root hay bộ phận hỗ trợ kỹ thuật AWS, có quyền xóa bản sao lưu trước khi hết thời hạn lưu trữ. Giải pháp nào đáp ứng đúng?"*
- **Các phương án bẫy**:
  - ❌ *Cấu hình AWS Backup Vault Lock ở chế độ Governance Mode*: Sai vì trong Governance Mode, người dùng có các quyền IAM đặc quyền (`backup:DeleteBackupVaultAccessPolicy`, `backup:PutBackupVaultLockConfiguration`) hoặc tài khoản Root vẫn có thể xóa bản backup.
  - ❌ *Sử dụng S3 Object Lock cho toàn bộ dữ liệu*: Sai vì S3 Object Lock chỉ bảo vệ các đối tượng lưu trữ trực tiếp trong S3 bucket, không thể trực tiếp khóa và bảo vệ các điểm khôi phục của EBS snapshot, RDS database instances hay DynamoDB tables.
  - ❌ *Dùng IAM Deny Policy gắn vào tài khoản Root*: Sai vì IAM Policy gắn vào IAM User/Role, không thể ngăn chặn Root account thực hiện quyền tối cao xóa tài nguyên ngoại trừ thông qua Service Control Policies (SCP) hoặc tính năng chuyên dụng như Vault Lock Compliance Mode.
- **Giải pháp ĐÚNG**: Kích hoạt **AWS Backup Vault Lock ở chế độ Compliance Mode**.
  - Compliance Mode khóa cứng toàn bộ Backup Vault theo chuẩn WORM.
  - Sau khi hết thời gian ân hạn (grace time tối thiểu 72 giờ), không một ai (kể cả Root User và AWS Support) có thể xóa điểm khôi phục, giảm thời hạn lưu trữ, hoặc xóa Vault.

#### 🪤 Bẫy 15: Lập Bản Đồ Phụ Thuộc Ứng Dụng (Application Dependency Mapping): Agent-based vs Agentless Discovery — (TD-Set2 Q14)
- **Tình huống đề thi**: *"Doanh nghiệp muốn lập kế hoạch di chuyển một hệ thống gồm hàng trăm máy chủ vật lý (bare-metal) và máy ảo on-premises lên AWS. Trước khi lên lịch trình di chuyển theo từng đợt (migration waves), nhóm kiến trúc cần xác định chính xác các ứng dụng phụ thuộc vào nhau như thế nào, các tiến trình (processes) đang chạy trên từng OS, và các kết nối mạng cổng TCP vào/ra (inbound/outbound network connections). Giải pháp khảo sát nào là phù hợp nhất?"*
- **Các phương án bẫy**:
  - ❌ *Sử dụng AWS Agentless Discovery Connector*: Sai vì Agentless Connector chỉ triển khai được trên môi trường VMware vCenter, không thể thu thập thông tin từ máy chủ vật lý bare-metal. Quan trọng hơn, Agentless Connector KHÔNG thể xem được các tiến trình OS nội bộ và KHÔNG thu thập được luồng kết nối mạng (Network Connection Mapping).
  - ❌ *Sử dụng AWS Systems Manager Inventory*: Sai vì SSM Inventory dùng để quản lý cấu hình phần mềm trên các máy chủ đã cài SSM Agent phục vụ vận hành, không chuyên dụng để lập bản đồ mạng và phân tích làn sóng di chuyển lên mây.
- **Giải pháp ĐÚNG**: Cài đặt **AWS Application Discovery Agent** trên từng máy chủ nguồn (**Agent-based Discovery**).
  - Hoạt động trên cả máy chủ vật lý và máy ảo (Windows & Linux).
  - Thu thập danh sách tiến trình đang chạy, mức sử dụng CPU/RAM/Disk, và **toàn bộ dữ liệu kết nối mạng vào/ra (Inbound/Outbound IP và Port)** để lập bản đồ phụ thuộc ứng dụng chính xác 100%.

#### 🪤 Bẫy 16: Quản Trị và Giám Sát Tập Trung Tiến Độ Nhiều Công Cụ Di Chuyển Bằng AWS Migration Hub — (TD-Set2 Q35)
- **Tình huống đề thi**: *"Doanh nghiệp đang thực hiện một dự án di chuyển quy mô lớn lên AWS, kết hợp đồng thời nhiều công cụ: AWS Application Migration Service (MGN) cho máy chủ, AWS Database Migration Service (DMS) cho cơ sở dữ liệu, và một số công cụ di chuyển của đối tác bên thứ ba. Giám đốc CNTT cần một bảng điều khiển tập trung duy nhất để giám sát trạng thái và tiến độ di chuyển của toàn bộ các ứng dụng nghiệp vụ mà không cần đăng nhập vào từng dịch vụ riêng rẽ. Dịch vụ nào cung cấp tính năng này?"*
- **Các phương án bẫy**:
  - ❌ *Sử dụng AWS Control Tower*: Control Tower dùng để thiết lập Landing Zone và quản trị môi trường đa tài khoản AWS (guardrails, SCPs), không phải công cụ theo dõi tiến độ di chuyển ứng dụng.
  - ❌ *Sử dụng AWS Systems Manager*: SSM là dịch vụ quản lý vận hành máy chủ (patching, run commands), không có giao diện tổng hợp tiến độ di chuyển từ MGN/DMS/Partner.
- **Giải pháp ĐÚNG**: Sử dụng **AWS Migration Hub**.
  - AWS Migration Hub cung cấp giao diện tập trung (**Single Pane of Glass**) kết nối với AWS MGN, AWS DMS, và Partner Tools.
  - Cho phép gom nhóm các máy chủ thành ứng dụng nghiệp vụ (Applications) và theo dõi trạng thái di chuyển từng bước xuyên suốt toàn bộ dự án.

#### 🪤 Bẫy 17: AWS Data Transfer Terminal vs AWS Snowball Edge Khi Di Chuyển Hàng Trăm Terabytes — (TD-Set2 Q52, TD-Set2 Q63)
- **Tình huống đề thi**: *"Doanh nghiệp có lượng dữ liệu lưu trữ khổng lồ từ 80 TB đến 250 TB trên các thiết bị lưu trữ vật lý di động và muốn đưa lên Amazon S3 / EFS với thời gian nhanh nhất mà không phải chờ đợi đơn vị bưu chính giao nhận thiết bị Snowball đến tận văn phòng rồi gửi ngược lại." (`TD-Set2 Q52`, `TD-Set2 Q63`)*
- **Phân biệt 2 giải pháp vật lý trong đề thi mới**:
  - **AWS Data Transfer Terminal**: Trạm kết nối vật lý tốc độ cao (băng thông cáp quang lên tới **400 Gbps**) được đặt tại các địa điểm trung tâm của AWS. Khách hàng có thể trực tiếp mang các thiết bị lưu trữ / ổ cứng di động đến cắm vào trạm để chuyển dữ liệu trực tiếp vào Amazon S3 hoặc EFS trong vòng vài giờ mà không cần chờ vận chuyển bưu chính (`TD-Set2 Q52`, `TD-Set2 Q63`).
  - **AWS Snowball Edge**: Thiết bị lưu trữ vật lý do AWS gửi đến cơ sở của khách hàng qua đường bưu điện (chuyển phát nhanh 3–5 ngày). Khách hàng sao chép dữ liệu vào Snowball qua mạng LAN nội bộ, sau đó gửi trả thiết bị về trung tâm dữ liệu AWS để nạp vào S3 (`CM-PT4 Q23`, `U-PT4 Q20`).
  - **Dấu hiệu nhận biết trong đề thi**: Nếu đề bài nhấn mạnh vào việc "khách hàng mang thiết bị đến trạm kết nối tốc độ cao của AWS" $\rightarrow$ Chọn **AWS Data Transfer Terminal**. Nếu đề bài yêu cầu "AWS gửi thiết bị phần cứng tới trung tâm dữ liệu của công ty" $\rightarrow$ Chọn **AWS Snowball Edge**.

#### 🪤 Bẫy 18: AWS Application Discovery Service & Thiết Lập Home Region Bắt Buộc Trên Migration Hub — (CM-PT4 Q39)
- **Tình huống đề thi**: *"Trước khi tiến hành di chuyển quy mô lớn, doanh nghiệp sử dụng AWS Application Discovery Service để thu thập thông tin về cấu hình máy chủ, phần mềm và các kết nối mạng. Khi bắt đầu thiết lập trên AWS Migration Hub, kiến trúc sư cần lưu ý ràng buộc cấu hình sống còn nào?" (`CM-PT4 Q39`)*
- **Ràng buộc Home Region bất biến của AWS Migration Hub**:
  - Khi kích hoạt AWS Migration Hub lần đầu tiên, bạn **BẮT BUỘC PHẢI CHỌN MỘT HOME REGION**!
  - Home Region là nơi AWS lưu trữ toàn bộ dữ liệu khám phá (Discovery data) và siêu dữ liệu theo dõi tiến độ di chuyển.
  - **LƯU Ý CỐT LÕI**: Một khi Home Region đã được chọn, **BẠN TUYỆT ĐỐI KHÔNG THỂ THAY ĐỔI HOẶC DI CHUYỂN HOME REGION SANG REGION KHÁC**! Mọi dữ liệu từ Application Discovery Service và các công cụ di chuyển đều phải được chuyển về Home Region này.

#### 🪤 Bẫy 19: Bộ Ba Quản Trị Sao Lưu Nâng Cao: Audit Manager, Vault Lock Compliance Mode & Cross-Account Copy — (CM-PT1 Q31, CM-PT1 Q58, CM-PT1 Q57, CM-PT3 Q41, CM-PT4 Q26, U-PT4 Q54)
- **AWS Backup Audit Manager** (`CM-PT1 Q31`): Cung cấp các khung đánh giá tự động (Auditing Frameworks) để theo dõi và chứng minh tính tuân thủ của các chính sách sao lưu đối với các tiêu chuẩn pháp lý (HIPAA, PCI-DSS, ISO 27001), tự động tạo báo cáo kiểm toán định kỳ.
- **AWS Backup Vault Lock (Compliance Mode vs Governance Mode)** (`CM-PT1 Q58`):
  - **Compliance Mode**: Khóa bất biến WORM (Write Once, Read Many). Sau thời gian ân hạn (grace time tối thiểu 72 giờ = 3 ngày), **KHÔNG MỘT AI (kể cả tài khoản AWS Root hay Support của AWS) CÓ THỂ XÓA HOẶC SỬA BẢN SAO LƯU** cho đến khi hết thời hạn Retention Period. Đây là lá chắn tối thượng chống mã độc tống tiền (Ransomware).
  - **Governance Mode**: Vẫn cho phép người dùng có quyền IAM đặc biệt (`backup:DeleteRecoveryPoint`) xóa bản sao lưu.
- **Cross-Account & Cross-Region Backup Copy** (`CM-PT1 Q57`, `CM-PT4 Q26`, `U-PT4 Q54`): Tự động sao chép các điểm phục hồi (Recovery Points) sang một Region thứ hai (cho DR) và sang một **AWS Account độc lập trong AWS Organizations** (cho Security Isolation, chống trường hợp tài khoản chính bị hacker chiếm đoạt).

#### 🪤 Bẫy 20: AWS DataSync Cho Sao Chép Cloud-to-Cloud & Truyền Tải Riêng Tư Qua VPC Endpoint — (TD-Set8 Q23, U-PT2 Q31, CM-PT5 Q46, CM-PT6 Q08)
- **Sao chép dữ liệu Cloud-to-Cloud bằng AWS DataSync** (`TD-Set8 Q23`):
  - Không chỉ dùng từ On-Premises lên Cloud, AWS DataSync hỗ trợ sao chép định kỳ hàng triệu tệp tin giữa các dịch vụ lưu trữ ngay trên AWS: **S3 sang EFS, S3 sang FSx, hoặc EFS xuyên Region**.
  - Tự động nén, mã hóa TLS và xác thực toàn vẹn dữ liệu (Data Integrity Verification) với chi phí thấp hơn nhiều so với việc duy trì các máy chủ EC2 tự chạy rsync.
- **Truyền tải dữ liệu an toàn qua PrivateLink (Interface VPC Endpoint)** (`U-PT2 Q31`, `CM-PT5 Q46`, `CM-PT6 Q08`):
  - Khi cần truyền dữ liệu nhạy cảm từ On-Premises lên AWS qua kết nối AWS Direct Connect hoặc Site-to-Site VPN mà **chính sách bảo mật cấm tuyệt đối dữ liệu đi qua Internet công cộng**:
  - Khởi tạo **AWS DataSync Agent** trong mạng on-premise $\rightarrow$ Cấu hình Agent kết nối vào AWS thông qua **Interface VPC Endpoint (AWS PrivateLink)** được tạo trong VPC. Toàn bộ luồng dữ liệu truyền tải sẽ đi hoàn toàn trong mạng riêng an toàn.

#### 🪤 Bẫy 21: AWS DMS Di Chuyển NoSQL Sang DynamoDB & Cặp Đôi SCT + DMS — (TD-Set2 Q53, U-PT4 Q55, CM-PT5 Q44, U-PT1 Q61, U-PT3 Q61)
- **Di chuyển NoSQL sang Amazon DynamoDB bằng AWS DMS** (`TD-Set2 Q53`):
  - AWS DMS hỗ trợ nguồn dữ liệu NoSQL như **MongoDB** hoặc **Apache Cassandra** (chạy trên EC2 hoặc on-premise) và đích đến là **Amazon DynamoDB**. DMS tự động chuyển đổi các document JSON thành các item trong bảng DynamoDB.
- **Khi nào BẮT BUỘC dùng AWS Schema Conversion Tool (SCT)**:
  - **Homogeneous (Cùng loại động cơ)**: MySQL -> RDS MySQL, Oracle -> RDS Oracle $\rightarrow$ Chỉ cần **AWS DMS đơn thuần** (hoặc Native Dump/Restore).
  - **Heterogeneous (Khác loại động cơ)**: Oracle / SQL Server -> Aurora PostgreSQL $\rightarrow$ **BẮT BUỘC KẾT HỢP CẢ HAI**: Sử dụng **AWS SCT** để chuyển đổi Schema, View, Index, Stored Procedures, sau đó sử dụng **AWS DMS** để nạp dữ liệu và đồng bộ CDC liên tục (`CM-PT5 Q44`, `U-PT3 Q61`).
- **AWS DMS Serverless** (`U-PT4 Q55`): Tự động cấp phát và co giãn năng lực replication theo đơn vị DMS Capacity Units (DCU) dựa trên khối lượng dữ liệu thực tế, giải phóng kỹ sư khỏi việc tính toán cỡ Replication Instance.

#### 🪤 Bẫy 22: Chiến Lược DR Bằng Cross-Region AMI Copy vs AWS Elastic Disaster Recovery (AWS DRS) — (CM-PT6 Q49, TD-Set6 Q11)
- **So sánh 2 giải pháp DR cho máy chủ (EC2 & On-Premises)**:
  - **Cross-Region AMI Copy + AWS CloudFormation** (`CM-PT6 Q49`):
    - Hoạt động: Định kỳ sao chép AMI và EBS Snapshot sang Region phụ. Khi thảm họa xảy ra, chạy template CloudFormation để launch lại máy ảo EC2 từ AMI đã copy.
    - Đặc điểm: Chi phí cực kỳ rẻ (chỉ trả tiền lưu trữ AMI/Snapshot trên S3), phù hợp khi yêu cầu **RTO $< 4$ giờ** và **RPO tính bằng giờ** (theo tần suất snapshot).
  - **AWS Elastic Disaster Recovery (AWS DRS)** (`TD-Set6 Q11`):
    - Hoạt động: Cài đặt DRS Agent trên máy chủ nguồn (vật lý, VMware, hoặc EC2 Region A). Agent liên tục sao chép dữ liệu ở tầng khối (Block-level replication) vào một khu vực lưu trữ đệm (**Staging Area**) giá rẻ trên AWS Region B.
    - Đặc điểm: Mang lại **RPO tính bằng giây ($\le 60\text{s}$)** và **RTO tính bằng phút hoặc dưới 1 giờ ($\le 1\text{h}$)**. Không cần chạy máy chủ dự phòng đắt đỏ 24/7, tiết kiệm hơn 80% chi phí so với mô hình Warm Standby truyền thống!

---

### 📊 III. Ma Trận Quyết Định Công Cụ Di Chuyển & DR Nhanh (Exam Decision Matrix)

| Tình huống / Yêu cầu trong đề thi | Giải pháp chuẩn AWS | Giải pháp bị loại & Lý do | Nguồn thực chứng |
|:---|:---|:---|:---|
| **Di chuyển 80-250 TB dữ liệu cắm trực tiếp tại trạm kết nối AWS** | **AWS Data Transfer Terminal (400 Gbps physical terminal)** | Snowball Edge (mất 3-5 ngày chờ bưu điện giao nhận) | `TD-Set2 Q52`, `TD-Set2 Q63` |
| **Di chuyển 100 TB dữ liệu offline bưu chính lên S3 Glacier** | **AWS Snowball Edge + S3 Lifecycle to Glacier** | Truyền qua Internet 100 Mbps (mất > 92 ngày gây nghẽn) | `U-PT4 Q20` |
| **Cấu hình Migration Hub bắt buộc chọn và không thể đổi** | **Home Region (cố định vĩnh viễn sau khi chọn)** | Có thể đổi Home Region bất kỳ lúc nào (sai hoàn toàn) | `CM-PT4 Q39` |
| **Khóa bản sao lưu chống Ransomware, Root không thể xóa** | **AWS Backup Vault Lock (Compliance Mode)** | Governance Mode (Root hoặc IAM admin vẫn xóa được) | `CM-PT1 Q58` |
| **Tự động kiểm toán tuân thủ chính sách sao lưu và tạo report** | **AWS Backup Audit Manager** | AWS Config đơn thuần (không chuyên sâu báo cáo audit backup) | `CM-PT1 Q31` |
| **Sao chép bản sao lưu sang tài khoản bảo mật độc lập** | **AWS Backup Cross-Account Backup Copy** | Snapshot thủ công (khó quản lý tập trung và tự động) | `CM-PT1 Q57`, `U-PT4 Q54` |
| **Đồng bộ file Cloud-to-Cloud giữa S3 và EFS định kỳ** | **AWS DataSync (Cloud-to-Cloud transfer)** | Tự dựng EC2 chạy rsync script (tốn chi phí và công quản trị) | `TD-Set8 Q23` |
| **Truyền tải DataSync riêng tư qua Direct Connect không ra Net** | **AWS DataSync + Interface VPC Endpoint (PrivateLink)** | Truyền qua Public Internet (vi phạm chính sách an ninh mạng) | `U-PT2 Q31`, `CM-PT5 Q46` |
| **Di chuyển MongoDB/Cassandra trên EC2 sang DynamoDB** | **AWS Database Migration Service (DMS NoSQL Target)** | AWS SCT (SCT chỉ chuyển schema RDBMS quan hệ) | `TD-Set2 Q53` |
| **Đổi engine Oracle/MSSQL sang Aurora PostgreSQL** | **AWS SCT (Schema) + AWS DMS (Dữ liệu)** | AWS DataSync (không chuyển đổi schema DB) | `TD-Set1 Q09`, `TD-Set5 Q34` |
| **Di chuyển máy chủ RTO < 4h, chi phí rẻ nhất** | **Cross-Region AMI Copy + AWS CloudFormation** | Warm Standby chạy máy 24/7 (lãng phí tiền bạc) | `CM-PT6 Q49` |
| **DR máy chủ vật lý/VMware với RPO $\le 60\text{s}$, RTO $\le 1\text{h}$** | **AWS Elastic Disaster Recovery (AWS DRS - Staging Area)** | Multi-Region Active-Active (chi phí đắt gấp nhiều lần) | `TD-Set6 Q11` |
| **Lập bản đồ phụ thuộc mạng (Inbound/Outbound IP:Port)** | **AWS Application Discovery Agent (Agent-based)** | Agentless Connector (không xem được tiến trình & network connections) | `TD-Set2 Q14` |
| **Khảo sát máy ảo VMware vCenter không cài phần mềm vào OS** | **AWS Agentless Discovery Connector (OVA)** | Agent-based (yêu cầu cài đặt phần mềm lên từng OS) | `TD-Set2 Q14` |
| **Theo dõi tiến độ di chuyển từ nhiều công cụ (MGN, DMS, Partner)** | **AWS Migration Hub** | AWS Control Tower / AWS Systems Manager | `TD-Set2 Q35` |
| **Ước tính TCO so sánh chi phí On-Premises vs AWS** | **AWS Migration Evaluator (TSO Logic)** | AWS Cost Explorer (chỉ phân tích chi tiêu tài nguyên AWS đã dùng) | Chuẩn AWS |
| **Failover Active-Passive sang web thông báo bảo trì** | **Route 53 Failover Routing + S3 Static Website** | Weighted Routing (chỉ chia tỉ lệ tải, không tự động failover) | `U-PT4 Q48` |
| **Đồng bộ CDC DB liên tục không cần quản trị máy chủ** | **AWS DMS Serverless (Auto-scaling DCUs)** | AWS Glue (chuyên ETL theo batch, không hỗ trợ CDC OLTP) | `U-PT4 Q55` |
| **Di chuyển máy ảo/vật lý Lift-and-Shift lên EC2 (Downtime thấp)** | **AWS Application Migration Service (MGN)** | VM Import/Export (downtime nhiều giờ do phải tắt máy) | `TD-Set4 Q65` |
| **Chuyển SQL Server sang Aurora PostgreSQL ít sửa code nhất** | **Babelfish for Aurora PostgreSQL + SCT + DMS** | Viết lại toàn bộ code ứng dụng sang PostgreSQL | `TD-Set4 Q26` |
| **Tập tin Windows SMB, tích hợp AD, DFS** | **Amazon FSx for Windows File Server** | Amazon EFS (chỉ hỗ trợ giao thức Linux NFS) | `TD-Set2 Q28` |
| **Đồng bộ FSx Single-AZ sang Multi-AZ** | **Tạo FSx Multi-AZ mới + AWS DataSync** | Sửa in-place trên FSx cũ (AWS không hỗ trợ) | `TD-Set1 Q05` |
| **Ứng dụng On-Premises mount S3 như ổ NFS cục bộ** | **AWS Storage Gateway (S3 File Gateway)** | AWS Direct Connect đơn thuần | `TD-Set1 Q20` |
| **Truyền nhận file SFTP với bên thứ ba ít overhead** | **AWS Transfer Family (SFTP Connectors)** | Tự dựng EC2 SFTP (tốn công quản trị OS) | `TD-Set2 Q05` |
| **Di chuyển cụm Hadoop HDFS sang Amazon S3** | **AWS DataSync (hỗ trợ native HDFS)** | Copy thủ công qua script (chậm & thiếu verify) | Chuẩn AWS |
| **Đồng bộ file NFS giữa 2 Regions cho kịch bản DR** | **AWS DataSync (NFS-to-NFS Cross-Region)** | rsync / script định kỳ (dễ gián đoạn khi đứt mạng) | Chuẩn AWS |
| **Di chuyển DB Oracle cần can thiệp quyền Root OS** | **Amazon RDS Custom for Oracle** | RDS Standard (AWS cấm truy cập root OS) | Chuẩn AWS |
| **Di chuyển web app không downtime bằng định tuyến** | **Route 53 Weighted Routing (50/50 cutover)** | Cắt DNS tức thì mà không test tải thực tế | `TD-Set5 Q32` |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### Tổ chức migration wave khi nhiều ứng dụng dùng chung dữ liệu (SAP-C03)

Một cửa hàng có checkout và sổ kho cùng cập nhật một database trong giao dịch đồng bộ. Báo cáo đêm chỉ đọc bản export. Thu thập luồng gọi, chủ sở hữu, dung lượng và thời điểm batch từ cả số liệu quan sát lẫn nhóm ứng dụng. Xếp checkout, sổ kho và database vào cùng nhóm phụ thuộc. Có thể chuyển báo cáo ở wave khác nếu kiểm tra được hợp đồng dữ liệu và kết nối qua giai đoạn chuyển tiếp. Lịch chuyển còn phụ thuộc vào cửa sổ dừng ghi, đường mạng và khả năng hỗ trợ của đội trực. [AWS Prescriptive Guidance về lập wave](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/wave-planning.html)

| Mốc trong runbook | Người chịu trách nhiệm | Bằng chứng để đi tiếp |
|---|---|---|
| Trước cutover | Chủ ứng dụng và nhóm nền tảng | Kiểm thử giao dịch trên đích, xác nhận DNS, quyền, dung lượng, backup và thời gian khôi phục qua diễn tập. |
| Khóa ghi tại nguồn | Chủ database | Dừng cả worker và batch có quyền ghi. Chờ giao dịch cuối tới đích, rồi đối chiếu mã giao dịch và tổng tiền ở cùng mốc. |
| Mở lưu lượng tại đích | Chủ ứng dụng | Kiểm tra luồng đặt hàng từ đầu đến cuối. Ghi thời điểm đích bắt đầu nhận ghi để biết dữ liệu nào cần chuyển ngược nếu rollback. |
| Bàn giao vận hành | Trưởng ca | Đối soát sau cutover, theo dõi lỗi và backlog qua một chu kỳ nghiệp vụ. Chỉ kết thúc sao chép khi người có thẩm quyền chấp nhận kết quả. |

**Bài tập quyết định.** Cửa sổ gián đoạn là 30 phút. Ở phút 18, kiểm thử phát hiện chênh hai đơn và hệ thống đích đã nhận đơn mới. Quay về nguồn cần ít nhất 15 phút theo diễn tập. Hãy xác định (1) thời điểm quyết định rollback muộn nhất trong kế hoạch ban đầu và (2) điều phải xác minh trước khi ghi lại tại nguồn. **Đối chiếu:** phút 15 là mốc muộn nhất ngay cả khi chưa tính dự phòng. Ở phút 18, trưởng ca phải báo nguy cơ vượt cửa sổ, xác định nguồn dữ liệu chuẩn, đối soát các đơn mới và chọn sửa tiếp ở đích hoặc đồng bộ ngược trước khi mở lại nguồn. Chỉ đổi DNS sẽ để hai phía giữ lịch sử giao dịch khác nhau. [AWS hướng dẫn cutover và rollback sau khi đã có dữ liệu mới](https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html)

### Quy Trình Tự Động Chuyển Đổi Dự Phòng Đa Vùng (Cross-Region DR Failover) với Route 53 & RDS

```mermaid
sequenceDiagram
    autonumber
    actor User as Người Dùng Toàn Cầu
    participant R53 as Amazon Route 53 (Failover Routing)
    participant Primary as Region Chính (Singapore - Active)
    participant Secondary as Region Dự Phòng (Tokyo - Standby)
    participant PrimaryDB as Aurora Primary DB
    participant ReplicaDB as Aurora Cross-Region Read Replica

    User->>R53: Truy cập https://app.company.com
    R53->>Primary: Định tuyến tới Region Singapore (Health Check: Healthy)
    PrimaryDB->>ReplicaDB: Đồng bộ hóa dữ liệu liên tục (Replication Lag < 1s)

    Note over Primary: SỰ CỐ THẢM HỌA: Mất điện toàn bộ Region Singapore!
    R53->>Primary: Health Check thất bại (Timeout 3 lần liên tiếp)
    Note over R53: Route 53 tự động đánh dấu Primary là UNHEALTHY
    
    R53->>Secondary: Tự động chuyển 100% lưu lượng DNS sang Region Tokyo
    Secondary->>ReplicaDB: Thăng cấp (Promote) Read Replica thành Primary Read/Write DB
    Secondary->>Secondary: Auto Scaling Group mở rộng số lượng máy chủ Web/App
    User->>R53: Truy vấn lại DNS
    R53-->>User: Trả về địa chỉ IP của Load Balancer tại Region Tokyo
    User->>Secondary: Hệ thống hoạt động trở lại bình thường (RTO < 5 phút)!
```

---

## 4. Bảng Tích Hợp với Các Dịch Vụ AWS Khác (Integration Table)

| Related AWS Service | Purpose (Mục đích tích hợp) | Integration Method (Phương thức tích hợp) | Practical Example (Ví dụ thực tiễn) |
| :--- | :--- | :--- | :--- |
| **Amazon Route 53** | Tự động chuyển đổi lưu lượng người dùng sang Region dự phòng | **Failover Routing Policy** | Khi Route 53 phát hiện Region Singapore bị sập, tự động chuyển hướng toàn bộ DNS sang Region Tokyo. |
| **AWS Backup** | Tự động hóa lịch trình sao lưu tập trung xuyên Region và xuyên tài khoản | Cross-Region & Cross-Account Backup | Tự động sao chép các bản backup của RDS từ tài khoản Production sang một tài khoản riêng biệt (Backup Vault Lock). |
| **Amazon S3** | Nơi tiếp nhận dữ liệu di chuyển từ On-Premises | DMS Target / Snowball Destination | Sử dụng AWS DMS đẩy dữ liệu dạng file Parquet lên S3 để xây dựng Data Lake phân tích dữ liệu lớn. |
| **Amazon CloudWatch** | Giám sát độ trễ đồng bộ dữ liệu (Replication Lag) | Metric Alarms (`CDCLatencyTarget`) | Bắn cảnh báo cho đội ngũ kỹ sư nếu độ trễ đồng bộ của tác vụ DMS CDC vượt quá 60 giây. |
| **AWS Systems Manager** | Tự động hóa kịch bản chuyển đổi dự phòng (Failover Runbooks) | SSM Automation Document | Kích hoạt kịch bản thăng cấp database replica và mở rộng ASG chỉ bằng một nút bấm khi xảy ra thảm họa. |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

### So sánh các giải pháp Khắc phục Thảm họa và Di chuyển Dữ liệu

| Tiêu chuẩn so sánh | AWS DRS | AWS Application Migration (MGN) | AWS DMS | AWS Backup | AWS DataSync |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mục đích chính** | **Khắc phục thảm họa liên tục (Disaster Recovery)**. | **Di chuyển máy chủ lên mây một lần (Lift-and-Shift)**. | **Di chuyển và đồng bộ cơ sở dữ liệu (Database Migration)**. | **Sao lưu và khôi phục dữ liệu tập trung dựa trên chính sách**. | **Đồng bộ hóa tệp tin và đối tượng lưu trữ dung lượng lớn**. |
| **Tầng dữ liệu tác động** | Cấp độ khối ổ đĩa (**Block-level**). | Cấp độ khối ổ đĩa (**Block-level**). | Tầng dữ liệu cơ sở dữ liệu (**Transaction Log / CDC**). | Cấp độ snapshot và sao lưu tài nguyên AWS. | Tầng hệ thống tệp tin mạng (**File/Object-level** qua NFS/SMB/S3). |
| **Thời gian vận hành** | Chạy liên tục **24/7/365** ở chế độ dự phòng. | Chạy tạm thời trong vài tuần cho đến ngày Cut-over. | Chạy tạm thời hoặc duy trì sao chép liên tục. | Chạy theo lịch trình định kỳ (Cron schedule). | Chạy định kỳ hoặc chạy theo đợt đồng bộ dữ liệu. |
| **Tác động đến máy chủ nguồn** | Rất thấp (Agent nén block-level nhẹ). | Rất thấp (Agent nén block-level nhẹ). | Đọc transaction logs, tiêu tốn một phần nhỏ I/O database. | Không ảnh hưởng (sử dụng API snapshot nền của AWS). | Sử dụng DataSync Agent on-prem tối ưu hóa đường truyền mạng. |
| **Khả năng diễn tập (Drills)** |  **Hỗ trợ diễn tập định kỳ** không ảnh hưởng hệ thống nguồn. | Hỗ trợ kiểm thử Cut-over (Testing instances). | Hỗ trợ chạy thử nghiệm trên database đích độc lập. | Hỗ trợ tính năng kiểm tra phục hồi (Restore Testing). | Hỗ trợ kiểm tra toàn vẹn dữ liệu (Data verification). |
| **Mô hình tính phí** | Phí theo giờ trên từng máy chủ nguồn (\$0.03/h) + Staging EBS. | Miễn phí 90 ngày đầu tiên cho mỗi server di chuyển. | Tính phí theo giờ máy chủ replication instance + storage. | Tính theo dung lượng backup Warm (\$0.05/GB) và Cold (\$0.01/GB). | **\$0.0125 / GB** dữ liệu truyền tải thành công. |

---

## 6. Mô Hình Tính Phí & Chiến Lược Tối Ưu Chi Phí (FinOps & Cost Optimization)

### 6.1. Bảng Cấu Trúc Định Giá Chi Tiết

| Thành phần Dịch Vụ | Đơn giá AWS niêm yết (us-east-1) | Cơ chế đo lường | Ghi chú tối ưu hóa chi phí FinOps |
| :--- | :--- | :--- | :--- |
| **AWS DRS (Bản quyền Server)** | **\$0.03 / giờ / server** (~\$21.60/tháng) | Tính trên mỗi máy chủ nguồn đang sao chép | Rẻ hơn 70% so với việc nuôi máy chủ EC2 cấu hình lớn chạy không tải 24/7. |
| **AWS DRS Staging Storage** | **\$0.08 / GB / tháng** (gp3) hoặc \$0.045/GB (st1) | Tính theo dung lượng ổ đĩa Staging | Sử dụng ổ đĩa dung lượng thấp và gom 1 Staging EC2 cho nhiều máy chủ. |
| **AWS DMS Replication Instance** | `dms.t3.medium`: **\$0.07 / giờ**<br>`dms.c5.xlarge`: **\$0.30 / giờ** | Tính theo giờ máy chủ chạy | Dùng instance lớn cho Full Load, hạ cấu hình xuống t3.medium cho CDC và xóa ngay khi cut-over. |
| **AWS DataSync** | **\$0.0125 / GB** (\$12.50 / TB) | Tính theo dung lượng dữ liệu truyền | Dùng bộ lọc loại trừ các thư mục rác, file tạm để tránh tốn cước truyền tải. |
| **AWS Snowball Edge (80 TB)** | **\$300 trọn gói** (10 ngày sử dụng) | \$30 / ngày từ ngày thứ 11 trở đi | Miễn phí hoàn toàn cước nạp dữ liệu vào S3 (Data Ingress = \$0.00). |
| **AWS Backup (Warm Storage)** | **\$0.05 / GB / tháng** | Tính theo dung lượng snapshot | Tự động chuyển sang Cold Storage sau 30 ngày để giảm 80% chi phí. |
| **AWS Backup (Cold Storage / Archive)** | **\$0.01 / GB / tháng** | Tiết kiệm 80% so với Warm Storage | Dành cho các bản backup lưu trữ dài hạn từ 1 đến 7 năm phục vụ quy chuẩn pháp lý. |

---

### 6.2. 5 Kịch Bản Tối Ưu Hóa Chi Phí Thực Tế (FinOps Scenarios)

#### Kịch bản 1: Tối ưu chi phí DR bằng AWS Elastic Disaster Recovery (AWS DRS vs Warm Standby)
- **Bối cảnh**: Doanh nghiệp có 25 máy chủ ứng dụng (mỗi máy `m5.large` = \$0.096/giờ). Kỹ sư duy trì 25 máy ảo này chạy không tải 24/7 ở Region dự phòng theo chiến lược Warm Standby.
- **Tính toán chi phí Warm Standby**:
  $$\text{Cost}_{\text{WarmStandby}} = 25 \times \$0.096 \times 730 \text{ giờ} = \$1{,}752/\text{tháng} \quad (\$21{,}024/\text{năm})$$
- **Giải pháp tối ưu bằng AWS DRS**:
  - Bản quyền DRS: \(25 \text{ servers} \times 0.03\$/\text{giờ} \times 730 \text{ giờ} = 547.50\$/\text{tháng}\).
  - Vùng đệm Staging Area: Chỉ cần 2 máy chủ nhỏ gom dữ liệu `t3.small` (\(0.0208 \times 730 \times 2 \approx 30.37\$\)) và ổ đĩa lưu trữ gp3/st1 giá rẻ (~\$180/tháng):
  $$\text{Cost}_{\text{DRS}} = \$547.50 + \$30.37 + \$180 = \$757.87/\text{tháng}$$
- **Hiệu quả kinh tế**:
  $$\text{Tiết kiệm} = \$1{,}752 - \$757.87 = \$994.13/\text{tháng} \quad (\$11{,}930/\text{năm}) \implies \text{Tiết kiệm } 56.7\% \text{ chi phí DR}$$

#### Kịch bản 2: Phân tầng cấu hình máy chủ di chuyển AWS DMS (Full-Load vs CDC)
- **Bối cảnh**: Doanh nghiệp di chuyển cơ sở dữ liệu Oracle 4 TB lên Amazon Aurora PostgreSQL. Kỹ sư khởi tạo máy chủ DMS cỡ lớn `dms.c5.4xlarge` (\$1.20/giờ) và để chạy liên tục trong 5 tháng chuẩn bị.
- **Tính toán chi phí khi không tối ưu**:
  $$\text{Cost}_{\text{DMS\_Unoptimized}} = 5 \text{ tháng} \times (730 \text{ giờ} \times \$1.20) = \$4{,}380$$
- **Giải pháp tối ưu**:
  - **Giai đoạn Full Load (3 ngày đầu)**: Dùng máy chủ lớn `dms.c5.2xlarge` (\$0.60/giờ) để tải dữ liệu ban đầu trong thời gian nhanh nhất: \(3 \times 24 \times 0.60\$ = 43.20\$\).
  - **Giai đoạn CDC (4.9 tháng tiếp theo)**: Hạ cấu hình máy chủ DMS xuống `dms.t3.medium` (\$0.07/giờ) vì lưu lượng transaction logs hàng ngày rất nhỏ: \(147 \text{ ngày} \times 24 \times 0.07\$ \approx 246.96\$\).
  - **Ngay khi Cut-over xong**: Xóa ngay DMS Replication Instance.
  $$\text{Total Cost}_{\text{DMS\_Optimized}} = \$43.20 + \$246.96 = \$290.16$$
- **Hiệu quả kinh tế**:
  $$\text{Tiết kiệm} = \$4{,}380 - \$290.16 = \$4{,}089.84 \implies \text{Cắt giảm } 93.4\% \text{ chi phí máy chủ di chuyển}$$

#### Kịch bản 3: Di chuyển 80 TB dữ liệu từ On-Premises lên S3 (Internet Leased-line vs Snowball Edge)
- **Bối cảnh**: Doanh nghiệp có 80 TB dữ liệu lưu trữ tại Data Center cần chuyển lên Amazon S3. Đường truyền Internet doanh nghiệp có băng thông khả dụng cho việc chuyển dữ liệu là 50 Mbps.
- **Đánh giá thời gian truyền qua Internet**:
  $$\text{Thời gian} = \frac{80 \times 10^{12} \times 8 \text{ bits}}{50 \times 10^6 \text{ bps}} = 12{,}800{,}000 \text{ giây} \approx 148 \text{ ngày (hơn 4.9 tháng!)}$$
  *(Chi phí nâng cấp băng thông Internet tạm thời lên 1 Gbps tốn hơn \$3,000/tháng)*.
- **Giải pháp tối ưu bằng AWS Snowball Edge Storage Optimized (80 TB)**:
  - Thuê 1 thiết bị Snowball Edge 80 TB: Phí trọn gói cho 10 ngày sử dụng là **\$300.00**.
  - Phí nạp dữ liệu vào Amazon S3: **\$0.00 (Hoàn toàn Miễn phí)**.
  - Thời gian: Copy dữ liệu qua mạng LAN 10 Gbps mất 2 ngày, vận chuyển đường bộ mất 3 ngày.
- **Hiệu quả kinh tế**:
  $$\text{Thời gian hoàn tất rút ngắn từ 5 tháng xuống còn 1 tuần; Tiết kiệm hàng ngàn USD chi phí viễn thông}$$

#### Kịch bản 4: Quản lý vòng đời sao lưu dài hạn bằng AWS Backup Lifecycle (Warm to Cold Storage)
- **Bối cảnh**: Doanh nghiệp tài chính cần lưu trữ 12 TB bản sao lưu cơ sở dữ liệu hàng ngày trong vòng 7 năm để tuân thủ pháp luật. Toàn bộ backup được lưu ở dạng snapshot thông thường (Warm Storage = \$0.05/GB/tháng).
- **Tính toán chi phí Warm Storage**:
  $$\text{Cost}_{\text{WarmOnly}} = 12{,}000 \text{ GB} \times \$0.05/\text{GB} = \$600/\text{tháng} \quad (\$7{,}200/\text{năm})$$
- **Giải pháp tối ưu**:
  - Thiết lập **AWS Backup Plan** với chính sách vòng đời tự động (Lifecycle Rules):
    1. Giữ ở **Warm Storage** trong **30 ngày đầu tiên** (phục vụ khôi phục khẩn cấp).
    2. Sau 30 ngày, tự động chuyển bản sao lưu sang **Cold Storage / Glacier Archive** với mức giá chỉ **\$0.01 / GB / tháng**.
    3. Tự động xóa sau 7 năm.
  $$\text{Cost}_{\text{Optimized}} = 12{,}000 \text{ GB} \times \$0.01 = \$120/\text{tháng} \quad (\$1{,}440/\text{năm})$$
- **Hiệu quả kinh tế**:
  $$\text{Tiết kiệm} = \$600 - \$120 = \$480/\text{tháng} \quad (\$5{,}760/\text{năm}) \implies \text{Tiết kiệm } 80\% \text{ chi phí lưu trữ backup}$$

#### Kịch bản 5: Tối ưu chi phí truyền dữ liệu Cross-Region Data Transfer cho DR
- **Bối cảnh**: Đồng bộ hóa dữ liệu cơ sở dữ liệu và snapshots liên tục giữa Region Singapore (`ap-southeast-1`) và Region Tokyo (`ap-northeast-1`). Dữ liệu thay đổi phát sinh khoảng 25 TB mỗi tháng. Cước Cross-Region Data Transfer Out là \$0.02/GB.
- **Tính toán chi phí truyền dữ liệu ban đầu**:
  $$\text{Cost}_{\text{DataTransfer}} = 25{,}000 \text{ GB} \times \$0.02/\text{GB} = \$500/\text{tháng}$$
- **Giải pháp tối ưu**:
  - Sử dụng cơ chế nén dữ liệu cấp độ khối (Block-level delta compression) tích hợp sẵn trong **AWS DRS Agent** trước khi truyền qua mạng.
  - Tận dụng cơ chế **Incremental Replication** (chỉ truyền các khối block thay đổi thực sự thay vì truyền toàn bộ file database). Dung lượng truyền tải thực tế giảm 70% xuống còn 7.5 TB:
  $$\text{Cost}_{\text{OptimizedTransfer}} = 7{,}500 \text{ GB} \times \$0.02 = \$150/\text{tháng}$$
- **Hiệu quả kinh tế**:
  $$\text{Tiết kiệm} = \$500 - \$150 = \$350/\text{tháng} \quad (\$4{,}200/\text{năm}) \implies \text{Cắt giảm } 70\% \text{ cước truyền dữ liệu xuyên vùng}$$

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Tình huống sự cố (Problem) | Nguyên nhân cốt lõi (Root Cause) | Các bước điều tra & Chỉ số giám sát (Metrics & Logs) | Giải pháp khắc phục (Remediation) | Biện pháp phòng ngừa (Prevention) |
| :--- | :--- | :--- | :--- | :--- |
| **AWS DRS không thể đồng bộ dữ liệu từ máy chủ On-Premises** | Cổng mạng TCP 1500 (dành cho luồng dữ liệu mã hóa) hoặc cổng 443 bị tường lửa doanh nghiệp chặn. | - Kiểm tra trạng thái Agent: `aws-replication-agent status`.<br>- Kiểm tra kết nối qua lệnh `telnet <endpoint> 1500` hoặc `Test-NetConnection`. | Mở cổng Outbound TCP 1500 và 443 trên tường lửa On-Premises trỏ tới dải IP của AWS DRS Staging Subnet. | Luôn kiểm tra kỹ tài liệu Network Architecture Requirements của AWS DRS trước khi cài đặt. |
| **Tác vụ AWS DMS chạy rất chậm ở giai đoạn Full Load** | Máy chủ DMS Replication Instance bị quá tải CPU/RAM, hoặc database nguồn thiếu chỉ mục phù hợp. | - Giám sát CloudWatch metric `CPUUtilization` và `MemoryUsage` của DMS Instance.<br>- Kiểm tra log tác vụ `dms-task.log`. | Nâng cấp cấu hình máy chủ DMS lên instance lớn hơn (ví dụ `dms.c5.2xlarge`) hoặc chia bảng lớn thành nhiều tác vụ song song. | Chọn cấu hình DMS instance phù hợp dựa trên khối lượng bảng cần chuyển; tắt bớt indexes trên database đích trong lúc Full Load. |
| **Lỗi xung đột kiểu dữ liệu khi chuyển dịch bằng AWS DMS (Heterogeneous)** | Các kiểu dữ liệu đặc thù của Oracle/SQL Server không có kiểu tương đương trực tiếp trên Aurora PostgreSQL. | - Xem tab **Table Statistics** và file log của tác vụ DMS trên Console tìm lỗi `Data truncation` hoặc `Type mismatch`. | Sử dụng **AWS Schema Conversion Tool (SCT)** để tạo Action Items và hiệu chỉnh thủ công các stored procedure/triggers chưa tương thích. | Luôn chạy báo cáo đánh giá **SCT Assessment Report** tối thiểu 2 tuần trước khi tiến hành di chuyển thật. |
| **Thời gian khôi phục thảm họa (RTO) bị kéo dài vượt quá cam kết** | Kịch bản chuyển đổi dự phòng (Failover) phụ thuộc quá nhiều vào các bước thủ công của con người thay vì tự động hóa. | - Đo đạc thời gian thực tế trong các buổi diễn tập sự cố (Disaster Recovery Game Days). | Tự động hóa toàn bộ quy trình khôi phục bằng **AWS Systems Manager Automation Runbooks** hoặc Terraform IaC. | Định kỳ tổ chức diễn tập Game Days 6 tháng/lần để kiểm chứng và tối ưu hóa quy trình RTO. |
| **Không thể xóa hoặc sửa bản sao lưu trong Backup Vault** | Tính năng **AWS Backup Vault Lock** đang được bật ở chế độ **Compliance Mode** và đã hết thời gian ân hạn (Cooling-off Period). | - Kiểm tra trạng thái Lock State của Vault trên AWS Backup Console. | Đây là tính năng an toàn có chủ đích (WORM) để chống ransomware. Không có giải pháp can thiệp thủ công (kể cả AWS Support cũng không thể mở khóa). | Chỉ sử dụng Governance Mode trong giai đoạn thử nghiệm; chỉ bật Compliance Mode khi đã chắc chắn về chính sách lưu trữ. |

---

## 8. Cutover và đường chuyển dữ liệu từ SAP/SAA

**Nguồn:** SAP · Section 14 · Lectures 160–164; SAA · Section 28. Phân tích 7 Rs và wave dependency: [Migration chuyên sâu](Enterprise_Architecture/Migration_Modernization_Strategy.md).

| Nhu cầu | Cơ chế | Điều phải chứng minh |
|---|---|---|
| Chuyển file/object theo task, verify và lặp delta | DataSync | Metadata, overwrite/delete, bandwidth, verification và lần sync cuối sau dừng ghi |
| Tiếp tục giao thức file/block/tape tại chỗ | Storage Gateway theo loại | Cache/upload buffer, dữ liệu đã upload, tính tương thích app và khả năng restore |
| Database còn ghi trong migration | DMS full load + CDC | Source log retention, lag, table validation, schema/code compatibility và giới hạn engine |
| Lượng dữ liệu lớn, WAN không đủ nhưng có thể mang thiết bị tới địa điểm AWS | Data Transfer Terminal | Lịch hẹn/địa điểm, throughput thiết bị, credentials/network và kiểm tra dữ liệu sau upload |

Chọn theo dữ liệu/giao thức và RTO/RPO, không chỉ kích thước. DataSync không chuyển transaction semantics của DB; DMS không tự thay stored procedures; File Gateway không phải distributed lock service cho nhiều writer sửa cùng object. Bản copy chỉ có giá trị DR khi IAM/KMS, manifest/version và quy trình restore ở đích đã thử.

Cutover rehearsal cần: ghi mốc dữ liệu → dừng/điều phối writer → chờ lag về ngưỡng chấp nhận → validate → chuyển endpoint/DNS → smoke test bằng đường người dùng → theo dõi lỗi/backlog. Hạ DNS TTL phải làm đủ sớm và client có thể giữ connection/cache riêng. Sau khi target nhận write, rollback phải xét dữ liệu phát sinh, sequence và split-brain; không coi đổi DNS ngược là hoàn tất.

Giữ các nhãn **[Legacy / Maintenance]** của Migration Hub/Application Discovery/FSx File Gateway/Snowball khách mới theo [cập nhật](../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md); lesson cũ vẫn có giá trị giải thích kiến trúc, không phải danh mục dịch vụ triển khai mới.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Khắc Phục Thảm Họa & Di Chuyển AWS (Golden Rules)
1. **RPO & RTO là kim chỉ nam**: Mọi quyết định kiến trúc DR đều là sự đánh đổi trực tiếp giữa ngân sách tài chính và tốc độ phục hồi.
2. **Ưu tiên AWS DRS cho Máy Chủ**: Thay thế mô hình Warm Standby tốn kém bằng AWS DRS để tiết kiệm hơn 60% chi phí hạ tầng dự phòng.
3. **Phân tầng cấu hình DMS**: Luôn dùng instance lớn cho giai đoạn Full Load, hạ cấu hình xuống `t3.medium` cho CDC và xóa ngay sau khi Cut-over.
4. **Sử dụng SCT cho Heterogeneous Migration**: Luôn chạy báo cáo SCT Assessment Report để đánh giá độ tương thích trước khi chuyển đổi cơ sở dữ liệu khác loại.
5. **Snow Family cho dữ liệu lớn**: Không bao giờ truyền qua mạng Internet nếu dung lượng lớn hơn 15 TB trên đường truyền dưới 100 Mbps; hãy dùng Snowball Edge hoặc AWS Data Transfer Terminal.
6. **Bảo vệ chống Ransomware bằng Vault Lock**: Luôn bật AWS Backup Vault Lock ở chế độ WORM (Compliance Mode) để bảo vệ các bản sao lưu cốt lõi.
7. **Định kỳ diễn tập Game Days**: Mọi kế hoạch DR trên giấy tờ đều vô giá trị nếu không được kiểm chứng bằng các buổi diễn tập sự cố thực tế 6 tháng/lần.

---

### Danh Mục Kiểm Tra Năng Lực (Learning Checklist)
- [ ] Phân biệt 4 chiến lược DR truyền thống (Backup & Restore, Pilot Light, Warm Standby, Multi-Site Active-Active) theo thang đo RPO/RTO và chi phí đầu tư.
- [ ] Nắm vững AWS Elastic Disaster Recovery (AWS DRS): Khác biệt với Warm Standby, sao chép mức khối (Block-level replication) vào Staging Area giá rẻ, RPO $\le 60\text{s}$, RTO $\le 1\text{h}$ (`TD-Set6 Q11`).
- [ ] So sánh giải pháp DR tiết kiệm: Cross-Region AMI Copy + CloudFormation cho RTO $< 4$h và RPO tính bằng giờ (`CM-PT6 Q49`).
- [ ] Phân biệt AWS Data Transfer Terminal (trạm cắm trực tiếp 400 Gbps tại cơ sở AWS - `TD-Set2 Q52`, `TD-Set2 Q63`) vs AWS Snowball Edge (vận chuyển bưu điện 3-5 ngày).
- [ ] Nắm vững AWS Migration Hub: Bắt buộc chọn Home Region cố định và KHÔNG THỂ thay đổi sau khi chọn (`CM-PT4 Q39`).
- [ ] Phân biệt AWS Application Discovery Service: Agent-based (lập bản đồ IP:Port và tiến trình) vs Agentless Connector (OVA cho VMware vCenter).
- [ ] Nắm vững bộ ba AWS Backup: Audit Manager (tự động đánh giá tuân thủ framework), Vault Lock Compliance Mode (khóa bất biến WORM chống Ransomware kể cả Root), và Cross-Account/Cross-Region Backup Copy.
- [ ] Hiểu rõ AWS DataSync: Hỗ trợ sao chép Cloud-to-Cloud (S3 sang EFS/FSx, EFS sang EFS - `TD-Set8 Q23`) và truyền tải qua Interface VPC Endpoint (PrivateLink) + Direct Connect không ra Internet.
- [ ] Phân biệt AWS DMS: Homogeneous (chỉ cần DMS) vs Heterogeneous (Bắt buộc AWS SCT để đổi Schema + DMS nạp dữ liệu & CDC), DMS NoSQL Target cho DynamoDB, và DMS Serverless co giãn theo DCU.
- [ ] Nắm vững Babelfish for Aurora PostgreSQL: Hiểu trực tiếp giao thức T-SQL của SQL Server, giảm thiểu việc viết lại code khi di chuyển.

---

### Liên kết và Tài liệu Liên quan
- 📖 [Ghi Chú Bài Học Chương 28: Disaster Recovery & Migrations](../Lesson_Notes/28_Disaster_Recovery_and_Migrations.md)
- 📖 [Bảng Thuật Ngữ Kỹ Thuật (GLOSSARY.md)](../GLOSSARY.md)
- ⏭️ Tiếp tục chuyển sang chuyên đề: [Khung Kiến Trúc Chuẩn Mực: AWS Well-Architected Framework 6 Trụ Cột](./AWS_Well_Architected_Framework.md).
