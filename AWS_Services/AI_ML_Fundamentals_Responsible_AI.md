# Tài Liệu Học Tập Chuyên Sâu: Nền Tảng AI/ML, Generative AI & Responsible AI Trên AWS

> **Phạm vi**: AI vs ML vs DL vs GenAI vs Agentic AI, các kiểu học, vòng đời ML (pipeline, MLOps), kiểu dữ liệu, feature engineering, metrics đánh giá (ML cổ điển + GenAI), bias/variance, các kiểu inference; khái niệm GenAI (tokens, embeddings, transformer, context window, tham số suy luận, hallucination, vòng đời FM, prompt engineering, RAG vs fine-tuning vs continued pre-training, agents/MCP); **Responsible AI** (8 chiều của AWS, Bedrock Guardrails, Model Cards, AI Service Cards, Clarify, Model Monitor, A2I); **bảo mật – tuân thủ – quản trị AI** (shared responsibility cho AI, Generative AI Security Scoping Matrix, data lineage, ISO/IEC 42001, EU AI Act); bản đồ dịch vụ AI managed của AWS.  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (giữ nguyên 100% thuật ngữ, tên dịch vụ, API bằng tiếng Anh).  
> **Mục tiêu thi**: **AWS Certified AI Practitioner (AIF-C01)** — bao phủ cả 5 domain theo exam guide v1.2 (29/10/2026); **AWS Certified AI Business Strategist (AIB-C01)** — Domain 1 (AI Literacy) & Domain 3 (Governance/Responsible AI); nền tảng cho **MLA-C02** và **AIP-C01**.  
> **Cập nhật**: 11/2026. Không chứa câu hỏi thi thật hay nội dung đề luyện thương mại — toàn bộ ví dụ là nguyên bản.

---

## 1. Tổng Quan Dịch Vụ (Service Overview)

### 1. Cấu trúc đề AIF-C01 & AIB-C01 (để biết học sâu tới đâu)

| Thuộc tính | **AIF-C01** (Foundational) | **AIB-C01** (Business) |
| :--- | :--- | :--- |
| Đối tượng | Người **dùng** (không nhất thiết xây) AI/ML trên AWS, ~6 tháng tiếp xúc | Business professional (PM, sales, consultant, BA) **đánh giá/thúc đẩy/scale** AI, không code |
| Số câu | **50 câu tính điểm + 15 câu không tính điểm** | Multiple choice / multiple response (xem guide) |
| Điểm đỗ | **700/1000** (scaled, compensatory) | Scaled score, compensatory |
| Domains | D1 Fundamentals AI/ML **20%** · D2 Fundamentals GenAI **24%** · D3 Applications of FMs **28%** · D4 Responsible AI **14%** · D5 Security, Compliance & Governance **14%** | D1 AI Fundamentals & Literacy · D2 AI Strategy & Business Value · D3 AI Governance & Responsible AI Leadership · D4 Business Readiness & AI Transformation |
| **Ngoài phạm vi** | Code model, feature engineering thực hành, hyperparameter tuning, toán/thống kê sâu, triển khai pipeline | Cấu hình dịch vụ, chọn thuật toán, label dữ liệu, vận hành production |

> 🆕 **(cập nhật 11/2026)** Exam guide AIF-C01 bản **1.2 (29/10/2026)** bổ sung mạnh **agentic AI**: *multi-agent patterns, **Model Context Protocol (MCP)**, memory, tool use, context engineering*, cùng các dịch vụ mới trong scope: **Amazon Bedrock AgentCore** (Identity, **Policy in AgentCore**), **Strands Agents**, **Kiro**, **Amazon Quick**, **AWS Transform**, **Amazon Nova**, **Bedrock Prompt Management**, **prompt caching**, **LLM-as-a-judge**, **Generative AI Security Scoping Matrix**. Tài liệu ôn cũ (2024–2025) thường chưa có các mục này. Chi tiết Bedrock/AgentCore: xem [GenAI_Bedrock_Agents_AgentCore.md](./GenAI_Bedrock_Agents_AgentCore.md).

### 2. Phân cấp AI → ML → DL → GenAI → Agentic AI

```mermaid
flowchart TD
    AI["Artificial Intelligence (AI)\nMáy mô phỏng trí tuệ con người\n(gồm cả rule-based / expert systems)"] --> ML["Machine Learning (ML)\nHọc pattern từ dữ liệu thay vì lập trình luật"]
    ML --> DL["Deep Learning (DL)\nNeural networks nhiều lớp\nCV, NLP, speech"]
    DL --> GenAI["Generative AI\nFoundation Models (FMs) / LLMs\nSinh nội dung mới: text, ảnh, code, audio"]
    GenAI --> Agentic["Agentic AI\nFM + tools + memory + planning\nTự lập kế hoạch & hành động nhiều bước"]
```

| Khái niệm | Định nghĩa cốt lõi | Ví dụ AWS | Từ khóa nhận diện trong đề |
| :--- | :--- | :--- | :--- |
| **AI** | Mọi kỹ thuật giúp máy thực hiện tác vụ cần trí tuệ (kể cả **rule-based**) | Amazon Lex, Rekognition | "mimic human intelligence" |
| **ML** | Thuật toán **học từ dữ liệu** để dự đoán/phân loại, không cần lập trình tường minh | SageMaker AI, Amazon Personalize | "learn from historical data", "predict" |
| **Deep Learning** | ML dùng **neural network nhiều lớp** (CNN, RNN, Transformer); cần nhiều dữ liệu + GPU | Rekognition, Transcribe | "neurons", "layers", "unstructured data" |
| **GenAI** | DL sinh nội dung **mới** dựa trên **Foundation Model** pre-trained trên dữ liệu khổng lồ | Amazon Bedrock, Amazon Nova | "generate", "summarize", "chat", "create images" |
| **LLM** | FM chuyên ngôn ngữ, kiến trúc **Transformer**, hàng tỷ tham số | Claude, Llama, Nova trên Bedrock | "large language model", "tokens" |
| **Agentic AI** | Hệ thống dùng FM để **suy luận – lập kế hoạch – gọi tool – ghi nhớ** và hành động tự chủ | Bedrock Agents, **AgentCore**, Strands Agents | "autonomously", "multi-step tasks", "take actions" |

**Thuật ngữ nền tảng (Task 1.1)**:
* **Algorithm** = công thức/quy trình học (vd XGBoost); **Model** = kết quả sau khi algorithm học trên dữ liệu (artifact có thể deploy).
* **Training** = điều chỉnh tham số (weights) từ dữ liệu; **Inference** = dùng model đã train để dự đoán dữ liệu mới.
* **Neural network** = các lớp neuron (input – hidden – output) nối bằng weights; **Computer Vision (CV)** = hiểu ảnh/video; **NLP** = hiểu/sinh ngôn ngữ tự nhiên.
* **Fit** = mức model khớp dữ liệu (underfit / good fit / overfit). **Bias** (thống kê) = sai số do giả định đơn giản; **Bias** (đạo đức) = kết quả bất công cho nhóm người — đề AIF dùng cả hai nghĩa, đọc ngữ cảnh!
* **Fairness** = kết quả công bằng giữa các nhóm nhân khẩu học (demographic groups).

### 3. Khi nào dùng AI/ML — và khi nào KHÔNG (Task 1.2, AIB Skill 1.2.1)

* ✅ **Nên dùng**: hỗ trợ ra quyết định của con người, mở rộng quy mô (scalability), tự động hóa tác vụ lặp lại, pattern quá phức tạp để viết luật (fraud, CV, NLP), dữ liệu thay đổi liên tục.
* ❌ **Không nên dùng**:
  * Cần **kết quả xác định (deterministic) 100%** thay vì dự đoán xác suất (vd tính thuế theo luật cố định) 👉 **rule-based automation / code thường**.
  * **Cost-benefit âm**: chi phí thu thập dữ liệu, train, vận hành > giá trị mang lại.
  * Không có/không đủ dữ liệu chất lượng; yêu cầu **explainability tuyệt đối** do quy định mà model không đáp ứng.
* **Traditional ML vs Foundation Model** (Task 1.2 mới): chọn **ML truyền thống** khi cần **explainability cao/regulatory** (vd chấm điểm tín dụng), dữ liệu tabular có cấu trúc, latency/chi phí thấp, kết quả ổn định; chọn **FM** khi xử lý ngôn ngữ/nội dung mở, cần time-to-market nhanh, ít dữ liệu nhãn.

| Bài toán | Kỹ thuật ML | Output | Ví dụ |
| :--- | :--- | :--- | :--- |
| Dự đoán **giá trị số liên tục** | **Regression** (Linear Regression) | Số thực | Giá nhà, doanh thu |
| Gán **nhãn rời rạc** | **Classification** (Binary / Multi-class) | Lớp | Spam/không spam, fraud |
| **Nhóm** dữ liệu không nhãn | **Clustering** (K-Means) | Cụm | Phân khúc khách hàng |
| Phát hiện **bất thường** | **Anomaly detection** (Random Cut Forest) | Điểm bất thường | Gian lận thẻ, lỗi cảm biến |
| Dự báo theo **thời gian** | **Forecasting / time-series** (DeepAR) | Chuỗi tương lai | Nhu cầu tồn kho |
| **Gợi ý** | **Recommendation** (collaborative filtering) | Danh sách item | Amazon Personalize |

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. Các kiểu học (Learning Types)

| Kiểu học | Dữ liệu | Cơ chế | Thuật toán/Ví dụ | AWS |
| :--- | :--- | :--- | :--- | :--- |
| **Supervised** | **Có nhãn (labeled)** | Học ánh xạ input → label đã biết | Regression, classification (XGBoost, Linear Learner) | SageMaker built-in algorithms, **SageMaker Ground Truth** để gán nhãn |
| **Unsupervised** | **Không nhãn** | Tự tìm cấu trúc/pattern ẩn | Clustering (K-Means), anomaly (RCF), PCA | SageMaker K-Means, RCF |
| **Semi-supervised** | Ít nhãn + nhiều không nhãn | Dùng nhãn ít để lan truyền | Phân loại tài liệu khi nhãn đắt | Ground Truth (active learning) |
| **Self-supervised** | Không nhãn, **tự sinh nhãn** từ chính dữ liệu | Dự đoán token tiếp theo / phần bị che | **Pre-training LLM** | Nền tảng của FMs |
| **Reinforcement Learning (RL)** | **Không có dataset cố định** — agent tương tác môi trường | Hành động → **reward/penalty** → tối đa hóa phần thưởng tích lũy | Robot, game, tối ưu tuyến đường | **AWS DeepRacer** (khái niệm), SageMaker RL |
| **RLHF** | Phản hồi xếp hạng của **con người** | Train reward model từ preference → tối ưu LLM theo đó | Căn chỉnh (alignment) chatbot hữu ích, an toàn | SageMaker Ground Truth (thu thập preference), Bedrock RFT |
| **Transfer learning** | Model pre-trained + ít dữ liệu mới | Tái sử dụng tri thức, train thêm phần cuối | Fine-tune ResNet cho ảnh y tế | **SageMaker JumpStart** |

### 2. Kiểu dữ liệu (Data Types — Task 1.1)

| Phân loại | Mô tả | Ví dụ | Mô hình/Dịch vụ phù hợp |
| :--- | :--- | :--- | :--- |
| **Structured / Tabular** | Hàng – cột, schema cố định | CSV giao dịch, bảng CRM | XGBoost, SageMaker Canvas, Redshift ML |
| **Unstructured** | Không schema | Văn bản, ảnh, audio, video | Deep learning, FMs, Rekognition, Transcribe |
| **Semi-structured** | Có tag/khóa nhưng linh hoạt | JSON, XML, log | Glue, Comprehend sau khi parse |
| **Time-series** | Có thứ tự thời gian | Metric IoT, doanh số theo ngày | DeepAR, forecasting |
| **Image / Video** | Pixel | Camera an ninh, X-quang | CNN, Rekognition, Nova (multimodal) |
| **Text** | Chuỗi ký tự | Email, review | NLP, Comprehend, LLM |
| **Labeled vs Unlabeled** | Có/không có "đáp án" | Ảnh đã gắn tag "mèo" vs ảnh thô | Supervised vs unsupervised |

> 💡 **Data quality quyết định model quality** ("garbage in, garbage out") — AIB Skill 1.1.4: dữ liệu thiếu, lệch, sai nhãn, lỗi thời → model sai, bias, mất niềm tin.

### 3. Vòng đời ML (ML Development Lifecycle — Task 1.3)

```mermaid
flowchart LR
    A["1. Business goal\n& Problem framing"] --> B["2. Data collection\n(S3, Glue, Data Exchange)"]
    B --> C["3. Data preparation\n& EDA (Data Wrangler, Glue DataBrew)"]
    C --> D["4. Feature engineering\n(Feature Store)"]
    D --> E["5. Model training\n& Tuning (Training jobs, AMT)"]
    E --> F["6. Evaluation\n(metrics, bias check)"]
    F -->|Không đạt| C
    F --> G["7. Deployment\n(Endpoints, Batch Transform)"]
    G --> H["8. Monitoring\n(drift, quality)"]
    H -->|Drift → Retrain| B
```

| Giai đoạn | Việc chính | Dịch vụ/tính năng AWS |
| :--- | :--- | :--- |
| Problem framing | Xác định KPI kinh doanh, ML có cần không, baseline | AWS CAF for AI, Well-Architected **ML Lens** |
| Data collection | Ingest, lưu trữ, labeling | S3, Glue, Kinesis, **AWS Data Exchange**, **SageMaker Ground Truth** (người gán nhãn) |
| Data preparation / **EDA** | Làm sạch, xử lý missing/outlier, thống kê mô tả, trực quan | **SageMaker Data Wrangler** (nay tích hợp trong Canvas), **AWS Glue DataBrew** (no-code), Glue ETL, EMR |
| Feature engineering | Tạo/chọn/biến đổi feature | **SageMaker Feature Store** (online + offline store) |
| Training & tuning | Train, hyperparameter tuning | SageMaker Training Jobs, **Automatic Model Tuning (AMT)**, **Autopilot/Canvas** (AutoML), **JumpStart** |
| Evaluation | Metrics, so sánh model, kiểm tra bias | SageMaker Experiments / **Managed MLflow**, Clarify, Bedrock Evaluations |
| Deployment | Real-time / serverless / async / batch | SageMaker endpoints, Batch Transform, Bedrock |
| Monitoring & retraining | Data/model drift, bias drift | **Model Monitor**, CloudWatch, **SageMaker Pipelines** (retrain tự động) |
| Governance | Ghi lại thông tin model, phê duyệt version | **Model Registry**, **Model Cards**, **Model Dashboard**, **ML Lineage Tracking**, **Role Manager** |

**Feature engineering** (khái niệm — AIF chỉ cần hiểu, MLA-C02 cần làm):
* **Feature selection** (bỏ feature thừa/tương quan cao), **feature creation** (vd tách "ngày" thành "thứ trong tuần"), **feature transformation**.
* **Encoding**: *one-hot encoding* (biến phân loại không thứ tự), *label/ordinal encoding* (có thứ tự).
* **Scaling**: *normalization* (min-max về 0–1), *standardization* (z-score, mean 0, std 1).
* Xử lý **missing values** (imputation mean/median), **outliers**, **class imbalance** (oversampling/**SMOTE**, undersampling, class weights).
* **Data splitting**: train / validation / test (vd 70/15/15 hoặc 80/10/10); **K-fold cross-validation** khi ít dữ liệu.

**Nguồn model (Task 1.3)**: (1) **Pre-trained open-source** (Hugging Face, JumpStart, Bedrock Marketplace); (2) **FM thương mại qua API** (Bedrock); (3) **Train custom model** từ đầu (SageMaker). **Cách dùng model trong production**: **managed API service** (Bedrock — serverless, không quản hạ tầng) vs **self-hosted API** (SageMaker endpoint, EC2/EKS — kiểm soát tối đa, tự vận hành).

**MLOps (Task 1.3)** = DevOps cho ML: *experimentation* có tracking, **quy trình lặp lại được (repeatable)** qua pipeline, **hệ thống scalable**, **quản lý technical debt**, **production readiness**, **model monitoring**, **model re-training** tự động. Công cụ: **SageMaker Pipelines** (CI/CD cho ML), **Model Registry** (version + approval status), **Managed MLflow**, **Projects** (template MLOps). Chi tiết: [SageMaker_ML_Engineering_MLOps.md](./AI_ML/SageMaker_ML_Engineering_MLOps.md).

### 4. Đánh giá model ML cổ điển (Model Evaluation Metrics)

**Confusion Matrix** (bài toán nhị phân, "Positive" = lớp quan tâm, vd "có gian lận"):

| | **Dự đoán Positive** | **Dự đoán Negative** |
| :--- | :--- | :--- |
| **Thực tế Positive** | **TP** (True Positive) | **FN** (False Negative — bỏ sót, *Type II error*) |
| **Thực tế Negative** | **FP** (False Positive — báo nhầm, *Type I error*) | **TN** (True Negative) |

| Metric | Công thức | Ý nghĩa | Ưu tiên khi |
| :--- | :--- | :--- | :--- |
| **Accuracy** | $\frac{TP+TN}{TP+TN+FP+FN}$ | Tỷ lệ đoán đúng tổng thể | Dữ liệu **cân bằng**. ⚠️ Gây hiểu lầm với dữ liệu lệch (99% giao dịch hợp lệ → model "luôn hợp lệ" đạt 99%) |
| **Precision** | $\frac{TP}{TP+FP}$ | Trong số dự đoán Positive, bao nhiêu đúng | **Chi phí FP cao**: spam filter (không muốn chặn nhầm email quan trọng), gợi ý sản phẩm |
| **Recall** (Sensitivity, TPR) | $\frac{TP}{TP+FN}$ | Bắt được bao nhiêu Positive thật | **Chi phí FN cao**: chẩn đoán ung thư, phát hiện gian lận, an ninh |
| **Specificity** (TNR) | $\frac{TN}{TN+FP}$ | Nhận đúng Negative | Sàng lọc cần ít báo động giả |
| **F1 Score** | $2\cdot\frac{P\cdot R}{P+R}$ | Trung bình điều hòa Precision & Recall | Dữ liệu **mất cân bằng**, cần cân bằng FP & FN |
| **AUC-ROC** | Diện tích dưới đường ROC (TPR vs FPR qua mọi threshold) | 0.5 = ngẫu nhiên, 1.0 = hoàn hảo; **không phụ thuộc threshold** | So sánh model phân loại nhị phân |

| Metric hồi quy | Ý nghĩa | Ghi nhớ |
| :--- | :--- | :--- |
| **MAE** (Mean Absolute Error) | Trung bình trị tuyệt đối sai số | Dễ diễn giải, ít nhạy outlier |
| **MSE** | Trung bình bình phương sai số | Phạt nặng sai số lớn |
| **RMSE** | Căn bậc hai MSE, **cùng đơn vị với target** | Nhạy outlier; càng nhỏ càng tốt |
| **R² (R-squared)** | % phương sai của target được model giải thích (0–1) | Càng gần 1 càng tốt |
| **MAPE** | Sai số phần trăm trung bình | Hay dùng cho forecasting |

**Business metrics (Task 1.3, 2.2, 3.4)** — đề thích hỏi "đo giá trị kinh doanh": **ROI**, **cost per user / cost per interaction**, development cost, **customer feedback / user satisfaction (CSAT)**, **conversion rate**, **average revenue per user (ARPU)**, **customer lifetime value (CLV)**, **task completion rate**, efficiency/productivity. Metric kỹ thuật tốt ≠ giá trị kinh doanh tốt.

### 5. Bias–Variance, Overfitting & Underfitting

| Tình trạng | Train error | Test error | Nguyên nhân | Khắc phục |
| :--- | :--- | :--- | :--- | :--- |
| **Underfitting** (High bias) | **Cao** | **Cao** | Model quá đơn giản, thiếu feature, train quá ít | Model phức tạp hơn, thêm feature, train lâu hơn, giảm regularization |
| **Overfitting** (High variance) | **Rất thấp** | **Cao** | Model "học thuộc" nhiễu, quá phức tạp, ít dữ liệu | **Thêm dữ liệu**, **data augmentation**, **regularization** (L1/L2, dropout), **early stopping**, giảm feature, cross-validation, ensemble |
| **Good fit** (Balanced) | Thấp | Thấp | Cân bằng bias–variance | Duy trì + monitor drift |

> Ảnh hưởng đạo đức (Task 4.1): model **underfit/overfit** hoặc dữ liệu thiếu đại diện → **độ chính xác khác nhau giữa các nhóm nhân khẩu học** → bất công. Dùng **subgroup analysis** để phát hiện.

### 6. Các kiểu Inference (Task 1.1)

| Kiểu | Đặc điểm | Khi nào chọn | AWS |
| :--- | :--- | :--- | :--- |
| **Real-time** | Endpoint luôn chạy, latency thấp (ms), đồng bộ | Ứng dụng tương tác, fraud check khi thanh toán | SageMaker **real-time endpoint**, Bedrock On-Demand |
| **Serverless** | Tự scale về 0, trả theo request, có **cold start**, **không hỗ trợ GPU** | Lưu lượng gián đoạn, không đoán trước, chịu được cold start | SageMaker **Serverless Inference** |
| **Asynchronous** | Xếp hàng request, payload lớn (**tới 1 GB**), xử lý lâu (**tới 1 giờ**), scale về 0 | Ảnh/video/tài liệu lớn, không cần trả ngay | SageMaker **Asynchronous Inference** (kết quả ra S3 + SNS) |
| **Batch** | Xử lý offline toàn bộ dataset, không cần endpoint thường trực | Chấm điểm định kỳ hàng đêm, dataset lớn | SageMaker **Batch Transform**, **Bedrock Batch Inference** (~50% rẻ hơn on-demand cho model hỗ trợ) |
| **Edge** | Chạy trên thiết bị, offline, latency cực thấp | IoT, nhà máy mất mạng | AWS IoT Greengrass (SageMaker Edge Manager đã ngừng) |

Chi tiết cấu hình 4 tùy chọn SageMaker inference: xem [AI_Machine_Learning_Services.md](./AI_Machine_Learning_Services.md) mục 3.2.

### 7. Khái niệm Generative AI cốt lõi (Task 2.1)

| Khái niệm | Giải thích | Điểm thi |
| :--- | :--- | :--- |
| **Token** | Đơn vị văn bản model xử lý (từ, một phần từ, ký tự). Tiếng Anh ~**1 token ≈ 4 ký tự ≈ 0.75 từ** (ước lượng) | **Giá tính theo input + output tokens**; output token thường đắt hơn input |
| **Tokenization** | Tách văn bản thành tokens (BPE, SentencePiece) | Ngôn ngữ ngoài tiếng Anh (vd tiếng Việt) thường tốn nhiều token hơn |
| **Chunking** | Chia tài liệu dài thành đoạn nhỏ trước khi embed cho RAG | Chiến lược: fixed-size, **semantic**, **hierarchical**, không chunk; chunk quá to → nhiễu, quá nhỏ → mất ngữ cảnh |
| **Embedding** | Biểu diễn dữ liệu (text/ảnh) thành **vector số** nắm bắt ngữ nghĩa | Model: **Amazon Titan Text Embeddings V2**, **Nova Multimodal Embeddings**, Cohere Embed |
| **Vector** | Mảng số nhiều chiều; vector gần nhau = ý nghĩa gần nhau | Đo bằng **cosine similarity**, Euclidean, dot product |
| **Vector database** | Lưu & tìm kiếm **k-NN / ANN** (thuật toán HNSW, IVF) | **OpenSearch Service/Serverless**, **Aurora PostgreSQL & RDS for PostgreSQL (pgvector)**, **Neptune Analytics**, **Amazon S3 Vectors**, DocumentDB, MemoryDB |
| **Transformer** | Kiến trúc DL bỏ qua tuần tự kiểu RNN (vốn bị nghẽn thông tin ở hidden state cuối) để dùng **Scaled Dot-Product Self-Attention** (`Query Q`, `Key K`, `Value V` $\rightarrow$ Softmax $\rightarrow$ tổng trọng số `V`), **Multi-Headed Attention** (xử lý song song nhiều góc nhìn) và **Positional Encoding** (sóng `sine`/`cosine` mã hóa vị trí). Biến thể: **GPT** (*Decoder-only* + **Masked Self-Attention** che token tương lai), **BERT** (*Encoder-only*, Masked LM hai chiều), **T5** (*Encoder-Decoder*) | Nền tảng của mọi LLM hiện đại (GPT = Generative Pre-trained Transformer) |
| **Foundation Model (FM)** | Model rất lớn pre-trained trên dữ liệu rộng, **thích nghi được nhiều tác vụ** | Bedrock cung cấp FMs từ nhiều provider qua 1 API |
| **Multi-modal model** | Nhận/sinh nhiều loại dữ liệu (text + ảnh + video + audio) | Amazon Nova Lite/Pro, Claude (vision) |
| **Diffusion model** | Sinh ảnh bằng cách **khử nhiễu dần** từ nhiễu ngẫu nhiên (forward thêm nhiễu, reverse khử nhiễu) | Stable Diffusion, **Amazon Nova Canvas**, Titan Image Generator |
| **Context window** | Tổng tokens tối đa (input + output) model xử lý trong 1 lần gọi | Vượt quá → bị cắt/lỗi; "lost in the middle"; AIB Skill 1.3.2 |
| **Context engineering** 🆕 | Thiết kế **toàn bộ** thông tin đưa vào context: system prompt, tài liệu RAG, lịch sử hội thoại, memory, định nghĩa tool | Mở rộng của prompt engineering cho agent; tối ưu chất lượng + chi phí token |
| **Hallucination** | Model sinh nội dung **nghe hợp lý nhưng sai/bịa** | Giảm bằng RAG grounding, **contextual grounding check**, temperature thấp, Automated Reasoning checks |
| **Nondeterminism** | Cùng prompt có thể ra kết quả khác nhau | Giảm bằng temperature = 0, nhưng không đảm bảo tuyệt đối |

### 8. Tham số suy luận (Inference Parameters — Task 3.1)

| Tham số | Tác dụng | Giá trị thấp | Giá trị cao |
| :--- | :--- | :--- | :--- |
| **Temperature** | Độ "ngẫu nhiên" khi chọn token (làm phẳng/nhọn phân phối xác suất) | **Ổn định, bảo thủ, lặp lại được** → Q&A sự thật, trích xuất, code | **Sáng tạo, đa dạng**, dễ hallucinate → viết quảng cáo, brainstorm |
| **Top-p** (nucleus sampling) | Chỉ chọn trong tập token có **xác suất cộng dồn ≤ p** | Ít lựa chọn, tập trung | Nhiều lựa chọn hơn |
| **Top-k** | Chỉ chọn trong **k token xác suất cao nhất** | Tập trung | Đa dạng |
| **Maximum length / max tokens** | Giới hạn số **output tokens** | Trả lời ngắn, rẻ, nhanh | Dài hơn, đắt hơn; ảnh hưởng latency |
| **Stop sequences** / **penalties** | Chuỗi khiến model ngừng sinh / giảm lặp từ | — | — |

> 🪤 Temperature/top-p/top-k **không** làm model "biết thêm"; muốn đúng sự thật hơn → **RAG**. Muốn rẻ hơn/nhanh hơn → giảm **max tokens**, prompt ngắn, model nhỏ hơn, **prompt caching**, **batch**.

### 9. Vòng đời Foundation Model (Task 2.1) & Tiêu chí chọn model (Task 2.2, 3.1)

```mermaid
flowchart LR
    S["Data selection\n(curation, governance)"] --> M["Model selection\n(Bedrock / JumpStart)"]
    M --> P["Pre-training\n(self-supervised, rất đắt)"]
    P --> F["Fine-tuning / Alignment\n(instruction tuning, RLHF)"]
    F --> E["Evaluation\n(benchmark, human, LLM-as-a-judge)"]
    E --> D["Deployment\n(on-demand / provisioned)"]
    D --> FB["Feedback\n(user ratings, monitoring)"]
    FB --> F
```

**Tiêu chí chọn FM**: **cost** (giá/token), **modality** (text/ảnh/video/audio), **latency**, **multi-lingual**, **model size & complexity**, khả năng **customization** (fine-tune được không), **input/output length (context window)**, hỗ trợ **prompt caching**, **compliance** (region, data residency), **license** (open-weight vs proprietary), hiệu năng trên benchmark/miền nghiệp vụ. Bedrock **Model Evaluation** giúp so sánh trên dữ liệu của bạn.

**Ưu điểm GenAI**: adaptability (đa tác vụ), responsiveness, khả năng hội thoại, sinh nội dung, low barrier to entry.  
**Nhược điểm GenAI**: **hallucination**, **interpretability** thấp (black box), **inaccuracy**, **nondeterminism**, chi phí token khó dự đoán, rủi ro IP/bản quyền, toxicity, dữ liệu huấn luyện có **knowledge cutoff**.

### 10. Prompt Engineering (Task 3.2)

**Cấu trúc một prompt tốt**: **Instruction** (làm gì) + **Context** (bối cảnh/vai trò, tài liệu) + **Input data** + **Output indicator** (định dạng mong muốn) + (tùy chọn) **Negative prompt** (điều KHÔNG muốn — rất phổ biến trong sinh ảnh: "no text, no blur").

| Kỹ thuật | Mô tả | Khi dùng |
| :--- | :--- | :--- |
| **Zero-shot** | Chỉ ra lệnh, **không có ví dụ** | Tác vụ đơn giản, model mạnh |
| **One-shot / Single-shot** | Kèm **1 ví dụ** input→output | Cần chỉ định định dạng |
| **Few-shot** | Kèm **vài ví dụ** | Phân loại theo nhãn riêng, định dạng đặc thù — *không thay đổi weights* (in-context learning) |
| **Chain-of-Thought (CoT)** | Yêu cầu model **suy luận từng bước** ("think step by step") | Toán, logic, suy luận nhiều bước |
| **Prompt template** | Khuôn prompt có biến ({{question}}) tái sử dụng | Chuẩn hóa ứng dụng, quản lý version |
| **Role / persona prompting** | "Bạn là chuyên gia thuế..." | Điều chỉnh giọng văn/chuyên môn |
| **ReAct** | Xen kẽ Reasoning + Acting (gọi tool) | Nền tảng của agents |
| **Prompt chaining** | Chia tác vụ thành nhiều prompt nối tiếp | Workflow phức tạp (Bedrock Flows) |

**Best practices**: cụ thể & súc tích (*specificity and concision*), thử nghiệm lặp (*experimentation*), dùng delimiter/tag tách phần, nêu định dạng output, tách tác vụ thành nhiều bước/nhiều comment, kết hợp **guardrails**.  
**Bedrock Prompt Management** 🆕: tạo, lưu, **version hóa**, so sánh biến thể prompt, gắn model + inference parameters, tái sử dụng prompt qua API/Flows — quản lý vòng đời prompt như code.

**Rủi ro prompt (Task 3.2)**:

| Tấn công | Bản chất | Giảm thiểu |
| :--- | :--- | :--- |
| **Prompt injection / Hijacking** | Chèn chỉ thị độc hại (trực tiếp hoặc **gián tiếp** qua tài liệu/web được RAG đọc) để chiếm quyền điều khiển output | Guardrails **Prompt attack filter**, tách system/user prompt, validate input, least-privilege cho tool |
| **Jailbreaking** | Lừa model vượt qua chính sách an toàn ("đóng vai…", "giả định…") | Guardrails content filters + prompt attack, red teaming |
| **Prompt leaking / Exposure** | Dụ model tiết lộ **system prompt** hoặc dữ liệu nhạy cảm trong context | Không đặt bí mật trong prompt, Guardrails (prompt leakage — Standard tier), sensitive information filters |
| **Poisoning** | Đầu độc **dữ liệu training/fine-tune** hoặc nguồn RAG để model hành xử sai | Data curation, lineage, kiểm soát quyền ghi vào nguồn dữ liệu |

### 11. Tùy biến FM: Prompt → RAG → Fine-tuning → Continued Pre-training (Task 3.1, 3.3)

| Phương pháp | Thay đổi weights? | Dữ liệu cần | Chi phí/Công sức | Khi nào chọn |
| :--- | :--- | :--- | :--- | :--- |
| **Prompt engineering / In-context learning** (zero/few-shot) | ❌ Không | Không/ít ví dụ | **Thấp nhất** (chỉ token) | Luôn thử đầu tiên |
| **RAG** (Retrieval Augmented Generation) | ❌ Không | Kho tài liệu doanh nghiệp (không cần nhãn) | Thấp–trung bình (embedding + vector DB + token context) | Cần **thông tin cập nhật/riêng tư**, **trích dẫn nguồn**, giảm hallucination; dữ liệu thay đổi thường xuyên |
| **Fine-tuning** (instruction tuning / supervised) | ✅ Có | **Dữ liệu có nhãn** (cặp prompt–completion) | Trung bình–cao (train + thường cần **Provisioned Throughput/hosting** cho model tùy biến) | Thay đổi **hành vi, phong cách, định dạng**, tác vụ chuyên biệt |
| **Continued pre-training** (domain adaptation) | ✅ Có | **Dữ liệu không nhãn** lượng lớn của miền | Cao | Model cần "học ngôn ngữ chuyên ngành" (y khoa, pháp lý, thuật ngữ nội bộ) |
| **Model distillation** | ✅ (model student) | Prompt mẫu; teacher sinh câu trả lời | Trung bình — **giảm chi phí suy luận về sau** | Muốn model **nhỏ hơn, nhanh hơn, rẻ hơn** giữ gần chất lượng model lớn |
| **Reinforcement fine-tuning / RLHF** | ✅ Có | Phản hồi/preference/reward | Cao | Căn chỉnh theo sở thích con người, tiêu chí chất lượng |
| **Pre-training từ đầu** | ✅ (tạo mới) | Hàng TB dữ liệu | **Rất cao** (hàng triệu USD, GPU cluster) | Hiếm khi — chỉ khi cần model sở hữu hoàn toàn (Scope 5) |

**Thuật ngữ fine-tuning (Task 3.3)**: **instruction tuning** (dạy làm theo chỉ dẫn), **domain adaptation**, **transfer learning**, **PEFT/LoRA** (đóng băng trọng số gốc và gắn ma trận hạng thấp song song bên cạnh lớp self-attention — khác với Adapter layers xếp chồng lên trên; tiết kiệm lưu trữ, chi phí train và suy luận), **catastrophic forgetting** (model quên năng lực tổng quát cũ như code/suy luận khi fine-tune quá hẹp $\rightarrow$ khắc phục bằng **Data Mixing** trộn dữ liệu chung, learning rate & epoch vừa phải, và đánh giá cả tác vụ đích lẫn năng lực tổng quát).  
**Chuẩn bị dữ liệu fine-tune**: **data curation** (lọc sạch, khử trùng lặp, tránh mẫu mâu thuẫn), **governance** (quyền dùng, PII, bản quyền), **size** (đủ lớn — chất lượng quan trọng hơn số lượng), **labeling** chính xác, **representativeness** (đại diện đủ nhóm/kịch bản), RLHF cho alignment.  
**Giảm thiểu bias & Data Contamination**: tránh kiểm thử trên benchmark đã bị rò rỉ vào dữ liệu pre-training (**data contamination**); giảm bias sinh ảnh/văn bản bằng **Counterfactual Data Augmentation** và đối chiếu benchmark **TID** (Text-to-Image Disambiguation) / **TAB** (Text-to-Image Ambiguity Benchmark).

```mermaid
flowchart TD
    Q{"Vấn đề cần giải quyết?"} -->|"Model thiếu kiến thức\nriêng/cập nhật"| RAG["RAG\n(Bedrock Knowledge Bases)"]
    Q -->|"Định dạng/giọng văn\nchưa đúng"| PE["Prompt engineering\n(few-shot, template)"]
    PE -->|"Vẫn chưa đạt,\ncó dữ liệu nhãn"| FT["Fine-tuning"]
    Q -->|"Không hiểu thuật ngữ\nchuyên ngành sâu"| CPT["Continued pre-training\n(dữ liệu không nhãn)"]
    Q -->|"Chi phí/latency\nquá cao"| DIS["Distillation / model nhỏ hơn\n/ prompt caching / batch"]
```

### 12. RAG — Retrieval Augmented Generation (Task 3.1)

1. **Ingestion (offline)**: tài liệu (S3, web, Confluence, SharePoint…) → **chunking** → **embedding model** → lưu vector + metadata vào **vector store**.
2. **Retrieval (runtime)**: câu hỏi → embedding → **semantic/hybrid search** top-k chunk liên quan (có thể **rerank**, lọc metadata).
3. **Augmentation + Generation**: ghép chunk vào prompt → FM sinh câu trả lời **có trích dẫn nguồn (citations)**.

* **Amazon Bedrock Knowledge Bases** = RAG fully managed (ingest, chunk, embed, lưu, truy vấn, citation; API **Retrieve** và **RetrieveAndGenerate**).
* **Vector stores trên AWS** (đề hay hỏi): **Amazon OpenSearch Service / Serverless** (vector engine), **Amazon Aurora PostgreSQL** & **RDS for PostgreSQL** (pgvector), **Amazon Neptune Analytics** (GraphRAG), **Amazon S3 Vectors** (chi phí thấp, quy mô lớn), **Amazon DocumentDB**, **MemoryDB**; bên thứ ba: Pinecone, Redis Enterprise Cloud, MongoDB Atlas.
* Business use: chatbot nội bộ trên tài liệu chính sách, trợ lý hỗ trợ khách hàng, tìm kiếm tri thức, tóm tắt hợp đồng.
* Chi tiết kỹ thuật vector store & pipeline: [GenAI_RAG_VectorStores_SageMaker_Data.md](./Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md).

### 13. AI Agents & Agentic AI (Task 2.1, 3.1 — mới trong v1.2)

| Thành phần | Vai trò |
| :--- | :--- |
| **FM (bộ não)** | Suy luận, lập kế hoạch (planning), chia nhỏ tác vụ |
| **Tools / Actions** | Gọi API, Lambda, database, browser, code interpreter để **hành động thật** |
| **Memory** | **Short-term** (trong phiên hội thoại) & **long-term** (xuyên phiên: sở thích, sự kiện) |
| **Orchestration** | Vòng lặp reason → act → observe (ReAct); workflow tuần tự/song song |
| **Guardrails & Policy** | Giới hạn hành động được phép, human-in-the-loop cho thao tác rủi ro |

* **Model Context Protocol (MCP)**: giao thức mở chuẩn hóa cách agent kết nối **tools, dữ liệu, hệ thống bên ngoài** (MCP server cung cấp tool; MCP client/agent dùng). **AgentCore Gateway** chuyển API/Lambda thành tool tương thích MCP.
* **Agent-to-Agent (A2A)**: giao thức để các agent giao tiếp với nhau (AgentCore Runtime hỗ trợ MCP và A2A).
* **Multi-agent patterns**: **supervisor/orchestrator** (1 agent điều phối nhiều agent chuyên môn), **hierarchical**, **peer-to-peer/swarm**, **sequential pipeline**, **graph/workflow**.
* **Dịch vụ AWS**: **Amazon Bedrock Agents** (managed, action groups + KB), **Amazon Bedrock AgentCore** (nền tảng vận hành agent bất kỳ framework: Runtime, Memory, Gateway, **Identity**, Code Interpreter, Browser, Observability, Evaluations, **Policy**, Registry, Harness, Payments…), **Strands Agents** (SDK open-source, model-driven), **Kiro** (agentic IDE, spec-driven development), **Amazon Quick** (AI workspace/agents cho nhân viên doanh nghiệp: chat, research, flows, dashboards), **AWS Transform** (agentic AI cho hiện đại hóa/migration: .NET, mainframe, VMware).
* **Agent vs chatbot vs automation (AIB Skill 1.2.2)**: chatbot trả lời; RPA/rule-based làm theo kịch bản cố định; **agent tự chủ (autonomy)**, **dùng tool**, **giao tiếp agent-to-agent**, có **orchestration strategy**.
* Business applications: tự động xử lý yêu cầu hoàn tiền, đặt lịch, phân tích dữ liệu, IT ops, nghiên cứu tổng hợp.

### 14. Đánh giá Foundation Model & ứng dụng GenAI (Task 3.4)

| Metric | Đo gì | Dùng cho | Ghi nhớ |
| :--- | :--- | :--- | :--- |
| **ROUGE** (Recall-Oriented Understudy for Gisting Evaluation) | Độ trùng **n-gram** giữa output và văn bản tham chiếu, **thiên về recall** (ROUGE-N, **ROUGE-L** = longest common subsequence) | **Summarization** | "R" = Recall = **tóm tắt** có giữ đủ ý không |
| **BLEU** (Bilingual Evaluation Understudy) | Độ trùng n-gram **thiên về precision** + brevity penalty | **Machine translation** | "B" = Bilingual = **dịch máy** |
| **BERTScore** | **Tương đồng ngữ nghĩa** qua contextual embeddings (cosine similarity) | Diễn đạt khác chữ nhưng cùng nghĩa | Vượt giới hạn so khớp chữ của ROUGE/BLEU |
| **Perplexity** | Mức "bối rối" của model khi dự đoán token tiếp theo | Đánh giá language model nội tại | **Càng thấp càng tốt** |
| **LLM-as-a-judge** | Một LLM khác chấm điểm & giải thích (correctness, completeness, helpfulness, harmfulness…) | Đánh giá chất lượng mở, quy mô lớn, rẻ hơn con người | Bedrock hỗ trợ sẵn |
| **Human evaluation (human-in-the-loop)** | Chuyên gia/nhân viên chấm theo tiêu chí, so sánh A/B | Tiêu chí chủ quan: giọng văn, hữu ích, phù hợp thương hiệu | Đắt và chậm nhưng chuẩn nhất cho chất lượng cảm nhận |
| **Benchmark datasets** | Bộ dữ liệu chuẩn (MMLU, HELM, GLUE/SuperGLUE…) | So sánh model tổng quát | Không thay thế đánh giá trên dữ liệu riêng |

**Amazon Bedrock Evaluations** (verified 11/2026):
* **Programmatic/automatic model evaluation**: dùng built-in dataset hoặc **custom prompt dataset**; task types như general text generation, summarization, Q&A, classification; metrics như **accuracy, robustness, toxicity**.
* **Human-based evaluation**: dùng **đội ngũ của bạn** (nhân viên/chuyên gia) chấm theo metric tự định nghĩa.
* **LLM-as-a-judge (judge model)**: model thứ hai chấm điểm và giải thích từng câu trả lời.
* **RAG evaluation**: đánh giá **Knowledge Bases** hoặc nguồn RAG bên ngoài — chất lượng **retrieval** (context relevance, coverage) và **retrieve-and-generate** (correctness, faithfulness/grounding…), cần dataset có ground truth.
* Đánh giá được: FMs, Marketplace models, **custom/imported models**, prompt routers, model có Provisioned Throughput.
* **Agent evaluation**: **AgentCore Evaluations** đo agent hoàn thành tác vụ, xử lý edge case, độ tin cậy (dựa trên traces OpenTelemetry).

**Đánh giá theo mục tiêu kinh doanh**: **task completion rate**, **user satisfaction/engagement**, **cost per interaction**, productivity, deflection rate (tỷ lệ yêu cầu chatbot tự xử lý không cần người), conversion, ROI.

### 15. Responsible AI — 8 chiều theo AWS (Task 4.1, 4.2; AIB Task 3.1)

| Chiều (Dimension) | Định nghĩa | Công cụ AWS hỗ trợ |
| :--- | :--- | :--- |
| **Fairness** | Cân nhắc tác động tới **các nhóm stakeholder khác nhau**, tránh phân biệt | SageMaker Clarify (bias metrics), subgroup analysis |
| **Explainability** | Hiểu và đánh giá **vì sao** hệ thống đưa ra output | Clarify (**SHAP**, PDP), Model Cards |
| **Privacy & Security** | Thu thập, dùng, bảo vệ dữ liệu & model đúng cách | Guardrails **sensitive information filters** (PII mask/block), Macie, KMS, IAM, PrivateLink |
| **Safety** | Ngăn output có hại và lạm dụng | Guardrails content filters, denied topics |
| **Controllability** | Có cơ chế **giám sát & điều hướng** hành vi AI | Human-in-the-loop (A2I), AgentCore Policy, Model Monitor |
| **Veracity & Robustness** | Output **đúng**, kể cả với input bất thường/đối kháng | Contextual grounding checks, **Automated Reasoning checks**, Bedrock Evaluations (robustness) |
| **Governance** | Thực hành tốt xuyên suốt **chuỗi cung ứng AI** (provider + deployer) | Model Registry, Model Cards, Audit Manager, Config, CloudTrail |
| **Transparency** | Giúp stakeholder **lựa chọn có hiểu biết** khi tương tác với AI | **AI Service Cards**, Model Cards, công khai "bạn đang nói chuyện với AI" |

Exam guide còn nhắc: **bias, inclusivity, veracity, sustainability/environmental considerations** (chọn model nhỏ vừa đủ, dùng **AWS Trainium/Inferentia**, Region năng lượng sạch, tái sử dụng FM thay vì train lại).

**Đặc tính dataset có trách nhiệm**: **inclusivity**, **diversity**, **curated data sources**, **balanced datasets** (cân bằng giữa nhóm/lớp), dữ liệu đại diện cho người dùng thật.

**Các loại bias cần nhận diện**: **sampling/selection bias** (mẫu không đại diện), **measurement bias**, **historical bias** (dữ liệu phản ánh bất công quá khứ), **label/annotation bias**, **confirmation bias**, **automation bias** (con người tin máy quá mức), **reporting bias**. Bias có thể xuất hiện **ở mọi giai đoạn** vòng đời và **trôi theo thời gian (bias drift)** → cần monitoring liên tục (AIB Skill 3.3.2).

**Phát hiện & giám sát bias/trustworthiness (Task 4.1)**: phân tích **chất lượng nhãn (label quality)**, **human audits**, **subgroup analysis** (so sánh metric theo nhóm), red teaming, đánh giá định kỳ.

**Rủi ro pháp lý GenAI (Task 4.1)**: **khiếu nại vi phạm sở hữu trí tuệ (IP)**, output thiên lệch gây phân biệt, **mất niềm tin khách hàng**, rủi ro cho người dùng cuối, hallucination gây thiệt hại (thông tin sai về chính sách/giá). Giảm thiểu: chọn model có điều khoản bồi hoàn IP (vd **uncapped IP indemnity** cho output Amazon Nova/Titan theo điều khoản AWS), Guardrails, human review, disclaimer, citation.

**Transparent/explainable vs black-box (Task 4.2)**:

| Tiêu chí | Model minh bạch (interpretable) | Model "hộp đen" |
| :--- | :--- | :--- |
| Ví dụ | Linear/Logistic Regression, Decision Tree | Deep neural network, LLM, ensemble lớn |
| Ưu | Giải thích được từng quyết định, dễ audit, hợp quy định | **Hiệu năng cao hơn** trên dữ liệu phức tạp |
| Nhược | Hiệu năng thấp hơn với bài toán phức tạp | Khó giải thích → cần **post-hoc explainability** (SHAP, LIME) |
| **Tradeoff** | **Interpretability ↑ thường đi với performance ↓**; model an toàn hơn (nhiều guardrails) có thể kém minh bạch về cách lọc | |

Công cụ minh bạch: **SageMaker Model Cards**, **Bedrock Model Evaluations**, **AI Service Cards**, **open-source models** (công khai weights/kiến trúc), **minh bạch về dữ liệu và licensing**.

**Human-centered design cho Explainable AI**: cơ chế **user feedback** (thumbs up/down), **minh bạch quyết định AI** (cho người dùng biết vì sao), thiết kế cho phép con người **ghi đè/khiếu nại**, giải thích phù hợp người nhận (chuyên gia vs khách hàng), tránh **automation bias**.

### 16. Bộ công cụ Responsible AI trên AWS

| Công cụ | Chức năng | Trạng thái (11/2026) |
| :--- | :--- | :--- |
| **Amazon Bedrock Guardrails** | Lớp bảo vệ có thể cấu hình cho input & output của **mọi FM** (cả model ngoài Bedrock qua **ApplyGuardrail API**) | ✅ Đầu tư mạnh, trọng tâm thi |
| **SageMaker Model Cards** | Tài liệu hóa model: **intended use**, **risk rating** (unknown/low/medium/high), training details, evaluation, considerations; **export PDF**; mỗi lần sửa (trừ đổi approval status) tạo **version bất biến**; tích hợp **Model Registry**; chia sẻ cross-account | ✅ |
| **AI Service Cards** | Do **AWS** công bố cho dịch vụ/model của AWS (Rekognition, Textract, Transcribe, Nova…): intended use, limitations, thiết kế responsible AI, best practices | ✅ (khác Model Cards — bạn tự tạo) |
| **SageMaker Clarify** | Phát hiện **bias pre-training** (vd **Class Imbalance – CI**, **Difference in Proportions of Labels – DPL**, KL/JS divergence) & **post-training** (11 metrics, vd **DPPL**, **Disparate Impact – DI**, accuracy difference) + **explainability bằng SHAP**, PDP; trước đây cả FM evaluation (FMEval) | ⚠️ **Không nhận khách hàng mới (cập nhật 2026)** — khách hàng cũ dùng bình thường, không thêm tính năng. Thay thế: open-source monitoring solutions + thư viện SHAP + MLflow + CloudWatch + QuickSight; **Bedrock Evaluations/Guardrails cho FM** |
| **SageMaker Model Monitor** | 4 loại: **Data quality**, **Model quality**, **Bias drift**, **Feature attribution drift**; dựa trên **Data Capture** + baseline + monitoring schedule, cảnh báo qua CloudWatch | ⚠️ **Không nhận khách hàng mới (cập nhật 2026)** — thay bằng open-source SageMaker AI monitoring solutions (MLflow + Evidently AI) + QuickSight + CloudWatch |
| **Amazon Augmented AI (A2I)** | **Human review loop** cho dự đoán **độ tin cậy thấp** hoặc lấy mẫu ngẫu nhiên; built-in cho **Textract** & **Rekognition**, custom cho SageMaker/Comprehend/Transcribe/Translate; workforce: Mechanical Turk, private, vendor | ⚠️ **Không nhận khách hàng mới (cập nhật 2026)** |
| **SageMaker Ground Truth** | Gán nhãn dữ liệu bởi con người (+ active learning), thu thập **human preference** cho RLHF | ✅ |
| **Bedrock Evaluations** | Automatic, human, LLM-as-a-judge, RAG evaluation | ✅ |
| **SageMaker Model Dashboard / Role Manager / ML Lineage Tracking** | Giám sát tập trung model, phân quyền persona ML, truy vết dữ liệu→model | ✅ |

> 📝 **Chiến lược thi**: các đề/tài liệu cũ vẫn dùng **Clarify (bias + SHAP)**, **Model Monitor (drift)**, **A2I (human review)** làm đáp án đúng về mặt *chức năng*. Exam guide AIF-C01 v1.2 không còn nêu tên Clarify/A2I trong task statements mà nhấn mạnh **Bedrock Guardrails, Model Cards, Bedrock Model Evaluations, human audits, subgroup analysis**. Nếu đáp án có Clarify cho "phát hiện bias trong dữ liệu tabular / giải thích feature importance" → vẫn chọn được theo chức năng.

**Amazon Bedrock Guardrails — các policy (verified 11/2026)**:

| Policy | Chức năng | Ghi chú thi |
| :--- | :--- | :--- |
| **Content filters** | Lọc text/ảnh có hại theo category **Hate, Insults, Sexual, Violence, Misconduct**; mức **strength** (None/Low/Medium/High) riêng cho input/output | Standard tier mở rộng sang code (comment, tên biến, string) |
| **Prompt attacks** | Category trong content filters: **jailbreak, prompt injection, prompt leakage** (prompt leakage chỉ Standard tier) | Đáp án cho "chặn người dùng cố vượt chỉ dẫn hệ thống" |
| **Denied topics** | Định nghĩa chủ đề cấm bằng ngôn ngữ tự nhiên (vd "tư vấn đầu tư") | Chatbot ngân hàng không tư vấn đầu tư |
| **Word filters** | Chặn từ/cụm từ **khớp chính xác** (tên đối thủ, profanity có sẵn) | |
| **Sensitive information filters** | Phát hiện **PII** chuẩn + **regex tùy chỉnh** → **BLOCK** hoặc **MASK** (anonymize) | Ẩn số thẻ/SĐT trong tóm tắt cuộc gọi |
| **Contextual grounding checks** | Phát hiện **hallucination**: response không **grounded** vào nguồn hoặc không **relevant** với câu hỏi (ngưỡng điểm) | Dành cho **RAG**, tóm tắt |
| **Automated Reasoning checks** | Kiểm chứng output tuân thủ **luật/chính sách logic** định nghĩa bằng ngôn ngữ tự nhiên (formal verification) | "Chứng minh toán học" câu trả lời đúng chính sách HR/bảo hiểm |

Guardrails có 2 tier: **Classic** và **Standard** (đa ngôn ngữ, mạnh hơn); dùng qua tham số khi gọi model, gắn với Bedrock Agents/Knowledge Bases, hoặc độc lập với **ApplyGuardrail API**. ⚠️ Nội dung bị chặn vẫn xuất hiện **dạng plain text trong Model Invocation Logs** nếu bật logging.

### 17. Bảo mật, Tuân thủ & Quản trị AI (Domain 5; AIB Task 3.2, 3.3)

**Shared Responsibility Model cho AI**:

| Lớp | AWS chịu trách nhiệm | Khách hàng chịu trách nhiệm |
| :--- | :--- | :--- |
| Hạ tầng | Data center, phần cứng (GPU, Trainium, Inferentia), mạng, hypervisor | — |
| Dịch vụ managed (Bedrock) | Vận hành FM, cô lập dữ liệu, mã hóa nền tảng, **không dùng prompt/output của bạn để train base model**, không chia sẻ với model provider | **IAM/quyền truy cập**, cấu hình **Guardrails**, quản lý **prompt & dữ liệu**, mã hóa bằng **KMS key**, network (PrivateLink), logging |
| Dữ liệu & model tùy biến | Bảo mật dịch vụ lưu trữ | **Chất lượng, nguồn gốc, quyền sử dụng dữ liệu**, fine-tuned model, đánh giá bias, **use case có trách nhiệm**, tuân thủ pháp lý |

**Generative AI Security Scoping Matrix** (càng lên scope cao, khách hàng càng sở hữu & chịu trách nhiệm nhiều):

| Scope | Tên | Mô tả | Ví dụ |
| :--- | :--- | :--- | :--- |
| **1** | **Consumer app** | Dùng dịch vụ GenAI công khai của bên thứ ba, theo điều khoản của provider | Nhân viên dùng chatbot public để brainstorm |
| **2** | **Enterprise app** | Ứng dụng doanh nghiệp bên thứ ba có tính năng GenAI, theo hợp đồng | SaaS lịch họp có AI soạn agenda |
| **3** | **Pre-trained models** | Tự xây app trên FM có sẵn qua API | Chatbot RAG dùng Claude qua Bedrock |
| **4** | **Fine-tuned models** | Fine-tune FM có sẵn bằng dữ liệu riêng | Model tóm tắt hồ sơ bệnh án |
| **5** | **Self-trained models** | Train model từ đầu, sở hữu toàn bộ | Model video chuyên dụng tự train |

5 **security disciplines** áp dụng xuyên các scope: **Governance & compliance**, **Legal & privacy**, **Risk management** (gồm prompt injection), **Controls**, **Resilience**.

**Dịch vụ bảo mật AI (Task 5.1)**:

| Nhu cầu | Dịch vụ/Tính năng |
| :--- | :--- |
| Phân quyền truy cập model, KB, agent | **IAM** roles/policies (least privilege; điều kiện theo model ID), SCP |
| Mã hóa at rest / in transit | **AWS KMS** (customer managed key cho custom model, KB, logs), TLS |
| Truy cập Bedrock/SageMaker không qua Internet | **AWS PrivateLink** (Interface VPC Endpoint), VPC-only training |
| Phát hiện **PII trong S3** trước khi train/RAG | **Amazon Macie** |
| Lỗ hổng hạ tầng/container/Lambda | **Amazon Inspector** |
| Danh tính & ủy quyền cho agent (OAuth, API key, IdP) | **Amazon Bedrock AgentCore Identity** |
| Kiểm soát **deterministic** tool call của agent | **Policy in AgentCore** (quy tắc bằng ngôn ngữ tự nhiên hoặc Cedar-compatible, chặn tại Gateway trước khi tool chạy) |
| Lọc input/output, PII, toxicity, hallucination | **Amazon Bedrock Guardrails** |
| Quản lý secrets (API key bên thứ ba) | **AWS Secrets Manager** |
| Audit trail | **AWS CloudTrail** (API calls), **Bedrock Model Invocation Logging** (prompt + response → CloudWatch Logs/S3) |
| Phát hiện mối đe dọa | Amazon GuardDuty, Security Hub (xem [Security_Detection_Response_Services.md](./Security/Security_Detection_Response_Services.md)) |

**Data lineage & source citation (Task 5.1)**: ghi lại **nguồn gốc dữ liệu** (data origins), các bước biến đổi, dataset nào train model nào → **SageMaker ML Lineage Tracking**, **AWS Glue Data Catalog** (data cataloging), **SageMaker Model Cards**, **Amazon SageMaker Catalog/DataZone** (data governance); với RAG: **citations** trỏ về tài liệu gốc.

**Secure data engineering (Task 5.1)**: đánh giá **data quality**, **privacy-enhancing technologies** (masking, tokenization, anonymization, differential privacy, mã hóa), **data access control** (Lake Formation fine-grained), **data integrity** (checksum, versioning, S3 Object Lock).

**Bảo mật ứng dụng GenAI (Task 5.1)**: application security, threat detection, vulnerability management, infrastructure protection, **prompt injection**, mã hóa, **data leakage prevention**, **output filtering & validation**, **audit trail & logging cho tương tác AI**, **toxicity**. Tham chiếu **OWASP Top 10 for LLM Applications**.

**Phát hiện hallucination & grounding (Task 5.1)**: **RAG grounding** (trả lời dựa trên tài liệu truy xuất), **output validation** (schema, rule, Automated Reasoning), **confidence scoring** (điểm grounding/relevance của contextual grounding check), yêu cầu citation, human review khi điểm thấp.

**Governance & compliance (Task 5.2)**:

| Dịch vụ | Vai trò trong quản trị AI |
| :--- | :--- |
| **AWS Config** | Ghi lại & đánh giá cấu hình tài nguyên (vd endpoint SageMaker có mã hóa không) theo rules/conformance packs |
| **Amazon Inspector** | Quét lỗ hổng liên tục |
| **AWS Artifact** | Tải **báo cáo tuân thủ của AWS** (SOC, ISO, PCI, **ISO/IEC 42001**) & chấp nhận agreements (BAA) |
| **AWS CloudTrail** | Ai gọi API nào, khi nào — audit |
| **AWS Trusted Advisor** | Khuyến nghị best practice (bảo mật, chi phí, quota) |
| **AWS Audit Manager** | Thu thập bằng chứng audit tự động; có framework **AWS Generative AI Best Practices** |
| **Well-Architected Tool** | Review theo **Generative AI Lens, Machine Learning Lens, Responsible AI Lens** |

**Data governance strategies**: **data lifecycle** (thu thập → lưu → lưu trữ → xóa), **logging**, **data residency** (chọn Region; lưu ý **cross-Region inference** của Bedrock có thể xử lý ở Region khác trong cùng geography), **monitoring/observation**, **retention** (S3 Lifecycle, chính sách lưu log).

**Governance protocols**: chính sách sử dụng AI, **review cadence** (định kỳ đánh giá model), review strategies (kỹ thuật + pháp lý + đạo đức), framework (**Generative AI Security Scoping Matrix**, **NIST AI RMF**: Govern–Map–Measure–Manage), **transparency standards**, **đào tạo nhân sự**, **AI Center of Excellence (CoE)**, phân loại công cụ AI (**approved / blocked / under evaluation**) để chống **shadow AI** (AIB Skill 1.2.4).

**Tiêu chuẩn & quy định AI**:

| Khung | Nội dung | Ghi nhớ |
| :--- | :--- | :--- |
| **ISO/IEC 42001:2023** | Tiêu chuẩn **hệ thống quản lý AI (AIMS)** có thể chứng nhận | AWS là nhà cung cấp cloud lớn đầu tiên đạt chứng nhận ISO/IEC 42001 (11/2024) cho nhiều dịch vụ AI (Bedrock, Q, Textract, Transcribe…); tải chứng chỉ qua **AWS Artifact** |
| **ISO/IEC 23053** | Framework cho hệ thống AI dùng ML (thành phần, chức năng) | Từ vựng thống nhất (AIB Skill 1.1.6) |
| **ISO/IEC 22989** | Khái niệm & thuật ngữ AI | |
| **NIST AI RMF 1.0** | Khung quản lý rủi ro AI tự nguyện của Mỹ: **Govern, Map, Measure, Manage** | |
| **EU AI Act** | Luật AI theo **mức rủi ro**: **Unacceptable** (cấm — vd social scoring), **High-risk** (tuyển dụng, tín dụng, giáo dục, thiết bị y tế → nghĩa vụ quản lý rủi ro, dữ liệu, giám sát con người, minh bạch), **Limited risk** (nghĩa vụ minh bạch — chatbot phải cho biết là AI, đánh dấu deepfake), **Minimal risk** | Hiệu lực 01/08/2024; cấm từ 02/02/2025; nghĩa vụ GPAI từ 02/08/2025; minh bạch Điều 50 từ 02/08/2026. **(cập nhật 11/2026)** **Digital Omnibus on AI – Regulation (EU) 2026/1744** (hiệu lực 27/07/2026) **hoãn** nghĩa vụ high-risk: Annex III từ 02/08/2026 → **02/12/2027**, Annex I (AI trong sản phẩm được quản lý) → **02/08/2028**. Tài liệu cũ ghi "high-risk áp dụng 08/2026" |
| **GDPR / HIPAA** | Bảo vệ dữ liệu cá nhân / y tế | Bedrock & nhiều dịch vụ AI là **HIPAA eligible** |

**AWS frameworks cho AIB-C01**: **AWS CAF for AI** — 6 perspectives (**Business, People, Governance, Platform, Security, Operations**); **Well-Architected Responsible AI Lens / Generative AI Lens**; **shared responsibility cho AI workloads**. Chiến lược kinh doanh, ROI, readiness: xem [AI_Business_Strategy_Value.md](./AI_Business_Strategy_Value.md).

### 18. Bản đồ dịch vụ AI managed của AWS (Task 1.2, 2.3)

| Nhu cầu | Dịch vụ | Lưu ý phân biệt |
| :--- | :--- | :--- |
| Ứng dụng GenAI với nhiều FM qua 1 API, serverless | **Amazon Bedrock** | Không quản hạ tầng; Knowledge Bases, Agents, Guardrails, Evaluations, Flows, Prompt Management |
| FM của Amazon (text, multimodal, ảnh, video, giọng nói) | **Amazon Nova** (trên Bedrock) | Nova Canvas = ảnh, Nova Reel = video, Nova Sonic = speech-to-speech |
| Xây/huấn luyện/deploy model ML tùy biến | **Amazon SageMaker AI** | Toàn quyền kiểm soát; ML engineer |
| Model pre-trained/FM open-source deploy 1-click, solution template | **SageMaker JumpStart** | Chạy trên hạ tầng SageMaker của bạn |
| ML **no-code** cho business analyst | **SageMaker Canvas** | Tạo dự đoán không cần code |
| Vận hành agent production ở quy mô lớn | **Amazon Bedrock AgentCore** | Framework-agnostic, model-agnostic |
| SDK open-source xây agent | **Strands Agents** | |
| IDE agentic cho developer | **Kiro** | Spec-driven development |
| Trợ lý AI/agent cho nhân viên doanh nghiệp, BI | **Amazon Quick** | Gồm chat, research, flows, dashboards (Quick Sight), kết nối Slack/Salesforce/Jira |
| Hiện đại hóa ứng dụng bằng agentic AI | **AWS Transform** | .NET, mainframe, VMware migration |
| Speech → text | **Amazon Transcribe** | Có PII redaction, Call Analytics, Transcribe Medical |
| Text → speech | **Amazon Polly** | SSML, Neural voices, lexicons |
| Dịch ngôn ngữ | **Amazon Translate** | Custom terminology |
| NLP: sentiment, entities, key phrases, PII, topic modeling | **Amazon Comprehend** | Comprehend Medical cho y tế |
| Chatbot giọng nói/văn bản (intent, slot) | **Amazon Lex** | Công nghệ ASR + NLU của Alexa |
| Phân tích ảnh/video: khuôn mặt, nhãn, kiểm duyệt nội dung | **Amazon Rekognition** | Custom Labels |
| OCR + bảng + form từ tài liệu | **Amazon Textract** | Khác Rekognition (ảnh) |
| Gợi ý cá nhân hóa | **Amazon Personalize** | Dùng công nghệ của Amazon.com |
| Tìm kiếm doanh nghiệp thông minh | **Amazon Kendra** | Có thể làm retriever cho RAG |
| Chuỗi xử lý tài liệu bằng GenAI | **Bedrock Data Automation** | Trích xuất từ tài liệu, ảnh, audio, video |

Chi tiết từng dịch vụ AI tầng ứng dụng và bẫy phân biệt: xem [AI_Machine_Learning_Services.md](./AI_Machine_Learning_Services.md).

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

#### 1. Chatbot nội bộ trả lời theo tài liệu chính sách, phải trích dẫn nguồn & cập nhật hàng tuần
* **Giải pháp**: **Bedrock Knowledge Bases** (S3 → chunk → Titan Embeddings → OpenSearch Serverless/S3 Vectors) + FM + **Guardrails contextual grounding check**.
* **Vì sao không fine-tune**: dữ liệu thay đổi thường xuyên → fine-tune lại liên tục tốn kém, không có citation.

#### 2. Ngân hàng dùng chatbot GenAI, không được tư vấn đầu tư, phải ẩn số tài khoản
* **Giải pháp**: **Bedrock Guardrails** — *denied topic* "investment advice" + *sensitive information filter* (MASK số tài khoản, regex tùy chỉnh) + *prompt attack filter*.

#### 3. Mô hình duyệt khoản vay cần giải thích từng quyết định cho cơ quan quản lý
* **Giải pháp**: model ML truyền thống dễ diễn giải (vd gradient boosting + **SHAP**/Clarify explainability), **SageMaker Model Cards** (intended use, risk rating = high), **Model Registry** phê duyệt version, subgroup analysis theo giới tính/độ tuổi.
* **Vì sao không dùng LLM**: yêu cầu explainability & kết quả nhất quán → FM không phù hợp.

#### 4. Hệ thống trích xuất hóa đơn cần con người duyệt khi độ tin cậy thấp
* **Giải pháp**: **Textract** + **human review loop** (A2I built-in cho Textract khi confidence < ngưỡng). Với khách hàng mới (A2I không nhận khách mới — 2026): Step Functions + task thủ công/Bedrock Data Automation + giao diện review tự xây.

#### 5. Công ty muốn model nhỏ, rẻ cho tác vụ phân loại ticket nhưng chất lượng gần model lớn
* **Giải pháp**: **Bedrock Model Distillation** (teacher lớn → student nhỏ) hoặc fine-tune model nhỏ; kết hợp **batch inference** cho xử lý không cần real-time.

#### 6. Model dùng nhiều thuật ngữ y khoa nội bộ mà FM không hiểu, có kho tài liệu lớn không nhãn
* **Giải pháp**: **Continued pre-training** trên Bedrock (dữ liệu không nhãn) → sau đó có thể fine-tune thêm.

#### 7. Agent đặt lịch & hoàn tiền cần đăng nhập thay mặt người dùng và giới hạn số tiền hoàn
* **Giải pháp**: **AgentCore Runtime** + **AgentCore Identity** (OAuth thay mặt user) + **Gateway** (API → MCP tools) + **Policy in AgentCore** (quy tắc "refund ≤ ngưỡng") + human approval cho trường hợp vượt ngưỡng.

#### 8. Đảm bảo dữ liệu huấn luyện trên S3 không chứa PII trước khi fine-tune
* **Giải pháp**: **Amazon Macie** quét bucket → loại/mask PII (Glue/DataBrew) → lưu lineage; mã hóa KMS; truy cập Bedrock qua **PrivateLink**.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai

#### 🪤 Bẫy 1: "Accuracy 99%" với dữ liệu mất cân bằng & Precision hay Recall?
* ❌ Chọn model accuracy cao nhất khi 99% mẫu là lớp âm. ✅ Dùng **Recall/F1/AUC** (fraud, bệnh hiếm).
* "Không được bỏ sót bệnh nhân ung thư / giao dịch gian lận" → **Recall** (giảm FN).
* "Không được đánh dấu nhầm email khách VIP là spam" → **Precision** (giảm FP).

#### 🪤 Bẫy 2: ROUGE vs BLEU vs BERTScore
* Tóm tắt → **ROUGE**; dịch máy → **BLEU**; cùng nghĩa khác chữ → **BERTScore**. Perplexity **thấp** mới tốt. **F1/accuracy** không phải metric chính cho văn bản sinh tự do.

#### 🪤 Bẫy 3: Muốn câu trả lời "đúng sự thật" → tăng temperature?
* ❌ Temperature cao = sáng tạo hơn, **dễ hallucinate hơn**.
* ✅ Temperature thấp + **RAG** + **contextual grounding check**.

#### 🪤 Bẫy 4: Fine-tuning để model "biết" dữ liệu mới mỗi ngày
* ❌ Fine-tune đắt, chậm, dữ liệu nhanh cũ, không citation.
* ✅ **RAG**. Fine-tune dành cho **hành vi/phong cách/định dạng/tác vụ chuyên biệt**.

#### 🪤 Bẫy 5: Fine-tuning vs Continued pre-training vs Few-shot
* **Dữ liệu có nhãn** (prompt–completion) → **fine-tuning**. **Dữ liệu không nhãn, khối lượng lớn của miền** → **continued pre-training**.
* ❌ Few-shot/in-context learning **không thay đổi weights**, chỉ thêm ví dụ vào prompt → rẻ nhất, không cần train.

#### 🪤 Bẫy 6: Overfitting vs Underfitting
* Train tốt + test kém → **overfitting** (high variance) → thêm dữ liệu, regularization, early stopping. Cả hai kém → **underfitting** (high bias) → model phức tạp hơn/thêm feature. Đừng "thêm dữ liệu" cho underfitting do model quá đơn giản.

#### 🪤 Bẫy 7: Model Cards vs AI Service Cards
* **SageMaker Model Cards**: **bạn** tài liệu hóa model **của bạn**. **AI Service Cards**: **AWS** công bố về dịch vụ/model **của AWS**.

#### 🪤 Bẫy 8: Guardrails filter nào?
* Hallucination trong RAG → **contextual grounding**; tuân thủ luật/chính sách có thể chứng minh logic → **Automated Reasoning checks**; tên đối thủ → **word filters**; chủ đề cấm → **denied topics**; PII → **sensitive information filters**; jailbreak/injection → **prompt attack** (content filters).

#### 🪤 Bẫy 9: Macie vs Guardrails vs Comprehend cho PII
* PII **nằm trong S3** (dữ liệu tĩnh, training data) → **Macie**. PII **trong prompt/response** GenAI → **Guardrails sensitive information filters**. PII **trong văn bản qua API NLP** → **Comprehend PII detection**. PII trong audio → **Transcribe PII redaction**.

#### 🪤 Bẫy 10: Bedrock có dùng dữ liệu của tôi để train model không?
* ✅ **Không** — prompt/response không dùng để train base FM và không chia sẻ cho model provider; fine-tuned model là **bản sao riêng** của bạn. Đáp án "phải tự train model để giữ dữ liệu riêng tư" là sai.

#### 🪤 Bẫy 11: CloudTrail vs Model Invocation Logging
* **CloudTrail**: ai gọi API (metadata). **Model invocation logging**: **nội dung prompt & response** → CloudWatch Logs/S3. Cần audit nội dung tương tác AI → bật invocation logging.

#### 🪤 Bẫy 12: Scope trong Generative AI Security Scoping Matrix
* App RAG gọi Claude qua Bedrock API → **Scope 3** (pre-trained), **không** phải Scope 4 (chỉ khi fine-tune). Dùng ChatGPT/website public → **Scope 1**; SaaS có tính năng AI → **Scope 2**.

#### 🪤 Bẫy 13: Khi nào KHÔNG dùng AI
* Cần kết quả xác định theo luật cố định, rule đơn giản, hoặc cost-benefit âm → **rule-based/code thường**. AI tạo dự đoán xác suất, không đảm bảo kết quả cụ thể.

#### 🪤 Bẫy 14: Reinforcement learning vs RLHF vs Supervised
* RL: agent học bằng **reward** từ môi trường (không cần nhãn). RLHF: **con người xếp hạng output** để căn chỉnh LLM. Supervised: **nhãn đúng có sẵn**.

#### 🪤 Bẫy 15: Clarify/Model Monitor/A2I trong đề cũ
* Chức năng vẫn đúng (bias + SHAP / drift / human review); nhưng **(cập nhật 2026)** các dịch vụ này **không nhận khách hàng mới**. Với GenAI, đáp án hiện đại là **Bedrock Evaluations + Guardrails**.

### 📊 III. Ma Trận Quyết Định Nhanh

| Từ khóa trong đề | Đáp án |
| :--- | :--- |
| "Dữ liệu có nhãn, dự đoán số liên tục" | Supervised **regression** |
| "Không nhãn, phân nhóm khách hàng" | Unsupervised **clustering** |
| "Học bằng thưởng/phạt, robot, game" | **Reinforcement learning** |
| "Căn chỉnh chatbot theo sở thích con người" | **RLHF** |
| "Gán nhãn dữ liệu bởi con người" | **SageMaker Ground Truth** |
| "Chuẩn bị dữ liệu no-code" | **Glue DataBrew** / **SageMaker Canvas (Data Wrangler)** |
| "Lưu và chia sẻ feature cho train + inference" | **SageMaker Feature Store** |
| "Payload lớn tới 1 GB, xử lý lâu, không cần ngay" | **Asynchronous inference** |
| "Lưu lượng thất thường, chấp nhận cold start" | **Serverless inference** |
| "Chấm điểm toàn bộ dataset hàng đêm" | **Batch Transform / Bedrock batch** |
| "Model cần kiến thức nội bộ cập nhật + trích dẫn" | **RAG – Bedrock Knowledge Bases** |
| "Đổi giọng văn/định dạng bằng dữ liệu nhãn" | **Fine-tuning** |
| "Thuật ngữ chuyên ngành, dữ liệu không nhãn" | **Continued pre-training** |
| "Model nhỏ hơn, rẻ hơn giữ chất lượng" | **Model distillation** |
| "Câu trả lời sáng tạo hơn" | Tăng **temperature** / top-p |
| "Câu trả lời nhất quán, chính xác" | Giảm **temperature** |
| "Suy luận nhiều bước" | **Chain-of-thought** |
| "Ví dụ trong prompt" | **Few-shot** |
| "Đánh giá tóm tắt / dịch / ngữ nghĩa" | **ROUGE / BLEU / BERTScore** |
| "LLM chấm LLM" | **LLM-as-a-judge** (Bedrock Evaluations) |
| "Chặn chủ đề / PII / hallucination / jailbreak" | **Bedrock Guardrails** (denied topics / sensitive info / contextual grounding / prompt attack) |
| "Tài liệu hóa intended use, risk rating của model" | **SageMaker Model Cards** |
| "Thông tin responsible AI về dịch vụ AWS" | **AI Service Cards** |
| "Bias dữ liệu tabular + feature importance" | **SageMaker Clarify** (SHAP) |
| "Phát hiện drift sau deploy" | **Model Monitor** (hoặc giải pháp thay thế 2026) |
| "Con người duyệt dự đoán độ tin cậy thấp" | **Amazon A2I** |
| "PII trong S3" | **Amazon Macie** |
| "Báo cáo tuân thủ ISO 42001/SOC của AWS" | **AWS Artifact** |
| "Kết nối agent với tool/hệ thống ngoài theo chuẩn mở" | **MCP** (AgentCore Gateway) |
| "Danh tính/OAuth cho agent" | **AgentCore Identity** |
| "Giới hạn hành động agent có tính xác định" | **Policy in AgentCore** |
| "Quản lý version prompt" | **Bedrock Prompt Management** |
| "Giảm chi phí prompt lặp lại phần đầu dài" | **Prompt caching** |
| "Mức sở hữu model/dữ liệu trong GenAI" | **Generative AI Security Scoping Matrix** |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### 3.1. Ứng dụng GenAI có trách nhiệm (RAG + Guardrails + Governance)

```mermaid
flowchart LR
    U["Người dùng\n(Web/App)"] --> API["API Gateway + Lambda\n(Cognito auth)"]
    API --> GIN["Bedrock Guardrails\n(input: prompt attack, denied topics, PII)"]
    GIN --> KB["Bedrock Knowledge Bases\nRetrieve top-k + citations"]
    KB --> VS[("Vector store\nOpenSearch Serverless / S3 Vectors / Aurora pgvector")]
    S3["S3 tài liệu\n(Macie quét PII, KMS)"] -->|"Ingest: chunk + embed"| VS
    KB --> FM["Foundation Model\n(qua PrivateLink)"]
    FM --> GOUT["Bedrock Guardrails\n(output: content filters, grounding, PII mask)"]
    GOUT --> U
    FM -.-> LOG["Model invocation logging\nCloudWatch Logs / S3"]
    API -.-> CT["CloudTrail + Config\nAudit & compliance"]
    U -.->|"Thumbs up/down"| FB["Feedback store\n→ Bedrock Evaluations định kỳ"]
```

**Luồng vận hành**: (1) xác thực người dùng; (2) Guardrails lọc input; (3) truy xuất ngữ cảnh từ KB; (4) FM sinh câu trả lời kèm citation; (5) Guardrails kiểm tra output (grounding, PII, toxicity); (6) log nội dung + audit; (7) thu feedback → đánh giá định kỳ bằng **Bedrock Evaluations** (LLM-as-a-judge, RAG evaluation) → cải tiến prompt (Prompt Management) / dữ liệu.

### 3.2. Vòng đời ML có quản trị (MLOps + Responsible AI)

```mermaid
flowchart TD
    D["Dữ liệu S3\n(Macie, Lake Formation, Glue Data Catalog)"] --> PREP["Data prep & feature engineering\n(Data Wrangler / Glue / Feature Store)"]
    PREP --> BIAS1["Kiểm tra bias pre-training\n(CI, DPL)"]
    BIAS1 --> TRAIN["Training + AMT\n(SageMaker Training, MLflow tracking)"]
    TRAIN --> EVAL["Evaluation: metrics + bias post-training\n+ explainability (SHAP)"]
    EVAL --> REG["Model Registry\n(PendingManualApproval → Approved)"]
    REG --> CARD["Model Card\n(intended use, risk rating)"]
    REG --> DEP["Deploy endpoint\n(real-time / serverless / async / batch)"]
    DEP --> MON["Monitoring: data/model quality,\nbias drift, feature attribution drift"]
    MON -->|"Vượt ngưỡng → EventBridge"| PIPE["SageMaker Pipelines\nretrain tự động"]
    PIPE --> TRAIN
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ | Tích hợp với nền tảng AI/ML | Mục đích |
| :--- | :--- | :--- |
| **Amazon S3** | Nguồn training data, tài liệu RAG, output batch/async, **S3 Vectors** | Data lake cho AI |
| **AWS Glue / Glue DataBrew / Lake Formation** | ETL, chuẩn bị dữ liệu no-code, Data Catalog, phân quyền fine-grained | Data prep + governance + lineage |
| **Amazon OpenSearch Service** | Vector engine cho RAG, hybrid search | Vector store |
| **Aurora PostgreSQL / RDS for PostgreSQL** | pgvector | Vector store trong CSDL quan hệ |
| **Amazon Neptune Analytics** | GraphRAG | Vector + graph |
| **AWS Lambda / Step Functions** | Gọi model, action groups của agent, orchestration workflow GenAI | Serverless glue |
| **Amazon EC2 (GPU, Trainium, Inferentia)** | Train/inference tự quản; **Trn/Inf** tiết kiệm chi phí & năng lượng | Hạ tầng tăng tốc |
| **Amazon ECS / EKS** | Self-host model, agent containers | Kiểm soát tối đa |
| **AWS IAM / KMS / PrivateLink / Secrets Manager** | Phân quyền, mã hóa, truy cập riêng tư, giữ API key | Bảo mật |
| **Amazon Macie / Inspector** | PII trong S3, lỗ hổng | Bảo mật dữ liệu & workload |
| **AWS CloudTrail / CloudWatch** | Audit API; metrics (Invocations, InputTokenCount, OutputTokenCount, latency), invocation logs | Quan sát & audit |
| **AWS Config / Audit Manager / Artifact / Trusted Advisor** | Tuân thủ cấu hình, bằng chứng audit, báo cáo tuân thủ AWS, khuyến nghị | Governance |
| **Amazon Quick (Quick Sight)** | Dashboard giám sát model/chi phí, trợ lý BI | Báo cáo kinh doanh |
| **AWS Budgets / Cost Explorer** | Theo dõi chi phí token/endpoint, cảnh báo | FinOps |
| **Amazon EventBridge / SNS** | Kích hoạt retrain, cảnh báo drift | Tự động hóa MLOps |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

### 5.1. Bedrock vs SageMaker AI vs SageMaker JumpStart vs AI Services tầng ứng dụng

| Tiêu chí | **AI Services** (Rekognition, Comprehend…) | **Amazon Bedrock** | **SageMaker JumpStart** | **SageMaker AI** (custom) |
| :--- | :--- | :--- | :--- | :--- |
| Kiến thức ML cần | **Không** | Thấp | Trung bình | **Cao** |
| Kiểm soát model | Thấp nhất | Chọn FM, tùy biến giới hạn | Chọn model open-source, fine-tune, chọn instance | **Toàn quyền** |
| Hạ tầng | Fully managed API | **Serverless** | Endpoint trong account (instance) | Bạn chọn instance |
| Mô hình giá | Theo request/ảnh/phút audio | **Theo token** (On-Demand), batch, Provisioned Throughput, service tiers | Theo giờ instance | Theo giờ instance/training |
| Khi chọn | Tác vụ phổ biến có sẵn | App GenAI nhanh, đa FM | Cần model open-source cụ thể trên hạ tầng riêng | Bài toán đặc thù, dữ liệu riêng, kiểm soát tối đa |

### 5.2. Các công cụ Responsible AI & Governance

| Nhu cầu | Bedrock Guardrails | Bedrock Evaluations | SageMaker Clarify | Model Monitor | Model Cards | AI Service Cards | A2I |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Áp dụng cho | FM/GenAI (runtime) | FM, KB, RAG (offline) | ML cổ điển (+FM cũ) | Endpoint ML production | Model của bạn | Dịch vụ AWS | Mọi dự đoán cần người duyệt |
| Thời điểm | Mỗi request | Trước/sau deploy định kỳ | Trước & sau train | Liên tục | Suốt vòng đời | Tham khảo | Runtime |
| Trạng thái 11/2026 | ✅ | ✅ | ⚠️ không nhận khách mới | ⚠️ không nhận khách mới | ✅ | ✅ | ⚠️ không nhận khách mới |

### 5.3. Các phương pháp tùy biến trên Amazon Bedrock

| Phương pháp | Dữ liệu | Kết quả | Chi phí suy luận |
| :--- | :--- | :--- | :--- |
| Knowledge Bases (RAG) | Tài liệu thô | Không đổi model | Token + vector store |
| Fine-tuning | Có nhãn (JSONL prompt/completion) | Custom model riêng | Thường cần Provisioned Throughput (một số model hỗ trợ on-demand cho custom model) |
| Continued pre-training | Không nhãn | Custom model riêng | Như trên |
| Distillation | Prompts (teacher sinh response) | Student model nhỏ | **Thấp hơn** model teacher |
| Reinforcement fine-tuning | Reward function/feedback | Custom model | Như fine-tuning |
| Custom Model Import | Weights open-source đã tùy biến ở nơi khác | Model trên Bedrock | Theo đơn vị model copy |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

**Mô hình giá Bedrock** (Task 2.1, 2.3 — **token-based pricing**):

| Tùy chọn | Cơ chế | Phù hợp |
| :--- | :--- | :--- |
| **On-Demand** | Trả theo **input + output tokens** (ảnh/video theo đơn vị riêng), không cam kết | Workload biến động, thử nghiệm |
| **Batch inference** | Gửi file JSONL trên S3, kết quả trả về S3; **~50% rẻ hơn on-demand** (model hỗ trợ) | Xử lý lô không cần real-time |
| **Provisioned Throughput** | Mua **model units** theo giờ (no-commit, 1 tháng, 6 tháng) — throughput đảm bảo | Lưu lượng lớn ổn định; custom model |
| **Service tiers** 🆕 **(cập nhật 11/2026)** | **Reserved** (đặt trước TPM 1 hoặc 3 tháng, mục tiêu 99.5% uptime, tối thiểu 100K input TPM / 10K output TPM, tràn sang Standard), **Priority** (giá cao hơn, ưu tiên latency), **Standard** (mặc định), **Flex** (giảm giá, chấp nhận chậm — eval, summarization, agentic) — chọn qua tham số service_tier | Cân bằng latency vs chi phí theo request |
| **Prompt caching** | Cache phần đầu prompt lặp lại; token đọc từ cache tính **giá cache-read rẻ hơn nhiều**, cache-write có thể đắt hơn input thường; TTL reset mỗi lần hit; checkpoint tối thiểu 512–4,096 tokens tùy model | System prompt/tài liệu dài dùng lại nhiều lần |
| **Cross-Region inference** | Tự định tuyến tới Region khác trong geography để tăng throughput | Tránh throttling (lưu ý data residency) |

**Đòn bẩy giảm chi phí GenAI**:
1. Chọn **model nhỏ nhất đủ tốt** (vd Nova Micro/Lite thay model lớn) — kiểm chứng bằng Bedrock Evaluations.
2. **Prompt ngắn gọn**, giới hạn **max tokens**, yêu cầu output có cấu trúc ngắn.
3. **RAG** thay vì nhồi cả tài liệu vào context; chunk hợp lý, top-k nhỏ.
4. **Prompt caching** cho phần cố định; **batch/Flex** cho tác vụ không gấp.
5. **Distillation** khi lưu lượng lớn và ổn định.
6. Thứ tự chi phí tùy biến (thấp → cao): **prompt engineering < RAG < fine-tuning < continued pre-training < pre-training từ đầu**.

**SageMaker**: **Serverless/Async scale về 0** cho tải gián đoạn, **Spot Training** (managed spot, tới ~90% rẻ hơn, cần checkpoint), **SageMaker Savings Plans**, **Inferentia/Trainium**, **multi-model endpoints**, tắt notebook/endpoint không dùng. So sánh SageMaker Savings Plans vs Compute Savings Plans: xem [AI_Machine_Learning_Services.md](./AI_Machine_Learning_Services.md) mục 6.

**Đánh đổi chi phí (Task 2.3)**: responsiveness/latency, availability, redundancy (multi-Region), performance, **regional coverage** (không phải model nào cũng có ở mọi Region), token-based pricing vs provisioned throughput, chi phí custom model (train + hosting). **AIB**: mô hình giá **consumption-based** (token), **instance-based** (SageMaker), **seat-based** (Amazon Quick theo người dùng); dùng **AWS Pricing Calculator**, **Cost Explorer**, **Budgets**; **AWS Marketplace** cho quyết định build–buy–partner.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề (Problem) | Nguyên nhân khả dĩ | Cách kiểm tra | Giải pháp xử lý |
| :--- | :--- | :--- | :--- |
| **Model accuracy rất cao khi train nhưng kém trên production** | Overfitting, hoặc **data drift** (phân phối dữ liệu thay đổi), training–serving skew | So sánh metric train vs test; thống kê feature production vs baseline | Regularization, thêm dữ liệu, cross-validation; monitoring drift + retrain tự động |
| **Chatbot bịa thông tin chính sách** | Thiếu grounding, temperature cao, retrieval sai | Xem chunk được retrieve, điểm grounding | RAG + **contextual grounding check**, giảm temperature, cải thiện chunking/metadata filter, yêu cầu citation |
| **Câu trả lời bị cắt cụt** | **Max tokens** quá nhỏ hoặc vượt **context window** | Kiểm tra stopReason (max_tokens), đếm token | Tăng max tokens, rút gọn context, tóm tắt lịch sử hội thoại, chọn model context lớn hơn |
| **Model trả lời khác nhau cho cùng câu hỏi** | Nondeterminism, temperature/top-p cao | Thử lại với tham số cố định | Temperature ~0, prompt template rõ ràng, few-shot |
| **ThrottlingException trên Bedrock** | Vượt quota tokens/requests per minute | CloudWatch metrics, Service Quotas | Retry exponential backoff, **cross-Region inference**, Provisioned Throughput/Reserved tier, batch |
| **Kết quả mô hình bất lợi cho một nhóm nhân khẩu học** | Dữ liệu mất cân bằng, historical bias, proxy feature | Subgroup analysis, bias metrics (CI, DPL, DI) | Cân bằng/bổ sung dữ liệu, bỏ proxy feature, điều chỉnh threshold theo nhóm, human review, monitor bias drift |
| **Guardrails chặn quá nhiều câu hỏi hợp lệ** | Strength filter quá cao, denied topic định nghĩa quá rộng | Xem trace guardrail (policy nào kích hoạt) | Giảm strength, viết lại định nghĩa topic + ví dụ, thử nghiệm với tập prompt mẫu |
| **Người dùng khiến bot tiết lộ system prompt** | Prompt leaking/injection | Log invocation, red teaming | Prompt attack filter (Standard tier), không chứa bí mật trong prompt, validate output |
| **Chi phí Bedrock tăng đột biến** | Prompt dài, context lịch sử phình to, model lớn, vòng lặp agent | Cost Explorer theo model, metric InputTokenCount/OutputTokenCount | Prompt caching, giới hạn max tokens và số bước agent, model nhỏ hơn, Budgets cảnh báo |
| **Không thấy dữ liệu nhạy cảm nhưng log vẫn chứa PII** | Invocation logging ghi plain text, kể cả nội dung bị Guardrails chặn | Kiểm tra log group/S3 | Mã hóa KMS + giới hạn quyền đọc log, hoặc tắt invocation logging; mask PII trước khi gửi |

---

## 8. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 10 Nguyên Tắc Vàng
1. **AI ⊃ ML ⊃ Deep Learning ⊃ GenAI**; **Agentic AI** = FM + tools + memory + planning + hành động tự chủ.
2. **Supervised** = có nhãn; **Unsupervised** = không nhãn; **RL** = reward; **RLHF** = con người xếp hạng; pre-training LLM = **self-supervised**.
3. Dữ liệu lệch → đừng tin **accuracy**; FN đắt → **Recall**; FP đắt → **Precision**; cân bằng → **F1**; so sánh model → **AUC**; hồi quy → **RMSE/MAE/R²**.
4. GenAI: **ROUGE** = tóm tắt, **BLEU** = dịch, **BERTScore** = ngữ nghĩa, **perplexity** thấp = tốt, **LLM-as-a-judge** + human eval cho chất lượng mở.
5. **Temperature thấp** = nhất quán; **cao** = sáng tạo. Giá GenAI = **token in + out**.
6. Thứ tự thử: **Prompt engineering → RAG → Fine-tuning → Continued pre-training → Pre-train**; dữ liệu đổi thường xuyên → **RAG**; nhãn → **fine-tune**; không nhãn miền → **continued pre-training**; rẻ/nhanh → **distillation**.
7. **Bedrock Guardrails** = 7 policy (content, prompt attack, denied topics, word, sensitive info, contextual grounding, automated reasoning).
8. **Model Cards** (bạn viết về model của bạn) ≠ **AI Service Cards** (AWS viết về dịch vụ AWS). Clarify/Model Monitor/A2I: chức năng vẫn thi nhưng **không nhận khách mới (2026)**.
9. Bảo mật AI = **IAM + KMS + PrivateLink + Macie + Guardrails + CloudTrail + invocation logging**; agent = **AgentCore Identity + Policy**; Bedrock **không dùng dữ liệu của bạn để train base model**.
10. Governance: **Scoping Matrix (5 scopes)**, **ISO/IEC 42001** (AWS đã chứng nhận, tải qua **Artifact**), **EU AI Act** theo mức rủi ro (high-risk hoãn tới 12/2027 & 08/2028 — cập nhật 11/2026), **Config/Audit Manager/CloudTrail/Trusted Advisor**.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Phân biệt AI, ML, DL, GenAI, LLM, Agentic AI; algorithm vs model; training vs inference.
- [ ] Nhận diện kiểu học (supervised/unsupervised/semi/self-supervised/RL/RLHF/transfer) và kỹ thuật (regression, classification, clustering, anomaly, forecasting, recommendation).
- [ ] Biết các kiểu dữ liệu (labeled/unlabeled, structured/unstructured, tabular, time-series, image, text) và vai trò data quality.
- [ ] Mô tả từng giai đoạn ML pipeline + dịch vụ AWS tương ứng; khái niệm MLOps (experimentation, repeatable, monitoring, retraining).
- [ ] Tính & chọn đúng Accuracy, Precision, Recall, F1, AUC-ROC, RMSE, MAE, R² từ confusion matrix; hiểu business metrics (ROI, cost per interaction, CSAT, CLV, ARPU).
- [ ] Chẩn đoán overfitting/underfitting và cách khắc phục; ảnh hưởng tới các nhóm nhân khẩu học.
- [ ] Chọn kiểu inference: real-time, serverless, asynchronous, batch, edge.
- [ ] Giải thích tokens, chunking, embeddings, vectors, transformer, multi-modal, diffusion, context window, context engineering, hallucination.
- [ ] Hiểu temperature, top-p, top-k, max tokens; prompt caching; token-based pricing, batch, Provisioned Throughput, service tiers.
- [ ] Áp dụng zero/one/few-shot, CoT, prompt template, negative prompt; nhận diện injection/jailbreak/leaking/poisoning; Bedrock Prompt Management.
- [ ] So sánh prompt engineering vs RAG vs fine-tuning vs continued pre-training vs distillation (chi phí, dữ liệu, use case); biết vector store trên AWS.
- [ ] Hiểu agent, MCP, A2A, multi-agent patterns, memory; vai trò Bedrock Agents, AgentCore (Identity, Policy, Gateway, Memory…), Strands Agents, Kiro, Amazon Quick, AWS Transform.
- [ ] Đánh giá FM: ROUGE, BLEU, BERTScore, perplexity, LLM-as-a-judge, human eval, benchmark, Bedrock Evaluations (model + RAG), AgentCore Evaluations.
- [ ] Nêu 8 chiều Responsible AI của AWS; các loại bias; transparency vs performance tradeoff; human-centered explainable AI; rủi ro pháp lý (IP, bias, trust).
- [ ] Nắm 7 policy Bedrock Guardrails; Model Cards vs AI Service Cards; Clarify/Model Monitor/A2I (chức năng + trạng thái 2026).
- [ ] Shared responsibility cho AI; 5 scope của Generative AI Security Scoping Matrix; dịch vụ bảo mật (IAM, KMS, PrivateLink, Macie, Inspector, Secrets Manager, CloudTrail, invocation logging).
- [ ] Data lineage, data cataloging, privacy-enhancing technologies, data residency/retention; hallucination detection & grounding.
- [ ] Governance: Config, Inspector, Artifact, CloudTrail, Trusted Advisor, Audit Manager; ISO/IEC 42001, 23053, NIST AI RMF, EU AI Act (mức rủi ro + mốc thời gian mới); shadow AI, AI CoE, AWS CAF for AI.
- [ ] Chọn đúng dịch vụ AI managed (Transcribe, Polly, Translate, Comprehend, Lex, Rekognition, Textract, Personalize, Kendra, Bedrock, SageMaker AI, JumpStart, Canvas).

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Các Dịch Vụ AI & Machine Learning Trên AWS (Rekognition, Textract, Comprehend, SageMaker inference…)](./AI_Machine_Learning_Services.md)
- 📖 [Generative AI: Amazon Bedrock, Agents & AgentCore](./GenAI_Bedrock_Agents_AgentCore.md)
- 📖 [SageMaker ML Engineering & MLOps (MLA-C02)](./AI_ML/SageMaker_ML_Engineering_MLOps.md)
- 📖 [Chiến Lược AI Cho Doanh Nghiệp & Giá Trị Kinh Doanh (AIB-C01)](./AI_Business_Strategy_Value.md)
- 📖 [GenAI, RAG, Vector Stores & SageMaker Data](./Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- 📖 [IAM – Identity and Access Management](./IAM_Identity_and_Access_Management.md) · [KMS & Mã Hóa](./KMS_Security_Encryption.md) · [Data Protection, Secrets & Certificates](./Security/Data_Protection_Secrets_Certificates.md)
- 📖 [Dịch Vụ Phát Hiện & Phản Ứng Bảo Mật](./Security/Security_Detection_Response_Services.md) · [CloudWatch & CloudTrail](./CloudWatch_CloudTrail_Observability.md)
- 📖 [AWS Well-Architected Framework](./AWS_Well_Architected_Framework.md) · [Cloud Foundations, Billing & Support](./Cloud_Foundations_Billing_Support.md)
- 🎯 Lộ trình chứng chỉ: [AIF-C01](../Certifications/02_AIF-C01_AI_Practitioner/) · [AIB-C01](../Certifications/03_AIB-C01_AI_Business_Strategist/) · [MLA-C02](../Certifications/README.md) · [AIP-C01](../Certifications/README.md)
- ⚡ [Phản Xạ Từ Khóa Master](../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [Cập Nhật Dịch Vụ 2024–2026](../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md)
- 🗺️ [Bản Đồ Tri Thức Master](./_KNOWLEDGE_MAP.md)
- 🌐 Nguồn chính thức: AWS Certification Exam Guides (AIF-C01 v1.2, AIB-C01), Amazon Bedrock User Guide (Guardrails, Evaluations, Service tiers, Prompt caching), Amazon SageMaker AI Developer Guide (Clarify/Model Monitor/A2I availability change, Model Cards), Amazon Bedrock AgentCore Developer Guide, AWS Responsible AI, Generative AI Security Scoping Matrix.
