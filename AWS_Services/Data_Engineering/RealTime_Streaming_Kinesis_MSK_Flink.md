# Tài Liệu Học Tập Chuyên Sâu: Real-Time Streaming (Kinesis, Data Firehose, Managed Service for Apache Flink & Amazon MSK)

> **Tài liệu chuẩn hóa kiến trúc dữ liệu**: Hướng dẫn toàn diện theo tiêu chuẩn Principal Data Engineer & AWS Solutions Architect (Cập nhật mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)**, **SAA-C03 / SAP-C03** và thiết kế kiến trúc streaming quy mô lớn.  
> **Nguồn bài giảng liên quan**: Section 08 (Lectures 167–183) & Section 09 (Lecture 195).

---

## 1. Tổng Quan Hệ Sinh Thái Streaming Trên AWS (Service Overview)

### 1. Sơ đồ kiến trúc đường ống Streaming End-to-End

```mermaid
flowchart LR
    subgraph Producers["1. Producers (Nguồn Dữ Liệu)"]
        SDK["AWS SDK\nPutRecord / PutRecords"]
        KPL["Kinesis Producer Library (KPL)\nBatching + Aggregation (C++/Java)"]
        Agent["Kinesis Agent (Linux Logs)\n& Managed: IoT, CloudWatch Logs"]
    end

    subgraph Ingestion["2. Streaming Ingestion"]
        KDS["Amazon Kinesis Data Streams\nShards • Retention 1-365 ngày\nReal-time (< 200ms / 70ms EFO)"]
        MSK["Amazon MSK / MSK Serverless\nApache Kafka Managed\nCustom Brokers, EBS 1GB-16TB"]
    end

    subgraph Processing["3. Stream Processing & Delivery"]
        MSF["Managed Service for Apache Flink\nDataStream / Table API • Windowing\nRANDOM_CUT_FOREST"]
        KDF["Amazon Data Firehose\nNear Real-time (Buffer ≥ 60s)\nParquet/ORC + Dynamic Partitioning"]
        MSKC["MSK Connect\nManaged Kafka Connect Workers"]
    end

    subgraph Consumers["4. Consumers & Đích Lưu Trữ"]
        KCL["KCL Apps (EC2/ECS)\nCheckpointing via DynamoDB"]
        Lambda["AWS Lambda (ESM)\nBisectBatchOnError"]
        Targets[(S3 / S3 Tables Iceberg\nRedshift / OpenSearch / Splunk)]
    end

    Producers --> Ingestion
    KDS --> MSF --> KDS
    KDS --> KDF --> Targets
    KDS --> KCL
    KDS --> Lambda --> Targets
    MSK --> MSKC --> Targets
    MSK --> MSF
```

### 2. Bài toán cốt lõi mà từng dịch vụ giải quyết
1. **Amazon Kinesis Data Streams (KDS)**: Thu nhận và lưu giữ luồng sự kiện thời gian thực (< 1s) theo **Shards**, hỗ trợ nhiều consumer đọc độc lập và **Replay** dữ liệu trong **24 giờ – 365 ngày**.
2. **Amazon Data Firehose**: Đường ống nạp dữ liệu hoàn toàn Serverless (Near Real-time, buffer tối thiểu 60s hoặc 1 MB — có thể tắt buffer khi cần), tự co giãn, chuyển đổi JSON → Parquet/ORC, biến đổi qua Lambda và đẩy thẳng vào **S3, S3 Tables (Iceberg), Redshift, OpenSearch, Splunk, HTTP Endpoints**.
3. **Amazon Managed Service for Apache Flink (MSF)** *(thay thế Kinesis Data Analytics for SQL đã ngừng 27/01/2026)*: Xử lý trạng thái trên luồng thời gian thực bằng Java/Python/Scala/SQL (DataStream API & Table API), cửa sổ trượt (*Tumbling/Sliding/Session Windows*), và phát hiện bất thường bằng **`RANDOM_CUT_FOREST`**.
4. **Amazon MSK (Managed Streaming for Apache Kafka)**: Cụm Apache Kafka quản lý hoàn toàn (Provisioned / Serverless + **MSK Connect**), phục vụ hệ thống dùng sẵn Kafka APIs, yêu cầu retention lớn trên EBS (1 GB – 16 TB/broker), hoặc tùy biến sâu cấu hình Kafka.

### 3. Khi nào KHÔNG nên dùng (Anti-patterns & Giải pháp thay thế)
* ❌ **Cố dùng KCL hoặc Spark Streaming để đọc trực tiếp từ Amazon Data Firehose**: KCL và Spark Streaming **CHỈ đọc được từ Kinesis Data Streams**, KHÔNG đọc từ Firehose!  
  👉 *Giải pháp thay thế*: Đẩy vào **Kinesis Data Streams** trước, sau đó cho KCL/Spark và Firehose cùng đọc từ KDS.
* ❌ **Dùng Kinesis Data Firehose cho cảnh báo gian lận dưới 1 giây**: Firehose đệm theo lô (thông thường ≥ 60 giây).  
  👉 *Giải pháp thay thế*: **Kinesis Data Streams + Lambda / Apache Flink**.
* ❌ **Dùng Kinesis Data Streams cho hàng đợi công việc (work queue) mà mỗi message chỉ xử lý 1 lần rồi xóa, không cần replay**: Tốn công quản lý shard/checkpoint.  
  👉 *Giải pháp thay thế*: **Amazon SQS** (Standard hoặc FIFO).
* ❌ **Dùng `Kinesis Data Analytics for SQL Applications` cho thiết kế mới**: Dịch vụ này đã **ngừng hỗ trợ từ 27/01/2026**.  
  👉 *Giải pháp thay thế*: **Amazon Managed Service for Apache Flink (MSF)** với Table API / Studio Notebook.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. Kinesis Data Streams: Producers (SDK vs KPL vs Kinesis Agent)

| Tiêu chí | AWS SDK (`PutRecord` / `PutRecords`) | Kinesis Producer Library (KPL) | Kinesis Agent |
| :--- | :--- | :--- | :--- |
| **Bản chất** | Gọi API trực tiếp (Python, Node, Go, CLI...) | Thư viện **C++/Java** hiệu năng cao chạy như daemon nền | Phần mềm cài trên **Linux servers** |
| **Batching & Aggregation** | `PutRecord` (1 rec); `PutRecords` (batch tới 500 rec / **tới 10 MiB** cập nhật 10/2025) | **Bật sẵn cả 2**: **Collection** (gom vào `PutRecords`) + **Aggregation** (gộp nhiều record nhỏ vào 1 record Kinesis vượt giới hạn 1,000 rec/s/shard) | Tự thu thập file log trên đĩa, xoay vòng và gửi batch |
| **Độ trễ & Retry** | Gửi ngay lập tức; tự code retry + Exponential Backoff | Đệm tối đa `RecordMaxBufferedTime` (mặc định **100 ms**); tự động retry & đẩy metrics CloudWatch | Tự xử lý retry và checkpoint vị trí đọc file |
| **Tương thích Consumer** | Mọi consumer đọc trực tiếp (kể cả AWS CLI) | Phải giải nén bằng **KCL** hoặc **Lambda KPL de-aggregation library** (CLI không tự bung) | Đọc bình thường ở phía consumer |
| **Khi nào KHÔNG nên dùng KPL** | — | Thiết bị IoT hay mất mạng cần bỏ dữ liệu cũ và chỉ gửi dữ liệu mới nhất tức thì khi online lại | — |

> [!NOTE]
> **Cập nhật giới hạn Kinesis Data Streams (10/2025)**: Kích thước tối đa 1 record mặc định là **1 MiB**, nay **có thể cấu hình tăng lên tới 10 MiB** cho từng stream (cả `PutRecord` và `PutRecords` hỗ trợ payload tới 10 MiB). Tuy nhiên, **thông lượng mỗi shard giữ nguyên**: **1 MB/s hoặc 1,000 records/s ghi** và **2 MB/s đọc**.

---

### 2. Kinesis Data Streams: Consumers (SDK, KCL, Lambda, Enhanced Fan-Out)

* **Classic / Shared Consumers (Polling via `GetRecords`)**:
  * Mỗi Shard có tổng băng thông đọc **2 MB/s** và tối đa **5 cuộc gọi `GetRecords`/giây/shard** (độ trễ tối thiểu **200 ms**).
  * Mỗi lần `GetRecords` trả về tối đa **10 MB** (nhưng phải chờ 5s mới được gọi tiếp vì chạm trần 2 MB/s) hoặc **10,000 records**.
  * Nếu có **5 consumers** cùng đọc 1 shard → phải chia nhau 2 MB/s (< 400 KB/s mỗi consumer) và chia nhau 5 calls/s → dễ gặp **`ReadProvisionedThroughputExceededException`**.
* **Enhanced Fan-Out (EFO) Consumers**:
  * Mỗi consumer đã đăng ký nhận một đường ống riêng **2 MB/s/shard** qua **HTTP/2 Server Push (`SubscribeToShard`)**, giảm độ trễ xuống chỉ còn **~70 ms** (giới hạn mặc định tới 20 EFO consumers/stream).
* **Kinesis Client Library (KCL)**:
  * Hỗ trợ Java, Python, Go, Node.js, .NET, Ruby; tự động giải nén KPL (*de-aggregation*), tự động chia shard cho các worker trong cùng **Consumer Group**, và tự động chờ đọc cạn **Parent Shard** trước khi đọc **Child Shard** sau khi Resharding (giữ đúng thứ tự record!).
  * **Checkpointing & Lease Coordination**: KCL dùng **1 bảng Amazon DynamoDB (1 dòng / shard)** để lưu tiến độ đọc.  
    ⚠️ **Bẫy thi**: **`ExpiredIteratorException`** nghĩa iterator đã hết hạn; điều tra tốc độ xử lý, thời gian giữa các lần đọc, retry và trạng thái lease/checkpoint. DynamoDB WCU throttling là một khả năng cần bằng chứng, không phải kết luận mặc định.
  * *(Lưu ý phân biệt: "Kinesis Connector Library" cũ viết trên KCL để đẩy vào S3/Redshift/DynamoDB/OpenSearch nay đã lỗi thời, được thay thế bởi Data Firehose & Lambda).*
* **AWS Lambda Event Source Mapping (ESM)**:
  * Hỗ trợ cấu hình Batch Size, Batching Window, Parallelization Factor (tối đa 10 concurrent batches/shard), `BisectBatchOnFunctionError`, Maximum Retry Attempts, và On-Failure Destination (SQS/SNS).

---

### 3. Scaling, Handling Duplicates & Security trên Kinesis Data Streams

* **Capacity Modes**:
  * **On-Demand Mode**: Tự động mở rộng theo lưu lượng thực tế (khởi đầu 4 MB/s, tự scale lên hàng trăm MB/s). Phù hợp tải khó đoán / tăng vọt bất ngờ.
  * **Provisioned Mode**: Quản lý số Shard tường minh thông qua **`SplitShard`** (tăng capacity / chia đôi Hot Shard) và **`MergeShards`** (gộp 2 shard tải thấp để giảm chi phí). Parent shard chuyển sang trạng thái `CLOSED` và tự xóa khi hết Retention Period.
  * **Giới hạn Scaling (Rất hay hỏi!)**: API `UpdateShardCount` **KHÔNG chạy song song được** — mỗi lần chỉ reshard tuần tự mất vài giây/shard (ví dụ tăng gấp đôi từ **1,000 shards lên 2,000 shards mất ~30,000 giây ≈ 8.3 giờ**!). Do đó phải dự trù trước hoặc dùng **On-Demand**.
  * **Lỗi đọc mất thứ tự sau Resharding**: Xảy ra khi consumer đọc thẳng Child Shards trước khi đọc hết dữ liệu còn lại trong Parent Shard (KCL tự xử lý đúng, SDK tự code phải đọc cạn Parent trước).
* **Xử lý trùng lặp dữ liệu (Handling Duplicates)**:
  1. **Producer-side Duplicates**: Do **network timeout** khiến Producer không nhận được ACK dù Kinesis đã ghi record → Producer retry tạo ra bản ghi thứ 2 với **Sequence Number mới** nhưng cùng nội dung.  
     👉 *Cách xử lý*: Nhúng **Unique Record ID** vào payload để Consumer khử trùng lặp.
  2. **Consumer-side Duplicates**: Do Record Processor khởi động lại ở **4 tình huống**: (a) Worker chết đột ngột, (b) Thêm/bớt Worker instances, (c) Shard split/merge, (d) Triển khai (deploy) phiên bản code mới.  
     👉 *Cách xử lý*: Thiết kế **Idempotent Consumer** hoặc khử trùng lặp tại CSDL đích bằng Unique Record ID.
* **Bảo mật**: Bắt buộc **HTTPS/TLS in-flight**; Server-side Encryption bằng **AWS KMS**; Client-side Encryption tự triển khai trong code/KPL; **Interface VPC Endpoint (PrivateLink)**; phân quyền chi tiết qua IAM Policies.

---

### 4. Amazon Data Firehose & Managed Service for Apache Flink (MSF)

* **Amazon Data Firehose**:
  * **Buffer Rules**: Đẩy dữ liệu khi chạm **Buffer Size** (1–128 MB) HOẶC **Buffer Interval** (60–900 giây, hỗ trợ 0s khi tắt buffer ở một số cấu hình mới). Tải cao chạm Buffer Size trước; tải thấp chạm Buffer Time trước.
  * **Biến đổi & Lưu trữ**: Chuyển đổi định dạng JSON → **Apache Parquet / ORC** (dùng Glue Data Catalog schema); biến đổi qua Lambda; nén **GZIP / ZIP / Snappy** khi ghi S3 (lưu ý: nếu đích là **Redshift** qua S3 thì dùng **GZIP**); **Dynamic Partitioning** tạo prefix S3 theo trường dữ liệu.
  * **Zero Data Loss Backup**: Hỗ trợ lưu toàn bộ **Source records**, **Transformation failures**, và **Delivery failures** sang S3 Backup Bucket riêng.
* **Amazon Managed Service for Apache Flink (MSF)**:
  * Chạy ứng dụng Flink đóng gói tải từ S3 (Java, Python, Scala) bằng **DataStream API** hoặc **Table API (SQL)**; hỗ trợ **MSF Studio Notebooks** (Apache Zeppelin).
  * **Connectors**: Tích hợp sẵn Kafka/MSK, Kinesis, Firehose, DynamoDB, OpenSearch, MongoDB, JDBC; hỗ trợ viết **Custom Sink** (ví dụ ghi vào Timestream).
  * **Toán tử & Windowing**: `map`, `flatMap`, `filter`, `reduce`, **Tumbling / Sliding / Session Windows**, Stream Joins, Task Chaining, Checkpoints & Savepoints lên S3.
  * **Phát hiện bất thường thời gian thực**: Hàm **`RANDOM_CUT_FOREST`** tính điểm bất thường (*anomaly score*) trên cột số của luồng dữ liệu (ví dụ lưu lượng tàu điện ngầm, giao dịch gian lận).

---

### 5. Amazon MSK, MSK Connect & MSK Serverless

* **Kiến trúc Amazon MSK (Provisioned)**:
  * Triển khai trong VPC (khuyến nghị **3 AZs**), quản lý **Kafka Brokers** + **ZooKeeper** (hoặc **KRaft** không cần ZooKeeper trên phiên bản Kafka mới).
  * Lưu trữ dữ liệu trên **Amazon EBS (1 GB – 16 TB/broker)** → cho phép retention dài tùy biến theo dung lượng đĩa.
  * **Scaling**: Có thể **thêm Partition** cho Topic nhưng **KHÔNG THỂ xóa/giảm Partition** trên Kafka Topic (khác với Kinesis `MergeShards`!).
* **Bảo mật Amazon MSK (3 cơ chế AuthN + AuthZ trọng tâm thi)**:
  1. **Mutual TLS (mTLS)** (qua ACM Private CA) cho xác thực + **Kafka ACLs** (quản lý bên trong Kafka cluster) cho phân quyền topic.
  2. **SASL/SCRAM** (username/password trong Secrets Manager) cho xác thực + **Kafka ACLs** cho phân quyền.
  3. **IAM Access Control**: Dùng **IAM Policies** làm cả Authentication lẫn Authorization (tương đồng trải nghiệm Kinesis).  
  *(Lưu ý: Mã hóa TLS giữa client-broker và giữa các broker mặc định bật, có thể tắt để tối ưu hiệu năng thuần nếu mạng nội bộ tin cậy; bật **Public Access** phải đi kèm mTLS/SASL).*
* **Giám sát MSK**: CloudWatch (Basic, Enhanced Broker, Enhanced Topic-level), **Prometheus** (JMX Exporter & Node Exporter), Broker logs xuất ra CloudWatch Logs / S3 / KDS.
* **Amazon MSK Connect**: Chạy **Kafka Connect workers** tự động co giãn (không quản lý server, ví dụ ~\$0.11/worker-giờ) với các plugin connector (S3 Sink, Redshift, OpenSearch, **Debezium CDC**).
* **Amazon MSK Serverless**: Không cần chọn số lượng hay kích thước broker; tự động cấp phát và co giãn compute/storage theo topic & partition (chỉ cần khai báo Topics + số Partitions; dùng **IAM Access Control** bắt buộc).

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Nhiều Consumer độc lập đọc cùng luồng Kinesis không bị throttling**: Bật **Enhanced Fan-Out (EFO)** để mỗi consumer có băng thông riêng 2 MB/s/shard và độ trễ ~70ms.
2. **Đưa dữ liệu từ ứng dụng Kafka hiện có sang S3/OpenSearch không viết code consumer**: Triển khai **Amazon MSK + MSK Connect** với S3/OpenSearch Sink Connector plugin.
3. **Phát hiện giao dịch bất thường theo cửa sổ trượt 5 phút**: Đưa luồng vào **Kinesis Data Streams → Managed Service for Apache Flink** sử dụng Sliding Window + **`RANDOM_CUT_FOREST`**.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Lỗi `ExpiredIteratorException` khi dùng KCL đọc Kinesis**:
  * KCL dùng **DynamoDB** cho lease/checkpoint; khi có bằng chứng bảng này bị throttle, tăng capacity hoặc dùng On-Demand có thể phù hợp. `ExpiredIteratorException` còn có nguyên nhân khác làm iterator hết hạn, nên kiểm tra logs và cả Kinesis/DynamoDB metrics.
* **🪤 Bẫy 2 — Dữ liệu bị đảo thứ tự ngay sau khi Resharding Kinesis**:
  * Do consumer nhảy sang đọc Child Shards trước khi đọc hết bản ghi còn tồn trong Parent Shard. Phải đọc cạn Parent Shard rồi mới mở Child Shards (hoặc dùng **KCL** đã xử lý sẵn).
* **🪤 Bẫy 3 — Đột biến tải gấp đôi từ 1,000 lên 2,000 shards trong 5 phút bằng Provisioned Mode**:
  * Không thể reshard song song trên Kinesis — tăng 1,000 lên 2,000 shards mất **~8.3 giờ**! Phải chuyển sang **On-Demand Mode** hoặc scale trước sự kiện.
* **🪤 Bẫy 4 — Dùng AWS CLI đọc trực tiếp bản ghi do KPL gửi vào Kinesis**:
  * KPL đóng gói (aggregate) nhiều record thành 1 protobuf/KPL blob; đọc bằng CLI sẽ ra dữ liệu không đọc được trực tiếp — phải dùng **KCL** hoặc KPL de-aggregation library.
* **🪤 Bẫy 5 — Lầm tưởng Kafka ACLs quản lý được bằng IAM Policy**:
  * Khi dùng mTLS hoặc SASL/SCRAM trên MSK, phân quyền topic nằm ở **Kafka ACLs** bên trong cụm Kafka, **KHÔNG quản lý qua IAM**. Chỉ **IAM Access Control** mới dùng IAM policy cho cả AuthN & AuthZ.

### 📊 III. Ma Trận Quyết Định Nhanh (Exam Decision Matrix)

| Tình huống trong đề thi | Lựa chọn chuẩn AWS | Phương án bị loại & Lý do |
| :--- | :--- | :--- |
| Lưu lượng streaming tăng giảm thất thường, không muốn pre-warm shard | **Kinesis Data Streams On-Demand** | Provisioned Mode (`UpdateShardCount` quá chậm khi tăng lớn) |
| Producer gửi hàng chục nghìn event nhỏ 1KB/s, muốn giảm chi phí PUT & vượt 1,000 rec/s/shard | **Kinesis Producer Library (KPL)** (Aggregation + Collection) | Gọi `PutRecord` đơn lẻ |
| Thiết bị IoT hay rớt mạng, khi kết nối lại chỉ cần gửi bản ghi mới nhất (không đệm dữ liệu cũ) | **AWS SDK `PutRecords` trực tiếp** | KPL (tích trữ dữ liệu cũ trong buffer nội bộ) |
| 4 ứng dụng độc lập cùng đọc Kinesis Data Streams với độ trễ < 100ms | **Kinesis Enhanced Fan-Out (EFO)** | Standard Consumer polling (chia sẻ 2 MB/s, ~200ms) |
| Consumer đọc KDS gặp duplicate sau khi deploy app / auto-scale worker | **Idempotent Consumer** + Unique Record ID tại đích | Tắt retry (gây mất dữ liệu) |
| Cần Kafka API tương thích, message > 10 MB, retention nhiều TB trên EBS hoặc Kafka Connect | **Amazon MSK (+ MSK Connect)** | Kinesis Data Streams / Firehose |
| Giảm quy mô topic để tiết kiệm chi phí | **Kinesis Data Streams (`MergeShards`)** | Amazon MSK (Kafka không cho giảm số partition của topic) |
| Hàng đợi tách rời microservices, mỗi message xử lý 1 lần rồi xóa, có DLQ | **Amazon SQS (Standard / FIFO)** | Kinesis Data Streams (phức tạp quá mức cần thiết) |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

```mermaid
sequenceDiagram
    autonumber
    participant App as Producer (KPL / PutRecords)
    participant KDS as Kinesis Data Streams (On-Demand)
    participant Flink as Managed Service for Apache Flink
    participant Firehose as Data Firehose
    participant S3 as S3 Tables / Data Lake (Parquet)
    participant EFO as EFO Consumer (ECS / KCL + DynamoDB)

    App->>KDS: Đẩy sự kiện kèm Unique Record ID & Random Partition Key
    par Near Real-Time Data Lake
        KDS->>Firehose: Đọc liên tục
        Firehose->>S3: Chuyển JSON -> Parquet / Dynamic Partitioning (≥60s)
    and Real-Time Anomaly Detection
        KDS->>Flink: Stream input
        Flink->>Flink: Sliding Window 5m + RANDOM_CUT_FOREST
        Flink->>KDS: Đẩy cảnh báo bất thường ra Alert Stream
    and Independent Real-Time Microservice
        KDS-->>EFO: HTTP/2 Push (~70ms, 2 MB/s riêng biệt)
        EFO->>EFO: Xử lý Idempotent + Checkpoint vào DynamoDB
    end
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ tích hợp | Vai trò kết nối | Kịch bản sử dụng chuẩn |
| :--- | :--- | :--- |
| **Amazon DynamoDB** | Bảng Checkpoint cho **KCL** / Đích ghi Idempotent | Theo dõi vị trí shard lease của KCL; chống ghi trùng bằng Conditional Writes |
| **Amazon S3 / S3 Tables** | Đích giao hàng của **Data Firehose / MSK Connect** & Backup | Lưu Parquet/Iceberg + backup Source/Failed records từ Firehose |
| **AWS Glue Schema Registry** | Kiểm soát tương thích schema (Avro/JSON/Protobuf) | Kết nối Firehose, MSF, MSK để đảm bảo Schema Evolution an toàn |
| **AWS Lambda** | ESM Consumer cho KDS/MSK & Transformer trong Firehose | ETL nhẹ, lọc/che PII real-time, hoặc biến đổi record trước khi Firehose flush |
| **Amazon CloudWatch** | `IteratorAgeMilliseconds`, `ThrottledRecords`, KPL/MSF/MSK | Cảnh báo sớm consumer bị tụt hậu hoặc Hot Shard |
| **AWS KMS & PrivateLink** | Mã hóa At-rest & Interface VPC Endpoint | Bảo mật toàn trình luồng dữ liệu không đi qua Internet công cộng |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

| Tiêu chí | Kinesis Data Streams | Amazon Data Firehose | Amazon MSK (Kafka) | Amazon SQS (Standard / FIFO) |
| :--- | :--- | :--- | :--- | :--- |
| **Bản chất** | Real-time Streaming (Shards) | Serverless Delivery Pipeline | Managed Apache Kafka (Topics/Partitions) | Message Queue (Decoupling) |
| **Độ trễ** | **~200ms (Classic) / ~70ms (EFO)** | Near real-time (**≥ 60s** buffer) | **Mili-giây** | Mili-giây |
| **Lưu giữ & Replay** | **24 giờ – 365 ngày**, Replay ✅ | **0 ngày** (không lưu, chỉ chuyển tiếp) ❌ | Tùy dung lượng EBS (**1 GB – 16 TB**), Replay ✅ | Tối đa **14 ngày** (xóa sau khi đọc), không Replay ❌ |
| **Kích thước tối đa / bản ghi** | **1 MiB** mặc định (tới **10 MiB** từ 10/2025) | 1 MiB đầu vào / 128 MB buffer đích | 1 MB mặc định (**cấu hình > 10 MB**) | **1 MiB** (08/2025); tới 2 GB qua S3 Extended Client |
| **Thứ tự (Ordering)** | Theo Partition Key trong 1 Shard | Không bảo đảm | Theo Key trong 1 Partition | Standard: Không; **FIFO: Theo MessageGroupId** |
| **Giao hàng (Delivery)** | At-least-once | At-least-once | At-least-once / Exactly-once (Kafka config) | Standard: At-least-once; **FIFO: Exactly-once** |
| **Co giãn (Scaling)** | `SplitShard` / `MergeShards` hoặc **On-Demand** | **Serverless hoàn toàn** | Thêm Broker/EBS; **chỉ thêm Partition (không xóa)** | **Serverless hoàn toàn** (FIFO: 3,000–30,000 msg/s batch) |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **KPL Aggregation giảm số PUT Payload Units**: Gộp hàng trăm bản ghi 1 KB vào 1 bản ghi 25 KB trên Kinesis giúp tiết kiệm mạnh chi phí PUT Payload Units (tính theo khối 25 KB) và giảm số shards cần thuê.
2. **Merge Shards / Chọn đúng On-Demand vs Provisioned**: Nếu tải ổn định dự báo được → Provisioned + Merge Shards lúc thấp điểm rẻ hơn On-Demand; tải gián đoạn/bùng nổ bất ngờ → On-Demand tránh over-provisioning.
3. **Tắt các ứng dụng Apache Flink (MSF) khi không dùng trong Dev/Test**: MSF tính phí theo **KPU-giờ** chạy liên tục ngay cả khi stream ít dữ liệu — đây là dịch vụ streaming dễ phát sinh chi phí nhất nếu quên tắt.
4. **MSK Serverless vs Provisioned**: MSK Serverless tính theo cụm giờ (~\$0.75/giờ) + partition giờ + data in/out → rất tối ưu cho cụm dev/tải biến động, nhưng tải ổn định cao liên tục dùng MSK Provisioned (chọn instance + RI) sẽ rẻ hơn.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề | Nguyên nhân khả dĩ | Cách kiểm tra | Giải pháp xử lý |
| :--- | :--- | :--- | :--- |
| **`WriteProvisionedThroughputExceeded`** | Hot Shard (Partition Key lệch) hoặc vượt 1 MB/s / 1,000 rec/s/shard | Kiểm tra Shard-level Enhanced Monitoring & `PutRecords.ThrottledRecords` | Dùng Partition Key phân bố đều (hoặc random/hash), bật KPL batching + Exponential Backoff with Jitter, tăng shards / chuyển On-Demand |
| **`ReadProvisionedThroughputExceeded`** | Nhiều consumer polling cùng lúc vượt 2 MB/s hoặc 5 calls/s/shard | Kiểm tra `ReadProvisionedThroughputExceeded` trên CloudWatch | Chuyển các consumer sang **Enhanced Fan-Out (EFO)**, giảm tần suất polling hoặc tăng số shards |
| **`IteratorAgeMilliseconds` tăng vọt liên tục** | Consumer (Lambda/KCL) xử lý quá chậm hoặc Lambda chạm concurrency limit | Xem `GetRecords.IteratorAgeMilliseconds`, `MillisBehindLatest` và Lambda Errors | Tăng Retention Period ngay để tránh mất dữ liệu; tăng Lambda memory / Parallelization Factor (tới 10), tối ưu code hoặc chuyển sang ECS Fargate/KCL |
| **KCL gặp `ExpiredIteratorException` hoặc dừng đọc** | Iterator hết hạn; xử lý chậm, retry hoặc lease/checkpoint gặp vấn đề | Kiểm tra logs, iterator age và DynamoDB `WriteThrottleEvents` | Sửa bottleneck đã xác định; chỉ tăng WCU/On-Demand khi có throttling tương ứng |
| **KCL xử lý cùng 1 shard trên 2 workers / báo shutdown `"Zombie"`** | Failover worker xảy ra quá nhanh khi GC pause hoặc mạng chập chờn | Xem KCL debug logs (`ShutdownReason.ZOMBIE`) | Tăng failover lease time, tối ưu `processRecords()`, đảm bảo xử lý idempotent và xử lý đúng shutdown `ZOMBIE` |
| **Apache Flink lỗi timeout / không kết nối tới Kinesis** | Thiếu tài nguyên KPU, lỗi VPC Subnet/Peering hoặc `RequestTimeout` thấp | Kiểm tra VPC subnets, Security Groups và Flink CloudWatch Logs | Tăng `RequestTimeout` và queue limit trên Flink Kinesis producer, kiểm tra VPC Endpoints / routing |

---

## 8. Duplicates, checkpoint và backpressure: delta DEA

**Nguồn:** DEA · Section 08 · Lectures 167–183; Section 09 · Lecture 195.

Producer timeout có thể xảy ra **sau khi record đã được chấp nhận**: retry tạo duplicate có sequence number mới. Consumer restart từ checkpoint cũng đọc lại record đã xử lý. Sequence number/offset là vị trí trong stream, không thay business event ID. Đặt event ID ổn định và dedupe/idempotent sink; một checkpoint thành công không tạo transaction chung với external database.

Trong Flink, checkpoint bảo toàn operator state/source position theo cấu hình; exactly-once end-to-end còn phụ thuộc connector/sink transaction hoặc idempotency. Watermark thể hiện tiến độ event time, không là cam kết mọi event cũ đã tới; định nghĩa allowed lateness, late-event path và state TTL. Đo backpressure, checkpoint duration/failure và consumer lag, không chỉ throughput.

Kinesis troubleshooting phân biệt shard hot key, stream/account API quota, consumer xử lý chậm và DynamoDB lease/checkpoint throttling của KCL. `ExpiredIteratorException` có thể do iterator hết hạn vì nhiều nguyên nhân, **không luôn do thiếu DynamoDB WCU**. Đối chiếu logs, iterator age và metrics DynamoDB/Kinesis trước khi tăng capacity. Resharding không tự chia đều key có cùng partition key.

Kafka/MSK ordering là theo partition, consumer group phân chia partition cho consumer; nhiều consumer hơn số partition không tự tăng parallelism. Theo dõi lag và rebalance, retention để đủ cửa sổ replay; MSK Connect cấu hình connector/task và quyền/network riêng. Giữ giới hạn **Kinesis mặc định 1 MiB, cấu hình tới 10 MiB** theo [bản cập nhật](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md), không coi record lớn tự tăng throughput shard. Kinesis Data Analytics for SQL **[Legacy / Maintenance – đã ngừng]** không phải Managed Service for Apache Flink.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Của Streaming Trên AWS
1. **KDS (< 1s, Replay 1–365 ngày, Multi-consumer)** vs **Data Firehose (Near real-time ≥ 60s, Serverless thẳng vào S3/S3 Tables/Redshift/OpenSearch/Splunk, không Replay)** vs **SQS (Queue 1 consumer, xóa sau khi đọc)**.
2. **KPL** tự động Batching + Aggregation + Retry; **SDK `PutRecords`** khi không chấp nhận độ trễ đệm (`RecordMaxBufferedTime` 100ms) hoặc IoT cần bỏ dữ liệu cũ.
3. **Enhanced Fan-Out (EFO)** cấp riêng **2 MB/s/shard** (~70ms HTTP/2 Push) cho mỗi consumer độc lập.
4. **KCL** dùng bảng **DynamoDB** cho lease/checkpoint; phân biệt throttling bảng này với iterator hết hạn do consumer chậm, và giữ đúng thứ tự Parent→Child sau Resharding theo cơ chế KCL.
5. **Kinesis `UpdateShardCount` không chạy song song** (1,000 → 2,000 shards mất ~8.3 giờ) → lập kế hoạch trước hoặc dùng **On-Demand**.
6. **Managed Service for Apache Flink (MSF)** thay thế Kinesis Data Analytics for SQL, hỗ trợ DataStream/Table API, cửa sổ thời gian và **`RANDOM_CUT_FOREST`**.
7. **Amazon MSK** cho bài toán Kafka API, message lớn > 10 MB, retention dài trên EBS (1 GB – 16 TB), **MSK Connect** và **MSK Serverless** (nhớ: Kafka chỉ thêm được Partition, không giảm được).

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Phân biệt AWS SDK, KPL (Collection vs Aggregation, `RecordMaxBufferedTime`), và Kinesis Agent.
- [ ] Nắm vững thông số mỗi shard KDS (1 MB/s & 1,000 rec/s ghi; 2 MB/s & 5 `GetRecords`/s đọc) và giới hạn record (1 MiB mặc định / tới 10 MiB).
- [ ] Hiểu cơ chế KCL + DynamoDB checkpointing, EFO (~70ms HTTP/2), và Lambda ESM.
- [ ] Giải thích được nguyên nhân và cách khắc phục Duplicate ở cả Producer (network timeout) và Consumer (4 tình huống restart).
- [ ] Nắm rõ Data Firehose Buffer Size/Interval, chuyển đổi Parquet/ORC, Dynamic Partitioning và S3 Backup (source + failed records).
- [ ] Hiểu kiến trúc Managed Service for Apache Flink (Connectors, Windows, `RANDOM_CUT_FOREST`).
- [ ] Phân biệt Amazon MSK (3 cơ chế bảo mật: mTLS+ACL, SASL/SCRAM+ACL, IAM Access Control), MSK Connect, MSK Serverless và khi nào chọn MSK thay cho Kinesis.

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Chuyên Đề Sâu: EMR, Apache Spark, MWAA & Orchestration](./EMR_Spark_MWAA_Orchestration.md)
- 📖 [Chuyên Đề Sâu: Glue, Lake Formation, Athena & Iceberg](./Glue_LakeFormation_Athena_Iceberg.md)
- 📖 [Tách Rời Hệ Thống: SQS, SNS & EventBridge](../SQS_SNS_EventBridge_Decoupling.md)
- 📖 [Tổng Quan Analytics & Big Data Services](../Analytics_Big_Data_Services.md)
- 📖 [Bản Đồ Tri Thức Master](../_KNOWLEDGE_MAP.md)
