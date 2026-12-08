# Tài Liệu Học Tập Chuyên Sâu: Nền Tảng Kỹ Thuật Dữ Liệu (Data Engineering Fundamentals)

> **Tài liệu chuẩn hóa kiến trúc dữ liệu**: Hướng dẫn toàn diện theo tiêu chuẩn Principal Data Engineer & AWS Solutions Architect (Cập nhật 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn quốc tế và AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)** và thiết kế kiến trúc Data Platform doanh nghiệp (Lakehouse, Data Mesh, ETL/ELT).  
> **Nguồn bài giảng liên quan**: Section 02 – *Data Engineering Fundamentals* (Lectures 005–021).

---

## 1. Tổng Quan Nền Tảng Kỹ Thuật Dữ Liệu (Overview)

### 1. Phân loại dữ liệu & Mô hình 3Vs (Types & Properties of Data)
Mọi quyết định lựa chọn dịch vụ lưu trữ và xử lý dữ liệu trên AWS đều bắt nguồn từ bản chất dữ liệu và 3 thuộc tính cốt lõi (**Volume – Velocity – Variety**):

```mermaid
flowchart TD
    Data[Dữ Liệu Doanh Nghiệp] --> Types[Phân Loại Theo Cấu Trúc]
    Data --> Props[Thuộc Tính 3Vs]

    Types --> Struct[Structured Data\nBảng RDBMS, CSV chuẩn hóa\nSchema cố định]
    Types --> Semi[Semi-Structured Data\nJSON, XML, Avro, Logs\nSchema linh hoạt, lồng nhau]
    Types --> Unstruct[Unstructured Data\nẢnh, Video, Audio, PDF\nKhông có schema bảng]

    Props --> Vol[Volume - Dung lượng\nGB -> TB -> PB -> EB\nS3, Redshift, EMR]
    Props --> Vel[Velocity - Tốc độ\nBatch vs Near Real-time vs Real-time\nKinesis, MSK, Firehose]
    Props --> Var[Variety - Đa dạng\nNhiều nguồn/định dạng\nGlue Catalog, Lake Formation]
```

### 2. Bài toán cốt lõi mà nền tảng Data Engineering giải quyết
1. **Chuyển hóa dữ liệu thô thành giá trị phân tích (Raw → Curated → Serving)**: Thu thập dữ liệu phân mảnh từ nhiều nguồn (OLTP databases qua JDBC/ODBC, SaaS APIs, IoT streams, logs) về hệ thống phân tích tập trung.
2. **Cân bằng giữa Chi phí lưu trữ, Độ trễ truy vấn và Tính linh hoạt Schema**: Lựa chọn đúng mô hình **ETL (Data Warehouse)**, **ELT (Data Lake)**, hay **Lakehouse** kết hợp ưu điểm cả hai.
3. **Đảm bảo Chất lượng, Nguồn gốc & Độ tin cậy dữ liệu**: Kiểm soát *Data Completeness, Consistency, Accuracy, Integrity*, theo dõi *Data Lineage*, xử lý *Schema Evolution* và *Data Skew*.
4. **Quản trị phân quyền & Sở hữu dữ liệu quy mô lớn**: Chuyển đổi từ kho dữ liệu đơn khối sang kiến trúc **Data Mesh** theo từng domain nghiệp vụ.

### 3. Khi nào KHÔNG nên chọn sai mô hình (Anti-patterns & Giải pháp thay thế)
* ❌ **Lưu dữ liệu bán cấu trúc/phi cấu trúc khổng lồ thẳng vào Data Warehouse (Redshift) để khám phá**: Chi phí lưu trữ & nạp dữ liệu cao, schema cứng nhắc, khó xử lý ảnh/log thô.  
  👉 *Giải pháp thay thế*: Đổ dữ liệu thô vào **Amazon S3 Data Lake** (ELT / Schema-on-read), dùng **AWS Glue** chuẩn hóa sang Parquet rồi mới nạp dữ liệu tổng hợp vào Redshift hoặc truy vấn qua **Athena / Redshift Spectrum**.
* ❌ **Lưu trữ dữ liệu phân tích hàng chục TB ở định dạng CSV / JSON không nén trên S3**: Quét toàn bộ file khi đọc, tốn chi phí lưu trữ và chi phí quét Athena/Spectrum gấp 5–20 lần.  
  👉 *Giải pháp thay thế*: Chuyển sang định dạng cột nén **Apache Parquet** hoặc **ORC** (với Snappy/Zstd).
* ❌ **Dùng JDBC chạy truy vấn phân tích OLAP nặng trực tiếp lên CSDL giao dịch OLTP (RDS/Aurora Primary)**: Gây khóa bảng (locks), tăng I/O và làm sập hệ thống phục vụ khách hàng.  
  👉 *Giải pháp thay thế*: Trích xuất qua **Read Replica**, **AWS DMS (CDC)** hoặc **Zero-ETL** sang Data Lake / Redshift.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Patterns)

### 1. Data Warehouse vs. Data Lake vs. Data Lakehouse & Data Mesh

| Tiêu chí so sánh | Data Warehouse | Data Lake | Data Lakehouse | Data Mesh *(Mô hình tổ chức)* |
| :--- | :--- | :--- | :--- | :--- |
| **Bản chất** | Kho lưu trữ tập trung dữ liệu đã chuẩn hóa | Kho chứa khổng lồ dữ liệu thô nguyên bản | Kiến trúc lai: ACID + hiệu năng Warehouse trên nền lưu trữ rẻ của Data Lake | Mô hình **quản trị & sở hữu phi tập trung** theo từng Domain |
| **Loại dữ liệu** | **Structured** (dạng bảng) | Structured, Semi-structured, Unstructured | Tất cả các loại dữ liệu | **Data as a Product** do từng đội ngũ nghiệp vụ xuất bản |
| **Chiến lược Schema** | **Schema-on-Write** (định nghĩa trước khi ghi) | **Schema-on-Read** (đọc mới suy luận schema) | Schema enforcement + **Schema Evolution** (Apache Iceberg) | Federated Governance + Chuẩn chung liên miền |
| **Quy trình xử lý** | **ETL** (Extract → Transform → Load) | **ELT** (Extract → Load → Transform) | Hỗ trợ cả ETL/ELT + Streaming ACID | Domain Pipelines tự chủ trên hạ tầng dùng chung |
| **Mô hình dữ liệu** | Star Schema, Snowflake Schema | Raw files, Partitioned Parquet | Open Table Formats (**Apache Iceberg**, Delta, Hudi) | Domain Data Products liên kết qua Catalog |
| **Dịch vụ AWS tiêu biểu** | **Amazon Redshift** | **Amazon S3 + AWS Glue + Athena** | **Amazon S3 Tables (Iceberg) + SageMaker Lakehouse** | **AWS Lake Formation + Glue Data Catalog + DataZone** |

> [!NOTE]
> **4 Nguyên lý cốt lõi của Data Mesh**:
> 1. **Domain-oriented ownership**: Đội nào tạo và hiểu dữ liệu nhất sẽ trực tiếp sở hữu và vận hành dữ liệu đó (Sales, Marketing, Finance).
> 2. **Data as a Product**: Dữ liệu xuất ra cho nhóm khác dùng phải có SLA, tài liệu, chất lượng kiểm chứng rõ ràng — người tiêu thụ không chọc thẳng vào bảng thô nội bộ.
> 3. **Self-serve data platform**: Hạ tầng AWS dùng chung (S3, Glue, Lake Formation) giúp các domain tự xây pipeline không cần dựng lại từ đầu.
> 4. **Federated computational governance**: Tiêu chuẩn bảo mật, mã hóa, đặt tên và phân quyền áp đặt tự động xuyên suốt qua **AWS Lake Formation** & **Glue Data Catalog**.

---

### 2. Nguồn Dữ Liệu (JDBC vs ODBC) & Định Dạng Dữ Liệu (Data Formats)

* **Kết nối nguồn dữ liệu truyền thống**:
  * **JDBC (Java Database Connectivity)**: Chuẩn kết nối viết bằng **Java** → **Platform-independent** (chạy mọi OS có JVM) nhưng **Language-dependent** (gắn với hệ sinh thái Java/Spark/Glue).
  * **ODBC (Open Database Connectivity)**: Chuẩn kết nối dựa trên driver hệ điều hành → **Language-independent** (dùng được cho Python, C++, BI tools) nhưng **Platform-dependent** (cần cài đúng driver theo OS).
* **Lựa chọn định dạng tệp (Data Formats)**:

| Định dạng | Kiểu lưu trữ | Đọc bởi người (Human-readable) | Schema & Tiến hóa | Nén & Tách nhỏ (Splittable) | Trường hợp tối ưu trên AWS |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **CSV / TSV** | Text Row-based | ✅ Có | Không lưu schema; dễ lỗi escape dấu phẩy | Gzip không splittable; Bzip2 splittable | Tập dữ liệu nhỏ/trung bình, trao đổi giữa Excel/RDBMS đơn giản |
| **JSON** | Text Semi-structured | ✅ Có | Schema linh hoạt, hỗ trợ dữ liệu lồng nhau (nested) | Gzip không splittable | API payload, Clickstream, Event logs (Firehose, EventBridge) |
| **Apache Avro** | **Binary Row-based** | ❌ Không | **Lưu schema cùng dữ liệu**; mạnh nhất cho **Schema Evolution** | Splittable | Streaming serialization (**Kafka / MSK**, Kinesis, Spark) khi schema hay đổi |
| **Apache Parquet** | **Binary Columnar** | ❌ Không | Lưu schema trong footer; hỗ trợ nested types | **Rất cao** (nén theo cột); Splittable (Snappy/Zstd) | **Chuẩn vàng Data Lake**: Athena, Glue, EMR Spark, Redshift `COPY`/Spectrum, S3 Tables |
| **Apache ORC** | **Binary Columnar** | ❌ Không | Tối ưu cao cho Hive/Presto; có min/max index theo stripe | **Rất cao**; Splittable | Hệ sinh thái Hive/EMR/Athena, **AWS CloudTrail Lake** |

---

### 3. Data Modeling, Data Lineage & Schema Evolution
1. **Data Modeling (OLAP)**:
   * **Fact Table (Bảng sự kiện)**: Nằm ở trung tâm, chứa các khóa ngoại (Foreign Keys) và chỉ số đo lường định lượng (số tiền, số lượng).
   * **Dimension Table (Bảng chiều)**: Chứa thuộc tính mô tả (khách hàng, sản phẩm, thời gian).
   * **Star Schema** (Dimension nối trực tiếp Fact — ít JOIN, truy vấn cực nhanh) vs **Snowflake Schema** (Dimension chuẩn hóa tách nhỏ thêm cấp — tiết kiệm dung lượng nhưng nhiều JOIN).
   * **ERD (Entity Relationship Diagram)**: Sơ đồ biểu diễn thực thể và mối quan hệ PK/FK.
2. **Data Lineage (Nguồn gốc & Vết biến đổi dữ liệu)**:
   * Theo dõi toàn bộ hành trình dữ liệu từ nguồn → qua các bước ETL/ELT → tới bảng đích (phục vụ **Audit/Compliance** và **Root Cause Analysis** khi số liệu báo cáo bị sai).
   * Trên AWS: Có thể dùng **Glue DataBrew Lineage**, **SageMaker ML Lineage Tracking**, hoặc gắn **Spline Agent** vào Spark/Glue để đẩy thông tin lineage qua Lambda vào cơ sở dữ liệu đồ thị **Amazon Neptune**.
3. **Schema Evolution**:
   * Khả năng thêm, sửa, xóa cột theo thời gian mà **không làm gãy pipeline hoặc truy vấn dữ liệu lịch sử** (Forward / Backward / Full compatibility).
   * Trên AWS: Quản lý phiên bản schema streaming qua **AWS Glue Schema Registry** (Avro, JSON Schema, Protobuf) hoặc quản lý cấp bảng trên Data Lake qua **Apache Iceberg / S3 Tables**.

---

### 4. Tối Ưu CSDL, Kỹ Thuật Lấy Mẫu (Sampling) & Xử Lý Lệch Dữ Liệu (Data Skew)

* **3 Trụ cột tối ưu hiệu năng truy vấn Database**:
  1. **Indexing**: Tránh *Full Table Scan*, ép tính duy nhất (*Uniqueness*).
  2. **Partitioning**: Chia nhỏ dữ liệu theo thời gian (`year/month/day`) hoặc thuộc tính lọc để giảm dung lượng quét (*Partition Pruning*), hỗ trợ xử lý song song và xóa dữ liệu cũ theo Lifecycle dễ dàng.
  3. **Compression**: Giảm I/O đĩa và băng thông truyền tải (`GZIP`, `LZOP`, `BZIP2`, `ZSTD`, `Snappy`), cân bằng giữa tỷ lệ nén và CPU giải nén để không biến hệ thống từ *I/O-bound* thành *CPU-bound*.
* **Data Sampling Techniques (Lấy mẫu dữ liệu)**:
  * **Random Sampling**: Mỗi bản ghi có xác suất được chọn như nhau; phù hợp khi tập dữ liệu đồng nhất.
  * **Stratified Sampling (Lấy mẫu phân tầng)**: Chia dữ liệu thành các nhóm đồng nhất (*Strata* theo phân loại quan trọng, ví dụ từng nhóm sản phẩm/khu vực) rồi lấy mẫu ngẫu nhiên trong từng tầng → **bảo đảm không bỏ sót nhóm thiểu số** (*Class Imbalance*).
  * **Systematic Sampling**: Chọn theo quy tắc chu kỳ cố định (ví dụ mỗi bản ghi thứ $k$).
  * **Reservoir Sampling**: Lấy mẫu đồng đều trên luồng dữ liệu streaming có kích thước chưa biết trước.
* **Data Skew Mechanisms (Lệch phân phối dữ liệu)**:
  * **Bản chất**: Dữ liệu hoặc lưu lượng đọc/ghi phân bố không đều giữa các partition/node xử lý song song.
  * **Hai dạng kinh điển**:
    1. **Celebrity Problem (Hot Key Skew)**: Một khóa phân vùng nhận lượng truy cập/bản ghi đột biến (ví dụ `NULL`, `guest`, hoặc người nổi tiếng) làm 1 node/shard bị quá tải trong khi các node khác nhàn rỗi.
    2. **Temporal Skew**: Partition theo tháng/năm nhưng lượng dữ liệu hiện tại phình to gấp 100 lần dữ liệu 5 năm trước.
  * **4 Giải pháp khắc phục**:
    1. **Key Salting**: Thêm hậu tố/tiền tố ngẫu nhiên (ví dụ `_0` đến `_9`) vào Partition Key để chia tải 1 hot key ra nhiều partition vật lý.
    2. **Adaptive Partitioning**: Tự động tách/điều chỉnh kích thước partition theo lưu lượng thực tế (ví dụ **Spark AQE – Adaptive Query Execution**, DynamoDB adaptive capacity).
    3. **Custom Partitioning**: Tách riêng hot keys theo quy tắc nghiệp vụ.
    4. **Data Sampling trước khi phân chia** để ước lượng phân phối thực tế (tránh Re-partitioning toàn bảng gây gián đoạn lớn).

---

### 5. Data Validation, Profiling & SQL Analytics Trọng Tâm
* **4 Chiều đo Chất lượng Dữ liệu (Data Quality Dimensions)**:
  1. **Completeness**: Tỷ lệ thiếu/NULL có nằm trong ngưỡng cho phép? (Quyết định *Drop*, *Impute* bằng mean/median, hay *Reject*).
  2. **Consistency**: Thống nhất định dạng và thang đo giữa nhiều nguồn (*Cross-field validation*, ví dụ thang điểm `1–5` vs `1–10`, chuẩn ngày `YYYY-MM-DD`).
  3. **Accuracy**: Độ chính xác so với thực tế (*Ground truth* / *Sanity check*, phát hiện ngoại lai).
  4. **Integrity**: Toàn vẹn quan hệ giữa các bảng theo thời gian (khóa ngoại PK/FK, không tạo bản ghi mồ côi).
* **SQL Analytics Patterns thường gặp trong DEA-C01**:
  * **Conditional Aggregation với `CASE WHEN`**: Tính nhiều bộ lọc khác nhau trong **1 lần quét bảng** thay vì chạy nhiều `WHERE` riêng lẻ:
    ```sql
    SELECT
        department_id,
        COUNT(CASE WHEN salary > 70000 THEN 1 END) AS high_salary_cnt,
        COUNT(CASE WHEN salary BETWEEN 50000 AND 70000 THEN 1 END) AS mid_salary_cnt
    FROM employees
    GROUP BY department_id;
    ```
  * **Pivoting**: Chuyển dữ liệu từ dạng dòng (*row-level*) sang dạng cột (*columnar summary*) bằng `PIVOT` hoặc `SUM(CASE WHEN ...)`.
  * **Window Functions**: `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LAG()`, `LEAD()` kết hợp `OVER (PARTITION BY ... ORDER BY ...)` dùng để khử trùng lặp (*deduplication*) và tính trung bình trượt không làm gộp dòng như `GROUP BY`.
  * **JOIN Types**: Phân biệt `INNER JOIN`, `LEFT/RIGHT OUTER JOIN`, `FULL OUTER JOIN`, `CROSS JOIN`, `SELF JOIN` và bẫy `NULL` khi JOIN.
  * **SQL Regular Expressions (PostgreSQL / Redshift style)**:
    * `~` (khớp regex phân biệt hoa/thường), `~*` (không phân biệt hoa/thường), `!~*` (phủ định).
    * Ký tự neo & nhóm: `^` (đầu chuỗi), `$` (cuối chuỗi), `|` (OR), `[a-z]{4}` (độ dài), `\d` (chữ số), `\w` (chữ/số/`_`), `\s` (khoảng trắng), `\t` (tab).

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Chuyển đổi Data Lake từ CSV/JSON sang Parquet phân vùng**: Khi đề bài yêu cầu giảm chi phí Athena/Redshift Spectrum và tăng tốc truy vấn chỉ đọc một vài cột trên hàng chục TB log → Lưu Raw ở S3, dùng Glue ETL/Firehose chuyển sang **Apache Parquet** nén Snappy và phân vùng theo `year/month/day`.
2. **Xử lý tập dữ liệu mất cân bằng khi chia train/test hoặc phân tích mẫu**: Dữ liệu có 95% giao dịch hợp lệ và 5% gian lận → Dùng **Stratified Sampling** theo nhãn lớp thay vì Random Sampling để không làm mất mẫu gian lận.
3. **Triển khai Data Mesh đa phòng ban trên AWS**: Mỗi phòng ban quản lý S3 Data Product riêng nhưng chia sẻ khám phá tập trung → Dùng **AWS Glue Data Catalog + AWS Lake Formation** (Resource Links / LF-TBAC) để chia sẻ quyền đọc cột/dòng không cần nhân bản dữ liệu.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Chọn Avro hay Parquet cho Streaming vs Analytics**:
  * Đề bài cần serialize các event streaming mà **schema thay đổi liên tục** và đọc trọn vẹn từng record → Chọn **Apache Avro** (row-based + lưu schema).
  * Đề bài cần chạy câu lệnh SQL phân tích chọn 3/100 cột trên S3 Data Lake → Chọn **Apache Parquet** hoặc **ORC** (columnar).
* **🪤 Bẫy 2 — Data Skew làm 1 Spark/Glue Executor chạy mãi không xong (99% stuck)**:
  * Không chỉ đơn giản tăng số node (vì hot key vẫn dồn về 1 task duy nhất). Phải dùng **Key Salting**, lọc NULL trước khi JOIN, hoặc bật **Spark Adaptive Query Execution (AQE)**.
* **🪤 Bẫy 3 — Đưa giá trị `0` thay thế cho giá trị `NULL` khi tính `AVG()`**:
  * Làm sai lệch hoàn toàn trung bình cộng (kéo trung bình xuống thấp); `AVG()` chuẩn SQL tự bỏ qua `NULL` nhưng sẽ tính cả số `0`.
* **🪤 Bẫy 4 — Nhầm lẫn JDBC vs ODBC trong kịch bản đa ngôn ngữ**:
  * Ứng dụng Python/C++/BI tool trên Windows/Linux không chạy trên JVM cần driver kết nối đa ngôn ngữ → **ODBC** (không phải JDBC vốn gắn chặt với Java).

### 📊 III. Ma Trận Quyết Định Nhanh (Decision Matrix)

| Yêu cầu kỹ thuật | Lựa chọn chuẩn | Phương án loại bỏ & Lý do |
| :--- | :--- | :--- |
| Lưu dữ liệu thô đa dạng chưa rõ câu hỏi phân tích tương lai | **Data Lake (S3, ELT, Schema-on-Read)** | Data Warehouse (cứng schema, chi phí chuyển đổi ban đầu cao) |
| Truy vấn BI phức tạp, tốc độ cao trên dữ liệu đã chuẩn hóa | **Data Warehouse (Redshift, ETL, Star Schema)** | Truy vấn thẳng file CSV thô trên S3 |
| Cần vừa lưu trữ rẻ như Data Lake vừa có ACID/Time Travel | **Data Lakehouse (S3 Tables / Apache Iceberg)** | Data Lake S3 thuần không hỗ trợ transaction/row-level update |
| Lấy mẫu đảm bảo đủ đại diện từ các nhóm thiểu số | **Stratified Sampling** | Random Sampling (dễ bỏ sót nhóm tỷ lệ nhỏ) |
| Khắc phục Hot Partition / Hot Key khi xử lý song song | **Key Salting / Adaptive Partitioning** | Chỉ tăng số lượng partition với cùng partition key cũ |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

```mermaid
flowchart LR
    subgraph Sources["1. Nguồn Dữ Liệu Đa Dạng"]
        OLTP[(OLTP DBs\nJDBC / ODBC / CDC)]
        Stream[Streams / Logs\nJSON / Avro]
        Files[Batch Files\nCSV / XML / Unstructured]
    end

    subgraph Raw["2. S3 Raw Zone (ELT - Schema on Read)"]
        S3R[(S3 Raw Bucket)]
        Profile[Profiling & Validation\nCompleteness / Consistency]
    end

    subgraph Transform["3. Transform & Governance"]
        ETL[ETL Engine: Glue / EMR Spark\nSalting + Dedup + Cleanse]
        Catalog[Glue Data Catalog & Schema Registry\nSchema Evolution + Lineage]
        LF[AWS Lake Formation\nData Mesh Governance]
    end

    subgraph Curated["4. Lakehouse & Warehouse"]
        Iceberg[(S3 Tables / Iceberg\nParquet + ACID)]
        DW[(Amazon Redshift\nStar Schema)]
    end

    Sources --> S3R
    S3R --> Profile --> ETL
    ETL <--> Catalog
    ETL --> Iceberg --> DW
    LF -.-> Catalog
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Khái niệm Nền tảng | Dịch vụ AWS hiện thực hóa | Vai trò trong kiến trúc |
| :--- | :--- | :--- |
| **Schema-on-Read & Data Lake** | **Amazon S3 + AWS Glue Data Catalog** | Tách biệt lưu trữ đối tượng và lớp siêu dữ liệu bảng |
| **Schema Evolution & Validation** | **AWS Glue Schema Registry + Apache Iceberg** | Kiểm tra tương thích schema streaming & tiến hóa cột/partition không downtime |
| **Data Profiling & Validation** | **AWS Glue Data Quality (DQDL) + Glue DataBrew** | Tự động đo null, completeness, anomaly, rule enforcement |
| **Data Mesh Governance** | **AWS Lake Formation + AWS DataZone** | Chia sẻ Data Products xuyên tài khoản, kiểm soát truy cập cấp cột/dòng |
| **Data Lineage** | **Glue DataBrew + SageMaker Lineage + Spline/Neptune** | Truy vết nguồn gốc dữ liệu từ ingest tới mô hình ML và dashboard |
| **Git & CI/CD cho Pipeline** | **AWS CodeCommit / GitHub + CodePipeline + CDK** | Quản lý phiên bản SQL, PySpark scripts, DAGs và hạ tầng IaC |

---

## 5. Bảng So Sánh Các Định Dạng & Kỹ Thuật Trong Hệ Sinh Thái (Ecosystem Comparison)

| Tiêu chí | CSV | JSON | Avro | Parquet | ORC |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Hướng lưu trữ** | Hàng | Hàng / Cây | Hàng (Binary) | **Cột (Binary)** | **Cột (Binary)** |
| **Lưu Schema bên trong** | ❌ | ❌ (lặp tên key) | ✅ (JSON header) | ✅ (Footer metadata) | ✅ (Footer + Stripe stats) |
| **Tốc độ đọc chọn lọc cột** | Chậm (quét 100%) | Chậm (quét 100%) | Trung bình | **Rất nhanh (Projection Pushdown)** | **Rất nhanh (Predicate Pushdown)** |
| **Tốt nhất cho** | Xuất/nhập bảng nhỏ | API, Event, Semi-structured | **Streaming & Schema Evolution** | **Spark, Athena, Redshift, Iceberg** | **Hive, Presto, CloudTrail Lake** |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **Columnar + Compression trên S3**: Chuyển `100 TB` CSV/JSON sang **Parquet (Snappy/Zstd)** thường giảm dung lượng lưu trữ **70–85%** và giảm lượng dữ liệu Athena/Spectrum phải quét tới **90–99%** (với giá `\$5/TB scanned`).
2. **Partition Pruning + Lifecycle**: Phân vùng theo thời gian (`dt=YYYY-MM-DD`) giúp xóa hoặc đẩy các partition cũ sang **S3 Glacier Instant Retrieval / Deep Archive** theo chính sách Lifecycle mà không cần quét hay lọc từng dòng.
3. **Chọn đúng mức nén (Compression Trade-off)**: Ưu tiên **Snappy** hoặc **Zstd** cho xử lý song song tốc độ cao (splittable khi nằm trong Parquet/ORC); tránh lạm dụng Bzip2/Gzip mức nén quá cao gây nghẽn CPU khi giải nén.
4. **Data Sampling ở giai đoạn phát triển**: Dùng mẫu dữ liệu đại diện (Random/Stratified) để thử nghiệm Glue/EMR scripts trước khi chạy trên toàn bộ tập dữ liệu PB.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề gặp phải | Nguyên nhân gốc rễ | Cách điều tra & Khắc phục |
| :--- | :--- | :--- |
| **Job Spark/Glue treo ở 99% trong thời gian dài** | **Data Skew** (1 partition chứa quá nhiều dữ liệu `NULL` hoặc hot key) | Kiểm tra Spark UI Stage metrics (Max vs Median task duration) → Lọc/tách `NULL`, áp dụng **Key Salting** hoặc bật **AQE**. |
| **Truy vấn Athena chậm dù đã dùng Parquet** | Quá nhiều file nhỏ (**Small Files Problem**, mỗi file vài KB) hoặc chưa phân vùng | Kiểm tra số lượng object trên S3 → Chạy Glue/Iceberg Compaction gộp file lên **128 MB – 512 MB** và tạo Partition. |
| **Dữ liệu tổng hợp (AVG/COUNT) sai lệch sau khi JOIN** | Trùng khóa gây nhân bản dòng (**Fan-out JOIN**) hoặc quy đổi `NULL` thành `0`, lệch thang đo | Kiểm tra tính duy nhất của Join Key; thực hiện **Cross-field consistency validation** và xử lý `NULL` tường minh. |
| **Pipeline bị gãy khi nguồn dữ liệu thêm cột mới** | Thiếu cơ chế **Schema Evolution** (Schema-on-Write cứng nhắc) | Sử dụng **Glue Schema Registry**, **Apache Iceberg**, hoặc bật Glue Crawler schema update policy. |

---

## 8. Data contract và mô hình truy cập: delta DEA

**Nguồn:** DEA · Section 02 · Lecture 012; Section 04 · Lectures 065, 078–079; Section 10 · Lectures 209–211.

Mô hình dữ liệu phải bắt đầu từ **grain**: một dòng là order, order line hay event? Fact order-line join với payment/order-header có thể nhân doanh thu nếu hai phía đều nhiều dòng. Chốt primary/business key, event time/ingestion time, currency/unit và quy tắc sửa dữ liệu trước khi chọn star/snowflake. Normalization giảm dư thừa cập nhật; denormalization phục vụ access pattern, không mặc định tốt cho mọi workload.

**Data Lineage** trả lời output nào sinh từ dataset/version nào, job/run nào và phép biến đổi nào; schema registry chỉ lưu/kiểm tra schema, không tự tạo đầy đủ lineage. Lưu source location/version, code revision, schema version, watermark/run ID và quality outcome. Khi xóa PII, dùng lineage để tìm cả curated tables, feature stores, extracts, embeddings và bản sao; lineage đầy đủ vẫn cần cơ chế thực thi deletion/retention riêng.

**Schema Evolution:** thêm nullable/default field thường dễ tương thích hơn đổi kiểu/xóa/đổi nghĩa cột. Kiểm tra cả producer mới với consumer cũ và consumer mới với dữ liệu cũ. Glue Schema Registry compatibility, crawler schema policy và Iceberg field-ID evolution nằm ở ba lớp khác nhau; không dùng việc crawler phát hiện cột mới làm bằng chứng consumer đã đọc được. Rename bằng field ID của table format khác xóa cột cũ rồi thêm cột cùng tên.

**DynamoDB in Big Data:** dữ liệu hot theo key, session/counter/idempotency/metadata phù hợp; large blobs để S3 với pointer/metadata trong DynamoDB. Metadata và object ở hai hệ thống không có transaction chung: thiết kế trạng thái pending/ready, retry và cleanup orphan. ETL/analytics nên đánh giá export/stream thay Scan dồn tải lên bảng online; xem [DynamoDB concurrency](../DynamoDB_NoSQL_Databases.md).

Phân biệt **Key Salting** trong DEA Lecture 210 (salt trước hash) với partition/join salting của Spark. Salt mật mã là giá trị ngẫu nhiên riêng cho từng password, có thể lưu cùng hash; không phải secret chung. Ví dụ SHA-256 trong lecture chỉ minh họa đầu ra khác nhau; hệ thống mật khẩu cần cơ chế password hashing chuyên dụng, không chỉ SHA-256 một vòng. Không coi hash/salt PII là bảo đảm anonymization hoặc không còn nghĩa vụ quản trị dữ liệu. [Cognito lưu password hash với user-specific salt](https://docs.aws.amazon.com/cognito/latest/developerguide/managing-users-passwords.html)

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Kiến Trúc Dữ Liệu Cốt Lõi
1. Hiểu rõ **3Vs (Volume, Velocity, Variety)** trước khi chọn dịch vụ lưu trữ và xử lý.
2. Phân biệt rõ **ETL / Schema-on-Write (Data Warehouse)** với **ELT / Schema-on-Read (Data Lake)** và sự kết hợp **Lakehouse (Iceberg)**.
3. **Parquet / ORC** cho truy vấn phân tích cột; **Avro** cho streaming serialization và tiến hóa schema mạnh mẽ.
4. **Data Mesh** là mô hình tổ chức *Domain Ownership + Data as a Product + Federated Governance*, hiện thực hóa trên AWS qua **Lake Formation + Glue Catalog**.
5. Luôn kiểm soát 4 trụ cột chất lượng dữ liệu: **Completeness, Consistency, Accuracy, Integrity**.
6. Phát hiện sớm **Data Skew** (Celebrity problem, Temporal skew) và dùng **Key Salting / Adaptive Partitioning** để xử lý.
7. Sử dụng **Stratified Sampling** khi cần giữ nguyên tỷ lệ đại diện của các nhóm phân loại thiểu số.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Phân biệt được Structured, Semi-structured, Unstructured data và JDBC vs ODBC.
- [ ] So sánh được Data Warehouse, Data Lake, Data Lakehouse và 4 nguyên lý Data Mesh.
- [ ] Giải thích được lý do Parquet/ORC tối ưu cho Athena/Redshift Spectrum và Avro tối ưu cho Kafka/Schema Evolution.
- [ ] Nắm vững Star Schema vs Snowflake Schema, Data Lineage và Schema Evolution.
- [ ] Phân biệt Random Sampling, Stratified Sampling và Systematic Sampling.
- [ ] Giải thích được Data Skew (Celebrity problem, Temporal skew) và các kỹ thuật khắc phục (Salting, Adaptive Partitioning).
- [ ] Đọc hiểu các mẫu SQL Analytics: `CASE WHEN` aggregation, `GROUP BY`, `PIVOT`, Window Functions, `JOIN` types và SQL Regex (`~`, `~*`, `^`, `$`, `|`).

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Chuyên Đề Sâu: AWS Glue, Lake Formation, Athena & Apache Iceberg](./Glue_LakeFormation_Athena_Iceberg.md)
- 📖 [Chuyên Đề Sâu: Amazon Redshift Data Warehouse](./Redshift_Data_Warehouse_DeepDive.md)
- 📖 [Chuyên Đề Sâu: Real-Time Streaming (Kinesis, MSK & Apache Flink)](./RealTime_Streaming_Kinesis_MSK_Flink.md)
- 📖 [Tổng Quan Analytics & Big Data Services](../Analytics_Big_Data_Services.md)
- 📖 [Bản Đồ Tri Thức Master](../_KNOWLEDGE_MAP.md)
