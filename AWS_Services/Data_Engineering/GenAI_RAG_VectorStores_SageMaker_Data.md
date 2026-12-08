# Tài Liệu Học Tập Chuyên Sâu: GenAI, RAG, Vector Stores & Nền Tảng Dữ Liệu SageMaker (Bedrock, OpenSearch Vector, Aurora pgvector, S3 Vectors, Amazon Quick)

> **Tài liệu chuẩn hóa kiến trúc dữ liệu & AI**: Hướng dẫn toàn diện theo tiêu chuẩn Principal Data/AI Architect (Cập nhật mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)**, **AWS Certified AI Practitioner / ML** và thiết kế hệ thống RAG/GenAI cấp độ sản xuất.  
> **Nguồn bài giảng liên quan**: Section 13 – *Machine Learning* (Lectures 266–291).

---

## 1. Tổng Quan Hệ Sinh Thái Dữ Liệu ML & GenAI Trên AWS (Service Overview)

### 1. Sơ đồ kiến trúc Pipeline Dữ liệu cho ML & RAG/GenAI

```mermaid
flowchart LR
    subgraph Sources["1. Nguồn Dữ Liệu & Chuẩn Bị (Data Prep)"]
        Raw["S3 / Athena / Redshift\nSharePoint / Confluence / SaaS"]
        DW["SageMaker Data Wrangler\n300+ Transforms • Quick Model"]
        FS["SageMaker Feature Store\nOnline (Get/PutRecord) + Offline (S3)"]
    end

    subgraph RAGPrep["2. Pre-Retrieval & Embeddings"]
        Chunk["Chunking Strategies\nFixed / Hierarchical / Semantic"]
        Embed["Embedding Models\nTitan Text Embeddings V2 (1024-d)"]
    end

    subgraph VectorStores["3. Vector Stores"]
        OSV["OpenSearch Vector Engine\n(Serverless / FAISS / HNSW / IVF)"]
        PGV["Aurora PostgreSQL pgvector\nSQL + Vector Hybrid"]
        S3V["Amazon S3 Vectors\nNative Low-Cost Vector Buckets"]
    end

    subgraph Serving["4. GenAI & Enterprise Agents"]
        Bedrock["Amazon Bedrock & Knowledge Bases\nBedrock AgentCore • RetrieveAndGenerate"]
        Quick["Amazon Quick (Q Business)\nQuick Index • QuickFlow • Q Apps"]
    end

    Raw --> DW --> FS
    Raw --> Chunk --> Embed --> VectorStores
    VectorStores --> Bedrock
    Raw --> Quick
```

### 2. Bài toán cốt lõi mà từng nhóm dịch vụ giải quyết
1. **Amazon SageMaker Components cho Data Engineering**: Chuẩn bị dữ liệu ML trực quan (**Data Wrangler**), chia sẻ đặc trưng dùng chung online/offline (**Feature Store**), truy vết nguồn gốc MLOps (**ML Lineage Tracking**), gán nhãn dữ liệu (**Ground Truth**), và AutoML/GenAI không cần code (**SageMaker Canvas**). *(Cập nhật 2026: "Amazon SageMaker" là nền tảng hợp nhất Data + AI; mảng xây dựng/train model ML gọi là **Amazon SageMaker AI**).*
2. **Amazon Bedrock & Knowledge Bases**: Truy cập Serverless tới các Foundation Models (Claude, Amazon Nova, Titan, Llama, DeepSeek) qua API thống nhất, xây dựng hệ thống **RAG (Retrieval-Augmented Generation)** hoàn chỉnh từ S3 → Chunking → Embedding → Vector Store → Trích dẫn nguồn.
3. **Vector Stores trên AWS**: Lựa chọn đúng kho lưu trữ vector tùy quy mô và cấu trúc dữ liệu (**OpenSearch Vector Engine** cho quy mô lớn/Hybrid search, **Aurora PostgreSQL `pgvector`** cho hệ thống nhỏ–vừa nhiều dữ liệu quan hệ SQL, **Amazon S3 Vectors** GA 12/2025 cho chi phí tối ưu trên S3).
4. **Amazon Quick *(kế nhiệm Amazon Q Business)* & Q Apps**: Trợ lý Agentic AI doanh nghiệp kết nối tức thì kho tài liệu/CSDL qua **Quick Index**, tích hợp SSO **IAM Identity Center**, tạo ứng dụng nội bộ bằng ngôn ngữ tự nhiên (**Q Apps**) và thực thi hành động qua connectors/MCP.

### 3. Khi nào KHÔNG nên dùng (Anti-patterns & Giải pháp thay thế)
* ❌ **Dùng LLM gọi Semantic Chunking trên hàng triệu tài liệu nhỏ không giới hạn ngân sách**: Semantic Chunking gọi Foundation Model để tách câu → chi phí token và thời gian rất cao.  
  👉 *Giải pháp thay thế*: Bắt đầu với **Default/Fixed-size Chunking (300 tokens + overlap)** hoặc **Hierarchical Chunking**, chỉ dùng Semantic Chunking cho tài liệu phức tạp cần giữ nguyên mạch ngữ nghĩa.
* ❌ **Gọi `StartIngestionJob` của Bedrock Knowledge Base ngay lập tức trong Lambda mỗi khi có 1 file S3 lẻ thay đổi (tần suất cao)**: Gây tắc nghẽn và xếp hàng lỗi ingestion job.  
  👉 *Giải pháp thay thế*: Gom lô thay đổi qua **Amazon EventBridge / SQS / AWS Batch** để đồng bộ theo chu kỳ định kỳ.
* ❌ **Chọn Aurora `pgvector` cho hệ thống RAG hàng trăm triệu/tỷ vectors với lưu lượng tìm kiếm phân tán cực lớn**: Aurora bị giới hạn kiến trúc monolith hơn so với cụm tìm kiếm phân tán.  
  👉 *Giải pháp thay thế*: **Amazon OpenSearch Serverless / Managed OpenSearch Vector Engine** (hoặc **Amazon S3 Vectors**).
* ❌ **Chọn Amazon Kendra hoặc Bedrock Agents Classic cho dự án xây mới từ nửa cuối 2026**: Cả hai dịch vụ này đã chuyển trạng thái ngừng nhận khách hàng mới từ **30/07/2026**.  
  👉 *Giải pháp thay thế*: Dùng **Amazon Bedrock Knowledge Bases / Amazon Quick** (thay Kendra) và **Amazon Bedrock AgentCore** (thay Bedrock Agents Classic).

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. Các Thành Phần SageMaker Trọng Tâm Cho Data Engineers

* **SageMaker Feature Store**:
  * Tổ chức dữ liệu theo **Feature Groups**; mỗi bản ghi bắt buộc có **`RecordIdentifier`** và **`EventTime`** (hỗ trợ time-travel và chống rò rỉ dữ liệu tương lai).
  * **Online Store**: Truy vấn độ trễ mili-giây phục vụ suy luận thời gian thực qua API **`PutRecord`** và **`GetRecord`** (nạp từ Kinesis, MSK, Spark, Data Wrangler).
  * **Offline Store**: Lưu bền vững trên **Amazon S3** (Parquet) và **tự động tạo bảng trong AWS Glue Data Catalog** để Athena/Data Wrangler truy vấn batch huấn luyện.
  * Bảo mật: Tự động mã hóa in-transit/at-rest (hỗ trợ KMS CMK), IAM fine-grained, và **AWS PrivateLink**.
* **SageMaker Data Wrangler**:
  * Công cụ chuẩn bị dữ liệu trực quan tích hợp trong SageMaker Studio với **> 300 phép biến đổi** (ví dụ One-Hot Encoding / *Encode Categorical*, chuẩn hóa, xử lý missing/outliers), hỗ trợ code tùy biến Pandas/PySpark/PySpark SQL.
  * Tính năng **Quick Model**: Huấn luyện nhanh mô hình kiểm thử để đo trực tiếp hiệu quả của bộ biến đổi dữ liệu.
  * **Bản chất thực thi**: Data Wrangler là công cụ **sinh mã (Code Generation)** — xuất ra Jupyter Notebook, SageMaker Processing job, SageMaker Pipelines hoặc đẩy vào Feature Store. *(Lưu ý lỗi quota phổ biến: `"The following instance type is not available"` → xin tăng quota cho `Studio KernelGateway Apps` như `ml.m5.4xlarge` trong Service Quotas).*
* **SageMaker ML Lineage Tracking**:
  * Tự động ghi vết MLOps toàn bộ vòng đời: **Experiment → Trial → Trial Component** (Processing/Training/Transform job), **Artifacts** (S3 datasets, ECR images, Model artifacts), **Context**, **Actions**, và **Associations** (`ContributedTo`, `DerivedFrom`, `Produced`, `SameAs`).
  * Truy vấn phụ thuộc bằng **`LineageQuery` API** (Python SDK); hỗ trợ chia sẻ **cross-account qua AWS RAM**.
* **SageMaker Canvas**: Môi trường **No-Code AutoML & GenAI** cho Business Analysts (phân loại, hồi quy, tự làm sạch dữ liệu, fine-tune FM từ Bedrock/JumpStart, xuất model sang SageMaker Studio cho ML Engineer).
* **SageMaker Ground Truth & Ground Truth Plus**: Gán nhãn dữ liệu bằng con người (Mechanical Turk, Internal team, Vendor) kết hợp **Active Learning** (tự huấn luyện mô hình dự đoán và chỉ đẩy mẫu mơ hồ cho người gán nhãn → **giảm tới 70% chi phí**). *(Lưu ý cập nhật 07/2026: Ground Truth, A2I, Clarify, Model Monitor đã đóng nhận khách hàng mới).*

---

### 2. Amazon Bedrock: APIs & Kiến Trúc RAG / Knowledge Bases

* **4 Nhóm API Endpoints của Amazon Bedrock**:
  1. **`bedrock`** *(Control Plane)*: Quản lý, triển khai, fine-tune foundation models.
  2. **`bedrock-runtime`** *(Inference)*: `Converse`, `ConverseStream`, `InvokeModel`, `InvokeModelWithResponseStream`.
  3. **`bedrock-agent`** *(Build RAG/Agents)*: Quản lý Knowledge Bases, Data Sources, Ingestion (`StartIngestionJob`).
  4. **`bedrock-agent-runtime`** *(Execute RAG/Agents)*: `Retrieve` (lấy các đoạn văn bản/chunks liên quan từ vector store), `RetrieveAndGenerate` (truy vấn vector store + gọi FM sinh câu trả lời kèm trích dẫn), `InvokeAgent`.
  *(Cập nhật 2025–2026: **Amazon Bedrock AgentCore** GA 10/2025 là nền tảng production chạy agentic runtime, memory, gateway, observability; không cần bước Request Model Access thủ công như trước).*

---

### 3. Pre-Retrieval, Chunking Strategies & Tối Ưu Embeddings

```mermaid
flowchart TD
    Doc["Tài Liệu Gốc (S3: PDF, TXT, MD)"] --> Strat{Chọn Chiến Lược Chunking}
    Strat -->|Mặc định| Def["Default Standard\n300 tokens • Giữ nguyên câu"]
    Strat -->|Ngữ cảnh liền kề| Fix["Fixed-size + Overlap\nVD: 20% overlap giữ mạch câu"]
    Strat -->|Chính xác + Ngữ cảnh rộng| Hier["Hierarchical (Parent-Child)\nTìm kiếm trên Child nhỏ -> Trả về Parent lớn"]
    Strat -->|Tách theo chủ đề| Sem["Semantic Chunking (dùng LLM)\nmax_tokens • buffer_size • breakpoint_percentile"]
    Strat -->|Đã tự tách sẵn| NoC["No Chunking\nMỗi file = 1 chunk"]
```

* **So sánh 5 Chiến lược Chunking trong Bedrock Knowledge Bases**:
  1. **Default Standard**: Tối đa **300 tokens/chunk**, tự động **tôn trọng ranh giới câu** (không cắt ngang giữa câu).
  2. **Fixed-size + Overlap**: Chỉ định số tokens cố định và `% overlap` (ví dụ 20%) lặp lại phần giao giữa hai chunk liên tiếp để tránh mất ngữ cảnh biên.
  3. **Hierarchical Chunking (Parent-Child)**: Chia thành **Parent chunks** (lớn, giàu ngữ cảnh) và **Child chunks** (nhỏ, chính xác cao). Hệ thống tìm vector khớp trên **Child chunk** để đạt độ chính xác cao, sau đó trả **Parent chunk** cho LLM để có đầy đủ ngữ cảnh!
  4. **Semantic Chunking**: Dùng Foundation Model phân tích độ tương đồng ngữ nghĩa để tách chunk theo chủ đề hoàn chỉnh (**tốn chi phí FM**). Các tham số trọng tâm:
     * `max_tokens`: Giới hạn kích thước tối đa mỗi chunk.
     * `buffer_size`: Số câu liền kề xét chung khi nhúng (đặt **quá lớn → thêm nhiễu**; **quá nhỏ → mất ngữ cảnh**).
     * `breakpoint_percentile_threshold`: Ngưỡng phân tách (đặt **càng cao → càng ít chunks hơn, kích thước mỗi chunk lớn hơn và tách biệt rõ hơn**).
  5. **No Chunking**: Coi mỗi file đầu vào là 1 chunk duy nhất (khi bạn đã tiền xử lý chunking bằng pipeline riêng; chú ý không vượt context limit của model).
* **Tối ưu Embedding Vectors & Metadata**:
  * **Dense Embeddings** (floating-point vectors, ví dụ **Titan Text Embeddings V2**: mặc định **1024 dimensions**, có thể giảm xuống 512/256 để tiết kiệm chi phí/băng thông đánh đổi một phần ngữ nghĩa) vs **Sparse Embeddings** (mostly zeros như One-Hot, phổ biến trong hệ thống gợi ý truyền thống).
  * **Similarity Metrics**: **Cosine Similarity** (đo góc giữa 2 vector: `1` = giống hệt, `0` = hoàn toàn khác, mượt về mặt toán học), **L2 (Euclidean Distance)**, và **Inner Product**.
  * **Metadata Filtering & Re-ranking**: Đính kèm tệp `metadata.json` (Document ID, Category, ACL permissions, Lineage/Citations) cạnh mỗi chunk để kết hợp lọc cứng (*pre-filtering*) và sắp xếp lại kết quả (*post-retrieval re-ranking*).

---

### 4. Vector Stores Chuyên Sâu: OpenSearch Vector Engines vs Aurora `pgvector` vs S3 Vectors

* **Amazon OpenSearch Vector Engines (Managed & Serverless)**:
  * **3 Engines hỗ trợ**: **FAISS** (phổ biến nhất), **NMSLIB**, và **Apache Lucene**.
  * **Exact k-NN vs ANN (Approximate Nearest Neighbor)**: Exact k-NN quét toàn bộ vector (rất chậm); production dùng **ANN** với 2 thuật toán:
    * **HNSW (Hierarchical Navigable Small World)**: Tìm kiếm **cực nhanh, recall cao**, nhưng **tốn rất nhiều RAM**. 3 tham số tinh chỉnh:
      * `M`: Số cạnh tối đa mỗi node — tăng `M` → đồ thị dày hơn, recall cao hơn, **tốn nhiều RAM hơn**.
      * `ef_construction`: Kích thước danh sách động lúc dựng đồ thị — tăng → **indexing chậm hơn**, đồ thị chính xác hơn.
      * `ef_search`: Độ sâu duyệt đồ thị khi tìm kiếm — tăng → **recall cao hơn**, tốc độ **search chậm hơn**.
    * **IVF (Inverted File)**: Phù hợp cho **dataset khổng lồ khi RAM là điểm nghẽn** (tiết kiệm RAM hơn HNSW, đánh đổi một phần tốc độ/recall).
  * **Vector Compression**: Mặc định HNSW dùng **FP16** (lượng tử hóa 32-bit xuống 16-bit float vẫn giữ vector hữu dụng); **Binary Vectors** nén mỗi chiều xuống 1 bit (**giảm 32x dung lượng**), dùng để lọc khoảng cách sơ bộ cực nhanh.
  * **Semantic Search vs Hybrid Search & Chiến lược Sharding**:
    * **Semantic Search thuần**: Ít phối hợp liên shard → có thể dùng **Shard lớn (30–50 GB)**.
    * **Hybrid Search (Vector + Keyword BM25)**: Phải phối hợp chéo nhiều shard cho truy vấn từ khóa → cần **Shards nhỏ hơn**.
  * **Hierarchical Indices & Neural Plugin**: Tạo Top-level routing index dẫn tới nhiều domain-specific indices; dùng **OpenSearch Neural Plugin** tích hợp trực tiếp model embedding vào ingest/search pipeline của OpenSearch (cho phép gửi thẳng raw text vào OpenSearch mà không cần lớp điều phối ngoài).
* **Amazon Aurora PostgreSQL với `pgvector`**:
  * Thêm kiểu dữ liệu cột **`vector`**, hỗ trợ 3 thước đo khoảng cách (**Cosine, L2, Inner Product**) và chỉ mục **HNSW / IVF**.
  * **Điểm mạnh độc nhất**: Lưu chung **dữ liệu có cấu trúc quan hệ + vector embeddings trong cùng 1 bảng** và dùng **biểu thức SQL phức tạp** lọc dữ liệu trực tiếp trên kết quả vector. Phù hợp nhất cho **hệ thống RAG quy mô nhỏ đến vừa có nhiều dữ liệu có cấu trúc**.
* **Amazon S3 Vectors *(GA 12/2025)***:
  * Lưu trữ và truy vấn vector embeddings trực tiếp trên S3 thông qua **Vector Buckets & Vector Indexes** (`1–4096` dimensions; metric **Euclidean** hoặc **Cosine**; mã hóa SSE-S3 hoặc KMS) với chi phí thấp hơn tới **~90%** so với duy trì cụm OpenSearch chạy 24/7; **Strongly Consistent** ngay sau khi ghi.
  * **APIs & CLI**: `PutVectors`, `QueryVectors` (không tự tạo embedding trừ khi đi qua Bedrock KB hoặc `s3vectors-embed-cli`: `s3vectors-embed put` / `query`).
  * **Thông số giới hạn & Hiệu năng**: Độ trễ truy vấn **~100 ms – 1 giây**; tối đa **10,000 indexes/bucket**, **2 tỷ vectors/index** (2T/bucket), batch tối đa **500 requests/API call**, thông lượng tối đa **2,500 vectors/giây** (vượt vài trăm req/s trên 1 index dễ gặp **HTTP 429** $\rightarrow$ dùng exponential backoff + chia nhiều index theo tenant). Đánh dấu các metadata key không dùng để lọc là **non-filterable** ngay lúc tạo index để tối ưu hiệu năng. Tích hợp làm backend cho **OpenSearch Managed** (chưa hỗ trợ với OpenSearch Serverless; lưu ý export sang OpenSearch là copy, cần xóa bản ở S3 Vectors nếu không muốn trả phí 2 lần).
* **Amazon DynamoDB Native Vector Store *(Cập nhật 07/2026)***:
  * Hỗ trợ Vector Index tích hợp sẵn truy vấn qua **`SearchVectors` API** bằng thuật toán **ANN** (**Cosine, Euclidean, Dot Product**), cho phép lọc inline equality theo thuộc tính, phân vùng theo partition key, projection như GSI; vẫn giữ nguyên Streams, TTL, Global Tables, PITR.
  * **Giới hạn bắt buộc nhớ**: Chỉ hỗ trợ **On-Demand capacity mode**; chỉ vector **32-bit float**; giới hạn **16 MB non-paginated response**; hàm khoảng cách & projection cố định lúc tạo; tính phí ghi/tìm kiếm index **theo KB** cộng thêm vào phí bảng. (Ngoài ra có **Zero-ETL DynamoDB $\rightarrow$ OpenSearch** cho Bedrock KB).
* **Amazon MemoryDB & ElastiCache for Valkey / Amazon Neptune Analytics**:
  * **ElastiCache for Valkey** & **Amazon MemoryDB** (index **HNSW** mặc định hoặc **FLAT** exact): Độ trễ **microsecond**, recall **> 99%**, phù hợp **Semantic Caching** và vector search siêu nhanh.
  * **Amazon Neptune Analytics**: Đồ thị + vector cho **GraphRAG**, truy vấn bằng **`vectors.topKByEmbedding`** (vector + `k` + lọc thuộc tính đỉnh).

---

### 5. Amazon Quick *(Amazon Q Business)*, Amazon Q Apps & Amazon Kendra

* **Amazon Quick** *(kế nhiệm chính thức của Amazon Q Business — nếu đề thi cũ nhắc Q Business thì hiểu là tương đương)*:
  * Trợ lý **Agentic AI doanh nghiệp** tích hợp sẵn trên nền Bedrock (cam kết **không bao giờ dùng dữ liệu doanh nghiệp để huấn luyện model**).
  * **Quick Index**: Hệ thống **Fully Managed RAG** kết nối tức thì tới **Amazon S3, SharePoint, Google Drive, OneDrive, Confluence, Web Crawler**, cùng các DB như **Redshift, Athena, RDS, Snowflake** (kết hợp **QuickSight BI** trong cùng hệ sinh thái **Amazon Quick Suite**).
  * **Năng lực Agentic**: **Quick Research** (nghiên cứu sâu kết hợp dữ liệu nội bộ + Internet), **QuickFlow** (tự động hóa đơn giản như gửi báo cáo mỗi thứ Hai), **Quick Automate** (workflow đa bước có Human-in-the-loop approvals), và **Spaces** (chia sẻ tài liệu/dashboard/agents theo nhóm).
  * **Bảo mật & Hành động**: Xác thực qua **IAM Identity Center** (hỗ trợ External IdP như Google, Microsoft AD) để áp **Document-level Access Control** đúng quyền từng nhân viên; thực thi hành động qua connectors dựng sẵn (**Jira, ServiceNow, Zendesk, Salesforce, Slack, Outlook**) hoặc **Custom MCP Server / OpenAPI Connectors**.
* **Amazon Q Apps**: Cho phép nhân viên không biết lập trình tạo và xuất bản **ứng dụng web GenAI** (project tracker, data entry form, dashboard portal) chỉ bằng câu lệnh ngôn ngữ tự nhiên dựa trên dữ liệu công ty.
* **Amazon Kendra**: Công cụ tìm kiếm tài liệu thông minh hỗ trợ **Incremental Learning** từ phản hồi người dùng *(lưu ý: ngừng nhận khách hàng mới từ 30/07/2026; các kiến trúc mới dùng Bedrock Knowledge Bases hoặc Amazon Quick)*.

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Xây dựng hệ thống RAG cần độ chính xác tìm kiếm từng câu nhưng LLM vẫn phải đọc đủ đoạn văn ngữ cảnh**: Dùng **Hierarchical Chunking** (tìm trên Child chunks nhỏ, trả Parent chunks lớn) kết hợp `metadata.json` để lọc theo danh mục/ACL.
2. **Hệ thống RAG quy mô vừa (< vài triệu tài liệu) có nhiều metadata quan hệ phức tạp cần JOIN và lọc SQL chặt chẽ**: Chọn **Amazon Aurora PostgreSQL với `pgvector`** để gộp cả dữ liệu quan hệ và vector trong một nơi.
3. **Cung cấp trợ lý AI hỏi đáp tài liệu nội bộ + tạo ticket Jira/ServiceNow không cần tự code pipeline RAG**: Triển khai **Amazon Quick** (Quick Index + IAM Identity Center + Prebuilt Connectors).

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Tưởng nhầm SageMaker Data Wrangler chạy trực tiếp như ETL runtime trong pipeline Production**:
  * Data Wrangler là công cụ thiết kế trực quan và **sinh mã (code generation)** — nó xuất ra Jupyter Notebook, Processing Job, hoặc Pipeline step để thực thi lặp lại.
* **🪤 Bẫy 2 — Tăng `buffer_size` thật lớn trong Bedrock Semantic Chunking để hiểu ngữ cảnh tốt hơn**:
  * `buffer_size` quá lớn sẽ kéo nhiều câu không liên quan vào cùng phép so sánh embedding, **gây nhiễu (noise)** và làm giảm độ chính xác chia đoạn.
* **🪤 Bẫy 3 — Chọn HNSW khi dataset vector cực lớn nhưng thiếu RAM trầm trọng**:
  * HNSW rất nhanh nhưng **ngốn RAM**; khi dataset khổng lồ và RAM bị giới hạn, phải chọn **IVF** (hoặc bật nén **FP16 / Binary Vectors** / chuyển sang **S3 Vectors**).
* **🪤 Bẫy 4 — Dùng kích thước shard 50 GB cho OpenSearch Hybrid Search (Vector + Keyword)**:
  * Pure semantic search chịu được shard 30–50 GB, nhưng **Hybrid Search** cần phối hợp keyword search xuyên shard nên phải dùng **shards nhỏ hơn**.
* **🪤 Bẫy 5 — Gọi `bedrock-agent-runtime` `StartIngestionJob` trực tiếp mỗi giây từ S3 Event Lambda**:
  * Sẽ làm quá tải và lỗi queue ingestion — phải gom batch bằng **EventBridge / AWS Batch**.

### 📊 III. Ma Trận Quyết Định Nhanh (Exam Decision Matrix)

| Yêu cầu kỹ thuật | Lựa chọn chuẩn AWS | Phương án bị loại & Lý do |
| :--- | :--- | :--- |
| Lưu & chia sẻ ML features dùng chung cho cả Online inference (ms) & Batch training (S3) | **SageMaker Feature Store** (`PutRecord`/`GetRecord` + S3 Offline) | Tự đồng bộ tay giữa DynamoDB và S3 |
| Theo dõi nguồn gốc dataset → training job → model → endpoint (cross-account) | **SageMaker ML Lineage Tracking** (+ AWS RAM) | Ghi chú thủ công trong README/S3 tags |
| Chunking giữ độ chính xác câu nhỏ nhưng trả về đoạn ngữ cảnh lớn cho LLM | **Bedrock Hierarchical Chunking** (Parent-Child) | Fixed-size chunking không overlap |
| Hệ thống RAG lớn, cần Hybrid Search (Vector + BM25) & Neural ingest pipeline | **OpenSearch Vector Engine** (Serverless/Managed + Neural Plugin) | Aurora `pgvector` (khó scale ngang bằng OpenSearch cho tìm kiếm phân tán lớn) |
| Hệ thống RAG nhỏ/vừa cần kết hợp truy vấn lọc SQL phức tạp trên dữ liệu có cấu trúc | **Aurora PostgreSQL (`pgvector`)** | Dựng cụm OpenSearch Serverless tốn chi phí nền tối thiểu 4 OCUs |
| Nén vector tìm kiếm giảm 32x bộ nhớ cho bước lọc khoảng cách sơ bộ | **Binary Vectors** (hoặc **FP16** 2x cho HNSW mặc định) | Giữ nguyên 32-bit float với `1536+` dimensions cho toàn bộ kho lưu trữ lớn |
| Trợ lý AI doanh nghiệp kết nối S3/Confluence/Jira/Slack tôn trọng quyền từng nhân viên | **Amazon Quick (Q Business)** + **IAM Identity Center** | Tự viết ứng dụng Bedrock + tự code từng connector SaaS & ACL |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

```mermaid
sequenceDiagram
    autonumber
    actor User as Nhân Viên / Ứng Dụng
    participant S3 as S3 Documents + metadata.json
    participant Batch as EventBridge + AWS Batch
    participant KB as Bedrock Knowledge Base
    participant OS as OpenSearch Serverless Vector Engine
    participant FM as Amazon Bedrock (Claude / Nova)

    S3->>Batch: Gom các sự kiện cập nhật tài liệu theo lô định kỳ
    Batch->>KB: Gọi StartIngestionJob đồng bộ an toàn
    KB->>KB: Hierarchical Chunking + Titan Text Embeddings V2
    KB->>OS: Lưu vector (HNSW FP16) + Metadata
    User->>KB: Gọi RetrieveAndGenerate(prompt + metadata filter)
    KB->>OS: Hybrid Search (ANN + Keyword + Re-ranking)
    OS-->>KB: Trả Parent Chunks + Citations
    KB->>FM: Prompt + Retrieved Context
    FM-->>User: Câu trả lời chính xác kèm trích dẫn nguồn
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ tích hợp | Vai trò kết nối | Kịch bản sử dụng chuẩn |
| :--- | :--- | :--- |
| **Amazon S3 & S3 Vectors** | Nguồn tài liệu Knowledge Base, Offline Feature Store, Vector Buckets | Lưu dữ liệu thô, `metadata.json`, offline Parquet features, native S3 Vectors |
| **AWS Glue Data Catalog** | Tự động tạo bởi **SageMaker Feature Store** | Cho phép Athena / Data Wrangler truy vấn trực tiếp Offline Feature Store |
| **Amazon EventBridge & AWS Batch** | Batch Ingestion Orchestration | Gom lô sự kiện S3 trước khi gọi `StartIngestionJob` vào Bedrock Knowledge Base |
| **AWS IAM Identity Center** | SSO & Document ACL Enforcement | Phân quyền tài liệu chính xác theo user doanh nghiệp cho **Amazon Quick** |
| **AWS RAM (Resource Access Manager)** | Cross-account Resource Sharing | Chia sẻ **SageMaker ML Lineage** và Feature Groups xuyên tài khoản |
| **AWS KMS & PrivateLink** | Encryption & Private Connectivity | Mã hóa Feature Store, Knowledge Bases, OpenSearch Vector; kết nối qua VPC Endpoint |

---

## 5. Bảng So Sánh Vector Stores Trên AWS (Ecosystem Comparison)

| **Amazon OpenSearch Serverless** | Mặc định cho Bedrock KB; auto-scale cho **traffic đột biến/khó đoán**, Hybrid Search mạnh | Tối thiểu **4 OCUs** (2 indexing + 2 search — **không scale về 0**), ít quyền tinh chỉnh shard |
| **Amazon OpenSearch Managed** | Cần **độ trễ ổn định có dự báo** và **tinh chỉnh sâu** (kích thước shard, HNSW/IVF, exact k-NN, S3 Vectors tiering) | Vận hành cụm (≥3 dedicated master nodes tránh split-brain, ISM 30–48 phút) |
| **Aurora PostgreSQL (`pgvector`)** | RAG nhỏ/vừa có **JOIN SQL phức tạp** trên dữ liệu quan hệ; chi phí vừa phải | HNSW/IVF, Cosine/L2/Inner Product |
| **Amazon S3 Vectors** | **Rẻ nhất (~90%)**, quy mô tới tỷ vector, strongly consistent, chấp nhận **100 ms–1s** | Tối đa 500 batch/call, 2,500 vec/s, tránh Hierarchical chunking |
| **DynamoDB Vector Index / MemoryDB (Valkey)** | DynamoDB: On-Demand native `SearchVectors` (16 MB cap); MemoryDB/ElastiCache Valkey: **microsecond** cho Semantic Caching | DynamoDB chỉ On-Demand & float32; MemoryDB in-memory |
| **Amazon Neptune Analytics** | **GraphRAG** — truy vấn `vectors.topKByEmbedding` kết hợp quan hệ đa bước | Phù hợp supply chain, fraud rings, mạng xã hội |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **Giảm số chiều Embedding & nén Vector**: Dùng **Titan Text Embeddings V2** với `512` hoặc `256` dimensions thay vì `1024`/`1536` cho bài toán phân loại đơn giản; dùng **FP16** (mặc định HNSW) hoặc **Binary Vectors (32x)** để giảm RAM trên OpenSearch.
2. **Chọn đúng chiến lược Chunking**: Dùng **Default/Fixed/Hierarchical** cho đa số tài liệu; hạn chế chạy **Semantic Chunking** bằng LLM đắt tiền trên tập dữ liệu khổng lồ ít thay đổi.
3. **Chọn Vector Store đúng quy mô**: Với hệ thống RAG nhỏ/vừa hoặc đã có sẵn Aurora PostgreSQL, tận dụng **`pgvector`** hoặc **S3 Vectors** thay vì dựng OpenSearch Serverless (vốn tốn phí nền tối thiểu 4 OCUs 24/7).
4. **SageMaker Ground Truth Active Learning**: Tự động giảm tới **70%** chi phí nhân công gán nhãn nhờ mô hình học chủ động *(với hệ thống đang vận hành)*.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề | Nguyên nhân khả dĩ | Giải pháp xử lý |
| :--- | :--- | :--- |
| **SageMaker Data Wrangler báo `"The following instance type is not available"`** | Chạm Service Quota mặc định cho instance `ml.m5.4xlarge` của Studio KernelGateway | Vào **Service Quotas → Amazon SageMaker → Studio KernelGateway Apps** gửi yêu cầu tăng quota |
| **Hệ thống RAG trả lời thiếu thông tin dù tìm đúng đoạn văn** | Chunk size quá nhỏ hoặc bị cắt ngang giữa đoạn làm mất ngữ cảnh xung quanh | Chuyển sang **Hierarchical Chunking** (tìm Child, trả Parent) hoặc tăng `overlap %` |
| **Bedrock Knowledge Base báo lỗi throttling khi S3 có nhiều file cập nhật cùng lúc** | Lambda gọi `StartIngestionJob` liên tục cho từng object đơn lẻ | Chuyển sang cơ chế gom lô bằng **EventBridge + AWS Batch / SQS** gọi đồng bộ định kỳ |
| **OpenSearch Vector Search (HNSW) bị OOM / chậm khi dataset tăng vọt** | HNSW giữ toàn bộ đồ thị trong RAM; giá trị `M` quá cao | Giảm `M`, bật nén **FP16 / Binary vectors**, hoặc chuyển sang **IVF** / nâng dung lượng RAM node |
| **Bedrock trả về `AccessDenied` khi gọi từ tài khoản Root** | Thực hành bảo mật Bedrock khuyến cáo dùng IAM User/Role chuẩn thay cho Root | Tạo IAM User/Role gắn `AmazonBedrockFullAccess` hoặc quyền tối thiểu phù hợp |

---

## 8. Lineage và quyền dữ liệu ML: delta DEA

**Nguồn:** DEA · Sections 02, 10, 13 · Lectures 012, 209–211, 269. Giữ nguyên phần bổ sung MLA/AIP; tại đây chỉ nối nguyên tắc data engineering sang ML/RAG.

Model artifact cần liên kết **training dataset/version, feature transformation, code, hyperparameters và evaluation**; lineage cho biết quan hệ, không tự kiểm tra chất lượng hay quyền dùng dữ liệu. Dataset train/test phải tách theo entity/time khi bài toán yêu cầu để tránh leakage; snapshot nguồn và transformation version giúp tái lập lần đánh giá.

RAG ingestion phải lưu document ID/version, chunking/embedding model version, tenant/ACL metadata và trạng thái xóa. Khi source schema/ACL đổi, crawler phát hiện metadata mới không tự cập nhật mọi chunk/vector cache. Thiết kế re-index/delete và invalidation, rồi test bằng user bị revoke quyền. Embedding và semantic cache cũng là derived data cần residency/retention controls.

SageMaker Feature Store online/offline có mục tiêu latency/history khác nhau; event time và ingestion time ảnh hưởng point-in-time correctness. Không nối feature hiện tại vào nhãn quá khứ rồi coi evaluation là đại diện production. Với dịch vụ legacy như Ground Truth/Clarify/Model Monitor, giữ nhãn trạng thái đã ghi trong repo; kiến thức lineage/data quality không phụ thuộc việc chọn chúng cho triển khai mới.

Xem [Data contract và hai nghĩa salting](Data_Engineering_Fundamentals.md), [residency/governance](Data_Governance_DataZone_UnifiedStudio.md) và [bảo mật GenAI](../Security/GenAI_ML_Security_Governance.md).

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Của GenAI, RAG & SageMaker Data
1. **SageMaker Feature Store** đồng bộ hóa Online (`PutRecord`/`GetRecord`) và Offline (S3 + tự tạo Glue Catalog) với khóa `RecordIdentifier` + `EventTime`.
2. **SageMaker Data Wrangler** là công cụ thiết kế + **sinh mã** (> 300 transforms + Quick Model), không chạy trực tiếp như runtime production.
3. **Bedrock APIs**: `bedrock-runtime` (`Converse`, `InvokeModel`) cho suy luận và `bedrock-agent-runtime` (`Retrieve`, `RetrieveAndGenerate`) cho RAG/Knowledge Bases.
4. **Chunking Strategies**: Default `300 tokens` tôn trọng ranh giới câu; **Hierarchical** giải quyết bài toán *chính xác cao + đủ ngữ cảnh*; **Semantic** cần chỉnh `buffer_size` & `breakpoint_percentile_threshold` hợp lý.
5. **OpenSearch Vector Engine**: **HNSW** (nhanh, tốn RAM; `M`, `ef_construction`, `ef_search`) vs **IVF** (dataset cực lớn, tiết kiệm RAM); **Semantic** dùng shard `30–50 GB` vs **Hybrid** dùng shard nhỏ hơn.
6. **Aurora `pgvector`** là lựa chọn tối ưu cho RAG nhỏ–vừa cần lọc kết hợp dữ liệu quan hệ SQL; **S3 Vectors** tối ưu chi phí lưu vector trên S3.
7. **Amazon Quick (Q Business) & Q Apps** cung cấp Managed RAG + Agentic workflows doanh nghiệp tích hợp **IAM Identity Center** và connectors SaaS/MCP.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Phân biệt được Online vs Offline Store trong SageMaker Feature Store và vai trò Glue Data Catalog.
- [ ] Nắm vững SageMaker ML Lineage Tracking, Data Wrangler, Canvas và Ground Truth.
- [ ] Hiểu rõ quy trình RAG, 5 chiến lược Chunking trên Bedrock, và tối ưu Embedding (Dense vs Sparse, Dimensions, Cosine/L2/Inner Product, `metadata.json`).
- [ ] Phân biệt được HNSW vs IVF, FP16 vs Binary Vectors, Semantic vs Hybrid Sharding, Hierarchical Indices và Neural Plugin trong OpenSearch Vector Engine.
- [ ] Biết khi nào chọn **OpenSearch Vector Engine vs Aurora `pgvector` vs Amazon S3 Vectors**.
- [ ] Hiểu rõ kiến trúc **Amazon Quick (Q Business)** (Quick Index, IAM Identity Center, Connectors, Q Apps) và thay thế cho Amazon Kendra.

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Tổng Quan AI & Machine Learning Services](../AI_Machine_Learning_Services.md)
- 📖 [Chuyên Đề Sâu: OpenSearch, QuickSight & Managed Grafana](./OpenSearch_QuickSight_BI_Analytics.md)
- 📖 [Cơ Sở Dữ Liệu RDS & Aurora (pgvector)](../RDS_Aurora_Databases.md)
- 📖 [Amazon S3 & S3 Vectors / S3 Tables](../S3_and_CloudFront_Storage.md)
- 📖 [Bản Đồ Tri Thức Master](../_KNOWLEDGE_MAP.md)
