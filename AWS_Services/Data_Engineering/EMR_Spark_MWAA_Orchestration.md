# Tài Liệu Học Tập Chuyên Sâu: Amazon EMR, Apache Spark, Amazon MWAA & Điều Phối Pipeline (Orchestration)

> **Tài liệu chuẩn hóa kiến trúc dữ liệu**: Hướng dẫn toàn diện theo tiêu chuẩn Principal Data Engineer & AWS Solutions Architect (Cập nhật 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)**, **SAA-C03 / SAP-C03** và thiết kế hệ thống xử lý Big Data phân tán & điều phối quy trình dữ liệu.  
> **Nguồn bài giảng liên quan**: Section 08 (157, 160–161, 163–166) & Section 09 (201–206).

---

## 1. Tổng Quan Xử Lý Phân Tán & Điều Phối Pipeline (Service Overview)

### 1. Bức tranh kiến trúc Spark, EMR & Orchestration trên AWS

```mermaid
flowchart TD
    subgraph Orchestration["1. Tầng Điều Phối (Orchestration)"]
        MWAA["Amazon MWAA (Apache Airflow)\nPython DAGs trên S3"]
        SFN["AWS Step Functions\nState Machines & Distributed Map"]
        GlueWF["AWS Glue Workflows\nNội bộ Glue Jobs/Crawlers"]
    end

    subgraph Compute["2. Tầng Tính Toán Phân Tán (Apache Spark / Hadoop)"]
        EMREC2["Amazon EMR on EC2\nMaster / Core / Task (Instance Fleets)"]
        EMRSL["Amazon EMR Serverless\nPre-initialized + Max Capacity"]
        EMREKS["Amazon EMR on EKS\nĐa phiên bản Spark trên Kubernetes"]
    end

    subgraph Storage["3. Lưu Trữ & Kho Dữ Liệu"]
        S3[("Amazon S3 / EMRFS\nPersistent Data Lake")]
        HDFS[("HDFS (128 MB blocks)\nEphemeral Local Cache")]
        RS[("Amazon Redshift\nSpark-Redshift Connector")]
    end

    MWAA -->|Kích hoạt Jobs| Compute
    SFN -->|".sync integrations"| Compute
    Compute <-->|TLS / EMRFS| S3
    EMREC2 <--> HDFS
    Compute <--> RS
```

### 2. Bài toán cốt lõi mà từng dịch vụ giải quyết
1. **Apache Spark**: Framework xử lý dữ liệu phân tán trong bộ nhớ (**in-memory caching** + **DAG Query Optimizer**) nhanh gấp **100 lần** so với MapReduce truyền thống; thống nhất Batch (**Spark SQL / DataFrame**), Streaming (**Structured Streaming**), và Machine Learning (**MLlib**).
2. **Amazon EMR**: Nền tảng chạy cụm Big Data mã nguồn mở (Spark, Hive, Presto, Trino, Flink, HBase) với 3 mô hình triển khai: **EMR on EC2**, **EMR Serverless**, và **EMR on EKS**.
3. **Amazon MWAA (Managed Workflows for Apache Airflow)**: Môi trường Apache Airflow quản lý hoàn toàn cho phép kỹ sư dữ liệu viết **DAGs bằng Python** để lập lịch và giám sát pipeline đa dịch vụ phức tạp.
4. **AWS Step Functions & EventBridge**: Điều phối hướng sự kiện không cần viết mã Python Airflow, hỗ trợ xử lý song song quy mô lớn qua **Distributed Map** và đồng bộ tác vụ (`.sync`).

### 3. Khi nào KHÔNG nên dùng (Anti-patterns & Giải pháp thay thế)
* ❌ **Lưu kết quả đầu ra quan trọng duy nhất trên HDFS của cụm EMR tạm (Transient Cluster)**: Khi tắt cụm để tiết kiệm chi phí, toàn bộ dữ liệu HDFS và EBS gắn theo cụm sẽ bị xóa sạch!  
  👉 *Giải pháp thay thế*: Dùng **EMRFS** đọc/ghi thẳng lên **Amazon S3** làm kho lưu trữ bền vững.
* ❌ **Dùng Apache Spark cho giao dịch OLTP hàng nghìn request/giây**: Spark thiết kế cho phân tích lô/streaming OLAP.  
  👉 *Giải pháp thay thế*: **Amazon Aurora / RDS** hoặc **Amazon DynamoDB**.
* ❌ **Chọn Amazon MWAA khi đội ngũ không muốn viết/bảo trì code Python DAGs mà chỉ cần điều phối 3 bước Glue/Lambda đơn giản**: MWAA duy trì môi trường Fargate & Metadata DB chạy nền.  
  👉 *Giải pháp thay thế*: **AWS Step Functions** hoặc **AWS Glue Workflows**.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. Apache Spark: Kiến trúc, Execution Model & Tích hợp AWS

* **Thành phần kiến trúc**:
  * **Driver Program (`SparkContext`)**: Điều phối lập lịch, phân tích DAG, gửi code và tasks tới các Executors.
  * **Cluster Manager**: Spark Standalone hoặc **YARN** (trên EMR on EC2) hoặc Kubernetes (EMR on EKS).
  * **Executors**: Chạy trên Core/Task nodes, thực thi tính toán và cache dữ liệu trong RAM.
* **4 Hệ thống trên Spark Core (RDD)**:
  1. **Spark SQL (DataSet / DataFrame)**: Truy vấn dữ liệu như bảng SQL (hỗ trợ Parquet, ORC, JSON, JDBC/ODBC, HiveQL).
  2. **Spark Structured Streaming**: Coi luồng streaming như **bảng không giới hạn (unbounded table)** liên tục thêm dòng mới — tái sử dụng chung code batch cho streaming; hỗ trợ **Windowing** và đọc từ **Kinesis Data Streams / Kafka (MSK)**.
  3. **MLlib**: Học máy phân tán (Regression, Classification, Clustering, Collaborative Filtering).
  4. **GraphX**: Xử lý đồ thị phân tán *(ít dùng hơn hiện nay)*.
* **Tích hợp chuyên biệt với AWS**:
  * **Spark + Kinesis**: Thư viện connector xây trên KCL đọc từ **Kinesis Data Streams** (lưu ý: KHÔNG đọc từ Data Firehose!).
  * **Spark + Redshift**: Dùng `spark-redshift` connector (tự động `UNLOAD`/`COPY` song song qua S3 làm vùng đệm) để ETL dữ liệu S3/Redshift Spectrum qua Spark và ghi ngược vào bảng Redshift.
  * **Spark + Athena**: Xem thêm tại [Glue_LakeFormation_Athena_Iceberg.md](./Glue_LakeFormation_Athena_Iceberg.md).

---

### 2. Amazon EMR on EC2: Nodes, EMRFS, Instance Fleets & Managed Scaling

* **3 Loại Node trong cụm EMR**:
  * **Master Node**: Điều phối cụm (YARN ResourceManager, HDFS NameNode) — chạy **On-Demand** hoặc **Reserved Instance**.
  * **Core Nodes**: Vừa chạy tác vụ vừa **lưu trữ dữ liệu HDFS** (mặc định block **128 MB**) — bắt buộc chạy **On-Demand** để tránh mất block HDFS khi Spot bị thu hồi.
  * **Task Nodes**: Chỉ tính toán, **không lưu HDFS** — lý tưởng chạy **100% EC2 Spot Instances** (giảm tới 90% chi phí).
* **Hệ thống lưu trữ trên EMR**:
  * **HDFS**: Nhanh nhờ data locality (tính toán ngay trên node chứa dữ liệu), nhưng **ephemeral** — mất sạch khi terminate cluster.
  * **EBS for HDFS**: Gắn khi khởi tạo cụm (không mở rộng sau khi tạo, tự thay thế nếu tách rời; vẫn bị xóa khi terminate cụm).
  * **Local File System**: Tạm thời cho buffer/cache.
  * **EMRFS (EMR File System)**: Truy cập **Amazon S3 như HDFS** để lưu trữ bền vững. *(Ghi chú thi cũ: trước 2021 từng có "EMRFS Consistent View" dùng DynamoDB để theo dõi danh sách file; từ khi Amazon S3 hỗ trợ **Strong Consistency** 12/2020–2021, **không còn cần EMRFS Consistent View** nữa).*
* **Instance Groups vs Instance Fleets & Managed Scaling**:
  * **Instance Groups** *(cũ)*: Khóa vào **1 AZ** và 1 instance type cố định → dễ lỗi hết Spot capacity.
  * **Instance Fleets** *(chuẩn)*: Chỉ định **nhiều Subnets đa AZ** và tối đa **30 instance types** thay thế; EMR tự chọn AZ có capacity tốt nhất. Kết hợp **EMR Managed Scaling** tự động thêm/bớt Task & Core nodes theo tải YARN.

---

### 3. Amazon EMR Serverless & Amazon EMR on EKS

| Tiêu chí | EMR on EC2 | Amazon EMR Serverless | Amazon EMR on EKS |
| :--- | :--- | :--- | :--- |
| **Mô hình vận hành** | Tự chọn/quản lý cụm EC2 (Instance Fleets) | Không quản lý cụm EC2; chạy Spark/Hive/Presto theo Job Run | Chạy Spark trên cụm **Amazon EKS** sẵn có |
| **Quản trị tài nguyên** | Khai báo số lượng & loại EC2 nodes | Tự scale workers, hỗ trợ **Pre-initialized Capacity** + **Maximum Capacity** (vCPU & RAM) | **Chia sẻ CPU/RAM Kubernetes** giữa Spark và microservices; chạy **nhiều phiên bản Spark song song** |
| **Lưu ý cấu hình & chi phí** | Trả phí EC2 + EMR mỗi giây/phút | **10% Memory Overhead**: Spark cộng thêm 10% overhead cho Driver/Executor → nhớ cộng thêm ≥ 10% RAM khi đặt Initial Capacity. Phải **`StopApplication` & `DeleteApplication`** khi xong để tránh phí pre-initialized! | Tối ưu hóa tận dụng cụm EKS hiện hữu; EMR tự đóng gói container + AWS connectors |
| **Bảo mật** | IAM Roles, Security Groups, KMS, S3 `aws:SecureTransport` | Job Execution IAM Role, KMS, TLS Driver↔Executor & EMRFS↔S3, VPC | EKS Pod IAM Roles (IRSA), Kubernetes namespaces cô lập |

---

### 4. Amazon MWAA (Managed Workflows for Apache Airflow)

```mermaid
flowchart LR
    Dev[Data Engineer\nViết Python DAGs] -->|Upload DAGs, plugins.zip\n& requirements.txt| S3[("Amazon S3 Bucket")]
    subgraph CustomerVPC["Customer VPC (Multi-AZ ≥ 2 AZs)"]
        Workers["Airflow Workers & Schedulers\n(AWS Fargate Containers - Auto Scaling)"]
    end
    subgraph ServiceVPC["AWS Managed Service VPC"]
        Web["Airflow Web Server UI\n(Public hoặc Private Endpoint qua IAM)"]
        MetaDB[("Airflow Metadata DB")]
    end

    S3 --> Workers
    Workers <-->|VPC Endpoints| ServiceVPC
    Workers -->|Operators / Sensors| Targets["Athena, Glue, EMR, Batch,\nRedshift, SageMaker, S3, Secrets Manager"]
```

* **Cách định nghĩa Workflow**: Viết bằng **Python code** tạo thành **DAG (Directed Acyclic Graph)** với các **Operators** (`BashOperator`, `PythonOperator`, AWS Operators) và quan hệ phụ thuộc (`task_a >> task_b`).
* **Lưu trữ trên S3**: Toàn bộ file DAG `.py`, `requirements.txt` (thư viện phụ thuộc), và `plugins.zip` được tải lên **Amazon S3** để MWAA đồng bộ tự động.
* **Kiến trúc 2 VPC & High Availability**:
  * Triển khai tối thiểu **2 Availability Zones** trong VPC của khách hàng.
  * **Customer VPC** chứa **Airflow Schedulers & Workers** chạy trên **AWS Fargate** (tự động co giãn trong giới hạn min/max workers để kiểm soát chi phí).
  * **AWS Service VPC** chứa **Metadata Database** và **Airflow Web Server** (kết nối qua VPC Endpoints).
  * **Web Server Access**: Chọn **Private Network** (chỉ truy cập được từ trong VPC/VPN) hoặc **Public Network** (quản lý xác thực tập trung qua **IAM**).

---

### 5. So Sánh Toàn Diện Các Dịch Vụ Điều Phối Pipeline (Orchestration Matrix)

| Tiêu chí | Amazon MWAA (Airflow) | AWS Step Functions | AWS Glue Workflows | Amazon EventBridge Scheduler |
| :--- | :--- | :--- | :--- | :--- |
| **Ngôn ngữ / Định nghĩa** | **Python DAGs** (code-first) | JSON / YAML (**Amazon States Language**) + Workflow Studio GUI | Glue Console Blueprints / API | Event Rules / Cron / One-time Schedules |
| **Phạm vi dịch vụ** | **Đa hệ sinh thái AWS & Open-Source** (Athena, EMR, Glue, Redshift, Batch, SageMaker, external) | **Toàn bộ 220+ AWS Services** (`.sync` waiting, Lambda, ECS, Redshift Data API) | **CHỈ nội bộ AWS Glue** (Glue Jobs & Glue Crawlers) | Kích hoạt target đơn lẻ theo lịch hoặc sự kiện |
| **Tính năng đặc thù** | Hàng trăm Airflow Operators/Sensors, Backfill, Web UI theo dõi DAG | **Distributed Map** (xử lý song song tới 10,000 child executions trên hàng triệu file S3), Human approval callback (`waitForTaskToken`) | Batch trigger gom event S3 (mặc định cửa sổ **15 phút**) | Hỗ trợ múi giờ, DST, hàng triệu lịch hẹn chính xác |
| **Khi nào chọn** | Đội DE đã quen **Apache Airflow**, pipeline phức tạp nhiều dependencies/backfill bằng Python | Kiến trúc **Serverless Event-driven**, xử lý trạng thái, thử lại/bắt lỗi trực quan, fan-out S3 | Pipeline chỉ gồm các Glue Crawlers và Glue ETL Jobs | Chạy job định kỳ đơn giản hoặc phản ứng 1-1 theo sự kiện |

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Chuyển đổi cụm Airflow tự quản trên EC2 sang dịch vụ quản lý không đổi code DAGs**: Di chuyển DAGs, `plugins.zip`, `requirements.txt` lên S3 và chạy **Amazon MWAA** trong 2 AZs với Auto-scaling Fargate workers.
2. **Chạy nhiều phiên bản Apache Spark khác nhau dùng chung hạ tầng với Microservices**: Sử dụng **Amazon EMR on EKS** để đóng gói từng Spark version thành container chạy chung cụm Kubernetes.
3. **Cụm EMR tạm thời xử lý dữ liệu S3 vào ban đêm với chi phí thấp nhất**: Dùng **EMR Instance Fleets** (Core = On-Demand, Task = 100% Spot đa AZ) + **EMRFS** đọc/ghi thẳng S3 + tự động terminate cụm ngay khi Step cuối hoàn tất.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Mất dữ liệu đầu ra sau khi EMR Transient Cluster tắt**:
  * Ghi kết quả cuối vào HDFS hoặc EBS gắn trên EMR → mất toàn bộ khi cụm terminate! Phải ghi đầu ra qua **EMRFS (`s3://...`)**.
* **🪤 Bẫy 2 — Nghĩ rằng dùng EMR Serverless thì không cần gọi lệnh dọn dẹp / không lo tốn tiền khi idle**:
  * Nếu cấu hình **Pre-initialized Capacity**, application vẫn giữ tài nguyên chờ và tính phí cho tới khi gọi **`StopApplication` / `DeleteApplication`**. Ngoài ra phải cộng thêm **10% overhead RAM** cho Spark driver/executors!
* **🪤 Bẫy 3 — Không truy cập được giao diện web Airflow của MWAA từ trình duyệt bên ngoài**:
  * Mặc định hoặc khi cấu hình **Private Web Server**, giao diện chỉ mở trong VPC; muốn truy cập từ Internet phải bật **Public Web Server** (bảo vệ bằng IAM) hoặc đi qua VPN/Bastion/ALB nội bộ.
* **🪤 Bẫy 4 — Chọn Glue Workflows để điều phối Glue Job → Redshift Data API → SageMaker → SNS**:
  * Glue Workflows không gọi được các dịch vụ ngoài Glue! Phải chọn **AWS Step Functions** hoặc **Amazon MWAA**.

### 📊 III. Ma Trận Quyết Định Nhanh (Exam Decision Matrix)

| Tình huống trong đề thi | Giải pháp chuẩn AWS | Phương án bị loại & Lý do |
| :--- | :--- | :--- |
| Chạy Spark/Hive/Presto định kỳ không muốn đoán số lượng worker nodes | **Amazon EMR Serverless** | Tự đoán cấu hình EC2 Instance Groups |
| Đã có cụm Kubernetes (EKS) và cần chạy các phiên bản Spark khác nhau | **Amazon EMR on EKS** | Dựng cụm EMR on EC2 tách rời tốn hạ tầng nhàn rỗi |
| Cụm EMR EC2 chạy Spot bị lỗi `InsufficientInstanceCapacity` trong 1 AZ | **EMR Instance Fleets** (nhiều AZ + tới 30 instance types) | EMR Instance Groups (khóa 1 AZ, 1 instance type) |
| Di chuyển các DAG Python Apache Airflow sẵn có lên AWS không cần quản server | **Amazon MWAA** (S3 DAGs + Fargate Workers) | Tự cài Airflow trên EC2 / Viết lại toàn bộ bằng Step Functions |
| Điều phối Serverless nhiều dịch vụ AWS (Glue + Redshift + Lambda + Human Approval) | **AWS Step Functions** | Glue Workflows (chỉ hỗ trợ nội bộ Glue) |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

```mermaid
sequenceDiagram
    autonumber
    participant S3Code as S3 (DAGs & PySpark Scripts)
    participant MWAA as Amazon MWAA (Fargate Workers)
    participant EMR as EMR Serverless / Instance Fleets
    participant S3Data as S3 Data Lake (EMRFS)
    participant RS as Amazon Redshift

    S3Code->>MWAA: Đồng bộ Python DAG định kỳ
    MWAA->>EMR: StartJobRun (Spark ETL Job)
    EMR->>S3Data: Đọc dữ liệu Raw qua EMRFS (TLS)
    EMR->>EMR: Xử lý Spark DataFrame + MLlib trong RAM
    EMR->>S3Data: Ghi kết quả Curated Parquet bền vững
    EMR-->>MWAA: Trả trạng thái SUCCEEDED
    MWAA->>RS: Kích hoạt Redshift Data API chạy COPY từ S3Data
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ tích hợp | Cơ chế kết nối | Kịch bản sử dụng chuẩn |
| :--- | :--- | :--- |
| **Amazon S3** | **EMRFS** (`s3://`), MWAA DAG Bucket | Lưu trữ bền vững input/output cho EMR & chứa Python DAGs/plugins cho MWAA |
| **AWS Glue Data Catalog** | Hive Metastore integration (TLS) | Chia sẻ bảng và schema giữa EMR Spark/Hive/Presto, Athena và Glue |
| **Amazon Kinesis & MSK** | Spark Structured Streaming Connector | Xử lý luồng thời gian thực bằng Spark trên EMR |
| **Amazon Redshift** | `spark-redshift` connector (qua S3) | Đọc/ghi song song dữ liệu lớn giữa cụm Spark EMR và Redshift |
| **AWS Secrets Manager** | MWAA Airflow Secrets Backend | Lưu mật khẩu DB, API keys cho các Airflow DAGs an toàn |
| **Amazon CloudWatch & S3 Logs** | EMR Step/Task Logs & MWAA Logs | Lưu Spark Driver/Executor logs, DAG execution logs và alarms |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

| Tiêu chí | AWS Glue ETL | Amazon EMR on EC2 | Amazon EMR Serverless | Amazon EMR on EKS |
| :--- | :--- | :--- | :--- | :--- |
| **Engines hỗ trợ** | Spark, Python Shell, Ray | **Spark, Hive, Presto, Trino, Flink, HBase, Hadoop** | **Spark, Hive, Presto** | **Apache Spark** |
| **Kiểm soát cấu hình** | Trung bình (DPUs, Worker type) | **Toàn quyền 100%** (SSH Master, OS, Bootstrap actions) | Cấu hình ở mức Driver/Executor cores & RAM | Containerized Spark trên Kubernetes Pods |
| **Startup Time** | Vài giây – ~1 phút | Vài phút (5–10 phút khởi tạo EC2) | Nhanh (tức thì nếu dùng Pre-initialized) | Vài chục giây trên cụm EKS sẵn có |
| **Phù hợp nhất cho** | Serverless ETL chuẩn, tích hợp sâu Glue Catalog/Bookmarks | Workload cực lớn cần tùy biến Hadoop/Spot Fleets/HDFS | Chạy job Spark/Hive theo nhu cầu không quản lý cluster | Tổ chức chuẩn hóa Kubernetes, chạy đa phiên bản Spark |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **Transient EMR Clusters + 100% Spot Task Nodes**: Dùng Step Functions / MWAA tự tạo cụm EMR → chạy Step → tự terminate ngay (`KeepJobFlowAliveWhenNoSteps=false`); Core dùng On-Demand (giữ an toàn HDFS), **Task Nodes dùng 100% Spot Instance Fleets** giảm tới 90% chi phí compute.
2. **Dọn dẹp ứng dụng EMR Serverless (`DeleteApplication`) & giới hạn `MaximumCapacity`**: Ngăn chi phí pre-initialized chạy ngầm và tránh job bị lỗi vòng lặp tiêu tốn vô hạn vCPU/RAM.
3. **Tối ưu cấu hình MWAA Environment Class & `min-workers` / `max-workers`**: Chọn `mw1.small` / `mw1.medium` phù hợp số lượng DAGs, đặt `min-workers = 1` để MWAA tự thu nhỏ Fargate workers vào ban đêm.
4. **Hợp nhất Spark trên EKS (`EMR on EKS`)**: Tận dụng tài nguyên nhàn rỗi của cụm EKS ban đêm để chạy Spark batch job thay vì thuê thêm cụm EC2 riêng.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề | Nguyên nhân khả dĩ | Giải pháp xử lý |
| :--- | :--- | :--- |
| **EMR Serverless báo lỗi Out-Of-Memory (OOM) khi khởi chạy với Initial Capacity** | Quên tính **10% Spark memory overhead** cho driver và executors | Tăng cấu hình memory trong `initialCapacity` thêm tối thiểu 10–15% so với `spark.executor.memory` |
| **Cụm EMR Spot bị mất dữ liệu hoặc treo toàn bộ job** | Đặt **Core Nodes** trên EC2 Spot Instances nên khi bị thu hồi làm hỏng block HDFS | Chuyển **Core Nodes** sang **On-Demand**; chỉ đặt **Task Nodes** trên Spot với **Instance Fleets** |
| **MWAA DAG mới upload lên S3 không chạy hoặc báo thiếu thư viện** | Sai cú pháp Python DAG, sai đường dẫn `requirements.txt`, hoặc Scheduler bị quá tải | Kiểm tra MWAA Scheduler/WebServer logs trên CloudWatch Logs; test `requirements.txt` cục bộ bằng `aws-mwaa-local-runner` |
| **MWAA không kết nối được tới Redshift / RDS trong VPC** | Thiếu rule Security Group hoặc thiếu VPC Endpoint cho S3/Secrets Manager/SQS | Mở SG từ Customer VPC Security Group của MWAA tới cổng DB; kiểm tra Private Subnet NAT/VPC Endpoints |

---

## 8. Replay, skew và orchestration từ DEA

**Nguồn:** DEA · Section 08 · Lectures 157, 160–166; Section 09 · Lecture 206. Phân biệt orchestration DAG của Airflow với execution DAG bên trong Spark.

Spark shuffle xảy ra khi repartition/join/groupBy cần trao đổi dữ liệu. Khi job chậm, xem stage/task duration, shuffle spill, skew và executor memory trước khi tăng worker hàng loạt. Một key quá nóng có thể khiến một task quyết định thời gian toàn job; broadcast phía nhỏ, adaptive execution hoặc salting join theo workload cần cân nhắc và kiểm chứng tổng kết quả sau khi gộp lại. Đây là **salting hiệu năng**, khác salt password trong DEA Lecture 210.

S3 durable data khác HDFS/local disk gắn với cluster. Terminate EMR không giữ mọi intermediate/checkpoint nếu đặt trên node; logs và output cần đích bền vững. Managed scaling/Spot giảm chi phí theo loại node và workload nhưng node interruption có thể gây recompute/shuffle fetch failure; kiểm tra resilience của job trước khi tối ưu giá.

MWAA/Airflow điều phối lịch/dependencies/retry, không tự xử lý dữ liệu phân tán như Spark. DAG parse thường xuyên nên tránh network/heavy computation ở top level. Task dùng logical data interval và output path theo partition/run để retry/backfill idempotent; không dùng “now” làm tất cả partition keys. XCom dùng metadata nhỏ/pointer, dữ liệu lớn để S3. Retry task downstream không cần chạy lại toàn bộ upstream nếu output/contract vẫn hợp lệ, nhưng phải kiểm tra freshness.

Chọn Glue Workflows cho chuỗi Glue đơn giản, Step Functions cho service orchestration phù hợp, MWAA khi cần hệ sinh thái Airflow/DAG và dependencies phức tạp. Đừng đặt worker chờ polling dài mà không xét sensor/deferrable operator theo version hỗ trợ và chi phí environment.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Của Spark, EMR & MWAA
1. **Apache Spark** xử lý in-memory + DAG Optimizer nhanh hơn MapReduce gấp bội; **Structured Streaming** dùng chung mô hình DataFrame với batch.
2. **EMRFS (S3)** là bắt buộc cho lưu trữ bền vững trên EMR; **HDFS** (128 MB blocks) mất sạch khi cụm tắt *(và S3 Strong Consistency đã loại bỏ nhu cầu EMRFS Consistent View)*.
3. **Master & Core Nodes = On-Demand/RI**; **Task Nodes = 100% Spot** với **Instance Fleets + Managed Scaling**.
4. **EMR Serverless** tự động co giãn workers nhưng nhớ **10% Spark memory overhead** và phải **Stop/Delete Application** khi không dùng.
5. **EMR on EKS** cho phép chia sẻ hạ tầng Kubernetes và chạy nhiều phiên bản Spark song song.
6. **Amazon MWAA** chạy **Python DAGs** trên S3 với kiến trúc **2 VPC** (Fargate Workers trong Customer VPC + Webserver/MetaDB trong Service VPC).
7. Chọn đúng công cụ điều phối: **MWAA** (Python/Airflow), **Step Functions** (Serverless AWS Orchestration + Distributed Map), **Glue Workflows** (chỉ Glue).

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Hiểu rõ vai trò Driver (`SparkContext`), Cluster Manager (`YARN`), Executors và 4 hệ thống Spark (`SQL`, `Structured Streaming`, `MLlib`, `GraphX`).
- [ ] Nắm vững tích hợp Spark với Kinesis (qua KCL) và Redshift (`spark-redshift` qua S3).
- [ ] Phân biệt được HDFS vs EMRFS vs EBS trên EMR, Instance Groups vs Instance Fleets, Master/Core/Task nodes.
- [ ] Biết cách triển khai và quản lý vòng đời **EMR Serverless** (Initial Capacity + 10% overhead, Max Capacity) và **EMR on EKS**.
- [ ] Hiểu rõ kiến trúc **Amazon MWAA** (S3 DAGs/plugins, 2 VPCs, Fargate auto-scaling, Public vs Private Web Server qua IAM).
- [ ] Phân biệt chính xác khi nào chọn **MWAA vs Step Functions vs Glue Workflows vs EventBridge**.

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Chuyên Đề Sâu: Glue, Lake Formation, Athena & Iceberg](./Glue_LakeFormation_Athena_Iceberg.md)
- 📖 [Chuyên Đề Sâu: Real-Time Streaming (Kinesis, MSK & Flink)](./RealTime_Streaming_Kinesis_MSK_Flink.md)
- 📖 [API Gateway, Cognito & Step Functions](../APIGateway_Cognito_StepFunctions.md)
- 📖 [Containers: ECS, Fargate, ECR & EKS](../ECS_Fargate_Containers.md)
- 📖 [Bản Đồ Tri Thức Master](../_KNOWLEDGE_MAP.md)
