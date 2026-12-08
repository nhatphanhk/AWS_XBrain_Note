# Tài Liệu Học Tập Chuyên Sâu: Amazon OpenSearch, Amazon QuickSight (Quick Suite) & Managed Grafana

> **Tài liệu chuẩn hóa kiến trúc dữ liệu**: Hướng dẫn toàn diện theo tiêu chuẩn Principal Data Engineer & AWS Solutions Architect (Cập nhật mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)**, **SAA-C03 / SAP-C03** và thiết kế hệ thống tìm kiếm, phân tích log & Business Intelligence.  
> **Nguồn bài giảng liên quan**: Section 08 (Lectures 184–192) & Section 12 (Lecture 265).

---

## 1. Tổng Quan Hệ Sinh Thái Search & BI Analytics (Service Overview)

### 1. Sơ đồ luồng Tìm kiếm, Phân tích Log & Trực quan hóa BI

```mermaid
flowchart LR
    Sources["Logs / Metrics / Data Lake\n(Firehose, CloudWatch, Athena, Redshift, RDS)"] --> SearchLayer
    Sources --> BILayer

    subgraph SearchLayer["1. Tìm Kiếm & Phân Tích Log"]
        OS["Amazon OpenSearch Service\nHot SSD -> UltraWarm S3 -> Cold S3\nISM & Cross-Cluster Replication"]
        OSS["OpenSearch Serverless\nCollections & OCUs (Tối thiểu 2+2)"]
    end

    subgraph BILayer["2. Business Intelligence & Observability"]
        QS["Amazon QuickSight (Quick Suite)\nSPICE In-Memory • RLS/CLS\nML Insights • LAC-A / LAC-W"]
        Grafana["Amazon Managed Grafana\nObservability Dashboards\nOutbound VPC • IAM Identity Center"]
    end

    OS --> QS
    OS --> Grafana
```

### 2. Bài toán cốt lõi mà từng dịch vụ giải quyết
1. **Amazon OpenSearch Service & Serverless**: Động cơ tìm kiếm toàn văn bản (**Full-text Search**), phân tích log thời gian thực (**SIEM / Observability** với OpenSearch Dashboards), và tìm kiếm vector ngữ nghĩa (**Vector Search**).
2. **Amazon QuickSight (Amazon Quick Suite)**: Dịch vụ **Business Intelligence (BI)** Serverless tự động mở rộng tới hàng trăm ngàn người dùng, tăng tốc bằng động cơ RAM phân tán **SPICE**, hỗ trợ **RLS/CLS**, **Embedded Dashboards**, **ML Insights** (`RANDOM_CUT_FOREST`), và **Level-Aware Calculations (LAC)**. *(Lưu ý cập nhật 2025–2026: **Amazon Quick Suite** là thương hiệu mở rộng mới kết hợp QuickSight BI với năng lực Agentic AI của Amazon Quick).*
3. **Amazon Managed Grafana**: Nền tảng Grafana quản lý hoàn toàn chuyên trực quan hóa và cảnh báo **Metrics, Logs & Traces** từ đa nguồn (CloudWatch, Prometheus, OpenSearch, Athena, Redshift, X-Ray, OpenTelemetry).

### 3. Khi nào KHÔNG nên dùng (Anti-patterns & Giải pháp thay thế)
* ❌ **Dùng OpenSearch Serverless cho dự án Dev/Test nhỏ vì nghĩ "Serverless = Scale về 0, không tốn tiền khi rỗi"**: OpenSearch Serverless luôn duy trì tối thiểu **2 OCUs cho Indexing + 2 OCUs cho Search** chạy nền (hóa đơn tối thiểu vài trăm USD/tháng).  
  👉 *Giải pháp thay thế*: Dùng Managed OpenSearch Domain kích thước nhỏ (khi test) hoặc **Amazon Athena** cho truy vấn log ad-hoc.
* ❌ **Kết nối QuickSight Direct Query trực tiếp vào RDS/Redshift Production cho hàng nghìn người dùng mở cùng lúc**: Làm nghẽn CPU/I/O database giao dịch.  
  👉 *Giải pháp thay thế*: Nạp dữ liệu vào **SPICE Engine** theo lịch hoặc dùng **Redshift Materialized Views / Read Replicas**.
* ❌ **Cố dùng Amazon QuickSight làm công cụ ETL nặng**: QuickSight chỉ hỗ trợ chuẩn bị dữ liệu nhẹ (đổi tên cột, kiểu dữ liệu, calculated fields).  
  👉 *Giải pháp thay thế*: **AWS Glue ETL / Glue DataBrew**.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. Amazon OpenSearch Service: Storage Tiers, Index Management & Stability

* **3 Tầng Lưu Trữ (Storage Tiering)**:
  1. **Hot Storage** *(Mặc định)*: SSD cục bộ (Instance Store / EBS) trên Data Nodes — tốc độ nhanh nhất, chi phí cao nhất.
  2. **UltraWarm Storage**: Lưu index **chỉ đọc/ít ghi (immutable logs)** trên **Amazon S3** kết hợp lớp cache cục bộ — chi phí thấp hơn tới 90%. **Bắt buộc phải có Dedicated Master Nodes**.
  3. **Cold Storage**: Lưu dữ liệu rất ít truy cập (điều tra pháp y/compliance) trên S3 tách rời (detached), gắn lại khi cần truy vấn. **Điều kiện bắt buộc**: Phải bật **Dedicated Master Nodes** + bật **UltraWarm**; **KHÔNG tương thích với node `T2`/`T3`**; khi bật FGAC phải map user vào role **`cold_manager`**.
* **Index State Management (ISM) & Tối ưu Index**:
  * Tự động hóa vòng đời index: chuyển Hot → UltraWarm → Cold, chuyển sang Read-only, giảm Replica count, Snapshot tự động, hoặc xóa index cũ; gửi thông báo qua SNS/Chime/Webhook.
  * **Chu kỳ chạy ISM**: Tự động chạy mỗi **30 đến 48 phút** (thêm jitter ngẫu nhiên để tránh quá tải cụm cùng lúc).
  * **Index Rollups** (tóm tắt/gộp bucket thời gian, bỏ bớt trường cũ để giảm dung lượng) vs **Index Transforms** (tạo góc nhìn nhóm/tổng hợp dữ liệu mới phục vụ phân tích).
* **Cross-Cluster Replication vs Remote Reindex**:
  * **Cross-Cluster Replication**: Nhân bản liên tục từ **Leader Index** sang **Follower Index** ở domain/Region khác cho HA hoặc giảm độ trễ toàn cầu (**bắt buộc bật Fine-Grained Access Control & Node-to-Node Encryption**).
  * **Remote Reindex**: Copy 1 index cụ thể theo yêu cầu (on-demand) từ cluster này sang cluster khác.
* **Thiết kế Ổn định & Hiệu năng (Stability & JVM Pressure)**:
  * **Dedicated Master Nodes**: Chuẩn Production bắt buộc cấu hình **3 Dedicated Master Nodes** (1 node = Single Point of Failure; **2 nodes = nguy cơ Split Brain**!).
  * **Công thức ước tính dung lượng đĩa** (tránh đầy ổ cứng — lỗi số 1 của OpenSearch):  
    `Storage Required = Source Data × (1 + Replicas) × 1.45` (tính thêm ~10% indexing overhead khi quy hoạch shards).
  * **JVM Memory Pressure Errors**: Thường do **phân bố shard không đều** giữa các node hoặc **quá nhiều shards (Oversharding)**.  
    👉 *Cách xử lý*: Xóa các indices cũ không dùng (hoặc archive sang S3/Glacier), giảm số lượng shards, gộp index nhỏ thành shard kích thước chuẩn **10–50 GB**.

---

### 2. Amazon OpenSearch Serverless

* **Khái niệm mới**: Thay vì quản lý *Domain* và chọn *EC2 instance/shard count*, bạn tạo các **Collections** (tự động co giãn tài nguyên theo tải).
* **3 Loại Collections**: **Search** (full-text search ứng dụng), **Time series** (log/telemetry analytics), và **Vector search** (AI/RAG embeddings).
* **Đơn vị tính năng lực — OCUs (OpenSearch Compute Units)**:
  * Tự động co giãn theo nhu cầu và đặt được **Max OCUs** để kiểm soát trần chi phí.
  * **Ngưỡng tối thiểu (Lower limit)**: Mặc định tối thiểu **2 OCUs cho Indexing + 2 OCUs cho Search** (không scale về 0).
* **Bảo mật**: **Bắt buộc mã hóa at-rest bằng AWS KMS**; hỗ trợ cấu hình **Data Access Policies & Encryption Policies tập trung áp dụng cho nhiều Collections cùng lúc** (dễ quản trị ở quy mô lớn hơn Managed Domain).

---

### 3. Amazon QuickSight (Amazon Quick Suite): SPICE, Security, Pricing & Embedded

* **Nguồn dữ liệu đa dạng**: Redshift, Athena (S3), RDS/Aurora, OpenSearch, EC2 DBs, file CSV/TSV/Excel trên S3, **Salesforce / SaaS**, và mọi nguồn **JDBC/ODBC** (kết nối On-premises qua **AWS Direct Connect**).
* **Động cơ SPICE (Super-fast, Parallel, In-memory Calculation Engine)**:
  * Lưu trữ dạng cột trên bộ nhớ RAM phân tán; mặc định cấp **10 GB SPICE/user** (mua thêm tính theo GB/tháng).
  * Cách ly hoàn toàn tải BI khỏi DB backend.
  * ⚠️ **Giới hạn SPICE Import Timeout**: Nếu câu truy vấn nạp dữ liệu từ Athena/DB vào SPICE mất hơn **30 phút**, tác vụ import sẽ timeout (cần tối ưu nguồn/partition hoặc incremental refresh).
* **Phiên bản & Mô hình định giá**:
  * **Standard Edition** vs **Enterprise Edition**: Chỉ **Enterprise Edition** mới có **Encryption at rest**, tích hợp **Microsoft Active Directory / IAM Identity Center**, **Column-Level Security (CLS)**, và **Paginated Reports** / Reader session pricing.
  * Thêm **QuickSight Q** *(nay nằm trong Amazon Quick Suite)* để hỏi đáp bằng ngôn ngữ tự nhiên (*Natural Language Query*).
* **Bảo mật chuyên sâu**:
  * **Row-Level Security (RLS)**: Dùng Permissions Dataset (ánh xạ User/Group → cột lọc) để nhiều đối tượng xem cùng 1 dashboard nhưng thấy dữ liệu khác nhau.
  * **Column-Level Security (CLS)** *(Enterprise)*: Ẩn/hiện các cột nhạy cảm theo nhóm người dùng.
  * **Private VPC Connection**: Tạo **ENIs trong Private Subnet** để truy vấn RDS/Redshift/OpenSearch nội bộ không cần Public IP.
* **Embedded Dashboards**: Nhúng qua **JavaScript SDK** (web app) hoặc **Embedding API** (mọi nền tảng), xác thực SSO qua **Cognito / Active Directory / IAM**, và **bắt buộc Whitelist Domain Names** cho phép nhúng để chống bị lạm dụng session/chi phí.

---

### 4. QuickSight ML Insights, Calculated Fields & Level-Aware Calculations (LAC)

* **ML Insights**:
  * **Anomaly Detection**: Tự động tìm điểm dị biệt và nguyên nhân đóng góp hàng đầu bằng thuật toán **`RANDOM_CUT_FOREST`**.
  * **ML-Powered Forecasting**: Dự báo chuỗi thời gian, tự động loại bỏ nhiễu ngoại lai bằng `RANDOM_CUT_FOREST` và tự nội suy dữ liệu thiếu (*impute missing values*) vẫn giữ đúng tính mùa vụ (*seasonality*).
  * **Auto-Narratives & Suggested Insights**: Tự sinh tóm tắt diễn giải số liệu bằng tiếng Anh tự nhiên ngay trên dashboard.
* **Calculated Fields & Level-Aware Calculations (LAC)**:
  * Cho phép tạo cột tính toán trong SPICE (toán học, logic `ifelse`, ngày tháng, chuỗi, table calcs `runningAvg`, aggregations).
  * **LAC-A (Level-Aware Aggregate)**: Tính tổng hợp ở **một cấp độ nhóm (granularity) khác với các cột đang hiển thị** trong visual, thực thi **trước display-level aggregation**:
    * *Ví dụ*: Visual hiển thị theo `[Region, Country, Product]`, nhưng muốn thêm cột tổng doanh số toàn quốc gia `Argentina` trên mọi dòng → `sum(sales, [country])` (thậm chí cột trong `[...]` không cần có mặt trên visual!).
  * **LAC-W (Level-Aware Window)**: Tính toán trên phân vùng (*partition/window*) bằng hàm `sumOver`, `maxOver`, `denseRank` và gắn kết quả vào từng dòng, kèm tham số quyết định thời điểm chạy:
    * **`PRE_AGG`**: Chạy **trước** phép tổng hợp ở cấp hiển thị (ví dụ tính tổng giá trị đơn hàng `sumOver(sales, [order_id], PRE_AGG)` ngay trên bảng hiển thị từng dòng sản phẩm).
    * **`PRE_FILTER`**: Chạy **trước cả bộ lọc (display-level filters)** — hữu ích khi cần tính tỷ trọng % trên tổng toàn bộ dữ liệu bất kể người dùng đang lọc xem vùng nào.
* **⚠️ Bẫy Độ Chính Xác Số Thập Phân (Decimal Precision Trap)**:
  * Kiểu **`FIXED`** (Decimal) trong QuickSight chỉ chính xác tối đa **4 chữ số sau dấu phẩy** → dễ gây sai số làm tròn hoặc tràn số (*overflow*) khi chia (`1/3 = 0.3333...`).
  * **Lựa chọn kiểu số**: `FLOAT` hỗ trợ khoảng 16 chữ số có nghĩa nhưng là số xấp xỉ; số chữ số thập phân phụ thuộc độ lớn. Chọn theo range/scale/rounding và kiểm chứng kết quả, nhất là tiền tệ, thay vì coi FLOAT luôn chính xác hơn FIXED.

---

### 5. Amazon Managed Grafana

* **Chức năng**: Dịch vụ Grafana quản lý hoàn toàn (tự động scale, mã hóa at-rest bằng KMS & in-transit, hỗ trợ mọi plugin & alert của Grafana).
* **Quản trị truy cập**: Tích hợp chặt với **AWS IAM Identity Center** (AWS SSO) và SAML 2.0.
* **Nguồn dữ liệu hỗ trợ**: **Amazon CloudWatch**, **Amazon Managed Service for Prometheus**, **Amazon OpenSearch**, **Amazon Timestream**, **Amazon Athena**, **Amazon Redshift**, **AWS X-Ray**, cùng hàng loạt nguồn mở (GitHub, MySQL, Redis, OpenTelemetry...).
* **Bảo mật mạng**: Hỗ trợ **Outbound VPC Connectivity** (đặt ENI trong Private Subnet) để truy vấn an toàn các database nội bộ (RDS, Redshift, self-managed Prometheus) mà không mở Public IP.

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Quản trị vòng đời log 1 năm trên OpenSearch tiết kiệm 90% chi phí**: Tạo domain với **3 Dedicated Master Nodes**, dữ liệu < 30 ngày ở **Hot SSD**, thiết lập **ISM Policy** tự động chuyển 30–90 ngày sang **UltraWarm**, > 90 ngày sang **Cold Storage**, và xóa sau 365 ngày.
2. **Tính % đóng góp của từng sản phẩm trên tổng doanh số cả đơn hàng hoặc cả quốc gia ngay trên QuickSight**: Dùng **LAC-A / LAC-W** ở cấp phù hợp; kiểm tra grain, filter, kiểu số và rounding trước khi so tổng.
3. **Nhúng dashboard BI vào cổng khách hàng SaaS mà không lộ dữ liệu giữa các khách hàng**: Dùng **QuickSight Enterprise Edition Embedded Dashboards** + **Domain Whitelisting** + **Row-Level Security (RLS)** theo `TenantID`.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Dùng 2 Dedicated Master Nodes cho cụm OpenSearch HA**:
  * **2 master nodes gây lỗi Split Brain!** Bắt buộc phải là số lẻ tối thiểu **3 Dedicated Master Nodes** (và luôn cần Master Nodes nếu muốn dùng UltraWarm/Cold Storage).
* **🪤 Bẫy 2 — Lỗi `JVM Memory Pressure` trên OpenSearch Cluster**:
  * Không chỉ tăng RAM; nguyên nhân phổ biến trong đề thi là **quá nhiều shards (oversharding)** hoặc **unbalanced shard allocation**. Giải pháp đúng: xóa index cũ không dùng, gộp index nhỏ, giảm số shards.
* **🪤 Bẫy 3 — Lỗi làm tròn sai số liệu tài chính khi tính tỷ lệ trên QuickSight**:
  * Kiểm tra scale của `FIXED`, phép tính, grain và import rounding. `FLOAT` có range/precision khác nhưng không biểu diễn chính xác mọi số thập phân; thử dữ liệu biên trước khi chuyển.
* **🪤 Bẫy 4 — Nạp bảng lớn từ Athena vào QuickSight SPICE bị timeout**:
  * Quá trình import vào SPICE có giới hạn timeout **30 phút**. Cần dùng Parquet/Partitioning, lọc bớt cột/dòng ở tầng Athena/SQL hoặc dùng Incremental Refresh.
* **🪤 Bẫy 5 — Không bật được Cold Storage trên OpenSearch với instance `t3.medium`**:
  * Cold Storage yêu cầu bật cả UltraWarm + Dedicated Master Nodes, và **không hỗ trợ `T2`/`T3` data nodes**.

### 📊 III. Ma Trận Quyết Định Nhanh (Exam Decision Matrix)

| Yêu cầu trong đề thi | Giải pháp chuẩn AWS | Phương án bẫy bị loại |
| :--- | :--- | :--- |
| Chống Split Brain & hỗ trợ UltraWarm/Cold cho OpenSearch Production | **3 Dedicated Master Nodes** | 1 hoặc 2 Dedicated Master Nodes |
| Tự động chuyển index OpenSearch từ Hot → UltraWarm → Cold → Delete | **Index State Management (ISM)** (chạy mỗi 30–48 phút) | Viết Lambda cron gọi snapshot/delete thủ công |
| Cần OpenSearch tự động scale compute không phải tính shard/EC2 | **Amazon OpenSearch Serverless** (Search / Time series / Vector Collections) | Managed OpenSearch với T2/T3 cố định |
| Tính tổng theo nhóm khác cấp hiển thị trên QuickSight (trước filter/agg) | **QuickSight LAC (`LAC-A` / `LAC-W` `PRE_FILTER`/`PRE_AGG`)** | Tính toán thủ công ngoài Python rồi import lại |
| Phép chia phức tạp trong QuickSight cần độ chính xác > 4 chữ số thập phân | Kiểu dữ liệu **`FLOAT`** (16 significant digits) | Kiểu `FIXED` (chỉ tối đa 4 chữ số thập phân) |
| Dashboard giám sát metrics hạ tầng Prometheus, CloudWatch, X-Ray trong VPC | **Amazon Managed Grafana** (Outbound VPC + IAM Identity Center) | QuickSight (chuyên Business BI, không hỗ trợ Prometheus/X-Ray trực tiếp) |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

```mermaid
sequenceDiagram
    autonumber
    participant App as Hệ Thống & Microservices
    participant Firehose as Data Firehose
    participant OS as OpenSearch (3 Masters + Hot/UltraWarm/Cold)
    participant RS as Amazon Redshift (VPC Private)
    participant QS as QuickSight Enterprise (SPICE + RLS/CLS)
    participant User as End Users / SaaS Portal

    App->>Firehose: Đẩy log ứng dụng real-time
    Firehose->>OS: Nạp vào Hot SSD Nodes
    OS->>OS: ISM Policy (30-48m) chuyển log cũ sang UltraWarm -> Cold S3
    RS->>QS: Nạp dữ liệu vào SPICE qua Private VPC ENI (< 30 phút)
    User->>QS: Truy cập Embedded Dashboard (Domain Whitelisted + SSO)
    QS-->>User: Áp dụng RLS/CLS & tính toán LAC/FLOAT từ SPICE RAM
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ tích hợp | Cơ chế kết nối | Kịch bản sử dụng chuẩn |
| :--- | :--- | :--- |
| **Amazon S3** | UltraWarm/Cold backend, OpenSearch Snapshots, QuickSight Manifest | Lưu index ấm/lạnh giá rẻ trên S3; đọc CSV/Parquet vào QuickSight |
| **Amazon Data Firehose** | Built-in Delivery Target | Nạp streaming log trực tiếp vào OpenSearch Service |
| **Amazon Redshift & Athena** | QuickSight VPC Connection (ENI) / SPICE | Nguồn dữ liệu BI doanh nghiệp cho QuickSight & Grafana |
| **AWS IAM Identity Center** | SSO & User/Group Mapping | Xác thực tập trung cho **Amazon Managed Grafana** và **QuickSight / Quick Suite** |
| **AWS KMS** | Encryption at Rest (bắt buộc cho OpenSearch Serverless) | Mã hóa dữ liệu index OpenSearch, dữ liệu SPICE Enterprise, Grafana |
| **Amazon Managed Service for Prometheus & CloudWatch** | Native Grafana Data Source | Xây dựng bảng điều khiển Observability toàn diện trên Managed Grafana |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

| Tiêu chí | Managed OpenSearch Service | OpenSearch Serverless | Amazon QuickSight (Quick Suite) | Amazon Managed Grafana |
| :--- | :--- | :--- | :--- | :--- |
| **Chức năng chính** | Full-text Search, Log Analytics, Vector Search | Search / Time-series / Vector Search **không quản lý cụm** | **Business Intelligence (BI)**, Paginated Reports, Embedded | **Observability Dashboards** (Metrics, Logs, Traces) |
| **Đơn vị tài nguyên** | EC2 Data/Master Nodes + EBS + S3 UltraWarm/Cold | **OCUs** (min 2 Indexing + 2 Search) | User Subscriptions / Sessions + **SPICE GB** | Active Editors / Viewers (IAM Identity Center) |
| **Scale-to-zero?** | ❌ Không | ❌ Không (min 4 OCUs nền) | ✅ Serverless theo user/session | ✅ Managed SaaS |
| **Tính năng đặc trưng** | **3-tier Hot/UltraWarm/Cold**, ISM, Cross-Cluster Replication | Tách Collections, Security Policy đa collection | **SPICE RAM**, RLS/CLS, **LAC-A/LAC-W**, ML Insights | Hỗ trợ Prometheus, CloudWatch, X-Ray, OpenTelemetry |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **ISM Tiering trên OpenSearch (Hot → UltraWarm → Cold) + Index Rollups**: Giảm tới **90% chi phí lưu trữ log** so với giữ toàn bộ trên Hot SSD/EBS, đồng thời giảm replica count cho index cũ ít quan trọng.
2. **Đặt Max OCUs cho OpenSearch Serverless & tránh dùng khi tải cực nhỏ**: Đặt giới hạn OCU tối đa chống tăng đột biến chi phí, và cân nhắc Managed Domain nhỏ cho môi trường Dev/Test vì OpenSearch Serverless tốn tối thiểu 4 OCUs nền.
3. **QuickSight Reader Session Pricing + SPICE**: Dùng **Enterprise Edition** trả theo phiên (*per-session*) cho hàng nghìn người dùng thỉnh thoảng mới xem báo cáo thay vì mua thuê bao tháng cố định cho từng người; dùng SPICE tránh đánh thức hoặc phải scale-up cụm Redshift/Athena.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề | Nguyên nhân khả dĩ | Giải pháp xử lý |
| :--- | :--- | :--- |
| **OpenSearch báo `ClusterBlockException` hoặc ngừng ghi dữ liệu** | Hết dung lượng đĩa lưu trữ (lỗi phổ biến nhất) | Tính lại dung lượng theo công thức `Source × (1 + Replicas) × 1.45`; xóa index cũ, bật UltraWarm/Cold hoặc mở rộng EBS |
| **OpenSearch gặp lỗi `JVM Memory Pressure` cao (> 80–90%)** | Quá nhiều shards (oversharding) hoặc phân bổ shards mất cân đối | Xóa/archive index không sử dụng, gộp index nhỏ để giữ shard ở mức **10–50 GB**, cân bằng lại shard |
| **QuickSight SPICE Refresh thất bại do timeout** | Lệnh query đọc vào SPICE chạy quá giới hạn **30 phút** | Chuyển nguồn sang Parquet phân vùng, tạo Materialized View trên Redshift, hoặc bật **Incremental Refresh** |
| **Embedded QuickSight Dashboard báo lỗi không hiển thị trên web app** | Tên miền ứng dụng chưa được thêm vào danh sách cho phép | Thêm chính xác domain của web app vào **Manage QuickSight → Domains and Embedding** |

---

## 8. Search stability và tính đúng chỉ số BI từ DEA

**Nguồn:** DEA · Section 08 · Lectures 184–192. Tên QuickSight/Quick Suite/Quick được đọc cùng [bản cập nhật](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md); các lecture cũ vẫn dùng tên QuickSight cho năng lực BI.

OpenSearch shard count là quyết định capacity và routing: quá nhiều shard nhỏ tốn heap/cluster overhead, quá ít có thể giới hạn parallelism. Theo dõi JVM pressure, disk watermarks, indexing/search latency, rejected requests và skew theo shard. ISM rollover/retention không thay snapshot/restore; UltraWarm/cold có điều kiện và đặc tính khác hot, không phải cache tùy ý cho mọi index/engine. Network policy/IAM/domain policy/fine-grained access phải được kiểm tra theo deployment type.

**LAC-A** chọn aggregation grain khác visual, ví dụ `sum({sales}, [{country}])`; **LAC-W** tính cửa sổ ở `PRE_FILTER` hoặc `PRE_AGG` theo semantics được hỗ trợ. Ví dụ `sumOver({sales}, [{order_id}], PRE_AGG)` gán tổng đơn cho mỗi dòng của đơn; nếu tiếp tục SUM tất cả dòng, có thể đếm lặp. Đặt aggregation visual phù hợp và kiểm chứng bằng dataset nhỏ đã biết kết quả.

`PRE_FILTER` chạy trước analysis filters, **không vượt qua dataset security/RLS**. Mẫu số “tổng toàn bộ” cần xác định là toàn bộ dữ liệu được phép thấy hay toàn doanh nghiệp; không làm lộ số liệu bằng denominator. LAC có hạn chế nesting/totals, tra docs thay vì ghép hàm bất kỳ. [LAC](https://docs.aws.amazon.com/quick/latest/userguide/level-aware-calculations.html) · [Evaluation order](https://docs.aws.amazon.com/quick/latest/userguide/order-of-evaluation-quicksight.html)

SPICE là bản dữ liệu nhập, không tự cập nhật ngay khi source đổi. Incremental refresh cần key/time-window phù hợp cho late updates; direct query phụ thuộc latency/capacity và quyền của source. RLS/CLS phải thử bằng đúng viewer/embedded identity, không chỉ author/admin.

`FIXED` và `FLOAT` có precision/range khác nhau; FLOAT không có nghĩa mọi số tiền đều chính xác hơn vì floating point là xấp xỉ. Xác định đơn vị, scale, rounding và kiểm tra total trước/sau import; tránh chuyển tiền sang float chỉ vì muốn nhiều chữ số thập phân. Dữ liệu sample cần có giá trị biên, phép chia và join gây lặp để phát hiện KPI sai.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Của OpenSearch, QuickSight & Managed Grafana
1. Cụm OpenSearch Production cần **3 Dedicated Master Nodes** (tránh SPOF và Split Brain); bật UltraWarm/Cold bắt buộc có Master Nodes và không dùng T2/T3 cho Cold.
2. **ISM Policies** chạy mỗi **30–48 phút** tự động chuyển tầng lưu trữ và xóa index; **Cross-Cluster Replication** cần FGAC + Node-to-Node Encryption.
3. **OpenSearch Serverless** quản lý theo **Collections** và **OCUs** (tối thiểu 2 Indexing + 2 Search OCUs, luôn bắt buộc KMS).
4. **QuickSight SPICE** (10 GB/user mặc định, import timeout 30 phút) bảo vệ DB backend; **Enterprise Edition** cần cho Encryption at rest, AD, CLS và Session pricing.
5. **QuickSight LAC** xử lý tổng hợp ở cấp khác visual; chọn **FIXED/FLOAT** theo range, scale và yêu cầu làm tròn, không coi FLOAT là giải pháp chính xác tuyệt đối cho tiền tệ.
6. **QuickSight ML Insights** tích hợp **`RANDOM_CUT_FOREST`** cho Anomaly Detection & Forecasting (xử lý outlier + missing values).
7. **Amazon Managed Grafana** tích hợp **IAM Identity Center** và **Outbound VPC Connectivity** để trực quan hóa Prometheus, CloudWatch, X-Ray, OpenSearch, Timestream.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Phân biệt Hot, UltraWarm, Cold Storage trên OpenSearch cùng các điều kiện ràng buộc (Master nodes, T2/T3, `cold_manager`).
- [ ] Hiểu ISM (30–48 phút), Rollups vs Transforms, Cross-Cluster Replication vs Remote Reindex, và cách sửa lỗi **JVM Memory Pressure**.
- [ ] Nắm vững **OpenSearch Serverless** (Search / Time series / Vector Collections, OCUs, KMS).
- [ ] Phân biệt QuickSight Standard vs Enterprise, SPICE (10 GB, 30-min timeout), RLS vs CLS, VPC ENI, và Embedded Whitelisting.
- [ ] Hiểu rõ **Calculated Fields**, **LAC-A**, **LAC-W (`PRE_AGG`, `PRE_FILTER`)**, và bẫy độ chính xác **`FIXED` vs `FLOAT`**.
- [ ] Nắm vững **Amazon Managed Grafana** (IAM Identity Center, Outbound VPC, CloudWatch/Prometheus/OpenSearch/Athena/Redshift).

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Chuyên Đề Sâu: GenAI, RAG, Vector Stores & SageMaker Data](./GenAI_RAG_VectorStores_SageMaker_Data.md)
- 📖 [Chuyên Đề Sâu: Real-Time Streaming (Kinesis, MSK & Flink)](./RealTime_Streaming_Kinesis_MSK_Flink.md)
- 📖 [Giám Sát & Kiểm Toán: CloudWatch, CloudTrail & Config](../CloudWatch_CloudTrail_Observability.md)
- 📖 [Tổng Quan Analytics & Big Data Services](../Analytics_Big_Data_Services.md)
- 📖 [Bản Đồ Tri Thức Master](../_KNOWLEDGE_MAP.md)
