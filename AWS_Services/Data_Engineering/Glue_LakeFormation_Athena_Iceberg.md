# Tài Liệu Học Tập Chuyên Sâu: AWS Glue, AWS Lake Formation, Amazon Athena & Apache Iceberg Lakehouse

> **Tài liệu chuẩn hóa kiến trúc dữ liệu**: Hướng dẫn toàn diện theo tiêu chuẩn Principal Data Engineer & AWS Solutions Architect (Cập nhật 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)**, **SAA-C03 / SAP-C03** và vận hành Data Lakehouse trên S3.  
> **Nguồn bài giảng liên quan**: Section 03 (049–051) & Section 08 – *Analytics* (Lectures 137–156, 158–159, 161–162).

---

## 1. Tổng Quan Hệ Sinh Thái Serverless Data Lakehouse (Service Overview)

### 1. Bộ tứ nền tảng Data Lakehouse trên AWS
Trong hệ sinh thái phân tích phi máy chủ của AWS, **AWS Glue**, **AWS Lake Formation**, **Amazon Athena** và **Apache Iceberg / Amazon S3 Tables** phối hợp tạo thành một kiến trúc **Data Lakehouse** hoàn chỉnh trên Amazon S3:

```mermaid
flowchart LR
    S3[(Amazon S3 / S3 Tables\nParquet & Apache Iceberg)] <--> GlueCat[AWS Glue Data Catalog\n& Schema Registry]
    GlueETL[AWS Glue ETL / Studio / Flex\nData Quality & DataBrew] --> S3
    GlueETL <--> GlueCat
    LF[AWS Lake Formation\nData Filters & LF-TBAC\nCross-Account Governance] --> GlueCat
    Athena[Amazon Athena\nSQL / CTAS / ACID / Spark\nFederated Queries] <--> GlueCat
    Athena -->|Kiểm tra quyền đọc Cột/Dòng/Ô| LF
    Athena <--> S3
```

### 2. Bài toán cốt lõi mà từng dịch vụ giải quyết
1. **AWS Glue**: Nền tảng ETL và tích hợp dữ liệu Serverless chạy **Apache Spark / Python Shell / Ray**: tự động quét schema (**Crawlers**), lưu metadata (**Data Catalog**), biến đổi dữ liệu có trạng thái (**Job Bookmarks**), kiểm định chất lượng (**Glue Data Quality - DQDL**), chuẩn hóa thị giác (**Glue DataBrew**), và điều phối nội bộ (**Glue Workflows**).
2. **AWS Lake Formation**: Lớp quản trị và bảo mật tập trung cho Data Lake đa tài khoản: cấp quyền truy cập mịn xuống tận **Column, Row, và Cell-level** qua **Data Filters** & **Tag-Based Access Control (LF-TBAC)** mà không cần sao chép dữ liệu.
3. **Amazon Athena**: Công cụ truy vấn phân tích Serverless (dựa trên Trino/Presto) và **Athena for Apache Spark** (Jupyter Notebook trên Firecracker) đọc trực tiếp dữ liệu S3, hỗ trợ **ACID Transactions** (qua Apache Iceberg), chuyển đổi định dạng (**CTAS**), và truy vấn liên nguồn (**Athena Federated Queries**).
4. **Apache Iceberg & Amazon S3 Tables**: Định dạng bảng mở cho Data Lake quy mô Petabyte hỗ trợ **ACID, Row-level `UPDATE`/`DELETE` (GDPR), Time Travel, Schema Evolution, và Partition Evolution**.

### 3. Khi nào KHÔNG nên dùng (Anti-patterns & Giải pháp thay thế)
* ❌ **Dùng AWS Glue ETL cho các engine không phải Spark như Hive hay Pig**: Glue ETL dùng Apache Spark làm động cơ chính.  
  👉 *Giải pháp thay thế*: Sử dụng **Amazon EMR** (hỗ trợ đầy đủ Hive, Pig, HBase, Trino, Spark). *(Lưu ý: Streaming ETL **KHÔNG còn** là anti-pattern của Glue — Glue hỗ trợ Streaming ETL trên Spark Structured Streaming với Kinesis/Kafka).*
* ❌ **Dùng AWS Glue Workflows để điều phối các bước ngoài Glue (ví dụ Lambda → ECS → Redshift → SageMaker)**: Glue Workflows chỉ điều phối Glue Jobs và Glue Crawlers.  
  👉 *Giải pháp thay thế*: Dùng **AWS Step Functions** hoặc **Amazon MWAA (Managed Apache Airflow)**.
* ❌ **Bật Glue Flex Jobs cho Streaming Job, Python Shell Job, Glue ML hoặc ETL có SLA chặt chẽ**: Flex không hỗ trợ các loại job này và phải chờ capacity dư thừa.  
  👉 *Giải pháp thay thế*: Dùng **Glue Standard Execution Class**.
* ❌ **Chạy hàng triệu truy vấn lặp lại trên bảng Athena chứa hàng triệu file CSV nhỏ**: Cực kỳ chậm và tốn kém.  
  👉 *Giải pháp thay thế*: Dùng **CTAS** hoặc Glue compaction chuyển sang **Parquet/ORC** kích thước **128–512 MB** và phân vùng (**Partitioning**).

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. AWS Glue Chuyên Sâu: Catalog, ETL, Bookmarks, Flex Jobs & Cost Model

* **Glue Data Catalog & Crawlers**:
  * Tự động phát hiện schema bằng Classifiers và lưu bảng vào Data Catalog; miễn phí **1 triệu objects đầu tiên** lưu trữ và truy cập.
  * **Cập nhật Data Catalog trực tiếp từ ETL Scripts**: Thay vì chạy lại Crawler, script PySpark có thể tự thêm partition, cập nhật schema hoặc tạo bảng mới bằng tùy chọn `enableUpdateCatalog=True`, `updateBehavior="UPDATE_IN_DATABASE"`, `partitionKeys`, và `setCatalogInfo`.  
    ⚠️ **Giới hạn quan trọng**: Chỉ áp dụng khi đích lưu là **Amazon S3**, định dạng **JSON, CSV, Avro, Parquet** (Parquet cần cấu hình chuyên biệt) và **không hỗ trợ nested schemas**.
* **Glue Job Bookmarks**:
  * Cơ chế lưu trạng thái điểm dừng (`--job-bookmark-option job-bookmark-enable`) giúp Glue chỉ đọc các tệp/bản ghi **mới xuất hiện** kể từ lần chạy thành công trước, chống xử lý trùng lặp dữ liệu cũ.
* **AWS Glue Flex Jobs (`ExecutionClass: FLEX`)**:
  * Sử dụng tài nguyên tính toán dư thừa (**spare capacity**) thay vì worker chuyên dụng → **tiết kiệm ~30–35% chi phí** (chỉ tính tiền số worker và thời gian thực chạy).
  * Phù hợp cho **workload không khẩn cấp** (test, one-off load, batch cuối tuần không cần SLA thời gian cố định).
  * ❌ **Không hỗ trợ**: Python Shell jobs, Streaming jobs, và Glue ML transforms.
* **Glue Costs & Development Endpoints**:
  * Crawler và ETL Jobs tính phí **theo giây** (tùy số **DPU** và loại worker `G.025X`, `G.1X`, `G.2X`, `G.4X`, `G.8X`; hỗ trợ **Auto Scaling**).
  * ⚠️ **Bẫy chi phí Dev Endpoint**: Glue Development Endpoints / Interactive Sessions tính phí **theo phút** liên tục khi chạy — phải tắt ngay khi ngừng viết code!

---

### 2. AWS Glue Studio, Glue Data Quality (DQDL), DataBrew & Workflows

```mermaid
flowchart TD
    Source[(S3 / Glue Catalog / RDS)] --> Studio[AWS Glue Studio\nVisual ETL + Custom Code]
    Studio --> DQ[AWS Glue Data Quality\nRule Inference & DQDL]
    DQ -->|Pass| Target[(S3 Curated / Iceberg)]
    DQ -->|Vi phạm ngưỡng| Action{Cấu hình hành động}
    Action -->|Nghiêm ngặt| Fail[Fail Glue Job]
    Action -->|Cảnh báo mềm| CW[Ghi metric/alert CloudWatch\nGiảm False Positive]
```

* **AWS Glue Data Quality & Ngôn ngữ DQDL (Data Quality Definition Language)**:
  * Có thể tự động suy luận bộ luật (**Recommend ruleset**) từ dữ liệu mẫu tốt, hoặc viết thủ công bằng **DQDL** ngay trong Glue Studio / Data Catalog.
  * **Các luật DQDL trọng tâm**: `RowCount`, `IsComplete`, `IsUnique`, `ColumnValues`, `ColumnLength`, `Mean`, `Sum`, `StandardDeviation`, `DetectAnomalies`, `CustomSql`.
  * **Luật kết hợp (Composite Rules)**: Kết hợp các rule trong ngoặc bằng `and` / `or`. Phải phân biệt **COLUMN** (đánh giá từng rule trên dataset rồi kết hợp outcome) với **ROW** (kết hợp điều kiện trên từng dòng cho loại rule hỗ trợ), dùng `compositeRuleEvaluation.method = ROW` trong additional options khi cần. Đây là khác biệt về phạm vi đánh giá, không nên giải thích chỉ bằng “short-circuit”. [DQDL composite rules](https://docs.aws.amazon.com/glue/latest/dg/dqdl.html)
  * Hỗ trợ **Filters** (`where` clause), **Constants** (tái sử dụng đoạn SQL chung), và **Labels** (gom nhóm luật theo team như `finance`).
  * **Chiến lược phản ứng**: Nên cân nhắc gửi kết quả sang **CloudWatch** để cảnh báo thay vì Fail toàn bộ job nếu ngưỡng quá chặt dễ gây *False Positive*.
* **AWS Glue DataBrew (No-Code Visual Prep & PII Handling)**:
  * 4 khái niệm: **Datasets**, **Projects**, **Recipes** (> 250 phép biến đổi sẵn), **Jobs** (*Recipe Jobs* & *Profile Jobs* với > 40 chỉ số thống kê & Data Lineage).
  * **7 Kỹ thuật xử lý PII tích hợp trong DataBrew**:
    1. **Substitution**: Thay bằng giá trị ngẫu nhiên không truy ngược được.
    2. **Shuffling**: Xáo trộn giá trị giữa các dòng trong cùng cột.
    3. **Deterministic Encryption**: Cùng đầu vào luôn ra cùng bản mã (hỗ trợ join/group nhưng giữ tính nhất quán).
    4. **Probabilistic Encryption**: Cùng đầu vào cho bản mã khác nhau mỗi lần mã hóa.
    5. **Masking**: Che ký tự (ví dụ chỉ giữ 4 số cuối thẻ tín dụng).
    6. **Hashing**: Băm một chiều bằng hàm băm mật mã.
    7. **Delete / Null out**: An toàn nhất — xóa hẳn trường PII nếu không cần phân tích.
* **AWS Glue Workflows**:
  * Chỉ điều phối chuỗi **Glue Jobs & Crawlers** (hỗ trợ chạy song song, nhánh điều kiện, Blueprints).
  * **3 loại Triggers**: **Schedule** (Cron), **On-Demand** (Console/API), và **Amazon EventBridge Events** (hỗ trợ Single event hoặc **Batch events** — mặc định gom trong cửa sổ **15 phút** trước khi kích hoạt workflow).

---

### 3. AWS Lake Formation: Data Filters & Fine-Grained Access Control

* **Cơ chế quản trị tập trung**: Đăng ký S3 locations, quản lý quyền trên Glue Data Catalog và chia sẻ cross-account qua **AWS RAM / Resource Links** mà không nhân bản dữ liệu. Quyền bắt buộc IAM role phải có: `lakeformation:GetDataAccess`.
* **Lake Formation Data Filters (`CreateDataCellsFilter`)**: Cấu hình khi cấp quyền `SELECT` trên bảng:
  * **Row-level Security**: Chọn `All columns` + nhập **Row Filter Expression** (ví dụ `region = 'APAC'`).
  * **Column-level Security**: Để trống Row Filter + chọn **Include/Exclude Columns** (ví dụ ẩn cột `ssn`, `credit_card`).
  * **Cell-level Security**: Kết hợp đồng thời **Column Include/Exclude** VÀ **Row Filter Expression**.

---

### 4. Amazon Athena: Performance, CTAS, ACID (Apache Iceberg), Spark & Federated Queries

1. **Tối ưu hiệu năng & chi phí Athena (`\$5 / TB scanned`)**:
   * Dùng định dạng cột **Apache Parquet / ORC** + nén (Snappy/Zstd).
   * Gộp file nhỏ thành **ít file kích thước lớn (128–512 MB)**.
   * **Partitioning**: Phân vùng theo cột lọc phổ biến (`year/month/day`); cập nhật metadata partition mới bằng lệnh **`MSCK REPAIR TABLE`** (hoặc dùng **Partition Projection** cho partition có quy luật cố định để tránh tốn thời gian gọi Glue Catalog).
   * **Athena Workgroups**: Cô lập truy vấn theo team, áp đặt **Data Usage Controls** (giới hạn dung lượng quét tối đa cho mỗi query/workgroup).
   * **CTAS (`CREATE TABLE AS SELECT`)**: Tạo bảng mới từ kết quả `SELECT` để vừa lọc tập con vừa chuyển định dạng sang Parquet/ORC nén Snappy và lưu ra `external_location` S3 mới:
     ```sql
     CREATE TABLE analytics_db.orders_parquet
     WITH (format = 'PARQUET', write_compression = 'SNAPPY', external_location = 's3://curated-bucket/orders/')
     AS SELECT * FROM raw_db.orders_csv;
     ```
2. **Athena Fine-Grained Access tới Glue Data Catalog**: Khác với Data Filters của Lake Formation (dùng cho row/column/cell), tính năng này dùng **IAM Policies** kiểm soát thao tác DDL/metadata cụ thể trên từng database/table trong Glue Catalog (ví dụ cho phép `glue:GetTable`, `glue:DeleteTable`, `glue:GetPartition`, `glue:DeletePartition` để drop table). Không giới hạn theo từng version bảng.
3. **Athena ACID Transactions & Apache Iceberg Lakehouse**:
   * Khai báo **`table_type = 'ICEBERG'`** khi `CREATE TABLE` trong Athena.
   * **Kiến trúc tích hợp**: Spark / Flink / Trino / Athena ↔ **Iceberg API** ↔ **AWS Glue Data Catalog** (thay cho Hive metastore) + **Amazon S3** (lưu dữ liệu Parquet).
   * **Tính năng cốt lõi**:
     * **ACID Compliance**: Nhiều producer/consumer đọc ghi đồng thời an toàn không cần custom record locking.
     * **Row-level `UPDATE` / `DELETE` / `MERGE`**: Tuân thủ quyền xóa dữ liệu GDPR/CCPA.
     * **Schema Evolution & Partition Evolution**: Thay đổi cột hoặc chiến lược phân vùng bằng SQL mà không phá vỡ dữ liệu cũ hay bị "zombie data".
     * **Time Travel & Rollback**: Truy vấn trạng thái bảng tại mốc thời gian/snapshot quá khứ (`FOR SYSTEM_TIME AS OF ...`) và khôi phục nhanh.
   * **Bảo trì bảng Iceberg trên Athena**: Dữ liệu sửa/xóa tạo ra các file delta/nhỏ làm chậm truy vấn theo thời gian → Phải chạy định kỳ lệnh nén gộp:
     ```sql
     OPTIMIZE my_catalog.my_db.my_iceberg_table REWRITE DATA USING BIN_PACK;
     ```
     *(Ghi chú: Nếu lưu trên **Amazon S3 Tables**, việc compaction & xóa file mồ côi được thực hiện **tự động hoàn toàn** ở tầng Frequent Access!)*
   * **Hai chiến lược di chuyển bảng sang Iceberg**:
     * **In-Place Migration**: Chỉ tạo mới Iceberg metadata trỏ vào file dữ liệu cũ (không copy dữ liệu, tiết kiệm 2x storage), nhưng **không hỗ trợ thay đổi schema/partition về sau**.
     * **Shadow Migration**: Copy và chuyển đổi dữ liệu sang bảng Iceberg mới (ví dụ qua CTAS/INSERT INTO) — dễ validate, rollback và mở khóa **100% tính năng Iceberg**.
4. **Amazon Athena for Apache Spark**:
   * Chạy **Jupyter Notebook PySpark** serverless ngay trong Athena Console Workgroup, dùng **AWS Firecracker** khởi động tài nguyên Spark gần như tức thì.
   * Điều chỉnh DPU cho **Coordinator** và **Executors**, đặt giới hạn chi phí tối đa; hỗ trợ CLI/API (`CreateWorkGroup`, `CreateNotebook`, `StartSession`, `StartCalculationExecution`), mã hóa KMS.
5. **Athena Federated Queries**:
   * Truy vấn SQL dữ liệu ngoài S3 thông qua **Data Source Connectors** chạy trên **AWS Lambda** (hỗ trợ CloudWatch, DynamoDB, DocumentDB, RDS, OpenSearch, JDBC, Kafka, Oracle, Snowflake, Teradata hoặc custom connector).
   * Hỗ trợ **Views** (định nghĩa lưu trong Glue Catalog), **Cross-account queries**, **Secrets Manager** (bắt buộc cấu hình **Secrets Manager VPC Interface Endpoint**), tích hợp **Lake Formation FGAC** trên một số connector (Redshift, BigQuery, DynamoDB, Snowflake, MySQL), **Passthrough Queries** (đẩy thẳng cú pháp query gốc xuống nguồn), và **Spark DSV2**.

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Tuân thủ GDPR (Xóa/Cập nhật từng dòng người dùng) trên S3 Data Lake**: Dùng bảng **Apache Iceberg** trên Athena/Glue/EMR (hoặc **Amazon S3 Tables**) để thực thi `DELETE FROM ... WHERE user_id = ...` chuẩn ACID và kiểm tra lịch sử bằng Time Travel.
2. **Đánh giá chất lượng dữ liệu tự động trong Glue Pipeline**: Gắn bước **AWS Glue Data Quality (DQDL)** ngay sau bước đọc nguồn trong Glue Studio; xuất kết quả sang CloudWatch Alarms để phát hiện thiếu dòng/sai lệch chuẩn.
3. **Truy vấn JOIN giữa bảng log S3 và bảng cấu hình nằm trong DynamoDB/RDS bằng một câu SQL duy nhất**: Kích hoạt **Athena Federated Queries** với DynamoDB/RDS Lambda Connector (nhớ tạo Secrets Manager VPC Endpoint nếu dùng thông tin đăng nhập).

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Athena ACID bị chậm dần theo thời gian sau nhiều lần `UPDATE`/`DELETE`**:
  * Nguyên nhân: Tích tụ file nhỏ và delete files. Cách xử lý chuẩn trong Athena là chạy **`OPTIMIZE <table> REWRITE DATA USING BIN_PACK`** (khác với Lake Formation Governed Tables hoặc S3 Tables vốn tự động compact).
* **🪤 Bẫy 2 — Dùng AWS Glue Flex Jobs cho Streaming hoặc Python Shell job**:
  * Glue Flex **không hỗ trợ** Streaming, Python Shell và ML Transforms; chỉ dùng cho Spark batch job không nhạy cảm về thời gian khởi chạy.
* **🪤 Bẫy 3 — Lỗi không cập nhật được Glue Data Catalog từ bên trong ETL Script**:
  * Kiểm tra 3 điều kiện bắt buộc: Đích phải là **Amazon S3**, định dạng thuộc **JSON/CSV/Avro/Parquet**, và **không có nested schemas**.
* **🪤 Bẫy 4 — Federated Query trong Private VPC báo lỗi khi đọc credential DB**:
  * Lambda Connector cần lấy mật khẩu từ AWS Secrets Manager, do đó **bắt buộc phải có Interface VPC Endpoint cho Secrets Manager** trong VPC.
* **🪤 Bẫy 5 — Nhầm lẫn Glue Workflows vs Step Functions**:
  * Glue Workflows chỉ điều phối các **Glue Jobs & Crawlers** (kích hoạt bằng Cron, On-demand, hoặc **EventBridge**); nếu cần gọi Lambda, ECS, SageMaker, Redshift hay có bước phê duyệt thủ công → Chọn **AWS Step Functions**.

### 📊 III. Ma Trận Quyết Định Nhanh (Exam Decision Matrix)

| Yêu cầu kỹ thuật | Giải pháp chuẩn AWS | Phương án bẫy bị loại |
| :--- | :--- | :--- |
| Chạy Glue ETL batch cuối tuần không gấp, tối ưu 35% chi phí | **AWS Glue Flex Jobs (`FLEX`)** | Standard Execution Class / EMR On-Demand |
| Kiểm tra tỷ lệ NULL, độ lệch chuẩn & uniqueness trong Glue pipeline | **AWS Glue Data Quality (DQDL)** | Tự viết script Python thủ công duy trì khó |
| Che giấu/xáo trộn PII không cần code cho Business Analyst | **Glue DataBrew** (Masking/Shuffling/Hashing) | Tự dựng cụm EMR Spark |
| Truy vấn bảng S3 hỗ trợ `UPDATE`/`DELETE` đồng thời & Time Travel | **Athena + Apache Iceberg (`table_type='ICEBERG'`)** / **S3 Tables** | Bảng Hive Parquet thông thường trên S3 |
| Di chuyển bảng lớn sang Iceberg không tốn gấp đôi S3 (không cần đổi schema) | **In-Place Migration** | Shadow Migration (copy nhân đôi dữ liệu) |
| Phân quyền mức Ô dữ liệu (Row + Column cùng lúc) trên S3 Data Lake | **Lake Formation Data Filters (`CreateDataCellsFilter`)** | Tạo hàng chục S3 Bucket Policies hoặc Athena Fine-Grained Catalog IAM |
| Chạy PySpark tương tác tức thì ngay trong giao diện Athena | **Athena for Apache Spark** (Firecracker) | Khởi chạy cụm EMR thủ công mất 10 phút |
| Truy vấn bảng DynamoDB/RDS/CloudWatch bằng SQL từ Athena | **Athena Federated Queries** (Lambda Connectors) | Export toàn bộ bảng về S3 mỗi ngày chỉ để ad-hoc |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

```mermaid
sequenceDiagram
    autonumber
    participant S3Raw as S3 Raw Zone (CSV/JSON)
    participant EB as EventBridge (15m Batch)
    participant WF as Glue Workflow
    participant Job as Glue ETL + Bookmarks
    participant DQ as Glue Data Quality (DQDL)
    participant Iceberg as S3 Tables / Iceberg (Parquet)
    participant LF as Lake Formation (Data Filters)
    participant Athena as Athena SQL / Federated

    S3Raw->>EB: PutObject events
    EB->>WF: Batch Trigger kích hoạt Workflow
    WF->>Job: Chạy Spark ETL (chỉ đọc file mới qua Bookmarks)
    Job->>DQ: Đánh giá Completeness & StandardDeviation
    DQ-->>Job: Pass (Log metrics vào CloudWatch)
    Job->>Iceberg: Ghi ACID MERGE vào bảng Iceberg
    Athena->>LF: Xin quyền truy cập (lakeformation:GetDataAccess)
    LF-->>Athena: Áp Row + Column Filter (Cell-level Security)
    Athena->>Iceberg: Truy vấn dữ liệu đã lọc + Time Travel
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ tích hợp | Phương thức kết nối | Kịch bản sử dụng chuẩn |
| :--- | :--- | :--- |
| **Amazon S3 / S3 Tables** | Glue Catalog / Iceberg REST / Direct S3 | Lưu dữ liệu Data Lakehouse, Table Buckets tự động compaction |
| **Amazon EventBridge** | Single / Batch Event Rules | Tự động kích hoạt Glue Workflows theo lô file mới đến S3 |
| **Amazon CloudWatch** | Glue Metrics, DQDL Results, Logs | Giám sát DPU utilization, phát hiện vi phạm luật chất lượng dữ liệu |
| **AWS Secrets Manager** | JDBC Connections & VPC Interface Endpoint | Lưu credential cho Glue Crawlers/Connections và Athena Federated Queries |
| **AWS Lambda** | Athena Data Source Connectors | Kết nối Athena tới DynamoDB, RDS, OpenSearch, CloudWatch, JDBC |
| **Amazon EMR & Redshift** | Shared Glue Data Catalog & Iceberg | Dùng chung một nguồn metadata và bảng Iceberg đồng nhất đa engine |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

| Tiêu chí | AWS Glue ETL | AWS Glue DataBrew | Amazon Athena (SQL) | Amazon Athena for Spark |
| :--- | :--- | :--- | :--- | :--- |
| **Giao diện & Kỹ năng** | PySpark / Scala / Glue Studio | **No-Code Visual GUI** | **ANSI SQL (Trino)** | Jupyter Notebook (PySpark) |
| **Mục đích chính** | ETL quy mô lớn, streaming, bookmarks | Làm sạch, profiling, xử lý PII trực quan | Truy vấn ad-hoc, CTAS, ACID, Federated | Khám phá & chuẩn bị dữ liệu tương tác với Spark |
| **Động cơ bên dưới** | Serverless Spark Cluster (DPUs) | Serverless Managed Nodes | Distributed Presto/Trino | **Firecracker MicroVMs** (Spark) |
| **Tính phí** | Theo giây chạy DPU (`Standard` / `FLEX`) | Theo node-giờ tương tác & job | **\$5 / TB dữ liệu quét** | Theo DPU-giờ (Coordinator + Executors) |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **Dùng `Glue Flex Jobs` cho batch không gấp**: Giảm ~30–35% chi phí DPU bằng cách tận dụng spare capacity.
2. **Bật `Glue Auto Scaling` & chọn đúng Worker Type**: Dùng `G.025X` cho streaming nhỏ, `G.1X` cho ETL chuẩn, `G.2X`/`G.4X` chỉ khi cần nhiều RAM tránh spill đĩa.
3. **Tắt Glue Dev Endpoints / Interactive Sessions sau khi dev**: Tránh bị tính tiền theo phút khi bỏ quên notebook chạy qua đêm.
4. **Tối ưu Athena Scan Cost (`\$5/TB`)**: Chuyển sang Parquet/ORC bằng CTAS, phân vùng + Partition Projection, nén dữ liệu, và đặt giới hạn scan trong **Athena Workgroup**.
5. **Tận dụng 1 triệu objects miễn phí của Glue Data Catalog**: Dọn dẹp định kỳ bảng/partition tạm không dùng.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề | Nguyên nhân khả dĩ | Giải pháp xử lý |
| :--- | :--- | :--- |
| **Glue ETL bị OOM (Out of Memory) hoặc chậm do đọc nhiều file nhỏ** | Quá nhiều file KB trên S3 làm phình bộ nhớ Driver khi liệt kê/đọc | Bật **Glue Grouping** (`groupFiles`, `groupSize`) hoặc chuyển sang `G.2X` workers; chạy compaction tạo file 128–512 MB. |
| **Athena không thấy dữ liệu ở các thư mục mới tạo trên S3** | Chưa cập nhật danh sách partition mới vào Glue Data Catalog | Chạy `MSCK REPAIR TABLE <table_name>;`, cấu hình Glue Crawler, hoặc dùng **Partition Projection**. |
| **Athena báo lỗi thiếu quyền dù IAM đã cấp `s3:*` và `glue:*`** | Tài khoản đang bật **Lake Formation Permissions** chặn mặc định `IAMAllowedPrincipals` | Vào Lake Formation Console cấp quyền `SELECT`/`DESCRIBE` (hoặc Data Filter) + đảm bảo role có `lakeformation:GetDataAccess`. |
| **Athena Iceberg query chậm dần sau nhiều tuần chạy `MERGE`/`DELETE`** | Chưa nén gộp các data files và delete files tích tụ | Chạy định kỳ `OPTIMIZE <table> REWRITE DATA USING BIN_PACK;` và `VACUUM` xóa snapshot cũ hết hạn (hoặc chuyển sang S3 Tables). |
| **Athena Federated Query timeout khi đọc bảng lớn từ RDS/DynamoDB** | Lambda connector bị giới hạn 15 phút hoặc thiếu RAM/VPC endpoint | Bật **Passthrough Query** hoặc filter `WHERE` đẩy xuống nguồn, tăng Lambda memory/concurrency, thêm Secrets Manager VPC Endpoint. |

---

## 8. Bookmarks, catalog updates và quality gates từ DEA

**Nguồn:** DEA · Section 08 · Lectures 139–150. Phần dưới bổ sung điều kiện vận hành cho các tùy chọn đã giới thiệu ở mục 2.

### 8.1 Ai là chủ sở hữu schema?

Chọn crawler hoặc ETL contract làm nguồn quyết định schema; hai tiến trình cùng overwrite table có thể gây dao động metadata. Với sink hỗ trợ, `enableUpdateCatalog=True` bật cập nhật, `partitionKeys` phải khớp định nghĩa/thứ tự partition của table; `updateBehavior="UPDATE_IN_DATABASE"` cho phép overwrite schema, còn `LOG` giữ schema theo điều kiện hỗ trợ và ghi nhận thay đổi. Quyền `glue:UpdateTable`/partition, quyền S3 và Lake Formation/KMS là các lớp riêng.

Ví dụ **fragment Glue PySpark** cho sink S3 JSON; giả định đã có `glueContext`, `output_frame`, database, bucket và IAM thích hợp:

```python
sink = glueContext.getSink(
    connection_type="s3", path="s3://example-curated/orders/",
    enableUpdateCatalog=True, updateBehavior="UPDATE_IN_DATABASE",
    partitionKeys=["order_date"], transformation_ctx="orders_sink"
)
sink.setCatalogInfo(catalogDatabase="analytics", catalogTableName="orders")
sink.setFormat("json")
sink.writeFrame(output_frame)
```

Đây là cơ chế catalog update cho sink hỗ trợ, không phải cách ghi Iceberg transaction. Không áp giới hạn sink CSV/JSON/Avro/Parquet thành giới hạn mọi job Glue; Parquet writer/schema có điều kiện riêng. [Update catalog từ job](https://docs.aws.amazon.com/glue/latest/dg/update-from-job.html)

### 8.2 Bookmark không phải exactly-once ở đích

Giữ `job.init(...)`, `transformation_ctx` ổn định theo source và `job.commit()` sau thành công. S3 bookmarks dùng thông tin last-modified của object theo format hỗ trợ; JDBC bookmark dùng key có thứ tự phù hợp, không thay CDC cho update/delete tùy ý. Đổi source nhưng giữ context cũ hoặc đổi context không chủ ý có thể làm bỏ sót/đọc lại dữ liệu.

Reset/rewind bookmark **không xóa output cũ**. Nếu job đã ghi output nhưng fail trước commit, lần chạy lại có thể ghi trùng; dùng staging/run ID, upsert/merge hoặc commit protocol phù hợp. Backfill nên ghi prefix/table riêng hoặc có chiến lược replace partition, không chỉ reset rồi append. [Job bookmarks](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)

### 8.3 DQDL, chi phí và Lake Formation

```text
Rules = [
  IsComplete "order_id",
  IsUnique "order_id",
  ColumnValues "amount" >= 0
]
```

Ruleset trên giả định batch có `order_id` unique và `amount` dạng số; với order-line grain, order_id có thể lặp hợp lệ nên phải đổi rule theo data contract. Rule recommendation là điểm bắt đầu từ sample, không phải business truth. Quyết định fail/quarantine/alert theo mức sai và consumer, lưu quality result cùng run ID trước khi publish dữ liệu curated. ROW composite chỉ có ý nghĩa với rule hỗ trợ row-level, không biến mọi aggregate rule thành SQL predicate.

Glue cost review cần DPU/worker utilization, shuffle/skew, số file nhỏ, crawler scope/schedule, retry và interactive session idle; giá và minimum billing theo loại execution phải tra hiện hành. Không giữ “mọi Glue chỉ Spark” hoặc chọn Data Pipeline cũ làm khuyến nghị mới: chọn engine được hỗ trợ theo workload, EMR khi cần hệ sinh thái/tùy biến tương ứng.

Lake Formation data filters kiểm soát row/column/cell trên engine/đường truy cập hỗ trợ. Catalog grant không tự giới hạn truy cập S3 trực tiếp nếu caller còn có quyền bucket; resource links phục vụ discovery, cần quyền underlying data ở producer. Test bằng đúng consumer role và engine, không dùng admin session để chứng minh least privilege.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Của Glue, Lake Formation, Athena & Iceberg
1. **Job Bookmarks** theo dõi source đã xử lý, không tự bảo đảm exactly-once ở target; **Flex Jobs** phù hợp batch chịu được thời gian khởi chạy thay đổi (kiểm tra loại job hỗ trợ và giá hiện hành).
2. **Glue Data Quality (DQDL)** kiểm soát chất lượng dữ liệu tự động — phân biệt COLUMN và ROW khi đánh giá composite rules.
3. **Glue Workflows** chỉ điều phối Glue Jobs & Crawlers (Trigger: Schedule, On-demand, EventBridge); ngoài phạm vi Glue hãy chọn **Step Functions / MWAA**.
4. **Lake Formation Data Filters (`CreateDataCellsFilter`)** cung cấp bảo mật cấp Cột, Dòng và Ô dữ liệu thống nhất cho Athena, Redshift Spectrum và EMR.
5. **Athena + Apache Iceberg** mang lại **ACID, Row-level `UPDATE`/`DELETE` (GDPR), Schema/Partition Evolution, Time Travel** — nhớ chạy **`OPTIMIZE ... BIN_PACK`** định kỳ để chống phình file nhỏ.
6. **CTAS** là cách nhanh nhất để chuyển đổi bảng CSV/JSON thành Parquet/ORC nén Snappy trực tiếp bằng SQL trong Athena.
7. **Athena Federated Queries** dùng **Lambda Connectors** truy vấn đa nguồn ngoài S3 (cần Secrets Manager VPC Endpoint nếu nằm trong VPC riêng).

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Nắm vững điều kiện và giới hạn khi cập nhật Glue Data Catalog trực tiếp từ ETL script (`enableUpdateCatalog`).
- [ ] Phân biệt Glue Standard vs Flex Jobs, Worker types (`G.025X`–`G.8X`), Bookmarks và Anti-patterns.
- [ ] Đọc hiểu cú pháp DQDL cơ bản, cơ chế Composite evaluation, và 7 kỹ thuật xử lý PII trong Glue DataBrew.
- [ ] Biết cách tạo Row-level, Column-level, Cell-level security bằng Lake Formation Data Filters vs Athena Fine-Grained Catalog IAM.
- [ ] Thành thạo tối ưu Athena (`Parquet/ORC`, `MSCK REPAIR TABLE`, `CTAS`, Workgroups) và bảng Iceberg (`ACID`, `Time Travel`, `BIN_PACK`, In-Place vs Shadow Migration).
- [ ] Hiểu kiến trúc Athena for Apache Spark (Firecracker) và Athena Federated Queries (Lambda Connectors, Passthrough Queries, Secrets Manager Endpoint).

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Nền Tảng Kỹ Thuật Dữ Liệu](./Data_Engineering_Fundamentals.md)
- 📖 [Chuyên Đề Sâu: Amazon Redshift Data Warehouse](./Redshift_Data_Warehouse_DeepDive.md)
- 📖 [Amazon S3 & S3 Tables (Apache Iceberg Table Buckets)](../S3_and_CloudFront_Storage.md)
- 📖 [Tổng Quan Analytics & Big Data Services](../Analytics_Big_Data_Services.md)
- 📖 [Bản Đồ Tri Thức Master](../_KNOWLEDGE_MAP.md)
