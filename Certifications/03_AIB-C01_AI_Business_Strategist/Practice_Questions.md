# AWS Certified AI Business Strategist (AIB-C01) - Original Practice Set 1

> **Tổng số câu hỏi:** 65 câu  
> **Nguồn:** Tự biên soạn bởi AWS_XBrain_Note (không sao chép đề thi thật / đề thương mại), bám theo exam guide chính thức AIB-C01  
> **Chế độ:** Review Mode (Kèm đáp án & lời giải chi tiết vì sao đúng / sai)  

## Phân bố câu hỏi theo Domain

| Domain | Trọng số (exam guide) | Số câu trong bộ đề | Câu số |
|---|---|---|---|
| Domain 1 – AI Fundamentals and Literacy | 24% | 16 | 1–16 |
| Domain 2 – AI Strategy and Business Value Creation | 28% | 18 | 17–34 |
| Domain 3 – AI Governance and Responsible AI Leadership | 24% | 16 | 35–50 |
| Domain 4 – Business Readiness, Leadership, and AI Transformation | 24% | 15 | 51–65 |
| **Tổng** | **100%** | **65** | |

**Ghi chú về định dạng đề thi (theo exam guide AIB-C01):**
- Chỉ có 2 loại câu hỏi: **Multiple choice** (1 đáp án đúng / 4 lựa chọn) và **Multiple response** (≥ 2 đáp án đúng / ≥ 5 lựa chọn, phải chọn đúng tất cả mới được điểm). Exam guide **không** liệt kê dạng ordering/matching. Bộ đề này có 12 câu multiple response (~18%).
- Thời gian **130 phút**; điểm scaled **100–1,000**, đạt từ **700**; compensatory scoring (không cần đạt từng domain).
- Đề thi ưu tiên **ra quyết định chiến lược** hơn triển khai kỹ thuật: dịch vụ in-scope chỉ ở mức business — Amazon Bedrock, Amazon SageMaker AI, Amazon Quick, AWS CAF, AWS shared responsibility model, mô hình giá AI (consumption / instance / seat-based), AWS Cost Explorer, AWS Marketplace, AWS Pricing Calculator.
- **(cập nhật 11/2026)** Amazon Quick đã được đổi tên thành **AWS Quick** (Amazon Quick Sight → **AWS Quick Sight**) từ 09/11/2026; exam guide vẫn dùng tên cũ "Amazon Quick", nên đề thi có thể dùng một trong hai tên.

---

## Câu 1 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A retail company's marketing director wants to use AI for two initiatives:
1. Forecast next quarter's product demand by using five years of historical sales data.
2. Automatically draft new product descriptions for the online catalog.

The director asks how these initiatives relate to AI, machine learning (ML), and generative AI (GenAI).

Which statement correctly categorizes the two initiatives?

### Các lựa chọn (Choices)
- [ ] **A.** Both initiatives require GenAI because both initiatives use historical data as input.
- [x] **B.** Demand forecasting is a traditional ML (predictive) task, and drafting product descriptions is a GenAI task. Both tasks belong to the broader field of AI.
- [ ] **C.** Demand forecasting is a GenAI task because the model generates numbers, and drafting product descriptions is a rule-based automation task.
- [ ] **D.** Neither initiative is an AI use case because both initiatives can be fully handled by standard business intelligence dashboards.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Demand forecasting is a traditional ML (predictive) task, and drafting product descriptions is a GenAI task. Both tasks belong to the broader field of AI.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AI** là lĩnh vực rộng nhất; **ML** là tập con của AI, học pattern từ dữ liệu để **dự đoán/phân loại**; **GenAI** là tập con của ML (dựa trên deep learning / **foundation models**) có khả năng **tạo nội dung mới** (text, image, code, audio).
- Dự báo nhu cầu từ dữ liệu bán hàng lịch sử = bài toán **predictive ML** (regression/forecasting) — output là một con số dự đoán, không phải nội dung mới.
- Viết mô tả sản phẩm = **GenAI** (text generation bằng LLM, ví dụ qua **Amazon Bedrock**).
Quan hệ lồng nhau: GenAI ⊂ ML ⊂ AI.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Both initiatives require GenAI because both initiatives use historical data as input. — **Sai:** Việc dùng dữ liệu lịch sử không biến một bài toán thành GenAI — mọi mô hình ML đều học từ dữ liệu lịch sử. Forecasting là predictive ML truyền thống.

- **C.** Demand forecasting is a GenAI task because the model generates numbers, and drafting product descriptions is a rule-based automation task. — **Sai:** "Sinh ra con số" không phải định nghĩa GenAI; GenAI tạo **nội dung mới** giống dữ liệu huấn luyện. Viết mô tả sản phẩm tự do cũng không thể làm tốt bằng rule cố định.

- **D.** Neither initiative is an AI use case because both initiatives can be fully handled by standard business intelligence dashboards. — **Sai:** BI dashboard mô tả quá khứ (descriptive), không dự báo tương lai và không tự viết nội dung — cả hai đều là use case AI hợp lệ.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) – Tổng quan các dịch vụ AI/ML của AWS

---

## Câu 2 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A CFO reviews the cost model for a proposed AI initiative and sees two categories of cost: a large, mostly one-time cost to create the model, and an ongoing cost that grows as more employees use the model each day. The CFO asks the business strategist to explain the difference.

Which explanation is correct?

### Các lựa chọn (Choices)
- [ ] **A.** Training happens each time a user sends a request, and inference is the one-time process that builds the model.
- [ ] **B.** Inference is the process of labeling data, and training is the process of deploying the model to production.
- [ ] **C.** Training and inference are the same process. The two cost categories exist only for accounting purposes.
- [x] **D.** Training is the process in which the model learns patterns from historical data. Inference is the use of the trained model to generate predictions or outputs for new inputs, so inference cost grows with request volume.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Training is the process in which the model learns patterns from historical data. Inference is the use of the trained model to generate predictions or outputs for new inputs, so inference cost grows with request volume.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Training**: mô hình học pattern/tham số từ **historical data** → tạo ra **model artifact**. Thường tốn nhiều compute nhưng diễn ra theo đợt (một lần hoặc định kỳ khi retrain).
- **Inference**: dùng model đã train để đưa ra **prediction/output** cho dữ liệu mới. Chi phí inference **tỷ lệ với lượng request** (ví dụ Amazon Bedrock on-demand tính theo input/output tokens; SageMaker AI endpoint tính theo instance-hour).
Với business case, cần tách rõ hai loại chi phí này để dự báo TCO khi adoption tăng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Training happens each time a user sends a request, and inference is the one-time process that builds the model. — **Sai:** Đảo ngược định nghĩa: mỗi request của user là **inference**, không phải training.

- **B.** Inference is the process of labeling data, and training is the process of deploying the model to production. — **Sai:** Labeling là bước chuẩn bị dữ liệu (data preparation), không phải inference; deployment cũng không phải training.

- **C.** Training and inference are the same process. The two cost categories exist only for accounting purposes. — **Sai:** Hai quá trình khác nhau về mục đích, tần suất và mô hình chi phí — đây là kiến thức nền tảng cho việc lập ngân sách AI.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility

---

## Câu 3 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
An insurance company is cataloging its data sources to prepare for several AI initiatives. The data sources include policy tables, claim summaries, customer communications, and images.

Which TWO data sources are examples of unstructured data? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Rows in a relational database table that contain policy number, premium amount, and policy start date
- [x] **B.** Recorded phone calls between customers and claims adjusters
- [ ] **C.** A CSV export of monthly claim totals by region and product line
- [x] **D.** Photographs of vehicle damage that customers upload through the mobile app
- [ ] **E.** A data warehouse table of customer demographics with a fixed schema

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D**
> - **B.** Recorded phone calls between customers and claims adjusters
> - **D.** Photographs of vehicle damage that customers upload through the mobile app

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Structured data**: có schema cố định, dạng hàng/cột (relational table, CSV, data warehouse table) → dễ dùng cho BI và ML truyền thống.
- **Unstructured data**: không có schema định sẵn — **audio, image, video, email, văn bản tự do, PDF scan**. Ước tính phần lớn dữ liệu doanh nghiệp là unstructured, và đây là nơi **GenAI, NLP, computer vision** tạo nhiều giá trị (ví dụ transcribe + tóm tắt cuộc gọi, đánh giá thiệt hại xe qua ảnh).
→ Cuộc gọi ghi âm (B) và ảnh chụp (D) là unstructured.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Rows in a relational database table that contain policy number, premium amount, and policy start date — **Sai:** Bảng relational với các cột xác định = structured data.

- **C.** A CSV export of monthly claim totals by region and product line — **Sai:** CSV với các cột cố định (tháng, vùng, sản phẩm, tổng) = structured data.

- **E.** A data warehouse table of customer demographics with a fixed schema — **Sai:** Bảng data warehouse với fixed schema = structured data.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) – Data quality, data governance, data silos

---

## Câu 4 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A telecommunications company piloted a customer churn prediction model. The model achieved high accuracy during testing but performed poorly after deployment. An investigation found that the training data contained many duplicate customer records, missing values for customers who joined in the last year, and churn labels that were based on an outdated definition of churn.

What is the MOST appropriate business decision?

### Các lựa chọn (Choices)
- [x] **A.** Pause the rollout and invest in improving data quality (a consistent churn definition, complete and de-duplicated records) before the model is retrained and re-evaluated.
- [ ] **B.** Replace the model with a larger and more complex model, because complex models can compensate for poor-quality data.
- [ ] **C.** Duplicate the existing training records several times so that the model has more examples to learn from.
- [ ] **D.** Deploy the model to all regions immediately so that the company can collect more feedback from production.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Pause the rollout and invest in improving data quality (a consistent churn definition, complete and de-duplicated records) before the model is retrained and re-evaluated.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Nguyên tắc **"garbage in, garbage out"**: chất lượng output của AI bị giới hạn bởi **data quality** (accuracy, completeness, consistency, timeliness, uniqueness, validity). Ở đây có 3 vấn đề dữ liệu rõ ràng: duplicate, thiếu dữ liệu nhóm khách hàng mới (không representative), và **label sai định nghĩa**. Quyết định đúng ở cấp business là **tạm dừng mở rộng**, sửa nền tảng dữ liệu (thống nhất định nghĩa nghiệp vụ "churn", làm sạch), rồi retrain và đánh giá lại với tiêu chí thành công rõ ràng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Replace the model with a larger and more complex model, because complex models can compensate for poor-quality data. — **Sai:** Model phức tạp hơn **không** sửa được label sai hay dữ liệu thiếu đại diện — thậm chí học sai nhanh hơn (overfit vào noise).

- **C.** Duplicate the existing training records several times so that the model has more examples to learn from. — **Sai:** Nhân bản dữ liệu không thêm thông tin mới, làm trầm trọng thêm vấn đề duplicate và bias.

- **D.** Deploy the model to all regions immediately so that the company can collect more feedback from production. — **Sai:** Triển khai rộng một model đã biết là kém sẽ gây thiệt hại kinh doanh và làm mất niềm tin của người dùng vào AI.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) – Data quality, data governance, data silos

---

## Câu 5 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A bank wants to train a model on 10 years of historical loan approval decisions so that the model can recommend whether to approve new loan applications. The business strategist is reviewing the proposal before funding is approved.

Which concern should the strategist raise FIRST?

### Các lựa chọn (Choices)
- [ ] **A.** Historical data cannot be used to train ML models. Only real-time data can be used.
- [ ] **B.** Ten years of data is too much. Models perform best with the smallest possible dataset.
- [x] **C.** The model will learn the patterns in past decisions, including any historical bias or outdated lending policies. The data must be reviewed for representativeness, relevance, and fairness before training.
- [ ] **D.** Models that are trained on historical data never need to be retrained because historical data does not change.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** The model will learn the patterns in past decisions, including any historical bias or outdated lending policies. The data must be reviewed for representativeness, relevance, and fairness before training.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Supervised ML học **mapping từ dữ liệu lịch sử**: nếu quyết định cho vay trong quá khứ chứa **bias** (ví dụ phân biệt theo khu vực, giới tính) hoặc dựa trên chính sách tín dụng đã cũ, model sẽ **tái tạo và khuếch đại** các pattern đó. Vì vậy trước khi train cần đánh giá dữ liệu về **representativeness, relevance (còn phù hợp điều kiện hiện tại?), fairness** — có thể đo bias trước training bằng **Amazon SageMaker Clarify** (pre-training bias metrics). Đây cũng là use case **high-risk** cần governance chặt.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Historical data cannot be used to train ML models. Only real-time data can be used. — **Sai:** Hầu hết model ML được train bằng **historical data**; real-time data dùng cho inference hoặc cập nhật.

- **B.** Ten years of data is too much. Models perform best with the smallest possible dataset. — **Sai:** Không có quy tắc "càng ít càng tốt"; vấn đề là **chất lượng và mức độ phù hợp** của dữ liệu, không phải số năm.

- **D.** Models that are trained on historical data never need to be retrained because historical data does not change. — **Sai:** Thế giới thay đổi (chính sách, kinh tế, hành vi khách hàng) → **model drift**; model cần được monitor và retrain định kỳ.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps

---

## Câu 6 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A multinational company wants to demonstrate to regulators and enterprise customers that it has an auditable management system for the responsible development and use of AI. The company wants a standard against which an accredited third party can certify the organization.

Which standard should the company adopt?

### Các lựa chọn (Choices)
- [ ] **A.** ISO/IEC 23053
- [x] **B.** ISO/IEC 42001
- [ ] **C.** ISO/IEC 27001
- [ ] **D.** ISO 9001

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** ISO/IEC 42001

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**ISO/IEC 42001:2023** là tiêu chuẩn quốc tế đầu tiên về **AI Management System (AIMS)** — quy định yêu cầu để thiết lập, vận hành, duy trì và cải tiến liên tục hệ thống quản lý AI có trách nhiệm (policy, risk assessment, AI impact assessment, kiểm soát vòng đời). Đây là tiêu chuẩn **certifiable** bởi bên thứ ba. AWS cũng đã đạt chứng nhận ISO/IEC 42001 cho một số dịch vụ AI (ví dụ Amazon Bedrock) — thông tin có trong AWS Artifact.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** ISO/IEC 23053 — **Sai:** **ISO/IEC 23053** là **framework mô tả các thành phần và chức năng của hệ thống AI dùng ML** (thuật ngữ, kiến trúc khái niệm) — không phải management system để chứng nhận tổ chức.

- **C.** ISO/IEC 27001 — **Sai:** **ISO/IEC 27001** là Information Security Management System (ISMS) — quan trọng nhưng không bao quát các yêu cầu riêng của AI (fairness, transparency, AI impact).

- **D.** ISO 9001 — **Sai:** **ISO 9001** là Quality Management System chung, không đặc thù cho AI.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 7 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
AI teams in a global manufacturing company are located in several countries. The teams use inconsistent terms when they describe the components of their ML-based systems, such as the model, the training data, the data pipeline, and the evaluation process. Leadership wants a common international reference that describes the components and functions of AI systems that use machine learning, so that all teams share a unified vocabulary.

Which reference is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** ISO/IEC 42001
- [ ] **B.** The AWS Well-Architected Framework Cost Optimization pillar
- [ ] **C.** The AWS Pricing Calculator
- [x] **D.** ISO/IEC 23053

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** ISO/IEC 23053

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**ISO/IEC 23053:2022 – Framework for Artificial Intelligence (AI) Systems Using Machine Learning (ML)** mô tả các **thành phần và chức năng** của một hệ thống AI dựa trên ML trong hệ sinh thái AI (data, model, training, evaluation, deployment…). Nó cùng với **ISO/IEC 22989** (AI concepts and terminology) tạo nên **unified AI vocabulary** giúp các nhóm đa quốc gia, nhà cung cấp và regulator "nói cùng một ngôn ngữ".

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** ISO/IEC 42001 — **Sai:** **ISO/IEC 42001** là tiêu chuẩn về **management system** (quy trình quản trị tổ chức), không phải tài liệu mô tả thành phần kỹ thuật của hệ thống ML.

- **B.** The AWS Well-Architected Framework Cost Optimization pillar — **Sai:** Cost Optimization pillar hướng dẫn tối ưu chi phí, không định nghĩa thuật ngữ AI/ML.

- **C.** The AWS Pricing Calculator — **Sai:** AWS Pricing Calculator là công cụ ước tính chi phí, không liên quan đến thuật ngữ AI.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 8 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
An accounts payable department receives invoices from a single internal procurement system. Every invoice uses the same fixed format. The approval policy is explicit: invoices under USD 10,000 are approved automatically if they match a purchase order, and invoices of USD 10,000 or more require manager approval. The department wants to automate this process with full auditability.

Which approach is MOST appropriate?

### Các lựa chọn (Choices)
- [x] **A.** Use rule-based automation, because the inputs are consistent and the decision logic is explicit and deterministic.
- [ ] **B.** Train a custom ML model on historical approvals so that the model can learn the approval thresholds.
- [ ] **C.** Use a GenAI foundation model to read each invoice and decide whether to approve it.
- [ ] **D.** Build an autonomous AI agent that negotiates payment terms with suppliers.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Use rule-based automation, because the inputs are consistent and the decision logic is explicit and deterministic.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Chọn **rule-based automation** khi: input **có cấu trúc và nhất quán**, logic **rõ ràng, xác định (deterministic)**, yêu cầu **kết quả chính xác 100% và dễ audit**. Ở đây ngưỡng phê duyệt đã được định nghĩa tường minh → viết rule đơn giản, rẻ, minh bạch hơn AI. AI phù hợp khi pattern phức tạp, dữ liệu unstructured/biến đổi, hoặc rule quá nhiều để bảo trì.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Train a custom ML model on historical approvals so that the model can learn the approval thresholds. — **Sai:** Dùng ML để "học lại" một rule đã biết là lãng phí, thêm rủi ro sai số xác suất và khó giải thích với auditor.

- **C.** Use a GenAI foundation model to read each invoice and decide whether to approve it. — **Sai:** GenAI là xác suất (non-deterministic), có thể hallucinate; không cần thiết cho invoice định dạng cố định với logic rõ ràng, lại tốn chi phí inference.

- **D.** Build an autonomous AI agent that negotiates payment terms with suppliers. — **Sai:** Không giải quyết yêu cầu (tự động phê duyệt theo ngưỡng) và tạo thêm rủi ro không cần thiết.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 9 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A company routes customer emails to 30 support categories by using keyword rules. Customers write in free-form text in several languages. The rules now misroute about 35% of emails, and maintaining the rules requires increasing effort each month. The company must continue to accept customer emails.

Which approach should the business strategist recommend?

### Các lựa chọn (Choices)
- [ ] **A.** Add more keyword rules each time a misrouted email is found.
- [ ] **B.** Permanently hire more staff to manually read and route every email.
- [x] **C.** Adopt an AI-based natural language processing (NLP) classification solution, because the inputs are unstructured and the patterns are too variable to capture in explicit rules.
- [ ] **D.** Stop accepting emails and require all customers to use a fixed web form.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Adopt an AI-based natural language processing (NLP) classification solution, because the inputs are unstructured and the patterns are too variable to capture in explicit rules.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Dấu hiệu rule-based đã đến giới hạn: input **unstructured** (văn bản tự do, đa ngôn ngữ), pattern **biến đổi**, tỷ lệ lỗi cao và **chi phí bảo trì rule tăng dần**. Đây là thời điểm phù hợp chuyển sang **AI/NLP classification** (ML hoặc LLM qua Amazon Bedrock) có khả năng hiểu ngữ nghĩa và đa ngôn ngữ, đo lường bằng KPI như routing accuracy và thời gian xử lý.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Add more keyword rules each time a misrouted email is found. — **Sai:** Thêm rule chỉ làm tăng độ phức tạp và chi phí bảo trì; không giải quyết bản chất ngôn ngữ tự do.

- **B.** Permanently hire more staff to manually read and route every email. — **Sai:** Không scale, chi phí tăng tuyến tính và không cải thiện năng lực tổ chức.

- **D.** Stop accepting emails and require all customers to use a fixed web form. — **Sai:** Vi phạm ràng buộc đề bài (phải tiếp tục nhận email) và làm giảm trải nghiệm khách hàng.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) – Tổng quan các dịch vụ AI/ML của AWS

---

## Câu 10 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A travel company wants a solution that can handle a customer request such as "My flight was cancelled. Rebook me on the next available flight and let my hotel know I will arrive a day late." The solution must determine the steps, check flight availability, call the booking system, contact the hotel system, and ask the customer for confirmation before it makes changes.

Which type of AI solution meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** A rule-based chatbot that follows a fixed decision tree
- [x] **B.** An AI agent that can reason about a goal, break the goal into steps, and use tools and APIs to take actions, with human confirmation for sensitive actions
- [ ] **C.** A traditional ML classification model that predicts which flights are likely to be cancelled
- [ ] **D.** A Retrieval Augmented Generation (RAG) assistant that answers questions only from travel policy documents

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** An AI agent that can reason about a goal, break the goal into steps, and use tools and APIs to take actions, with human confirmation for sensitive actions

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AI agent** khác các giải pháp AI khác ở các năng lực cốt lõi: **autonomy** (tự lập kế hoạch nhiều bước để đạt mục tiêu), **tool use** (gọi API/hệ thống bên ngoài để **hành động**), **memory/context**, và khả năng **orchestration / agent-to-agent communication**. Trên AWS, có thể xây dựng bằng **Amazon Bedrock Agents** hoặc **Amazon Bedrock AgentCore** (Runtime, Gateway, Memory, Identity, Observability…). Với hành động nhạy cảm (đổi vé, thanh toán) nên có bước **human confirmation**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** A rule-based chatbot that follows a fixed decision tree — **Sai:** Decision tree cố định không xử lý được yêu cầu ngôn ngữ tự nhiên linh hoạt và không tự lập kế hoạch.

- **C.** A traditional ML classification model that predicts which flights are likely to be cancelled — **Sai:** Model phân loại chỉ **dự đoán**, không thực hiện hành động đặt lại vé hay liên hệ khách sạn.

- **D.** A Retrieval Augmented Generation (RAG) assistant that answers questions only from travel policy documents — **Sai:** RAG assistant chỉ **trả lời câu hỏi** dựa trên tài liệu; không gọi API để thực hiện tác vụ nhiều bước.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 11 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A company plans to deploy several specialized AI agents: a billing agent, a technical support agent, and a returns agent. Customers must interact through a single entry point, and some requests involve more than one area (for example, a refund for a defective device).

Which orchestration strategy is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Combine all policies for every area into a single very long prompt for one model, regardless of the model context window.
- [ ] **B.** Send every customer message to all agents at the same time and return every response to the customer.
- [ ] **C.** Replace the agents with a static FAQ page that lists answers for each area.
- [x] **D.** Use a supervisor (orchestrator) agent that interprets each request, delegates tasks to the appropriate specialized agents, and consolidates their results into one response.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Use a supervisor (orchestrator) agent that interprets each request, delegates tasks to the appropriate specialized agents, and consolidates their results into one response.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Mô hình **multi-agent collaboration** với **supervisor agent** (orchestrator) là chiến lược phổ biến: supervisor hiểu ý định, **chia việc** cho các agent chuyên biệt, rồi **tổng hợp** kết quả. Lợi ích: mỗi agent tập trung một domain (dễ kiểm soát, đánh giá), mở rộng thêm agent mới dễ dàng, xử lý được yêu cầu liên lĩnh vực. Amazon Bedrock hỗ trợ **multi-agent collaboration**; AgentCore hỗ trợ các framework và giao thức như **A2A (Agent-to-Agent)** và **MCP** cho tool access.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Combine all policies for every area into a single very long prompt for one model, regardless of the model context window. — **Sai:** Prompt khổng lồ dễ vượt **context window**, tăng chi phí token, giảm chất lượng (thông tin quan trọng bị "lạc"), khó bảo trì.

- **B.** Send every customer message to all agents at the same time and return every response to the customer. — **Sai:** Gửi cho tất cả agent gây trả lời trùng lặp, mâu thuẫn và lãng phí chi phí inference.

- **C.** Replace the agents with a static FAQ page that lists answers for each area. — **Sai:** FAQ tĩnh không xử lý được yêu cầu hành động hay tình huống liên lĩnh vực.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore

---

## Câu 12 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A payment company deployed a fraud detection model 18 months ago. Since then, fraudsters have changed their tactics, and the fraud detection rate has gradually declined. No one noticed the decline until quarterly losses increased.

Which TWO actions should the business leader require to prevent this situation in the future? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Freeze the current model permanently so that results remain consistent for auditors.
- [x] **B.** Establish ongoing monitoring of model performance and input data distributions, with thresholds that trigger a review.
- [ ] **C.** Remove model performance KPIs from executive dashboards to avoid alarming stakeholders.
- [ ] **D.** Assume that the model will self-correct, because all ML models automatically learn from every prediction they make in production.
- [x] **E.** Define an update process to retrain or replace the model with fresh, representative data when drift is detected.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, E**
> - **B.** Establish ongoing monitoring of model performance and input data distributions, with thresholds that trigger a review.
> - **E.** Define an update process to retrain or replace the model with fresh, representative data when drift is detected.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
AI khác phần mềm truyền thống: hiệu năng **suy giảm theo thời gian** do **model drift** — gồm **data drift** (phân phối input thay đổi) và **concept drift** (quan hệ giữa input và kết quả thay đổi, ví dụ chiến thuật gian lận mới). Cần:
- **Monitoring liên tục** (model quality, data quality, ngưỡng cảnh báo) — ví dụ **Amazon SageMaker Model Monitor**.
- **Quy trình cập nhật/retrain** với dữ liệu mới, có owner và tiêu chí kích hoạt rõ ràng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Freeze the current model permanently so that results remain consistent for auditors. — **Sai:** Đóng băng model đồng nghĩa chấp nhận hiệu năng suy giảm; auditor cần **quy trình kiểm soát thay đổi có tài liệu**, không phải model bất biến.

- **C.** Remove model performance KPIs from executive dashboards to avoid alarming stakeholders. — **Sai:** Che giấu KPI làm mất khả năng phát hiện sớm — trái với nguyên tắc minh bạch và governance.

- **D.** Assume that the model will self-correct, because all ML models automatically learn from every prediction they make in production. — **Sai:** Phần lớn model trong production **không tự học** từ prediction; chúng cố định cho đến khi được retrain có chủ đích.

#### 3. Tài liệu liên quan
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 13 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
An internal survey shows that many employees use unapproved public GenAI chatbots for daily work, and some employees paste customer data into these tools. The CISO wants to reduce this shadow AI risk without stopping productivity gains.

Which approach should the company take FIRST?

### Các lựa chọn (Choices)
- [ ] **A.** Block all AI tools across the company indefinitely until a full enterprise AI platform is built.
- [ ] **B.** Allow employees to use any AI tool, provided that they promise to be careful with sensitive data.
- [x] **C.** Publish a transparent classification of AI tools (approved, blocked, under evaluation) with an intake process for new tool requests, and provide approved enterprise tools that protect company data.
- [ ] **D.** Let each department decide independently which AI tools to use, without central visibility.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Publish a transparent classification of AI tools (approved, blocked, under evaluation) with an intake process for new tool requests, and provide approved enterprise tools that protect company data.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Shadow AI** xuất hiện khi nhân viên có nhu cầu thật nhưng không có công cụ được phê duyệt. Cách giảm thiểu hiệu quả: (1) **phân loại minh bạch** các công cụ AI — *approved / blocked / under evaluation*; (2) **intake process** để đánh giá yêu cầu công cụ mới; (3) cung cấp **lựa chọn thay thế được phê duyệt** có cam kết bảo vệ dữ liệu (ví dụ AWS Quick, ứng dụng xây trên Amazon Bedrock — Bedrock không dùng prompt/output của khách hàng để train base model); kèm đào tạo về data handling.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Block all AI tools across the company indefinitely until a full enterprise AI platform is built. — **Sai:** Cấm tuyệt đối thường đẩy việc dùng AI "xuống ngầm" (shadow AI tăng) và làm mất lợi ích năng suất.

- **B.** Allow employees to use any AI tool, provided that they promise to be careful with sensitive data. — **Sai:** Không có kiểm soát → rủi ro rò rỉ dữ liệu khách hàng và vi phạm quy định vẫn còn nguyên.

- **D.** Let each department decide independently which AI tools to use, without central visibility. — **Sai:** Phân mảnh, không có visibility tập trung — chính là nguyên nhân gốc của shadow AI.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 14 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A marketing team uses a GenAI model to write product descriptions. The outputs are inconsistent in length and tone, and they often sound generic. The team currently uses the prompt "Write a product description for this product."

Which change to the prompt will MOST likely produce consistent, on-brand descriptions?

### Các lựa chọn (Choices)
- [ ] **A.** Shorten the prompt to "Product description:" so that the model has more freedom.
- [ ] **B.** Submit the same prompt many times and manually select the best output each time.
- [ ] **C.** Increase the model temperature so that the outputs become more creative.
- [x] **D.** Specify a role, the product details and target audience, the required length and format, the brand tone, and include two or three examples of approved descriptions.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Specify a role, the product details and target audience, the required length and format, the brand tone, and include two or three examples of approved descriptions.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Nguyên tắc **prompt engineering** cơ bản: **rõ ràng và cụ thể**. Một prompt tốt gồm: **role/persona**, **context** (thông tin sản phẩm, đối tượng khách hàng), **instruction** rõ ràng, **ràng buộc output** (độ dài, format, tone), và **few-shot examples** (ví dụ mẫu đã được duyệt). Few-shot prompting đặc biệt hiệu quả để model bắt chước giọng văn thương hiệu mà **không cần fine-tuning**. Có thể lưu prompt chuẩn trong **Amazon Bedrock Prompt Management** để tái sử dụng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Shorten the prompt to "Product description:" so that the model has more freedom. — **Sai:** Prompt ngắn hơn, mơ hồ hơn → output càng khó kiểm soát.

- **B.** Submit the same prompt many times and manually select the best output each time. — **Sai:** Tốn công, không bền vững và không giải quyết nguyên nhân gốc (prompt thiếu context).

- **C.** Increase the model temperature so that the outputs become more creative. — **Sai:** **Temperature** cao tăng tính ngẫu nhiên → output **kém nhất quán** hơn; cần nhất quán thì nên giảm temperature.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 15 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
A legal team pastes entire 400-page contracts into a GenAI assistant and asks for a full clause-by-clause summary. Users report two problems: the assistant ignores clauses from the beginning of long contracts, and summaries often stop in the middle of a sentence.

Which TWO explanations are the MOST likely causes? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** The model is retrained on each contract, which erases its memory of earlier content.
- [ ] **B.** The temperature setting is too low, which causes the model to skip sections.
- [x] **C.** The input exceeds the model context window, so parts of the document are truncated or not considered.
- [x] **D.** The response reaches the maximum output token limit, so the summary is cut off.
- [ ] **E.** One token always equals one page, so the model can read only one page at a time.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, D**
> - **C.** The input exceeds the model context window, so parts of the document are truncated or not considered.
> - **D.** The response reaches the maximum output token limit, so the summary is cut off.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Context window**: tổng số **token** (input + lịch sử hội thoại, và tùy model cả output) mà model xử lý trong một lần. Tài liệu vượt quá context window sẽ bị **truncate** hoặc phần đầu/giữa bị "bỏ qua" → mất clause.
- **Max output tokens**: giới hạn độ dài output → câu trả lời bị **cắt giữa chừng**.
Giải pháp cấp business: chia tài liệu (chunking) và tóm tắt theo phần, dùng **RAG**, chọn model có context window lớn hơn (cân nhắc chi phí token), hoặc yêu cầu output theo từng phần.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** The model is retrained on each contract, which erases its memory of earlier content. — **Sai:** Inference **không retrain** model; model không "học" từ từng tài liệu người dùng dán vào.

- **B.** The temperature setting is too low, which causes the model to skip sections. — **Sai:** Temperature ảnh hưởng **độ ngẫu nhiên** của output, không làm model bỏ qua phần đầu tài liệu.

- **E.** One token always equals one page, so the model can read only one page at a time. — **Sai:** Token là đơn vị nhỏ (khoảng một phần của một từ); một trang chứa hàng trăm token. Giới hạn là tổng số token, không phải "một trang".

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) – RAG, vector stores, data cho GenAI

---

## Câu 16 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – AI Fundamentals and Literacy*

### Đề bài (Question)
An HR department wants a GenAI assistant that answers employee questions about benefits. Benefits policies change every quarter, and every answer must cite the source policy document so that employees can verify it.

Which approach is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Fine-tune a foundation model every quarter by using the latest policy documents.
- [x] **B.** Use Retrieval Augmented Generation (RAG) to retrieve the current policy documents at query time and ground each response with source citations, for example by using Amazon Bedrock Knowledge Bases.
- [ ] **C.** Train a new foundation model from scratch on all HR data.
- [ ] **D.** Rely on the pretraining knowledge of a general-purpose foundation model.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Use Retrieval Augmented Generation (RAG) to retrieve the current policy documents at query time and ground each response with source citations, for example by using Amazon Bedrock Knowledge Bases.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**RAG** phù hợp khi: kiến thức là **dữ liệu riêng của doanh nghiệp**, **thay đổi thường xuyên**, và cần **trích dẫn nguồn (citations)**. RAG truy xuất tài liệu liên quan tại thời điểm hỏi và đưa vào prompt → cập nhật kiến thức chỉ bằng cách cập nhật tài liệu, không cần train lại model. **Amazon Bedrock Knowledge Bases** là RAG fully managed, trả về citations.
So sánh nhanh: **Prompt engineering** (rẻ nhất, thử trước) → **RAG** (kiến thức động, có nguồn) → **Fine-tuning** (thay đổi hành vi/phong cách/định dạng chuyên biệt, cần labeled data, tốn chi phí) → **Pre-training from scratch** (cực kỳ tốn kém).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Fine-tune a foundation model every quarter by using the latest policy documents. — **Sai:** Fine-tuning hàng quý tốn kém, chậm, **không cung cấp citation** và kiến thức vẫn lỗi thời giữa các lần train.

- **C.** Train a new foundation model from scratch on all HR data. — **Sai:** Train foundation model từ đầu cần dữ liệu và chi phí khổng lồ — hoàn toàn không tương xứng với bài toán.

- **D.** Rely on the pretraining knowledge of a general-purpose foundation model. — **Sai:** Base model không biết chính sách nội bộ và có kiến thức bị giới hạn bởi thời điểm train → hallucination.

#### 3. Tài liệu liên quan
- [GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) – RAG, vector stores, data cho GenAI
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore

---

## Câu 17 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A contact center's primary business objective for the year is to reduce average handle time (AHT) without lowering customer satisfaction (CSAT). Analysis shows that agents spend a large part of each call searching for knowledge articles and spend several minutes after each call writing a summary.

Which AI use case BEST maps AI capabilities to this business outcome?

### Các lựa chọn (Choices)
- [x] **A.** A GenAI agent-assist solution that surfaces relevant knowledge articles during calls and automatically drafts post-call summaries, measured by AHT and CSAT
- [ ] **B.** A computer vision solution that monitors office occupancy to optimize seating
- [ ] **C.** An immediate replacement of all human agents with a fully autonomous voice bot
- [ ] **D.** A demand forecasting model for office supply purchases

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** A GenAI agent-assist solution that surfaces relevant knowledge articles during calls and automatically drafts post-call summaries, measured by AHT and CSAT

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Use case có tác động cao phải **gắn trực tiếp với mục tiêu kinh doanh** và **pain point cụ thể**. Ở đây hai nguồn lãng phí thời gian (tìm kiến thức, viết tóm tắt) map đúng vào năng lực GenAI: **retrieval/Q&A trên knowledge base** và **summarization**. KPI đo lường rõ: AHT (giảm) và CSAT (giữ/tăng). Customer operations là một trong những business function có giá trị GenAI cao nhất.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** A computer vision solution that monitors office occupancy to optimize seating — **Sai:** Không liên quan đến AHT hay CSAT.

- **C.** An immediate replacement of all human agents with a fully autonomous voice bot — **Sai:** Rủi ro cao, có thể làm **giảm CSAT** với các cuộc gọi phức tạp; trái với ràng buộc "không giảm CSAT" và bỏ qua cách tiếp cận lặp (iterative).

- **D.** A demand forecasting model for office supply purchases — **Sai:** Không giải quyết pain point của contact center.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 18 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A mid-sized company with no in-house ML team wants an AI assistant that helps employees find answers in company documents (HR policies, IT guides, and internal wikis). The company needs the assistant within 6 weeks. The use case is common across many industries and is not a source of competitive differentiation.

Which approach should the business strategist recommend?

### Các lựa chọn (Choices)
- [ ] **A.** Build a custom foundation model from scratch by using the company documents.
- [ ] **B.** Hire an ML team and build a custom solution on Amazon SageMaker AI over the next 12 months.
- [x] **C.** Buy or adopt a managed or SaaS solution (for example, AWS Quick or a vetted offering from AWS Marketplace), because the use case is common, the timeline is short, and there is no in-house ML expertise.
- [ ] **D.** Postpone the initiative until the company can build its own GPU data center.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Buy or adopt a managed or SaaS solution (for example, AWS Quick or a vetted offering from AWS Marketplace), because the use case is common, the timeline is short, and there is no in-house ML expertise.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khung **build-buy-partner**:

| Lựa chọn | Khi nào |
|---|---|
| **Buy** (SaaS/managed) | Use case phổ biến, không tạo khác biệt, cần nhanh, thiếu chuyên môn |
| **Partner** | Cần chuyên môn/tốc độ mà nội bộ chưa có, chia sẻ rủi ro |
| **Build** | Năng lực cốt lõi tạo khác biệt cạnh tranh, có dữ liệu độc quyền và đội ngũ |

**AWS Quick** (trước đây là Amazon Quick Suite / Amazon Quick — đổi tên thành AWS Quick ngày 09/11/2026) cung cấp AI assistant kết nối dữ liệu doanh nghiệp theo mô hình **seat-based**; **AWS Marketplace** cho phép đánh giá và mua giải pháp AI bên thứ ba với billing hợp nhất qua hóa đơn AWS.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Build a custom foundation model from scratch by using the company documents. — **Sai:** Tốn kém và mất thời gian khổng lồ, hoàn toàn không cần cho use case phổ biến.

- **B.** Hire an ML team and build a custom solution on Amazon SageMaker AI over the next 12 months. — **Sai:** Không đáp ứng timeline 6 tuần, chi phí cao cho một năng lực không tạo khác biệt.

- **D.** Postpone the initiative until the company can build its own GPU data center. — **Sai:** Đầu tư hạ tầng không cần thiết; dịch vụ managed loại bỏ nhu cầu mua GPU trước.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility

---

## Câu 19 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
In a consumer banking market, most competitors already use AI at scale for personalized offers and fraud prevention. A regional bank has done little AI work and is losing market share to these competitors.

Which AI investment posture is MOST appropriate for the bank?

### Các lựa chọn (Choices)
- [ ] **A.** Wait until AI technology fully matures and competitors publish their results before investing.
- [ ] **B.** Fund one exploratory hackathon this year and revisit AI investment next year.
- [ ] **C.** Invest most of the budget in building a proprietary foundation model from scratch.
- [x] **D.** Increase investment to reach competitive parity quickly on proven use cases (often by buying or partnering), while selectively building capabilities that can differentiate the bank.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Increase investment to reach competitive parity quickly on proven use cases (often by buying or partnering), while selectively building capabilities that can differentiate the bank.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Mức đầu tư AI nên dựa trên **độ trưởng thành của ngành** và **động lực cạnh tranh**:
- Ngành mà AI đã là **"table stakes"** (đối thủ đã triển khai rộng) → doanh nghiệp tụt hậu cần **tăng tốc** để đạt **parity**, ưu tiên use case đã được chứng minh, dùng **buy/partner** để rút ngắn thời gian.
- Ngành còn **sơ khai** → đầu tư thăm dò có kiểm soát (portfolio pilot, funding theo stage-gate).
Đồng thời chọn lọc một số lĩnh vực để **build** tạo khác biệt dựa trên dữ liệu riêng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Wait until AI technology fully matures and competitors publish their results before investing. — **Sai:** Trong thị trường đã áp dụng AI rộng rãi, chờ đợi làm khoảng cách cạnh tranh ngày càng lớn.

- **B.** Fund one exploratory hackathon this year and revisit AI investment next year. — **Sai:** Mức đầu tư quá nhỏ so với áp lực cạnh tranh hiện tại.

- **C.** Invest most of the budget in building a proprietary foundation model from scratch. — **Sai:** Xây foundation model từ đầu cực tốn kém, chậm và không cần thiết khi có thể dùng FM sẵn có (ví dụ qua Amazon Bedrock).

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 20 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A healthcare company is comparing proposals from three vendors for an AI solution that will process patient correspondence. The company operates under strict data protection regulations.

Which TWO factors should carry the MOST weight in the evaluation? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** The vendor data handling commitments, including whether customer data is used to train vendor models, where data is stored and processed, and which compliance attestations the vendor holds
- [ ] **B.** Whether the vendor marketing materials promise 100% accuracy
- [x] **C.** The total cost of ownership over several years, including integration, change management, ongoing usage-based costs, and support, not only the initial license price
- [ ] **D.** Whether the vendor offers the lowest initial license price
- [ ] **E.** Whether the vendor demonstration uses the largest available model, regardless of fit for the use case

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, C**
> - **A.** The vendor data handling commitments, including whether customer data is used to train vendor models, where data is stored and processed, and which compliance attestations the vendor holds
> - **C.** The total cost of ownership over several years, including integration, change management, ongoing usage-based costs, and support, not only the initial license price

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khi đánh giá **vendor proposals** cho AI trong ngành được quản lý:
1. **Data handling & compliance**: dữ liệu có bị dùng để train model của vendor không, **data residency**, mã hóa, chứng chỉ/attestation (ISO 27001, ISO/IEC 42001, HIPAA eligibility…). Ví dụ, Amazon Bedrock cam kết không dùng prompt/completion của khách hàng để train base model và không chia sẻ chúng với model provider.
2. **Total cost of ownership (TCO)**: bao gồm chi phí tích hợp, vận hành, **usage-based cost** tăng theo adoption, đào tạo và change management — không chỉ giá license ban đầu.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Whether the vendor marketing materials promise 100% accuracy — **Sai:** Không AI nào chính xác 100%; lời hứa như vậy là **red flag** chứ không phải tiêu chí chấm điểm tích cực.

- **D.** Whether the vendor offers the lowest initial license price — **Sai:** Giá ban đầu thấp nhất có thể che giấu chi phí usage, tích hợp, và rủi ro compliance.

- **E.** Whether the vendor demonstration uses the largest available model, regardless of fit for the use case — **Sai:** Model lớn nhất không đồng nghĩa phù hợp nhất; cần cân bằng chất lượng, latency và chi phí cho use case cụ thể.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore

---

## Câu 21 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company has scored four proposed AI initiatives:

| Initiative | Business value | Feasibility | Notes |
|---|---|---|---|
| 1 | High | Low | Required data does not exist yet |
| 2 | Medium-high | High | Clean data available, committed executive sponsor, low regulatory risk |
| 3 | Low | High | Nice-to-have internal tool |
| 4 | High | Low | Unclear data ownership and high regulatory risk |

The company wants to start with one initiative that demonstrates value quickly and builds momentum for the AI program.

Which initiative should the company prioritize FIRST?

### Các lựa chọn (Choices)
- [ ] **A.** Initiative 1
- [x] **B.** Initiative 2
- [ ] **C.** Initiative 3
- [ ] **D.** Initiative 4

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Initiative 2

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Ưu tiên AI initiatives theo **business value × feasibility** (kèm **strategic alignment, data readiness, risk, sustainability**). Initiative 2 nằm ở góc "**quick win**": giá trị khá cao, khả thi cao (dữ liệu sạch sẵn có, có executive sponsor, rủi ro thấp) → chứng minh giá trị nhanh, tạo **momentum** và niềm tin để tài trợ các initiative giá trị cao nhưng phức tạp hơn sau đó.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Initiative 1 — **Sai:** Giá trị cao nhưng **thiếu dữ liệu** → không thể thành công nhanh; cần đầu tư data foundation trước.

- **C.** Initiative 3 — **Sai:** Khả thi nhưng giá trị thấp → không tạo được câu chuyện thành công đủ thuyết phục.

- **D.** Initiative 4 — **Sai:** Rủi ro pháp lý cao và ownership dữ liệu chưa rõ → không phù hợp làm initiative đầu tiên.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 22 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
After 6 months, a GenAI pilot shows the following results compared with the success criteria that were defined at the start: user adoption is 8% (target: 50%), the target KPI has not improved, data quality issues persist, and costs exceed the budget by 40%. The executive sponsor still wants to scale the pilot to all business units.

What should the business strategist recommend?

### Các lựa chọn (Choices)
- [x] **A.** Pause the initiative, perform a root-cause analysis against the predefined success criteria, and terminate the initiative if the issues cannot be resolved, reallocating the budget to higher-value initiatives.
- [ ] **B.** Scale the pilot to all business units immediately, because a larger user base will fix the adoption problem.
- [ ] **C.** Continue the pilot indefinitely without changes, because AI value always takes years to appear.
- [ ] **D.** Lower the success criteria so that the pilot appears successful, and then scale it.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Pause the initiative, perform a root-cause analysis against the predefined success criteria, and terminate the initiative if the issues cannot be resolved, reallocating the budget to higher-value initiatives.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Quyết định **scale / pause / terminate** phải dựa trên **tiêu chí thành công đã định trước** (stage-gate). Mọi chỉ số đều không đạt và có vấn đề nền tảng (data quality) → **pause** để phân tích nguyên nhân gốc (sai use case? UX kém? thiếu đào tạo? dữ liệu?). Nếu không khắc phục được → **terminate** và **tái phân bổ ngân sách** (portfolio management). "Fail fast" có kỷ luật là dấu hiệu của chương trình AI trưởng thành.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Scale the pilot to all business units immediately, because a larger user base will fix the adoption problem. — **Sai:** Scale một giải pháp chưa chứng minh giá trị sẽ nhân rộng chi phí và thất bại.

- **C.** Continue the pilot indefinitely without changes, because AI value always takes years to appear. — **Sai:** Tiếp tục vô thời hạn mà không thay đổi là lãng phí; cần quyết định dựa trên dữ liệu.

- **D.** Lower the success criteria so that the pilot appears successful, and then scale it. — **Sai:** Thay đổi tiêu chí để "đẹp số" phá hỏng tính minh bạch và niềm tin vào chương trình AI.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 23 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company is reviewing several proposed AI projects.

For which business problem is AI the LEAST appropriate solution?

### Các lựa chọn (Choices)
- [ ] **A.** Detecting anomalous patterns in millions of card transactions each day
- [ ] **B.** Summarizing thousands of free-text customer product reviews each week
- [x] **C.** Calculating payroll tax withholding exactly as defined by published tax tables, where every result must be exact and fully auditable
- [ ] **D.** Recommending products to online shoppers based on browsing and purchase behavior

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Calculating payroll tax withholding exactly as defined by published tax tables, where every result must be exact and fully auditable

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
AI **không phải** lựa chọn phù hợp khi: logic **đã biết và xác định** (deterministic), yêu cầu **chính xác tuyệt đối và audit được từng bước**, dữ liệu đơn giản/có cấu trúc, hoặc rule-based/phần mềm truyền thống giải quyết rẻ và tốt hơn. Tính thuế theo bảng thuế công bố là phép tính xác định — dùng AI (vốn mang tính xác suất) chỉ thêm rủi ro sai sót, chi phí và khó giải thích.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Detecting anomalous patterns in millions of card transactions each day — **Sai:** Phát hiện bất thường trên khối lượng lớn với pattern thay đổi liên tục là use case kinh điển của ML.

- **B.** Summarizing thousands of free-text customer product reviews each week — **Sai:** Tóm tắt văn bản tự do số lượng lớn là thế mạnh của GenAI.

- **D.** Recommending products to online shoppers based on browsing and purchase behavior — **Sai:** Recommendation engine dựa trên hành vi là use case AI phổ biến, tạo giá trị doanh thu rõ ràng.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 24 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company plans to move a customer-facing GenAI application from one foundation model provider to a different foundation model available in Amazon Bedrock. The application handles 50,000 conversations each day, and business continuity is critical.

Which approach BEST addresses the key considerations for this transition?

### Các lựa chọn (Choices)
- [ ] **A.** Assume that existing prompts will behave identically with the new model and switch all traffic in a single cutover.
- [ ] **B.** Compare only the per-token prices of the two models and choose the cheaper model.
- [ ] **C.** Decommission the existing application first, and then start testing the new model in production.
- [x] **D.** Evaluate both models in parallel against a representative evaluation dataset for quality, latency, and cost (for example, by using Amazon Bedrock model evaluation), adapt prompts as needed, and use a phased cutover with a rollback plan.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Evaluate both models in parallel against a representative evaluation dataset for quality, latency, and cost (for example, by using Amazon Bedrock model evaluation), adapt prompts as needed, and use a phased cutover with a rollback plan.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Chuyển đổi giữa các AI platform/model cần cân nhắc: **business continuity**, **cost implications**, **data readiness**, **performance impact**. Mỗi model phản hồi prompt khác nhau → cần **evaluation dataset** đại diện, đánh giá song song (chất lượng, latency, chi phí) — **Amazon Bedrock Evaluations** hỗ trợ automatic evaluation, LLM-as-a-judge và human evaluation. Sau đó điều chỉnh prompt, chuyển traffic **theo giai đoạn** (phased) với **rollback plan**. Bedrock cung cấp nhiều model qua một API thống nhất, giúp giảm chi phí chuyển đổi.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Assume that existing prompts will behave identically with the new model and switch all traffic in a single cutover. — **Sai:** Prompt không "portable" hoàn toàn giữa các model; big-bang cutover rủi ro cao cho 50,000 hội thoại/ngày.

- **B.** Compare only the per-token prices of the two models and choose the cheaper model. — **Sai:** Giá token chỉ là một yếu tố; model rẻ hơn có thể cần prompt dài hơn hoặc chất lượng thấp hơn, làm tăng tổng chi phí hoặc giảm CSAT.

- **C.** Decommission the existing application first, and then start testing the new model in production. — **Sai:** Tắt hệ thống cũ trước khi kiểm thử phá vỡ business continuity.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 25 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company is defining KPIs for an AI initiative that automates repetitive document review tasks. The steering committee wants a balanced scorecard of tangible and intangible benefits.

Which KPI represents an INTANGIBLE benefit?

### Các lựa chọn (Choices)
- [x] **A.** Improvement in employee satisfaction scores after repetitive tasks are removed from their workloads
- [ ] **B.** Reduction in cost per document processed
- [ ] **C.** Increase in quarterly revenue from faster contract turnaround
- [ ] **D.** Reduction in overtime payments for the document review team

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Improvement in employee satisfaction scores after repetitive tasks are removed from their workloads

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Tangible benefits**: đo trực tiếp bằng tiền — giảm chi phí, tăng doanh thu, giảm overtime.
- **Intangible benefits**: khó quy đổi trực tiếp thành tiền nhưng quan trọng — **customer satisfaction (CSAT/NPS)**, **employee satisfaction/engagement (eNPS)**, chất lượng quyết định, brand reputation, năng lực đổi mới.
Bộ KPI cân bằng giúp không đánh giá thấp giá trị AI và phát hiện tác động phụ (ví dụ giảm chi phí nhưng làm giảm CSAT).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Reduction in cost per document processed — **Sai:** Chi phí/tài liệu là **tangible** (đo bằng tiền).

- **C.** Increase in quarterly revenue from faster contract turnaround — **Sai:** Doanh thu là **tangible**.

- **D.** Reduction in overtime payments for the document review team — **Sai:** Tiền overtime giảm là **tangible**.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 26 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company rolled out an AI writing assistant to its sales team 3 months ago. Leadership now asks how much time the assistant has saved, but no one measured how long the tasks took before the rollout. The company plans to roll out the same assistant to its customer success team next month.

What should the company do for the next rollout?

### Các lựa chọn (Choices)
- [ ] **A.** Survey employees after the rollout and ask them to estimate how much time they think they saved.
- [x] **B.** Measure current-state metrics (for example, time per task, throughput, error rates, and cost) for a representative period before deployment, and consider keeping a comparison group.
- [ ] **C.** Use the average productivity gains that the vendor publishes in its marketing materials.
- [ ] **D.** Skip measurement, because the value of AI is self-evident once employees use it.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Measure current-state metrics (for example, time per task, throughput, error rates, and cost) for a representative period before deployment, and consider keeping a comparison group.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Baseline metrics** phải được thiết lập **trước khi triển khai** AI để đo chính xác tác động: thời gian/tác vụ, throughput, tỷ lệ lỗi, chi phí, CSAT… trong một giai đoạn đại diện. Có thể dùng **control/comparison group** (nhóm chưa dùng AI) để tách tác động của AI khỏi các yếu tố khác (mùa vụ, thay đổi quy trình). Không có baseline thì không thể chứng minh ROI một cách đáng tin cậy.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Survey employees after the rollout and ask them to estimate how much time they think they saved. — **Sai:** Ước lượng sau sự kiện mang tính chủ quan, dễ sai lệch (bias) — chỉ nên là dữ liệu bổ sung.

- **C.** Use the average productivity gains that the vendor publishes in its marketing materials. — **Sai:** Số liệu marketing của vendor không phản ánh bối cảnh, quy trình và dữ liệu của chính công ty.

- **D.** Skip measurement, because the value of AI is self-evident once employees use it. — **Sai:** Không đo lường → không thể bảo vệ ngân sách, không biết nên scale hay dừng.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 27 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A finance team is calculating the first-year return on investment (ROI) of an AI solution. The team gathers the following figures:

- AI service usage costs: USD 180,000
- Integration and maintenance costs: USD 70,000
- Training and change management costs: USD 50,000
- Time savings: 20,000 hours per year, valued at a fully loaded cost of USD 40 per hour (the saved time is redeployed to productive work)

What is the first-year ROI of the AI solution?

### Các lựa chọn (Choices)
- [ ] **A.** Approximately 37.5%
- [ ] **B.** Approximately 62.5%
- [x] **C.** Approximately 167%
- [ ] **D.** Approximately 267%

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Approximately 167%

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**ROI = (Total benefits − Total costs) / Total costs × 100%**
- Total costs (đầy đủ, gồm cả chi phí con người/change management) = 180,000 + 70,000 + 50,000 = **USD 300,000**
- Total benefits = 20,000 giờ × USD 40 = **USD 800,000**
- ROI = (800,000 − 300,000) / 300,000 ≈ **166.7% ≈ 167%**

Bài học: framework ROI toàn diện phải tính **tất cả chi phí** (không chỉ chi phí dịch vụ AI) và nhiều loại lợi ích (time savings, cost reduction, revenue growth, productivity gains).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Approximately 37.5% — **Sai:** 37.5% = 300,000 / 800,000 — là tỷ lệ chi phí trên lợi ích, không phải ROI.

- **B.** Approximately 62.5% — **Sai:** 62.5% = 500,000 / 800,000 — chia net benefit cho **benefits** thay vì cho **costs**.

- **D.** Approximately 267% — **Sai:** 267% = 800,000 / 300,000 — là **benefit-cost ratio** (2.67), quên trừ chi phí ở tử số.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 28 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A steering committee wants to know early (within the first weeks of a GenAI rollout) whether the initiative is on track to deliver long-term business value.

Which TWO metrics are the BEST leading indicators of AI project success? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Annual revenue reported at the end of the fiscal year
- [x] **B.** Weekly active usage and repeat usage rate among the target users
- [ ] **C.** Year-over-year change in market share
- [ ] **D.** The total number of AI vendors that the company contacted
- [x] **E.** The percentage of AI outputs that users accept without major edits

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, E**
> - **B.** Weekly active usage and repeat usage rate among the target users
> - **E.** The percentage of AI outputs that users accept without major edits

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Leading indicators** xuất hiện sớm và **dự báo** kết quả tương lai: mức độ **adoption** (active users, repeat usage), **chất lượng output** theo cảm nhận người dùng (acceptance rate, edit rate, thumbs up/down), thời gian hoàn thành tác vụ trong pilot.
**Lagging indicators** (doanh thu năm, thị phần) chỉ xác nhận kết quả sau thời gian dài — quan trọng nhưng không giúp điều chỉnh sớm.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Annual revenue reported at the end of the fiscal year — **Sai:** Doanh thu cuối năm tài chính là **lagging indicator**.

- **C.** Year-over-year change in market share — **Sai:** Thị phần YoY là **lagging indicator**, chịu ảnh hưởng nhiều yếu tố ngoài AI.

- **D.** The total number of AI vendors that the company contacted — **Sai:** Số vendor liên hệ là **vanity/activity metric**, không dự báo giá trị kinh doanh.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 29 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company's GenAI customer support application has grown quickly, and its monthly Amazon Bedrock costs have tripled. Analysis shows that about 80% of requests are simple FAQ-style questions, but every request is sent to the largest and most expensive model.

Which cost optimization strategy should the business strategist recommend FIRST?

### Các lựa chọn (Choices)
- [x] **A.** Match the model to task complexity: route simple requests to smaller, lower-cost models and reserve the largest model for complex requests, while tracking spend trends in AWS Cost Explorer.
- [ ] **B.** Move the application to self-managed GPU servers to avoid per-token charges.
- [ ] **C.** Limit the application to 100 requests per day regardless of customer demand.
- [ ] **D.** Switch every request to the largest model with the longest context window to reduce follow-up questions.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Match the model to task complexity: route simple requests to smaller, lower-cost models and reserve the largest model for complex requests, while tracking spend trends in AWS Cost Explorer.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Chi phí GenAI theo mô hình **consumption-based** (input/output tokens) phụ thuộc mạnh vào **lựa chọn model**. Chiến lược tối ưu cơ bản:
- **Right-size model**: model nhỏ cho tác vụ đơn giản (Amazon Bedrock có **Intelligent Prompt Routing** tự động định tuyến giữa các model trong cùng họ model).
- **Prompt caching** cho phần prompt lặp lại; rút gọn prompt/output.
- **Batch inference** cho tác vụ không real-time (giá thấp hơn on-demand); service tier **Flex** cho workload không nhạy độ trễ (cập nhật 11/2026 — Bedrock có các tier Priority / Standard / Flex).
- Theo dõi bằng **AWS Cost Explorer**, cost allocation tags, budgets.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Move the application to self-managed GPU servers to avoid per-token charges. — **Sai:** Tự quản lý GPU tăng chi phí cố định, vận hành và rủi ro; không giải quyết việc dùng model quá lớn.

- **C.** Limit the application to 100 requests per day regardless of customer demand. — **Sai:** Giới hạn cứng làm hỏng trải nghiệm khách hàng và mục tiêu kinh doanh.

- **D.** Switch every request to the largest model with the longest context window to reduce follow-up questions. — **Sai:** Làm chi phí tăng thêm — ngược với mục tiêu.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility

---

## Câu 30 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A business strategist is preparing a cost overview for leadership that compares the pricing structures of three AWS AI offerings: Amazon Bedrock on-demand inference, an Amazon SageMaker AI real-time inference endpoint, and AWS Quick (formerly Amazon Quick).

Which option correctly matches each offering with its PRIMARY pricing structure?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Bedrock on-demand: seat-based. SageMaker AI endpoint: per token. AWS Quick: per instance-hour.
- [ ] **B.** All three offerings are priced per input and output token.
- [ ] **C.** Amazon Bedrock on-demand: per instance-hour. SageMaker AI endpoint: seat-based. AWS Quick: per token.
- [x] **D.** Amazon Bedrock on-demand: consumption-based (per input and output token). SageMaker AI endpoint: instance-based (per instance-hour while the endpoint runs). AWS Quick: seat-based (per user subscription).

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon Bedrock on-demand: consumption-based (per input and output token). SageMaker AI endpoint: instance-based (per instance-hour while the endpoint runs). AWS Quick: seat-based (per user subscription).

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
| Mô hình giá | Ví dụ | Đặc điểm |
|---|---|---|
| **Consumption-based** | Amazon Bedrock on-demand (token), batch inference | Trả theo mức dùng; không cam kết; chi phí tăng theo adoption |
| **Instance-based** | SageMaker AI real-time endpoint; Bedrock Provisioned Throughput (theo model unit/giờ) | Trả theo thời gian chạy tài nguyên, kể cả khi idle |
| **Seat-based** | AWS Quick (per user/tháng theo tier) | Dễ dự báo theo số người dùng |

Hiểu mô hình giá giúp dự báo TCO chính xác khi lập business case.
*(cập nhật 11/2026: Amazon Quick đã đổi tên thành **AWS Quick** ngày 09/11/2026; exam guide AIB-C01 vẫn dùng tên "Amazon Quick".)*

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Amazon Bedrock on-demand: seat-based. SageMaker AI endpoint: per token. AWS Quick: per instance-hour. — **Sai:** Gán sai cả ba mô hình giá.

- **B.** All three offerings are priced per input and output token. — **Sai:** Chỉ Bedrock on-demand tính theo token; SageMaker AI endpoint tính theo instance-hour, AWS Quick theo user.

- **C.** Amazon Bedrock on-demand: per instance-hour. SageMaker AI endpoint: seat-based. AWS Quick: per token. — **Sai:** Gán sai cả ba mô hình giá.

#### 3. Tài liệu liên quan
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 31 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
Before approving a new Amazon Bedrock-based assistant, a CFO wants an estimate of its monthly cost based on the expected number of requests and tokens. Six months after launch, the CFO wants to analyze actual spending trends by service and forecast future spending.

Which AWS tools should the company use for these two needs?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Cost Explorer for the pre-launch estimate, and AWS Pricing Calculator for the analysis of actual spending
- [x] **B.** AWS Pricing Calculator for the pre-launch estimate, and AWS Cost Explorer for the analysis of actual spending and forecasting
- [ ] **C.** AWS Marketplace for both the pre-launch estimate and the analysis of actual spending
- [ ] **D.** The AWS Cloud Adoption Framework (AWS CAF) for both the pre-launch estimate and the analysis of actual spending

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** AWS Pricing Calculator for the pre-launch estimate, and AWS Cost Explorer for the analysis of actual spending and forecasting

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **AWS Pricing Calculator**: ước tính chi phí **trước khi triển khai** dựa trên giả định sử dụng (số request, token, instance…) → dùng cho business case.
- **AWS Cost Explorer**: phân tích **chi phí thực tế** đã phát sinh (theo service, tag, account), xem xu hướng và **forecast** chi phí tương lai.
Kết hợp hai công cụ giúp so sánh **ước tính vs thực tế** và điều chỉnh business case.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** AWS Cost Explorer for the pre-launch estimate, and AWS Pricing Calculator for the analysis of actual spending — **Sai:** Đảo ngược vai trò: Cost Explorer cần dữ liệu chi phí đã phát sinh; Pricing Calculator dùng để ước tính.

- **C.** AWS Marketplace for both the pre-launch estimate and the analysis of actual spending — **Sai:** AWS Marketplace là nơi tìm/mua phần mềm bên thứ ba, không phải công cụ ước tính/phân tích chi phí.

- **D.** The AWS Cloud Adoption Framework (AWS CAF) for both the pre-launch estimate and the analysis of actual spending — **Sai:** AWS CAF là framework hướng dẫn chuyển đổi, không phải công cụ tính chi phí.

#### 3. Tài liệu liên quan
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility
- [Cost_Optimization_Database_Migration.md](../../AWS_Services/Cost_Optimization_Database_Migration.md) – Cost optimization, Savings Plans

---

## Câu 32 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
A company runs several Amazon SageMaker AI real-time inference endpoints 24 hours a day. The usage has been steady for a year and is expected to remain steady for at least the next 3 years.

Which option will reduce the cost of this workload the MOST?

### Các lựa chọn (Choices)
- [ ] **A.** Keep using On-Demand pricing to avoid any commitment.
- [ ] **B.** Purchase Compute Savings Plans, which automatically cover all SageMaker AI usage.
- [x] **C.** Purchase a SageMaker AI Savings Plan for the steady baseline usage.
- [ ] **D.** Purchase Amazon Bedrock Provisioned Throughput for the SageMaker AI endpoints.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Purchase a SageMaker AI Savings Plan for the steady baseline usage.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon SageMaker AI Savings Plans** cho phép cam kết mức chi tiêu (theo giờ) trong **1 hoặc 3 năm** để nhận giá thấp hơn đáng kể so với On-Demand cho các SageMaker AI ML instance usage đủ điều kiện (training, real-time inference, notebooks…). Với workload **ổn định, dự đoán được** lâu dài, đây là chiến lược tối ưu chi phí phù hợp nhất (cam kết 3 năm cho mức giảm cao hơn).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Keep using On-Demand pricing to avoid any commitment. — **Sai:** On-Demand linh hoạt nhưng đắt nhất với workload ổn định 24/7.

- **B.** Purchase Compute Savings Plans, which automatically cover all SageMaker AI usage. — **Sai:** **Compute Savings Plans** áp dụng cho Amazon EC2, AWS Fargate và AWS Lambda — **không** áp dụng cho SageMaker AI usage.

- **D.** Purchase Amazon Bedrock Provisioned Throughput for the SageMaker AI endpoints. — **Sai:** Bedrock Provisioned Throughput là cơ chế dung lượng dành riêng cho model trên **Amazon Bedrock**, không áp dụng cho SageMaker AI endpoints.

#### 3. Tài liệu liên quan
- [Cost_Optimization_Database_Migration.md](../../AWS_Services/Cost_Optimization_Database_Migration.md) – Cost optimization, Savings Plans
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps

---

## Câu 33 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
An online retailer is assessing the competitive landscape. Several competitors have adopted the same publicly available foundation models and similar off-the-shelf AI tools. The retailer wants to build an AI-driven competitive advantage that competitors cannot easily copy.

Which TWO sources of advantage are the MOST sustainable? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Proprietary, high-quality data assets and feedback loops that improve the AI solution with every customer interaction
- [ ] **B.** Using the same publicly available foundation model as competitors with its default prompts
- [ ] **C.** Being the first company in the industry to issue a press release about AI
- [x] **D.** Deep integration of AI into differentiated business processes, combined with organizational capabilities to continuously improve those processes
- [ ] **E.** Purchasing the same off-the-shelf AI SaaS tool that competitors already use

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, D**
> - **A.** Proprietary, high-quality data assets and feedback loops that improve the AI solution with every customer interaction
> - **D.** Deep integration of AI into differentiated business processes, combined with organizational capabilities to continuously improve those processes

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khi foundation model trở thành **commodity** (ai cũng truy cập được qua Amazon Bedrock hoặc nhà cung cấp khác), lợi thế cạnh tranh **bền vững** đến từ những thứ khó sao chép:
- **Proprietary data + data flywheel**: dữ liệu độc quyền chất lượng cao và vòng phản hồi giúp AI tốt lên theo thời gian sử dụng.
- **Process integration + organizational capability**: AI được nhúng sâu vào quy trình khác biệt, cùng văn hóa/kỹ năng cải tiến liên tục.
Các yếu tố này tạo **operational improvements** tích lũy và rào cản gia nhập.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Using the same publicly available foundation model as competitors with its default prompts — **Sai:** Model công khai với prompt mặc định — đối thủ có thể sao chép ngay lập tức.

- **C.** Being the first company in the industry to issue a press release about AI — **Sai:** Lợi thế truyền thông ngắn hạn, không tạo năng lực cạnh tranh thực sự.

- **E.** Purchasing the same off-the-shelf AI SaaS tool that competitors already use — **Sai:** Công cụ giống đối thủ chỉ giúp đạt **parity**, không tạo khác biệt.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 34 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – AI Strategy and Business Value Creation*

### Đề bài (Question)
An industrial equipment manufacturer has always generated revenue from one-time machine sales. The company now collects sensor data from its installed machines and plans to use AI to predict failures before they occur. Leadership is exploring how this capability could change the company's business model.

Which opportunity BEST represents an AI-enabled business model transformation?

### Các lựa chọn (Choices)
- [x] **A.** Offer customers a subscription service with guaranteed machine uptime, priced on outcomes, that uses AI-driven predictive maintenance.
- [ ] **B.** Use AI to generate more creative product brochures for the existing machines.
- [ ] **C.** Use AI to reduce the number of printed manuals that ship with each machine.
- [ ] **D.** Continue one-time machine sales and store the sensor data without analyzing it.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Offer customers a subscription service with guaranteed machine uptime, priced on outcomes, that uses AI-driven predictive maintenance.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Business model transformation** = thay đổi **cách tạo ra và thu giá trị**, không chỉ tối ưu quy trình. Chuyển từ **bán sản phẩm một lần** sang **outcome-based / as-a-service** (ví dụ "uptime-as-a-service") nhờ **predictive maintenance** tạo doanh thu định kỳ, gắn kết khách hàng lâu dài và tận dụng **dữ liệu độc quyền** từ thiết bị đã lắp đặt — lợi thế khó sao chép.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Use AI to generate more creative product brochures for the existing machines. — **Sai:** Chỉ là cải tiến marketing nhỏ, không thay đổi mô hình kinh doanh.

- **C.** Use AI to reduce the number of printed manuals that ship with each machine. — **Sai:** Tối ưu chi phí vận hành nhỏ, không phải transformation.

- **D.** Continue one-time machine sales and store the sensor data without analyzing it. — **Sai:** Bỏ lỡ hoàn toàn cơ hội từ dữ liệu cảm biến.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 35 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A company uses an AI model to screen job applications and create a shortlist for recruiters. An internal audit finds that the model shortlists qualified candidates from one demographic group at a much lower rate than equally qualified candidates from other groups.

Which responsible AI dimension is PRIMARILY at risk, and which AWS capability can help the company measure the issue?

### Các lựa chọn (Choices)
- [ ] **A.** Robustness. Use Amazon Bedrock Provisioned Throughput to stabilize the model.
- [x] **B.** Fairness. Use Amazon SageMaker Clarify to measure bias in the training data and in the model predictions.
- [ ] **C.** Privacy. Use AWS Cost Explorer to analyze the cost of each prediction.
- [ ] **D.** Controllability. Use AWS Marketplace to purchase a different model.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Fairness. Use Amazon SageMaker Clarify to measure bias in the training data and in the model predictions.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Fairness** = AI không tạo ra kết quả bất lợi một cách không công bằng cho các nhóm người (stakeholder groups). Hiện tượng tỷ lệ chọn khác biệt giữa các nhóm có năng lực tương đương là dấu hiệu **bias** điển hình.
**Amazon SageMaker Clarify** đo **pre-training bias** (trong dữ liệu) và **post-training bias** (trong prediction), đồng thời cung cấp **explainability** (feature attribution). Tuyển dụng là use case **high-risk** → cần governance chặt và human oversight.
Các dimension của Responsible AI theo AWS: fairness, explainability, privacy & security, safety, controllability, veracity & robustness, governance, transparency.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Robustness. Use Amazon Bedrock Provisioned Throughput to stabilize the model. — **Sai:** Robustness liên quan khả năng hoạt động ổn định với input bất thường/nhiễu; Provisioned Throughput chỉ là dung lượng inference, không đo bias.

- **C.** Privacy. Use AWS Cost Explorer to analyze the cost of each prediction. — **Sai:** Vấn đề không phải privacy; Cost Explorer là công cụ chi phí.

- **D.** Controllability. Use AWS Marketplace to purchase a different model. — **Sai:** Mua model khác không giải quyết bias trong dữ liệu và quy trình; cũng không phải công cụ đo lường.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps

---

## Câu 36 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A bank uses an ML model to support credit decisions. Regulations require the bank to give each rejected applicant the principal reasons for the decision, and loan officers must be able to understand why the model produced each recommendation.

Which responsible AI dimension does this requirement address MOST directly?

### Các lựa chọn (Choices)
- [x] **A.** Explainability
- [ ] **B.** Controllability
- [ ] **C.** Safety
- [ ] **D.** Veracity

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Explainability

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Explainability** = khả năng hiểu và đánh giá **vì sao** hệ thống AI tạo ra một output cụ thể (ví dụ những feature nào ảnh hưởng nhiều nhất đến quyết định từ chối). Đây là yêu cầu phổ biến trong tín dụng, bảo hiểm, y tế. SageMaker Clarify cung cấp feature attribution (dựa trên SHAP) để hỗ trợ giải thích từng prediction. Liên quan nhưng khác với **transparency** (công bố rõ AI đang được dùng ở đâu, như thế nào, giới hạn gì).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Controllability — **Sai:** **Controllability** = có cơ chế giám sát và điều khiển hành vi hệ thống AI (ví dụ can thiệp, dừng) — không phải giải thích lý do quyết định.

- **C.** Safety — **Sai:** **Safety** = ngăn output/hành vi gây hại và lạm dụng hệ thống.

- **D.** Veracity — **Sai:** **Veracity** (cùng robustness) = output đúng đắn, đáng tin cậy, kể cả với input bất thường — không trực tiếp là "giải thích lý do".

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps

---

## Câu 37 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A marketing team proposes a personalization model that would use customers' purchase histories to infer sensitive health conditions and target advertisements accordingly. The team estimates a 12% increase in conversion. The legal team notes that customers did not consent to this use of their data, and the inferred health information is considered sensitive.

What is the MOST appropriate decision?

### Các lựa chọn (Choices)
- [ ] **A.** Proceed with the model because the projected revenue increase outweighs the privacy risks.
- [ ] **B.** Proceed with the model but do not disclose the use of inferred health data to customers.
- [x] **C.** Do not use the inferred sensitive data without appropriate consent. Pursue an alternative personalization approach that uses consented, non-sensitive data, and document the tradeoff decision through the governance process.
- [ ] **D.** Ask the data science team to decide, because the issue is a technical modeling question.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Do not use the inferred sensitive data without appropriate consent. Pursue an alternative personalization approach that uses consented, non-sensitive data, and document the tradeoff decision through the governance process.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Khi **mục tiêu kinh doanh xung đột với nguyên tắc Responsible AI** (ở đây là **privacy**, **transparency**, và nguy cơ vi phạm quy định bảo vệ dữ liệu), lựa chọn đúng là: không vượt "lằn ranh" pháp lý/đạo đức, tìm **phương án thay thế** vẫn tạo giá trị (dữ liệu có consent, không nhạy cảm), và **ghi nhận quyết định đánh đổi** qua cơ chế governance (accountability). Doanh thu ngắn hạn không bù được rủi ro pháp lý và mất niềm tin khách hàng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Proceed with the model because the projected revenue increase outweighs the privacy risks. — **Sai:** Bỏ qua rủi ro pháp lý, đạo đức và reputational — trái với Responsible AI.

- **B.** Proceed with the model but do not disclose the use of inferred health data to customers. — **Sai:** Che giấu càng vi phạm **transparency** và làm tăng rủi ro pháp lý.

- **D.** Ask the data science team to decide, because the issue is a technical modeling question. — **Sai:** Đây là quyết định **business + legal + ethics**, cần governance đa chức năng, không chỉ đội kỹ thuật.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 38 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A company wants to apply "governance by design" to its new GenAI initiatives instead of treating responsible AI as a final checkpoint.

Which TWO actions reflect this approach? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Add a responsible AI review only after a customer complaint is received.
- [x] **B.** Conduct a responsible AI and risk impact assessment during use case intake and design, before development begins.
- [ ] **C.** Rely on the managed AI service provider to handle all responsible AI considerations.
- [x] **D.** Define fairness, safety, privacy, and human oversight requirements as acceptance criteria in the project plan.
- [ ] **E.** Perform a single ethics review at launch and never revisit the system.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D**
> - **B.** Conduct a responsible AI and risk impact assessment during use case intake and design, before development begins.
> - **D.** Define fairness, safety, privacy, and human oversight requirements as acceptance criteria in the project plan.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Governance by design** = tích hợp Responsible AI **ngay từ giai đoạn lập kế hoạch/thiết kế** và xuyên suốt vòng đời:
- **Impact/risk assessment** khi tiếp nhận use case (intake) → phân loại rủi ro, xác định kiểm soát cần thiết.
- Biến yêu cầu RAI thành **acceptance criteria** có thể kiểm thử (fairness metrics, guardrails, human-in-the-loop).
**AWS Well-Architected Responsible AI Lens** (công bố 11/2025) hướng dẫn best practices RAI theo vòng đời AI.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Add a responsible AI review only after a customer complaint is received. — **Sai:** Phản ứng sau sự cố (reactive) — ngược với "by design".

- **C.** Rely on the managed AI service provider to handle all responsible AI considerations. — **Sai:** Theo **shared responsibility model**, AWS chịu trách nhiệm cho dịch vụ/hạ tầng; khách hàng vẫn chịu trách nhiệm về **use case, dữ liệu, cấu hình guardrails và cách sử dụng** AI.

- **E.** Perform a single ethics review at launch and never revisit the system. — **Sai:** Rủi ro AI thay đổi theo thời gian (drift, use case mở rộng) → cần review định kỳ.

#### 3. Tài liệu liên quan
- [AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) – Well-Architected Framework & các Lens (Responsible AI Lens)
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 39 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A health insurer plans to use GenAI to draft claim denial letters that explain why a claim was rejected. Denials have significant financial and health impacts on members. The model achieves 95% accuracy in testing.

Which safeguard is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Fully automate the process because 95% accuracy exceeds the accuracy of human reviewers.
- [ ] **B.** Have the same model review its own output and send the letter automatically if the model approves it.
- [ ] **C.** Disable logging of model outputs to protect member privacy.
- [x] **D.** Require a qualified human to review and approve every denial before it is sent, with clear escalation criteria for complex or low-confidence cases (for example, by using Amazon Augmented AI [Amazon A2I] human review workflows).

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Require a qualified human to review and approve every denial before it is sent, with clear escalation criteria for complex or low-confidence cases (for example, by using Amazon Augmented AI [Amazon A2I] human review workflows).

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Cần **human oversight** khi quyết định AI có **tác động lớn** đến con người (tài chính, sức khỏe, pháp lý), khi lỗi khó đảo ngược, hoặc khi quy định yêu cầu. 5% lỗi trên quy mô lớn là rất nhiều thành viên bị ảnh hưởng. Safeguards phù hợp: **human-in-the-loop** phê duyệt, **escalation criteria** (độ tin cậy thấp, trường hợp phức tạp), guardrails và audit log. **Amazon A2I** (thuộc SageMaker AI) hỗ trợ xây workflow human review.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Fully automate the process because 95% accuracy exceeds the accuracy of human reviewers. — **Sai:** Độ chính xác trung bình không loại bỏ tác hại của từng lỗi riêng lẻ trong quyết định high-impact.

- **B.** Have the same model review its own output and send the letter automatically if the model approves it. — **Sai:** Tự kiểm tra bởi cùng model không phải là oversight độc lập; vẫn có thể lặp lại cùng lỗi/hallucination.

- **C.** Disable logging of model outputs to protect member privacy. — **Sai:** Tắt logging làm mất khả năng **audit**, điều tra sự cố và tuân thủ — privacy nên được bảo vệ bằng kiểm soát truy cập/mã hóa, không phải xóa dấu vết.

#### 3. Tài liệu liên quan
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps

---

## Câu 40 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A customer service assistant built on Amazon Bedrock answers questions by using a company knowledge base. Occasionally, the assistant states refund policies that do not exist in any source document. The company wants an automated safeguard that detects and filters responses that are not supported by the retrieved source content.

Which capability should the company use?

### Các lựa chọn (Choices)
- [x] **A.** Amazon Bedrock Guardrails contextual grounding checks
- [ ] **B.** A higher temperature setting for the model
- [ ] **C.** Amazon Bedrock Provisioned Throughput
- [ ] **D.** AWS Pricing Calculator

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Amazon Bedrock Guardrails contextual grounding checks

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Contextual grounding check** trong **Amazon Bedrock Guardrails** đánh giá response theo hai tiêu chí: **grounding** (có được hỗ trợ bởi nguồn tham chiếu/retrieved content không) và **relevance** (có liên quan đến câu hỏi không), rồi chặn/flag response dưới ngưỡng → giảm **hallucination** trong ứng dụng RAG. Bedrock Guardrails còn có **Automated Reasoning checks** để kiểm chứng tính đúng đắn của output theo policy được mô hình hóa bằng logic.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** A higher temperature setting for the model — **Sai:** Tăng temperature làm output ngẫu nhiên hơn → **tăng** nguy cơ hallucination.

- **C.** Amazon Bedrock Provisioned Throughput — **Sai:** Provisioned Throughput chỉ đảm bảo dung lượng inference, không kiểm tra nội dung.

- **D.** AWS Pricing Calculator — **Sai:** Pricing Calculator là công cụ ước tính chi phí.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 41 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A company is establishing an AI governance council to approve high-risk AI use cases, set policies, and resolve escalations.

Which council composition is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Only data scientists, because they build and understand the models
- [x] **B.** A cross-functional council of business owners, legal, compliance, risk, security, data, technology, and HR representatives, with an executive sponsor and documented decision rights and accountability
- [ ] **C.** Only the legal department, because AI governance is primarily a legal matter
- [ ] **D.** An external AI vendor, because the vendor knows its own models best

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** A cross-functional council of business owners, legal, compliance, risk, security, data, technology, and HR representatives, with an executive sponsor and documented decision rights and accountability

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
AI governance hiệu quả cần **cross-functional representation** (business, legal, compliance, risk, security, data, technology, HR/people…) để cân bằng giá trị và rủi ro từ nhiều góc nhìn, cùng **executive sponsor** có thẩm quyền và **clear accountability** (decision rights, RACI, quy trình escalation). Trong AWS CAF, các năng lực như risk management và data governance thuộc **Governance perspective**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Only data scientists, because they build and understand the models — **Sai:** Thiếu góc nhìn pháp lý, đạo đức, kinh doanh; tạo xung đột lợi ích (tự phê duyệt sản phẩm của mình).

- **C.** Only the legal department, because AI governance is primarily a legal matter — **Sai:** Thiếu góc nhìn kinh doanh, kỹ thuật và vận hành; governance chỉ pháp lý dễ trở thành rào cản thay vì enabler.

- **D.** An external AI vendor, because the vendor knows its own models best — **Sai:** Trách nhiệm giải trình (accountability) không thể chuyển giao cho vendor.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [Multi_Account_Governance_ControlTower.md](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) – Governance ở quy mô enterprise

---

## Câu 42 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A global retailer plans to deploy an AI solution that processes personal data of customers in the European Union, the United States, and several Asian countries. The legal team is concerned about regulatory compliance risks.

What should the company do FIRST to address these risks?

### Các lựa chọn (Choices)
- [ ] **A.** Deploy the solution globally and respond to regulator inquiries if they arise.
- [ ] **B.** Apply only the regulations of the country where the company is headquartered.
- [x] **C.** Map the AI use case to the applicable regulations in each jurisdiction (data protection, sector-specific, and AI-specific regulations), and work with legal and compliance to conduct impact assessments and define data residency and consent requirements.
- [ ] **D.** Remove all personal data from every AI system across the company, even when the business process requires personal data.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Map the AI use case to the applicable regulations in each jurisdiction (data protection, sector-specific, and AI-specific regulations), and work with legal and compliance to conduct impact assessments and define data residency and consent requirements.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Bước đầu tiên để quản lý **regulatory compliance risk** cho AI là **xác định quy định áp dụng** theo từng **jurisdiction** và use case: luật bảo vệ dữ liệu (ví dụ GDPR), quy định ngành, và quy định đặc thù AI (ví dụ EU AI Act với cách tiếp cận theo mức rủi ro). Sau đó thực hiện **impact assessment** (ví dụ DPIA), xác định **data residency**, consent, quyền của chủ thể dữ liệu, và kiểm soát tương ứng. Theo shared responsibility model, AWS cung cấp hạ tầng tuân thủ (attestation trong AWS Artifact), còn khách hàng chịu trách nhiệm tuân thủ cho **cách họ sử dụng** dữ liệu và AI.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Deploy the solution globally and respond to regulator inquiries if they arise. — **Sai:** Cách tiếp cận phản ứng, rủi ro bị phạt nặng và tổn hại danh tiếng.

- **B.** Apply only the regulations of the country where the company is headquartered. — **Sai:** Quy định thường áp dụng theo nơi **chủ thể dữ liệu** cư trú/nơi cung cấp dịch vụ, không chỉ theo trụ sở công ty.

- **D.** Remove all personal data from every AI system across the company, even when the business process requires personal data. — **Sai:** Cực đoan và phá vỡ quy trình kinh doanh hợp pháp; mục tiêu là xử lý dữ liệu **đúng quy định**, không phải loại bỏ hoàn toàn.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [Data_Protection_Secrets_Certificates.md](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) – Data protection, encryption

---

## Câu 43 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A company is building an internal GenAI assistant on Amazon Bedrock. The steering committee asks which security responsibilities belong to the company rather than to AWS, according to the AWS shared responsibility model.

Which responsibility belongs to the COMPANY?

### Các lựa chọn (Choices)
- [ ] **A.** Physical security of the data centers that host Amazon Bedrock
- [ ] **B.** Patching the hardware and host infrastructure that run the foundation models
- [ ] **C.** Securing the underlying infrastructure of the Amazon Bedrock service
- [x] **D.** Defining least-privilege access to the assistant and its data sources, classifying the data that the assistant can use, and configuring guardrails and acceptable-use policies

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Defining least-privilege access to the assistant and its data sources, classifying the data that the assistant can use, and configuring guardrails and acceptable-use policies

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Shared responsibility model** cho AI workloads:
- **AWS — security OF the cloud**: data center vật lý, phần cứng, hạ tầng và vận hành dịch vụ managed như Amazon Bedrock.
- **Customer — security IN the cloud**: **identity & access management** (least privilege), **data classification** và bảo vệ dữ liệu đưa vào AI, cấu hình **guardrails**, mã hóa theo yêu cầu, quản trị prompt/output, **acceptable-use policy**, tuân thủ quy định cho use case của mình.
Với dịch vụ managed, phần trách nhiệm của AWS lớn hơn, nhưng **dữ liệu, truy cập và cách sử dụng** luôn thuộc khách hàng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Physical security of the data centers that host Amazon Bedrock — **Sai:** Trách nhiệm của **AWS**.

- **B.** Patching the hardware and host infrastructure that run the foundation models — **Sai:** Trách nhiệm của **AWS** đối với dịch vụ managed.

- **C.** Securing the underlying infrastructure of the Amazon Bedrock service — **Sai:** Trách nhiệm của **AWS**.

#### 3. Tài liệu liên quan
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility
- [IAM_Identity_and_Access_Management.md](../../AWS_Services/IAM_Identity_and_Access_Management.md) – Least privilege & access control

---

## Câu 44 (Chọn nhiều đáp án (Multiple Choice) - Chọn 3)
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A legal firm is deploying a GenAI assistant that can search and summarize confidential client documents.

Which THREE measures are appropriate to protect confidential data in this solution? (Choose THREE.)

### Các lựa chọn (Choices)
- [ ] **A.** Share administrator credentials with the whole project team to speed up testing.
- [x] **B.** Restrict access by role with least privilege so that users can retrieve only the documents they are authorized to see.
- [ ] **C.** Paste confidential client documents into public consumer chatbots to test prompts faster.
- [x] **D.** Encrypt data at rest and in transit.
- [ ] **E.** Disable audit logging to reduce storage costs.
- [x] **F.** Use sensitive information filters (for example, in Amazon Bedrock Guardrails) to mask or block personally identifiable information (PII) in prompts and responses.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D, F**
> - **B.** Restrict access by role with least privilege so that users can retrieve only the documents they are authorized to see.
> - **D.** Encrypt data at rest and in transit.
> - **F.** Use sensitive information filters (for example, in Amazon Bedrock Guardrails) to mask or block personally identifiable information (PII) in prompts and responses.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các biện pháp **access control & data security** phù hợp cho hệ thống AI:
- **Least privilege / role-based access**: assistant chỉ truy xuất tài liệu người dùng được phép xem (tránh "rò rỉ qua AI").
- **Encryption at rest & in transit** (ví dụ với AWS KMS).
- **Sensitive information filters** trong Bedrock Guardrails để **mask/block PII** trong input và output.
Ngoài ra: audit logging, data classification, chính sách sử dụng công cụ AI được phê duyệt.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Share administrator credentials with the whole project team to speed up testing. — **Sai:** Chia sẻ credential quản trị vi phạm least privilege và mất khả năng truy vết.

- **C.** Paste confidential client documents into public consumer chatbots to test prompts faster. — **Sai:** Đưa dữ liệu mật vào công cụ công cộng chưa phê duyệt là nguồn rủi ro **shadow AI** và rò rỉ dữ liệu.

- **E.** Disable audit logging to reduce storage costs. — **Sai:** Audit log là thiết yếu cho điều tra sự cố và compliance.

#### 3. Tài liệu liên quan
- [Data_Protection_Secrets_Certificates.md](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) – Data protection, encryption
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore

---

## Câu 45 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A company is classifying its AI portfolio by risk level to prioritize governance effort, by using a risk-tiered approach similar to the EU AI Act. The portfolio includes the following systems:

- An internal tool that summarizes meeting notes for employees
- An AI system that screens and ranks job applicants
- An email spam filter
- A tool that generates draft marketing images for review by designers

Which system should receive the MOST stringent governance and compliance controls?

### Các lựa chọn (Choices)
- [ ] **A.** The internal meeting-notes summarizer
- [x] **B.** The job applicant screening and ranking system
- [ ] **C.** The email spam filter
- [ ] **D.** The marketing image generator

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** The job applicant screening and ranking system

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AI risk classification** xếp hạng hệ thống theo **mức độ tác động đến quyền, cơ hội và an toàn của con người**. Theo cách tiếp cận như EU AI Act (unacceptable / high / limited / minimal risk), hệ thống AI dùng trong **tuyển dụng và quản lý nhân sự** thuộc nhóm **high-risk** → cần kiểm soát chặt nhất: quản lý dữ liệu và bias, tài liệu kỹ thuật, logging, **human oversight**, đánh giá trước khi đưa vào sử dụng. Phân loại rủi ro giúp **tập trung nguồn lực governance** vào nơi cần thiết thay vì áp cùng mức kiểm soát cho mọi hệ thống.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** The internal meeting-notes summarizer — **Sai:** Công cụ nội bộ, tác động thấp → rủi ro thấp/minimal (vẫn cần chính sách dữ liệu cơ bản).

- **C.** The email spam filter — **Sai:** Spam filter là ví dụ điển hình của **minimal risk**.

- **D.** The marketing image generator — **Sai:** Có con người review trước khi dùng, tác động thấp → rủi ro thấp/limited (có thể cần ghi nhãn nội dung AI tạo ra và kiểm tra IP).

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 46 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A company launched a customer-facing GenAI assistant after extensive pre-launch testing. The board asks what risk controls and monitoring mechanisms should be in place now that the assistant is in production.

Which approach is MOST appropriate?

### Các lựa chọn (Choices)
- [x] **A.** Continuously monitor output quality, guardrail intervention rates, and user feedback, define incident response and escalation procedures, and keep audit logs for review.
- [ ] **B.** Rely on the pre-launch test results, because a model that passes testing does not need production monitoring.
- [ ] **C.** Monitor only infrastructure uptime and latency, because content quality cannot be measured.
- [ ] **D.** Review the system once a year during the annual audit.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Continuously monitor output quality, guardrail intervention rates, and user feedback, define incident response and escalation procedures, and keep audit logs for review.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Hệ thống AI trong production cần **risk controls và monitoring liên tục** vì hành vi người dùng, dữ liệu và rủi ro thay đổi theo thời gian. Cơ chế nên có: theo dõi **chất lượng output** (đánh giá định kỳ, LLM-as-a-judge, sampling human review), **tỷ lệ can thiệp của guardrails**, **feedback người dùng**, **incident response playbook** và escalation, **audit logs** (ví dụ Bedrock model invocation logging), KPI rủi ro báo cáo lên governance council.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Rely on the pre-launch test results, because a model that passes testing does not need production monitoring. — **Sai:** Kiểm thử trước launch không bao quát mọi tình huống thực tế; rủi ro mới xuất hiện sau khi triển khai.

- **C.** Monitor only infrastructure uptime and latency, because content quality cannot be measured. — **Sai:** Uptime cần thiết nhưng không đủ; chất lượng và an toàn nội dung **có thể đo** được (evaluation, guardrail metrics, feedback).

- **D.** Review the system once a year during the annual audit. — **Sai:** Chu kỳ review hằng năm quá chậm so với tốc độ thay đổi của rủi ro AI.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 47 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
Before launch, a lending company verified that the training data for its credit model was balanced across demographic groups, and pre-launch bias metrics were within acceptable thresholds. A leader now proposes to stop all bias checks because "the bias problem is solved."

What is the BEST response?

### Các lựa chọn (Choices)
- [ ] **A.** Agree, because bias can only be introduced during data collection.
- [ ] **B.** Agree, but repeat the original pre-launch check once every five years.
- [x] **C.** Disagree. Bias can be introduced or can emerge at multiple stages of the AI lifecycle, including after deployment as the applicant population and conditions change, so the company should monitor for bias drift continuously.
- [ ] **D.** Disagree, and replace the model with a rule-based system, because rule-based systems can never be biased.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Disagree. Bias can be introduced or can emerge at multiple stages of the AI lifecycle, including after deployment as the applicant population and conditions change, so the company should monitor for bias drift continuously.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Bias có thể xuất hiện ở nhiều giai đoạn của vòng đời AI**: thu thập dữ liệu, labeling, lựa chọn feature, training, đánh giá, triển khai và cách con người sử dụng kết quả. Sau khi triển khai, phân phối dữ liệu thay đổi có thể gây **bias drift** dù lúc đầu dữ liệu cân bằng. Cần **monitoring liên tục** — ví dụ **Amazon SageMaker Model Monitor** tích hợp **SageMaker Clarify** để theo dõi bias drift và feature attribution drift, cảnh báo khi vượt ngưỡng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Agree, because bias can only be introduced during data collection. — **Sai:** Sai — bias có thể phát sinh ở labeling, modeling, triển khai và theo thời gian.

- **B.** Agree, but repeat the original pre-launch check once every five years. — **Sai:** Tần suất quá thấp, không phát hiện kịp bias drift.

- **D.** Disagree, and replace the model with a rule-based system, because rule-based systems can never be biased. — **Sai:** Rule-based system cũng có thể mã hóa bias của người viết rule; thay model không giải quyết nhu cầu giám sát.

#### 3. Tài liệu liên quan
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 48 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A marketing department wants to use GenAI to create images and copy for advertising campaigns. The legal team is concerned about intellectual property (IP) risks.

Which approach BEST mitigates the IP risks?

### Các lựa chọn (Choices)
- [ ] **A.** Assume that all AI-generated content is automatically free of IP risk and owned by the company.
- [ ] **B.** Instruct the model to reproduce the distinctive style and characters of a competitor's well-known campaign.
- [ ] **C.** Remove any watermarks or provenance metadata from generated images before publication.
- [x] **D.** Establish an IP policy: use approved models and services whose terms address output ownership and IP indemnification, prohibit prompts that request copies of protected works, require human and legal review of high-visibility outputs, and keep records of how content was generated.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Establish an IP policy: use approved models and services whose terms address output ownership and IP indemnification, prohibit prompts that request copies of protected works, require human and legal review of high-visibility outputs, and keep records of how content was generated.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Quản lý **IP concerns** với GenAI:
- Dùng **model/dịch vụ được phê duyệt** với điều khoản rõ ràng về quyền sở hữu output và **IP indemnification** (AWS cung cấp IP indemnity cho output của một số model do Amazon phát triển, theo điều khoản dịch vụ).
- Chính sách **cấm prompt sao chép tác phẩm có bản quyền**/nhân vật/thương hiệu của bên khác.
- **Human & legal review** cho nội dung quan trọng; lưu hồ sơ quá trình tạo (provenance).
- Giữ **watermark/metadata** (ví dụ invisible watermark của các model tạo ảnh của Amazon) để minh bạch nguồn gốc.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Assume that all AI-generated content is automatically free of IP risk and owned by the company. — **Sai:** Quyền sở hữu và rủi ro vi phạm IP của nội dung AI phụ thuộc pháp luật từng nơi và cách tạo; không thể giả định "tự động an toàn".

- **B.** Instruct the model to reproduce the distinctive style and characters of a competitor's well-known campaign. — **Sai:** Cố ý sao chép tác phẩm/nhân vật của bên khác làm tăng rủi ro vi phạm bản quyền và nhãn hiệu.

- **C.** Remove any watermarks or provenance metadata from generated images before publication. — **Sai:** Xóa watermark/provenance làm giảm **transparency** và có thể vi phạm quy định về ghi nhãn nội dung AI.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 49 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
An education company is launching a public GenAI chatbot for students aged 10 to 15. The company must minimize the risk of harmful or inappropriate content.

Which TWO controls should the company implement? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Increase the model temperature so that responses are more varied.
- [ ] **B.** Rely solely on the built-in safety training of the foundation model.
- [x] **C.** Configure content filters for categories such as hate, insults, sexual content, violence, misconduct, and prompt attacks (for example, in Amazon Bedrock Guardrails).
- [ ] **D.** Remove all logging of conversations so that no harmful content is stored.
- [x] **E.** Define denied topics that block conversations outside the educational scope of the chatbot.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, E**
> - **C.** Configure content filters for categories such as hate, insults, sexual content, violence, misconduct, and prompt attacks (for example, in Amazon Bedrock Guardrails).
> - **E.** Define denied topics that block conversations outside the educational scope of the chatbot.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Bedrock Guardrails** cung cấp các lớp bảo vệ có thể cấu hình, áp dụng nhất quán cho nhiều model:
- **Content filters** (hate, insults, sexual, violence, misconduct, **prompt attack**) với mức độ lọc điều chỉnh được — cho cả text và image.
- **Denied topics**: chặn chủ đề ngoài phạm vi (ví dụ tư vấn y tế, nội dung người lớn) cho chatbot giáo dục.
- Ngoài ra: word filters, sensitive information filters, contextual grounding checks.
Với đối tượng trẻ em, cần thêm human oversight và kênh báo cáo nội dung.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Increase the model temperature so that responses are more varied. — **Sai:** Temperature cao làm output khó dự đoán hơn, không giảm nội dung có hại.

- **B.** Rely solely on the built-in safety training of the foundation model. — **Sai:** Safety training có sẵn của model là cần nhưng **không đủ**; cần guardrails phù hợp ngữ cảnh doanh nghiệp (defense in depth).

- **D.** Remove all logging of conversations so that no harmful content is stored. — **Sai:** Mất khả năng phát hiện, điều tra và cải thiện; cần logging với kiểm soát truy cập phù hợp.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 50 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – AI Governance and Responsible AI Leadership*

### Đề bài (Question)
A demand forecasting model had been accurate for two years. Its accuracy dropped sharply last month. The investigation found that an upstream system had started sending prices in a different currency without notifying the AI team.

Which risk does this scenario illustrate, and what is the BEST mitigation?

### Các lựa chọn (Choices)
- [ ] **A.** Hallucination. Add a content filter to the model output.
- [x] **B.** Data quality degradation. Implement automated data quality validation on input data with alerts, and establish data contracts and clear data ownership with upstream system owners.
- [ ] **C.** Intellectual property infringement. Request IP indemnification from the vendor.
- [ ] **D.** Prompt injection. Rewrite the model prompts.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Data quality degradation. Implement automated data quality validation on input data with alerts, and establish data contracts and clear data ownership with upstream system owners.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Đây là **data quality degradation** — một rủi ro **reliability** phổ biến: dữ liệu đầu vào thay đổi (đơn vị, định dạng, schema, giá trị thiếu) làm model đưa ra kết quả sai dù bản thân model không đổi. Giảm thiểu:
- **Data validation tự động** (kiểm tra schema, phạm vi giá trị, phân phối) và **alerting**.
- **Data contracts** và **data ownership** rõ ràng giữa hệ thống nguồn và đội AI để thay đổi được thông báo trước.
- Monitoring model quality để phát hiện sớm.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Hallucination. Add a content filter to the model output. — **Sai:** Hallucination là khi GenAI tạo nội dung sai/bịa; đây là model dự báo với dữ liệu đầu vào hỏng.

- **C.** Intellectual property infringement. Request IP indemnification from the vendor. — **Sai:** Không liên quan đến IP.

- **D.** Prompt injection. Rewrite the model prompts. — **Sai:** Prompt injection là tấn công vào LLM qua input; model dự báo ở đây không dùng prompt.

#### 3. Tài liệu liên quan
- [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) – Data quality, data governance, data silos
- [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) – Amazon SageMaker AI, Clarify, Model Monitor, MLOps

---

## Câu 51 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A CEO wants to launch an enterprise-wide AI program. A readiness assessment produces the following findings: executives are enthusiastic and aligned, customer data is spread across disconnected systems with inconsistent quality, there is no AI policy or approval process, and many employees fear that AI will replace their jobs. The cloud platform is modern and scalable.

Which conclusion about the company's AI readiness is MOST accurate?

### Các lựa chọn (Choices)
- [x] **A.** The company is ready in leadership and technology but has gaps in data, governance, and culture. These gaps must be addressed in parallel with a limited set of well-governed pilots before scaling.
- [ ] **B.** The company is fully ready to scale AI enterprise-wide because leadership is aligned and the technology platform is modern.
- [ ] **C.** The company is not ready for any AI activity and should wait until every dimension is fully mature.
- [ ] **D.** Only technology readiness matters, so the company should proceed with an enterprise-wide rollout.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** The company is ready in leadership and technology but has gaps in data, governance, and culture. These gaps must be addressed in parallel with a limited set of well-governed pilots before scaling.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Đánh giá **AI readiness** phải xem xét **nhiều chiều**: leadership alignment, **data quality/accessibility**, **cultural preparedness**, **technical infrastructure**, **governance frameworks**. AWS CAF (và CAF cho AI/ML/GenAI) tổ chức năng lực theo 6 perspectives: **Business, People, Governance, Platform, Security, Operations**. Ở đây: Leadership (đạt), Platform (đạt); **Data** (chưa đạt), **Governance** (chưa đạt), **People/culture** (chưa đạt) → xác định **capability gaps**, xử lý song song, đồng thời chạy pilot có kiểm soát để học và tạo momentum.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** The company is fully ready to scale AI enterprise-wide because leadership is aligned and the technology platform is modern. — **Sai:** Bỏ qua các gap nghiêm trọng về dữ liệu, governance và văn hóa — nguyên nhân hàng đầu khiến AI thất bại khi scale.

- **C.** The company is not ready for any AI activity and should wait until every dimension is fully mature. — **Sai:** Chờ mọi chiều hoàn hảo làm mất cơ hội; cách tiếp cận lặp (iterative) cho phép vừa xây nền tảng vừa thử nghiệm có kiểm soát.

- **D.** Only technology readiness matters, so the company should proceed with an enterprise-wide rollout. — **Sai:** Công nghệ chỉ là một chiều; con người, dữ liệu và governance thường là rào cản lớn hơn.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 52 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
Over the past 18 months, a company has run 12 AI proofs of concept (POCs) in different departments. None of the POCs are in production. Each team used different tools, there is no shared platform, and there is no common governance process.

Where is the company in its AI maturity journey, and what should be its NEXT step?

### Các lựa chọn (Choices)
- [ ] **A.** The company is at the enterprise-scale stage. It should launch more POCs in every department.
- [ ] **B.** The company is at the transformational stage. It should focus on AI-driven business model innovation.
- [x] **C.** The company is at the experimentation stage. It should select a few high-value POCs to move into production, supported by a shared platform, common governance, and defined success metrics.
- [ ] **D.** The company is at the experimentation stage. It should stop all AI work until a five-year roadmap is complete.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** The company is at the experimentation stage. It should select a few high-value POCs to move into production, supported by a shared platform, common governance, and defined success metrics.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các **AI maturity model** thường mô tả hành trình: **experimentation/exploration** (POC rời rạc) → **operationalization** (một số use case trong production, nền tảng & governance chung) → **enterprise-scale** (AI nhúng rộng trong quy trình, CoE, platform dùng chung) → **transformational** (AI định hình mô hình kinh doanh). Dấu hiệu "**POC purgatory**" (nhiều POC, không cái nào lên production, công cụ phân mảnh) = giai đoạn **experimentation**. Bước tiếp theo: **chọn lọc và đưa vào production** vài use case giá trị cao, xây **platform + governance dùng chung** để tái sử dụng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** The company is at the enterprise-scale stage. It should launch more POCs in every department. — **Sai:** Không có gì trong production → chưa thể là enterprise-scale; thêm POC chỉ làm phân mảnh hơn.

- **B.** The company is at the transformational stage. It should focus on AI-driven business model innovation. — **Sai:** Transformational là giai đoạn cao nhất, không phù hợp với hiện trạng.

- **D.** The company is at the experimentation stage. It should stop all AI work until a five-year roadmap is complete. — **Sai:** Dừng toàn bộ làm mất momentum và bài học; cần chuyển sang production có chọn lọc, không phải dừng lại.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 53 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A company at an early stage of AI maturity has limited budget. Its strategic objective is to deliver measurable value from two prioritized customer service use cases within the next year.

Which TWO development investments should the company prioritize FIRST? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Building a proprietary foundation model from scratch
- [x] **B.** Foundational data governance and data quality improvements for the data that the two prioritized use cases require
- [ ] **C.** Deploying autonomous AI agents across all departments at the same time
- [ ] **D.** Acquiring an AI startup before the company defines its AI strategy
- [x] **E.** AI literacy training for the leaders and target users of the first use cases

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, E**
> - **B.** Foundational data governance and data quality improvements for the data that the two prioritized use cases require
> - **E.** AI literacy training for the leaders and target users of the first use cases

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Ưu tiên đầu tư phát triển dựa trên **mục tiêu chiến lược** và **mức trưởng thành hiện tại**. Với tổ chức giai đoạn đầu, ngân sách hạn chế, mục tiêu cụ thể:
- **Data foundation** (governance, chất lượng) **gắn với use case ưu tiên** — không phải "boil the ocean".
- **AI literacy** cho lãnh đạo và người dùng mục tiêu → tăng adoption, giảm rủi ro.
Tạo **progression pathway**: nền tảng → use case đầu tiên thành công → mở rộng dần.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Building a proprietary foundation model from scratch — **Sai:** Vượt xa năng lực và ngân sách; không cần thiết khi có FM sẵn qua Amazon Bedrock.

- **C.** Deploying autonomous AI agents across all departments at the same time — **Sai:** Triển khai đồng loạt khi chưa có nền tảng governance và kỹ năng là rủi ro cao.

- **D.** Acquiring an AI startup before the company defines its AI strategy — **Sai:** Mua lại khi chưa có chiến lược dễ dẫn đến đầu tư không phù hợp mục tiêu.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) – Data quality, data governance, data silos

---

## Câu 54 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A retailer's AI personalization pilot produces poor recommendations. Customer data is split across separate systems for e-commerce, in-store loyalty, and customer support. Each system is owned by a different business unit and uses a different customer identifier.

Which action will MOST improve data readiness for this initiative?

### Các lựa chọn (Choices)
- [ ] **A.** Purchase a larger AI model that can compensate for incomplete customer profiles.
- [x] **B.** Break down the data silos by defining an enterprise data strategy with a common customer identifier, a shared data catalog, and data sharing agreements between business units.
- [ ] **C.** Let each business unit build its own separate personalization model by using only its own data.
- [ ] **D.** Delete older customer records so that the remaining data is smaller and easier to manage.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Break down the data silos by defining an enterprise data strategy with a common customer identifier, a shared data catalog, and data sharing agreements between business units.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Data silos** là rào cản lớn với AI: dữ liệu bị phân mảnh → **hồ sơ khách hàng không đầy đủ**, kết quả AI kém. Cải thiện **data readiness** gồm: **quality** (nhất quán, đầy đủ), **accessibility** (truy cập được với kiểm soát phù hợp), và **integration** (định danh chung / master data, data catalog, data sharing framework giữa các BU). Đây là quyết định chiến lược dữ liệu, không phải chỉ là vấn đề model.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Purchase a larger AI model that can compensate for incomplete customer profiles. — **Sai:** Model lớn hơn không tạo ra dữ liệu bị thiếu; vẫn "garbage in, garbage out".

- **C.** Let each business unit build its own separate personalization model by using only its own data. — **Sai:** Củng cố silo, trùng lặp chi phí và trải nghiệm khách hàng không nhất quán.

- **D.** Delete older customer records so that the remaining data is smaller and easier to manage. — **Sai:** Xóa dữ liệu không giải quyết vấn đề tích hợp và có thể mất thông tin giá trị.

#### 3. Tài liệu liên quan
- [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) – Data quality, data governance, data silos
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 55 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
An AI initiative to summarize customer support transcripts has been delayed for three months. The support, legal, and marketing teams disagree about who can approve the use of transcript data for AI, which purposes are allowed, and whether the data can be shared with other business units.

What will MOST effectively resolve this issue and prevent similar delays?

### Các lựa chọn (Choices)
- [ ] **A.** Allow the AI team to use any data it can technically access.
- [ ] **B.** Escalate every individual data request to the CEO for a decision.
- [x] **C.** Establish a data ownership and data sharing framework that assigns data owners and stewards, classifies data, and defines approved uses and the approval process for AI.
- [ ] **D.** Cancel all AI initiatives that require customer data.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Establish a data ownership and data sharing framework that assigns data owners and stewards, classifies data, and defines approved uses and the approval process for AI.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Data strategy, data ownership và data sharing framework** là nền tảng cho AI: xác định rõ **data owner** (chịu trách nhiệm quyết định), **data steward** (quản lý chất lượng/metadata), **phân loại dữ liệu** (public, internal, confidential, restricted), **mục đích sử dụng được phép** và **quy trình phê duyệt** nhất quán. Điều này giúp tăng tốc dự án AI một cách có kiểm soát thay vì đàm phán lại cho từng dự án.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Allow the AI team to use any data it can technically access. — **Sai:** "Truy cập được về kỹ thuật" ≠ "được phép sử dụng" — rủi ro vi phạm quyền riêng tư và quy định.

- **B.** Escalate every individual data request to the CEO for a decision. — **Sai:** Không scale và làm tắc nghẽn ở cấp điều hành.

- **D.** Cancel all AI initiatives that require customer data. — **Sai:** Phản ứng cực đoan, bỏ lỡ giá trị kinh doanh hợp pháp.

#### 3. Tài liệu liên quan
- [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) – Data quality, data governance, data silos
- [Multi_Account_Governance_ControlTower.md](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) – Governance ở quy mô enterprise

---

## Câu 56 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A company is planning its first GenAI applications. It has a small infrastructure team, expects highly variable demand during the first year, and wants to avoid large upfront capital expenditure.

Which infrastructure approach is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Purchase GPU servers for an on-premises data center sized for the expected peak demand.
- [ ] **B.** Build and operate a self-managed model hosting cluster on virtual machines.
- [ ] **C.** Wait for demand to stabilize before choosing any infrastructure.
- [x] **D.** Use fully managed AI services such as Amazon Bedrock, which provide access to foundation models through an API with consumption-based pricing and no infrastructure to manage.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Use fully managed AI services such as Amazon Bedrock, which provide access to foundation models through an API with consumption-based pricing and no infrastructure to manage.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Đánh giá **technology & infrastructure requirements** cho AI: với đội hạ tầng nhỏ, nhu cầu biến động và mong muốn tránh **CapEx**, dịch vụ **fully managed/serverless** như **Amazon Bedrock** là phù hợp nhất — không quản lý hạ tầng, scale theo nhu cầu, trả theo mức dùng (**OpEx**), truy cập nhiều foundation model qua một API. Khi cần mô hình tùy chỉnh sâu, có thể dùng **Amazon SageMaker AI** (managed ML platform).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Purchase GPU servers for an on-premises data center sized for the expected peak demand. — **Sai:** CapEx lớn, rủi ro dư thừa/thiếu công suất khi nhu cầu biến động, cần đội vận hành mạnh.

- **B.** Build and operate a self-managed model hosting cluster on virtual machines. — **Sai:** Gánh nặng vận hành lớn cho đội hạ tầng nhỏ.

- **C.** Wait for demand to stabilize before choosing any infrastructure. — **Sai:** Trì hoãn không cần thiết; dịch vụ managed cho phép bắt đầu nhỏ và scale linh hoạt.

#### 3. Tài liệu liên quan
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore
- [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) – Pricing models, Pricing Calculator, Cost Explorer, shared responsibility

---

## Câu 57 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
Six months after a company announced its AI strategy, momentum has stalled. Middle managers deprioritize AI projects in favor of their existing targets, and teams that experiment with AI receive no recognition.

Which leadership intervention will MOST effectively restore momentum?

### Các lựa chọn (Choices)
- [x] **A.** Have a visible executive sponsor connect AI goals to business objectives and performance incentives, and identify and empower AI champions in each business unit to drive adoption.
- [ ] **B.** Send a single company-wide email that reminds employees that AI is important.
- [ ] **C.** Assign the entire AI program to the IT department and remove business leaders from it.
- [ ] **D.** Pause the AI strategy until middle managers request AI tools on their own.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Have a visible executive sponsor connect AI goals to business objectives and performance incentives, and identify and empower AI champions in each business unit to drive adoption.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Executive sponsorship & leadership alignment** là yếu tố then chốt duy trì động lực: sponsor có thẩm quyền **gắn mục tiêu AI vào mục tiêu kinh doanh và cơ chế khuyến khích (KPI, incentive)** của quản lý cấp trung, loại bỏ rào cản và phân bổ nguồn lực. **AI champions** trong từng BU là "người dẫn đường" lan tỏa thực hành tốt, hỗ trợ đồng nghiệp và phản hồi vướng mắc. Trong AWS CAF, các năng lực này thuộc **People perspective** (transformational leadership, change acceleration).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Send a single company-wide email that reminds employees that AI is important. — **Sai:** Truyền thông một chiều, một lần không thay đổi ưu tiên hay hành vi.

- **C.** Assign the entire AI program to the IT department and remove business leaders from it. — **Sai:** AI transformation là vấn đề kinh doanh; tách business leaders ra làm giảm sự gắn kết và giá trị.

- **D.** Pause the AI strategy until middle managers request AI tools on their own. — **Sai:** Thụ động, để momentum tiếp tục mất đi.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 58 (Chọn nhiều đáp án (Multiple Choice) - Chọn 3)
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A bank is forming a team to deliver a customer-facing GenAI assistant that helps customers understand loan products.

Which THREE practices will BEST support the success of this cross-functional team? (Choose THREE.)

### Các lựa chọn (Choices)
- [ ] **A.** Have the technical team work alone and present the finished solution to legal and compliance only at launch.
- [x] **B.** Include business leads who are accountable for outcomes, technical experts, and legal and compliance representatives in the core team from the start of the project.
- [ ] **C.** Make accountability collective so that no individual is responsible for specific decisions.
- [x] **D.** Assign a single accountable owner for each decision area by using a RACI (responsible, accountable, consulted, informed) model.
- [ ] **E.** Keep the risk team out of design discussions to avoid slowing innovation.
- [x] **F.** Establish shared success metrics that both business and technical team members are measured against.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D, F**
> - **B.** Include business leads who are accountable for outcomes, technical experts, and legal and compliance representatives in the core team from the start of the project.
> - **D.** Assign a single accountable owner for each decision area by using a RACI (responsible, accountable, consulted, informed) model.
> - **F.** Establish shared success metrics that both business and technical team members are measured against.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Cross-functional teams** cho AI cần:
- **Đa dạng chuyên môn từ đầu**: business lead (chịu trách nhiệm kết quả), technical experts, legal/compliance, risk, UX… → phát hiện vấn đề sớm (governance by design).
- **Clear accountability**: mỗi lĩnh vực quyết định có **một người accountable** (RACI).
- **Shared success metrics** để business và kỹ thuật cùng hướng tới một mục tiêu.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Have the technical team work alone and present the finished solution to legal and compliance only at launch. — **Sai:** Đưa legal/compliance vào muộn → phát hiện vấn đề khi đã tốn chi phí, có thể phải làm lại.

- **C.** Make accountability collective so that no individual is responsible for specific decisions. — **Sai:** "Trách nhiệm của mọi người" thực tế là không ai chịu trách nhiệm.

- **E.** Keep the risk team out of design discussions to avoid slowing innovation. — **Sai:** Loại risk team khỏi thiết kế làm tăng rủi ro và thường làm **chậm hơn** về sau.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 59 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
After a company announced plans to use AI in its operations, rumors spread that large layoffs are coming, and employee engagement scores dropped.

Which communication strategy should leadership adopt?

### Các lựa chọn (Choices)
- [ ] **A.** Avoid discussing AI with employees until all implementation decisions are final.
- [ ] **B.** Announce that no job will ever change in any way, even though some roles will evolve.
- [x] **C.** Communicate transparently, early, and often: explain the goals of the AI initiatives, implementation timelines, expected outcomes, which roles will change and how, and the reskilling commitments, and provide two-way channels for questions and feedback.
- [ ] **D.** Communicate only with senior managers and let information reach employees informally.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Communicate transparently, early, and often: explain the goals of the AI initiatives, implementation timelines, expected outcomes, which roles will change and how, and the reskilling commitments, and provide two-way channels for questions and feedback.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Transparent communication strategy** giải quyết lo ngại của workforce bằng cách: nói rõ **mục tiêu** (vì sao dùng AI), **timeline triển khai**, **kỳ vọng kết quả**, **tác động đến vai trò** (vai trò nào thay đổi, thay đổi thế nào), **cam kết reskilling/upskilling**, và **kênh hai chiều** để hỏi đáp, phản hồi. Sự im lặng hoặc hứa hẹn thiếu trung thực đều làm tăng tin đồn và mất niềm tin.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Avoid discussing AI with employees until all implementation decisions are final. — **Sai:** Khoảng trống thông tin sẽ bị lấp đầy bởi tin đồn; lo ngại tăng thêm.

- **B.** Announce that no job will ever change in any way, even though some roles will evolve. — **Sai:** Hứa hẹn không trung thực sẽ phá hủy niềm tin khi thay đổi thực sự xảy ra.

- **D.** Communicate only with senior managers and let information reach employees informally. — **Sai:** Thông tin truyền miệng không chính thức dễ bị bóp méo và thiếu nhất quán.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 60 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
In a highly risk-averse company, teams avoid proposing AI experiments because they fear that a failed experiment will harm their careers. As a result, very few AI ideas reach the pilot stage.

Which leadership intervention BEST addresses this cultural barrier?

### Các lựa chọn (Choices)
- [ ] **A.** Require every AI experiment to guarantee a positive ROI before it can start.
- [x] **B.** Create a safe-to-fail experimentation program with clear guardrails and small budgets, recognize teams that share lessons from stopped pilots, and have leaders openly model experimentation.
- [ ] **C.** Publicly review failed experiments to identify the responsible individuals.
- [ ] **D.** Outsource all AI experimentation to external consultants so that internal teams carry no risk.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Create a safe-to-fail experimentation program with clear guardrails and small budgets, recognize teams that share lessons from stopped pilots, and have leaders openly model experimentation.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các **rào cản văn hóa** phổ biến: **risk aversion, resistance to change, fear of failure**. Can thiệp lãnh đạo hiệu quả: tạo **môi trường an toàn để thử nghiệm** (safe-to-fail) với **guardrails** (phạm vi, ngân sách nhỏ, governance rõ), **ghi nhận việc học hỏi** từ thử nghiệm dừng lại (không chỉ thành công), lãnh đạo **làm gương**. Điều này tạo **psychological safety** và tăng số lượng ý tưởng chất lượng đi vào pipeline.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Require every AI experiment to guarantee a positive ROI before it can start. — **Sai:** Yêu cầu đảm bảo ROI trước khi thử nghiệm triệt tiêu tinh thần thử nghiệm — mục đích của experiment là học.

- **C.** Publicly review failed experiments to identify the responsible individuals. — **Sai:** "Tìm người có lỗi" làm tăng nỗi sợ thất bại — ngược với mục tiêu.

- **D.** Outsource all AI experimentation to external consultants so that internal teams carry no risk. — **Sai:** Không xây dựng năng lực nội bộ và không thay đổi văn hóa.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 61 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A company with 20,000 employees wants to accelerate AI literacy across the enterprise within one year. Employees range from executives to frontline staff, and many have never used AI tools.

Which workforce development approach is MOST effective?

### Các lựa chọn (Choices)
- [ ] **A.** Require every employee to complete an advanced course on how to build neural networks.
- [ ] **B.** Send all employees a link to a public video about AI and consider the training complete.
- [ ] **C.** Train only the data science team, because other employees do not need AI skills.
- [x] **D.** Implement role-based learning paths (executives, managers, practitioners, and frontline staff), combine them with hands-on activities such as hackathons and proof of concept (POC) programs, and include responsible AI training for everyone.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Implement role-based learning paths (executives, managers, practitioners, and frontline staff), combine them with hands-on activities such as hackathons and proof of concept (POC) programs, and include responsible AI training for everyone.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Phát triển **AI literacy toàn doanh nghiệp** hiệu quả cần: **role-based learning paths** (nội dung phù hợp từng vai trò — chiến lược cho lãnh đạo, ứng dụng cho nhân viên), **học qua thực hành** (hackathon, POC program, sandbox với công cụ được phê duyệt), và **responsible AI training** cho tất cả (data handling, nhận biết hallucination, khi nào cần human review). Có thể đo lường bằng tỷ lệ hoàn thành, mức độ sử dụng công cụ AI và số ý tưởng use case được đề xuất.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Require every employee to complete an advanced course on how to build neural networks. — **Sai:** Nội dung quá kỹ thuật, không phù hợp đa số vai trò.

- **B.** Send all employees a link to a public video about AI and consider the training complete. — **Sai:** Một video thụ động không tạo kỹ năng hay thay đổi hành vi.

- **C.** Train only the data science team, because other employees do not need AI skills. — **Sai:** AI adoption cần năng lực ở mọi cấp; người dùng nghiệp vụ là người xác định use case và tạo giá trị.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 62 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
An insurer is introducing AI to automate routine parts of claims processing. Leadership wants to redesign the role of claims adjusters to balance human strengths with AI capabilities.

Which TWO decisions BEST achieve this balance? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Redeploy adjusters to oversee AI recommendations and handle complex or exception cases that require judgment, empathy, and negotiation.
- [ ] **B.** Remove humans from the process entirely, including for sensitive claims such as claims that involve bereavement.
- [ ] **C.** Require adjusters to manually redo every AI output from scratch to double-check the AI.
- [x] **D.** Use AI to triage claims and draft routine assessments, while humans make the final decision on high-impact or ambiguous claims.
- [ ] **E.** Assign adjusters only to manual data entry tasks that the AI does not yet support.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, D**
> - **A.** Redeploy adjusters to oversee AI recommendations and handle complex or exception cases that require judgment, empathy, and negotiation.
> - **D.** Use AI to triage claims and draft routine assessments, while humans make the final decision on high-impact or ambiguous claims.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Chuyển đổi vai trò con người từ **thao tác thủ công** sang **giám sát (human oversight) và cộng tác với AI**:
- **AI** xử lý khối lượng lớn, tác vụ lặp lại: triage, tóm tắt, soạn thảo đánh giá thường quy.
- **Con người** tập trung vào thế mạnh: **critical thinking, empathy, creativity, đàm phán**, ra quyết định cuối cho trường hợp phức tạp/high-impact.
Mô hình **human-in-the-loop / human-on-the-loop** này vừa tăng năng suất vừa duy trì chất lượng và trách nhiệm.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Remove humans from the process entirely, including for sensitive claims such as claims that involve bereavement. — **Sai:** Loại bỏ hoàn toàn con người trong tình huống nhạy cảm làm tổn hại trải nghiệm khách hàng và rủi ro sai sót không được kiểm soát.

- **C.** Require adjusters to manually redo every AI output from scratch to double-check the AI. — **Sai:** Làm lại toàn bộ output triệt tiêu giá trị AI; oversight nên dựa trên rủi ro và sampling.

- **E.** Assign adjusters only to manual data entry tasks that the AI does not yet support. — **Sai:** Giao việc giá trị thấp nhất, lãng phí chuyên môn và làm giảm động lực.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) – AI/ML fundamentals & Responsible AI

---

## Câu 63 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A company is following the AWS Cloud Adoption Framework (AWS CAF) iterative transformation journey for AI. It has already identified and prioritized AI opportunities, and it has aligned stakeholders and addressed key capability gaps. The company now wants to deliver its first pilots in production and demonstrate incremental business value as a short-term win.

Which phase of the transformation journey is the company entering?

### Các lựa chọn (Choices)
- [ ] **A.** Envision
- [ ] **B.** Align
- [x] **C.** Launch
- [ ] **D.** Scale

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Launch

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
AWS CAF đề xuất 4 giai đoạn **lặp và tăng dần** (iterative & incremental):

| Phase | Trọng tâm |
|---|---|
| **Envision** | Xác định và ưu tiên cơ hội chuyển đổi gắn với mục tiêu kinh doanh |
| **Align** | Xác định capability gaps theo 6 perspectives, dependencies, đồng thuận stakeholder |
| **Launch** | Đưa **pilot vào production**, chứng minh **giá trị tăng dần** (short-term wins) |
| **Scale** | Mở rộng pilot ra quy mô/phạm vi mong muốn, **duy trì lợi ích** |

*Lưu ý:* exam guide AIB-C01 dùng ví dụ "envision, experiment, launch, scale" — bản chất giống nhau: bắt đầu nhỏ, chứng minh giá trị, rồi mở rộng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** Envision — **Sai:** Envision là giai đoạn xác định và ưu tiên cơ hội — công ty đã làm xong.

- **B.** Align — **Sai:** Align là giai đoạn xử lý gap và đồng thuận stakeholder — cũng đã xong.

- **D.** Scale — **Sai:** Scale là mở rộng **sau khi** pilot đã chứng minh giá trị trong production.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI

---

## Câu 64 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A large company has several business units that run AI projects independently. Teams duplicate effort, apply inconsistent governance, and rarely share lessons learned. Leadership wants to scale AI across the enterprise while keeping business units close to their own use cases.

Which approach is MOST appropriate?

### Các lựa chọn (Choices)
- [x] **A.** Establish an AI center of excellence (CoE) that provides shared standards, reusable platforms and components, governance guidance, and enablement, while business units own and deliver their use cases (a hub-and-spoke model).
- [ ] **B.** Centralize all AI development in a single team that delivers every use case for the entire company.
- [ ] **C.** Allow each business unit to continue independently, with no shared standards or coordination.
- [ ] **D.** Prohibit business units from running AI projects until the CoE has a full staff.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Establish an AI center of excellence (CoE) that provides shared standards, reusable platforms and components, governance guidance, and enablement, while business units own and deliver their use cases (a hub-and-spoke model).

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AI Center of Excellence (CoE)** là cơ chế phổ biến để **scale AI**: cung cấp **standards, best practices, nền tảng & thành phần tái sử dụng**, hướng dẫn governance, đào tạo, chia sẻ bài học; kết hợp mô hình **hub-and-spoke** (CoE là hub, BU là spoke sở hữu use case) để cân bằng **tính nhất quán** và **tốc độ/gần nghiệp vụ**. CoE cũng là cơ chế **cross-functional collaboration** (business, tech, legal, risk).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** Centralize all AI development in a single team that delivers every use case for the entire company. — **Sai:** Tập trung hoàn toàn tạo **nút thắt cổ chai** và xa rời nhu cầu nghiệp vụ.

- **C.** Allow each business unit to continue independently, with no shared standards or coordination. — **Sai:** Duy trì vấn đề trùng lặp và governance không nhất quán.

- **D.** Prohibit business units from running AI projects until the CoE has a full staff. — **Sai:** Dừng toàn bộ làm mất momentum; CoE nên hỗ trợ, không chặn.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [Multi_Account_Governance_ControlTower.md](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) – Governance ở quy mô enterprise

---

## Câu 65 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Business Readiness, Leadership, and AI Transformation*

### Đề bài (Question)
A GenAI pilot for internal knowledge search succeeded with 200 users. The company now plans to make it available to 30,000 employees as a production-grade, business-critical service.

Which set of considerations is MOST important for this transition?

### Các lựa chọn (Choices)
- [ ] **A.** None. A successful pilot can be scaled by simply giving more users access.
- [ ] **B.** Only the per-user license cost, because the technology has already been proven.
- [ ] **C.** Only the user interface design, because adoption depends mostly on appearance.
- [x] **D.** Production governance (risk assessment, access controls, guardrails, audit), operational requirements (support model, monitoring, incident response, cost controls at higher volume), continuous feedback mechanisms and success metrics, and business continuity planning, introduced through a phased rollout.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Production governance (risk assessment, access controls, guardrails, audit), operational requirements (support model, monitoring, incident response, cost controls at higher volume), continuous feedback mechanisms and success metrics, and business continuity planning, introduced through a phased rollout.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Chuyển từ **experimental** sang **production-grade** cần bổ sung những gì pilot thường bỏ qua:
- **Governance**: đánh giá rủi ro, access control theo vai trò, guardrails, audit logging, tuân thủ.
- **Operational requirements**: mô hình hỗ trợ, monitoring chất lượng/hiệu năng, incident response, **cost controls** khi lưu lượng tăng (chi phí consumption-based tăng theo usage).
- **Continuous feedback & success metrics**: thu thập phản hồi người dùng, theo dõi KPI giá trị dài hạn.
- **Business continuity**: phương án dự phòng, rollout theo giai đoạn, rollback.
Pilot nhỏ thường không phản ánh vấn đề về dữ liệu, quyền truy cập và chi phí ở quy mô lớn.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** None. A successful pilot can be scaled by simply giving more users access. — **Sai:** Scale gấp 150 lần mà không chuẩn bị governance và vận hành rất rủi ro.

- **B.** Only the per-user license cost, because the technology has already been proven. — **Sai:** Chi phí chỉ là một yếu tố; còn governance, vận hành, continuity.

- **C.** Only the user interface design, because adoption depends mostly on appearance. — **Sai:** UI quan trọng nhưng không phải yếu tố quyết định cho dịch vụ business-critical.

#### 3. Tài liệu liên quan
- [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) – AI business strategy, KPI, ROI, CAF-AI
- [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) – Amazon Bedrock, Guardrails, Knowledge Bases, Agents, AgentCore

---

## Bảng đáp án (Answer Key)

| Câu | Đáp án | Domain |
|---|---|---|
| 1 | B | Domain 1 |
| 2 | D | Domain 1 |
| 3 | B, D | Domain 1 |
| 4 | A | Domain 1 |
| 5 | C | Domain 1 |
| 6 | B | Domain 1 |
| 7 | D | Domain 1 |
| 8 | A | Domain 1 |
| 9 | C | Domain 1 |
| 10 | B | Domain 1 |
| 11 | D | Domain 1 |
| 12 | B, E | Domain 1 |
| 13 | C | Domain 1 |
| 14 | D | Domain 1 |
| 15 | C, D | Domain 1 |
| 16 | B | Domain 1 |
| 17 | A | Domain 2 |
| 18 | C | Domain 2 |
| 19 | D | Domain 2 |
| 20 | A, C | Domain 2 |
| 21 | B | Domain 2 |
| 22 | A | Domain 2 |
| 23 | C | Domain 2 |
| 24 | D | Domain 2 |
| 25 | A | Domain 2 |
| 26 | B | Domain 2 |
| 27 | C | Domain 2 |
| 28 | B, E | Domain 2 |
| 29 | A | Domain 2 |
| 30 | D | Domain 2 |
| 31 | B | Domain 2 |
| 32 | C | Domain 2 |
| 33 | A, D | Domain 2 |
| 34 | A | Domain 2 |
| 35 | B | Domain 3 |
| 36 | A | Domain 3 |
| 37 | C | Domain 3 |
| 38 | B, D | Domain 3 |
| 39 | D | Domain 3 |
| 40 | A | Domain 3 |
| 41 | B | Domain 3 |
| 42 | C | Domain 3 |
| 43 | D | Domain 3 |
| 44 | B, D, F | Domain 3 |
| 45 | B | Domain 3 |
| 46 | A | Domain 3 |
| 47 | C | Domain 3 |
| 48 | D | Domain 3 |
| 49 | C, E | Domain 3 |
| 50 | B | Domain 3 |
| 51 | A | Domain 4 |
| 52 | C | Domain 4 |
| 53 | B, E | Domain 4 |
| 54 | B | Domain 4 |
| 55 | C | Domain 4 |
| 56 | D | Domain 4 |
| 57 | A | Domain 4 |
| 58 | B, D, F | Domain 4 |
| 59 | C | Domain 4 |
| 60 | B | Domain 4 |
| 61 | D | Domain 4 |
| 62 | A, D | Domain 4 |
| 63 | C | Domain 4 |
| 64 | A | Domain 4 |
| 65 | D | Domain 4 |
