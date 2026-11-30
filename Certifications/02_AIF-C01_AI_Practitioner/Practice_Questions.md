# AWS Certified AI Practitioner (AIF-C01) - Original Practice Set 1

> **Tổng số câu hỏi:** 65 câu  
> **Nguồn:** Tự biên soạn bởi AWS_XBrain_Note (không sao chép đề thi thật / đề thương mại), bám theo exam guide chính thức AIF-C01  
> **Chế độ:** Review Mode (Kèm đáp án & lời giải chi tiết vì sao đúng / sai)  

## Thông tin bài thi & phân bổ câu hỏi

Theo exam guide chính thức AIF-C01 (bản 1.2, công bố 29/10/2026): đề thi gồm **65 câu** (**50 câu tính điểm + 15 câu không tính điểm**, không được đánh dấu), thang điểm **100–1.000**, **điểm đạt 700**, mô hình chấm **compensatory** (không cần đạt từng domain). Chỉ có **2 dạng câu hỏi**: **Multiple choice** (1 đáp án đúng / 4 lựa chọn) và **Multiple response** (≥ 2 đáp án đúng / ≥ 5 lựa chọn) — exam guide AIF-C01 hiện **không** liệt kê dạng ordering hay matching nên bộ đề này không có hai dạng đó.

| Domain | Tỷ trọng | Số câu | Task statements được bao phủ |
|---|---|---|---|
| Domain 1 – Fundamentals of AI and ML | 20% | 13 | 1.1 (khái niệm, loại inference, loại dữ liệu, loại học), 1.2 (use case, khi nào không nên dùng ML, AWS AI services, ML truyền thống vs FM), 1.3 (MLOps, metrics, managed vs self-hosted, công cụ theo từng giai đoạn) |
| Domain 2 – Fundamentals of GenAI | 24% | 16 | 2.1 (tokens, chunking, embeddings, diffusion, vòng đời FM, token pricing, context engineering, MCP, multi-agent), 2.2 (hallucination, nondeterminism, chọn model, business metrics), 2.3 (Bedrock, AgentCore, Kiro, Strands Agents, Amazon Quick, Provisioned Throughput) |
| Domain 3 – Applications of Foundation Models | 28% | 18 | 3.1 (inference parameters, RAG, vector stores, distillation, prompt caching, agents), 3.2 (few-shot, CoT, negative prompt, rủi ro prompt, Bedrock Prompt Management), 3.3 (continued pre-training, RLHF, chuẩn bị dữ liệu), 3.4 (ROUGE/BLEU/BERTScore, LLM-as-a-judge, đánh giá RAG, business alignment metrics) |
| Domain 4 – Guidelines for Responsible AI | 14% | 9 | 4.1 (Guardrails, bias/variance, SageMaker Clarify, rủi ro pháp lý, sustainability), 4.2 (Model Cards, transparency vs performance, human-centered design) |
| Domain 5 – Security, Compliance, and Governance for AI Solutions | 14% | 9 | 5.1 (PrivateLink, Macie, shared responsibility, AgentCore Identity, Policy in AgentCore, grounding), 5.2 (CloudTrail + invocation logging, AWS Artifact, Generative AI Security Scoping Matrix) |
| **Tổng** | **100%** | **65** | 12 câu multiple response (~18%) |

> **Lưu ý cập nhật (11/2026):** Exam guide AIF-C01 dùng tên **Amazon Quick** (ra mắt 10/2025 dưới tên *Amazon Quick Suite*). Ngày 09/11/2026 AWS đổi tên dịch vụ thành **AWS Quick** — đề thi có thể vẫn dùng tên cũ trong một thời gian. Các dịch vụ mới được bổ sung vào guide: **Kiro**, **Strands Agents**, **Amazon Bedrock AgentCore**, **Amazon Nova**, **AWS Transform**.

---

## Câu 1 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company currently maintains separate ML models for sentiment analysis, text summarization, and email drafting. Each model required its own labeled dataset and training process.

Which advantage would a generative AI foundation model provide in this situation?

### Các lựa chọn (Choices)
- [x] **A.** A single pre-trained model can be adapted to many different tasks through prompts, often without task-specific training
- [ ] **B.** It guarantees factually correct output for every task
- [ ] **C.** It produces identical output every time for the same input
- [ ] **D.** It removes the need to evaluate model output before production use

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** A single pre-trained model can be adapted to many different tasks through prompts, often without task-specific training

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Ưu điểm của GenAI trong exam guide: **adaptability** (một FM làm được nhiều tác vụ), **responsiveness**, **conversational capabilities**, **khả năng sinh nội dung**. Nhờ **in-context learning** (zero-/few-shot prompting), một FM đã pre-train có thể chuyển sang tác vụ mới chỉ bằng cách đổi prompt — giảm nhu cầu thu thập dữ liệu gán nhãn và huấn luyện riêng cho từng tác vụ.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *It guarantees factually correct output for every task* — FM có thể **hallucinate** — không có đảm bảo chính xác tuyệt đối.
- **C.** *It produces identical output every time for the same input* — FM vốn **nondeterministic**; output có thể khác nhau giữa các lần gọi.
- **D.** *It removes the need to evaluate model output before production use* — Vẫn cần đánh giá (benchmark, human evaluation, LLM-as-a-judge) trước khi đưa vào production.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 2 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A development team built an AI agent by using the open-source Strands Agents SDK. The team now needs to run the agent in production with isolated user sessions, managed short-term and long-term memory, secure access to tools, and built-in observability, without managing servers.

Which AWS offering BEST meets these requirements?

### Các lựa chọn (Choices)
- [x] **A.** Amazon Bedrock AgentCore
- [ ] **B.** Kiro
- [ ] **C.** Amazon Quick
- [ ] **D.** Amazon SageMaker Canvas

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Amazon Bedrock AgentCore

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Bedrock AgentCore** là tập dịch vụ managed để **deploy và vận hành agent an toàn ở quy mô lớn**, **không phụ thuộc framework** (Strands Agents, LangGraph, CrewAI…) và **không phụ thuộc model**:

| Thành phần | Vai trò |
|---|---|
| **Runtime** | Chạy agent serverless, **session isolation**, phiên dài |
| **Memory** | Short-term & long-term memory |
| **Gateway** | Biến API/Lambda thành tool (MCP) |
| **Identity** | Danh tính agent, quản lý credential/OAuth |
| **Observability** | Trace, metric, log của agent |
| **Code Interpreter / Browser** | Tool sandbox tích hợp |
| **Policy** | Kiểm soát tất định các tool call qua Gateway |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Kiro* — Kiro là **agentic IDE** hỗ trợ developer viết code (spec-driven development), không phải nền tảng runtime để vận hành agent trong production.
- **C.** *Amazon Quick* — Amazon Quick (nay là **AWS Quick**, cập nhật 11/2026) là workspace agentic cho người dùng doanh nghiệp (chat agent, research, BI, automation), không phải nơi deploy agent tự viết bằng SDK.
- **D.** *Amazon SageMaker Canvas* — Canvas là công cụ ML **no-code** cho business analyst, không host agent.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 3 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A financial services company runs applications in private subnets of a VPC that have no internet access. The applications must call Amazon Bedrock APIs, and the security team requires that this traffic does not traverse the public internet.

Which solution meets this requirement?

### Các lựa chọn (Choices)
- [ ] **A.** Add a NAT gateway to the VPC and route Bedrock traffic through it
- [x] **B.** Create an interface VPC endpoint for Amazon Bedrock by using AWS PrivateLink
- [ ] **C.** Attach an internet gateway and restrict traffic with security groups
- [ ] **D.** Place an Amazon CloudFront distribution in front of Amazon Bedrock

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Create an interface VPC endpoint for Amazon Bedrock by using AWS PrivateLink

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS PrivateLink – interface VPC endpoint** tạo ENI với private IP trong subnet; ứng dụng gọi Bedrock API (bedrock-runtime, bedrock-agent-runtime…) **qua mạng AWS**, không cần internet gateway/NAT. Có thể gắn **endpoint policy** để giới hạn quyền, kết hợp IAM condition `aws:SourceVpce`. SageMaker AI cũng hỗ trợ PrivateLink tương tự.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Add a NAT gateway to the VPC and route Bedrock traffic through it* — NAT gateway cho phép subnet private ra **internet** — lưu lượng vẫn đi qua endpoint công khai, trái yêu cầu.
- **C.** *Attach an internet gateway and restrict traffic with security groups* — Internet gateway đưa traffic ra internet; security group không thay đổi đường đi của traffic.
- **D.** *Place an Amazon CloudFront distribution in front of Amazon Bedrock* — CloudFront là CDN cho nội dung tới người dùng cuối, không phải cơ chế kết nối private từ VPC tới API dịch vụ AWS.

#### 3. Tài liệu liên quan
- [VPC Networking](../../AWS_Services/VPC_Networking.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 4 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A team of prompt engineers maintains dozens of prompts used by several applications. The team wants to store prompts centrally with variables, compare prompt variants side by side across models, create immutable versions, and have each application reference a specific approved version.

Which AWS capability BEST meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Bedrock Guardrails
- [ ] **B.** Amazon Bedrock Knowledge Bases
- [ ] **C.** Storing prompts as plain text files on each application server
- [x] **D.** Amazon Bedrock Prompt Management

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon Bedrock Prompt Management

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Bedrock Prompt Management** cho phép:
- Tạo prompt với **variables** (template), chọn model và inference parameters.
- **So sánh variants** của prompt để thử nghiệm.
- Tạo **version** (snapshot bất biến) và gọi prompt theo **ARN + version** từ ứng dụng hoặc Bedrock Flows.

⇒ Hỗ trợ chiến lược **prompt versioning & management** — dễ rollback, kiểm soát thay đổi, governance.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon Bedrock Guardrails* — Guardrails định nghĩa chính sách an toàn nội dung, không lưu/version prompt.
- **B.** *Amazon Bedrock Knowledge Bases* — Knowledge Bases dùng cho RAG trên tài liệu, không quản lý prompt.
- **C.** *Storing prompts as plain text files on each application server* — Phân tán, khó version và so sánh, không có tích hợp trực tiếp với Bedrock ⇒ nhiều công vận hành hơn.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 5 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company wants its foundation model to produce answers that align better with human preferences for helpfulness and tone. Human reviewers compare several responses to the same prompt and rank them. These rankings are used to train a reward model, which then guides further optimization of the foundation model.

Which technique does this describe?

### Các lựa chọn (Choices)
- [x] **A.** Reinforcement learning from human feedback (RLHF)
- [ ] **B.** Retrieval Augmented Generation (RAG)
- [ ] **C.** Unsupervised clustering
- [ ] **D.** Continued pre-training

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Reinforcement learning from human feedback (RLHF)

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**RLHF**: (1) con người **so sánh/xếp hạng** nhiều câu trả lời → (2) huấn luyện **reward model** dự đoán sở thích con người → (3) tối ưu FM bằng **reinforcement learning** theo reward model. Kết quả: model hữu ích, an toàn và phù hợp kỳ vọng con người hơn. **Amazon SageMaker Ground Truth** có thể dùng để thu thập phản hồi của con người cho RLHF.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Retrieval Augmented Generation (RAG)* — RAG bổ sung context từ tài liệu tại thời điểm inference, không huấn luyện model theo đánh giá của con người.
- **C.** *Unsupervised clustering* — Clustering tìm nhóm trong dữ liệu không nhãn, không liên quan xếp hạng phản hồi.
- **D.** *Continued pre-training* — Continued pre-training dùng dữ liệu không nhãn, không dùng xếp hạng ưu tiên của con người.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)

---

## Câu 6 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A retailer's customer-service agent can call a refund tool through an Amazon Bedrock AgentCore Gateway. The company requires a deterministic control, enforced outside the agent's code and independent of the model's reasoning, that allows the refund tool to be called only when the refund amount is 500 USD or less.

Which solution meets this requirement?

### Các lựa chọn (Choices)
- [ ] **A.** Add an instruction to the system prompt that tells the agent never to issue refunds above 500 USD
- [x] **B.** Define a rule with Policy in Amazon Bedrock AgentCore and attach the policy engine to the gateway in enforce mode
- [ ] **C.** Configure a denied topic for refunds in Amazon Bedrock Guardrails
- [ ] **D.** Store previous refund decisions in AgentCore Memory

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Define a rule with Policy in Amazon Bedrock AgentCore and attach the policy engine to the gateway in enforce mode

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Policy in Amazon Bedrock AgentCore** cho phép định nghĩa quy tắc (dựa trên **Cedar**, có thể soạn bằng ngôn ngữ tự nhiên) mà **AgentCore Gateway đánh giá trên mỗi tool call trước khi tool chạy** — bao gồm điều kiện trên **tham số đầu vào** của tool (ví dụ amount ≤ 500). Cơ chế mặc định từ chối (default deny), nằm **ngoài code và ngoài suy luận của LLM** ⇒ kiểm soát **tất định**, chống được prompt injection. Gateway phải ở chế độ **ENFORCE** để chính sách có hiệu lực.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Add an instruction to the system prompt that tells the agent never to issue refunds above 500 USD* — Chỉ dẫn trong prompt là **xác suất**, có thể bị bỏ qua hoặc bị prompt injection vượt qua — không tất định.
- **C.** *Configure a denied topic for refunds in Amazon Bedrock Guardrails* — Guardrails lọc **nội dung** văn bản; không kiểm tra tham số của tool call và sẽ chặn cả chủ đề hoàn tiền hợp lệ.
- **D.** *Store previous refund decisions in AgentCore Memory* — Memory không phải cơ chế phân quyền/kiểm soát tool call.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 7 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A contact center records thousands of customer phone calls every day. The operations manager wants to automatically convert each recording into text and then determine whether the customer expressed positive, negative, neutral, or mixed sentiment. The company has no ML expertise and wants to use fully managed AWS AI services.

Which combination of AWS services meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Polly and Amazon Comprehend
- [ ] **B.** Amazon Transcribe and Amazon Translate
- [x] **C.** Amazon Transcribe and Amazon Comprehend
- [ ] **D.** Amazon Lex and Amazon Rekognition

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Amazon Transcribe and Amazon Comprehend

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Amazon Transcribe**: speech-to-text (ASR) cho file ghi âm/stream.
- **Amazon Comprehend**: NLP managed — **sentiment analysis** (POSITIVE/NEGATIVE/NEUTRAL/MIXED), entity, key phrase, PII detection, custom classification.

(Ngoài ra Transcribe Call Analytics cũng cung cấp sentiment cho cuộc gọi; nhưng trong các phương án đã cho, cặp Transcribe + Comprehend là đáp án duy nhất đúng.)

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon Polly and Amazon Comprehend* — Amazon Polly làm chiều ngược lại: **text-to-speech**, không chuyển ghi âm thành văn bản.
- **B.** *Amazon Transcribe and Amazon Translate* — Amazon Translate dịch ngôn ngữ, không phân tích sentiment.
- **D.** *Amazon Lex and Amazon Rekognition* — Amazon Lex xây chatbot hội thoại; Amazon Rekognition phân tích ảnh/video — không phù hợp phân tích sentiment ghi âm.

#### 3. Tài liệu liên quan
- [AI & Machine Learning Services](../../AWS_Services/AI_Machine_Learning_Services.md)

---

## Câu 8 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A team deployed a product recommendation model six months ago. Over time, click-through rates have dropped because customer preferences and the product catalog have changed, even though the model code has not changed.

Which MLOps practice BEST addresses this issue?

### Các lựa chọn (Choices)
- [ ] **A.** Increase the instance size of the inference endpoint
- [x] **B.** Continuously monitor production data and model quality for drift, and retrain the model with recent data when drift is detected
- [ ] **C.** Roll back to the first version of the model that was trained
- [ ] **D.** Freeze the training dataset so that future versions remain consistent

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Continuously monitor production data and model quality for drift, and retrain the model with recent data when drift is detected

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Hiện tượng chất lượng giảm do dữ liệu thực tế thay đổi gọi là **data drift / concept drift**. Thực hành MLOps chuẩn: **model monitoring** (ví dụ **Amazon SageMaker Model Monitor** theo dõi data quality, model quality, bias drift, feature attribution drift) + **tự động retrain** qua pipeline lặp lại được (**SageMaker Pipelines**, **Model Registry**).

Các khái niệm MLOps trong exam guide: experimentation, repeatable processes, scalable systems, quản lý technical debt, production readiness, **model monitoring**, **model re-training**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Increase the instance size of the inference endpoint* — Tăng kích thước instance cải thiện **độ trễ/throughput**, không khắc phục chất lượng dự đoán giảm do dữ liệu thay đổi.
- **C.** *Roll back to the first version of the model that was trained* — Phiên bản cũ hơn được huấn luyện trên dữ liệu còn cũ hơn ⇒ càng lệch với hành vi hiện tại.
- **D.** *Freeze the training dataset so that future versions remain consistent* — Đóng băng dữ liệu khiến mô hình **không thể thích nghi** với thay đổi — ngược với mục tiêu.

#### 3. Tài liệu liên quan
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)

---

## Câu 9 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A data scientist trains a model that achieves 99% accuracy on the training dataset but only 68% accuracy on a held-out test dataset.

Which statement BEST describes the problem and an appropriate response?

### Các lựa chọn (Choices)
- [ ] **A.** The model is underfitting (high bias); train a more complex model for longer
- [ ] **B.** The test dataset is too large; reduce it until the accuracy matches the training accuracy
- [x] **C.** The model is overfitting (high variance); use more diverse training data, regularization, or a simpler model
- [ ] **D.** The model has data drift; redeploy the same model to a new endpoint

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** The model is overfitting (high variance); use more diverse training data, regularization, or a simpler model

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
| Tình trạng | Train | Test | Ý nghĩa |
|---|---|---|---|
| **Overfitting** | Rất tốt | Kém | **High variance** – học thuộc nhiễu, không tổng quát hóa |
| **Underfitting** | Kém | Kém | **High bias** – model quá đơn giản |
| **Good fit** | Tốt | Tốt | Cân bằng bias–variance |

Khắc phục overfitting: thêm dữ liệu đa dạng/data augmentation, regularization, early stopping, giảm độ phức tạp model, feature selection. Overfitting cũng có thể khiến model **kém chính xác với các nhóm nhân khẩu học** ít xuất hiện trong dữ liệu.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *The model is underfitting (high bias); train a more complex model for longer* — Underfitting thể hiện bằng hiệu năng **kém trên cả tập train**; ở đây train 99% nên không phải underfitting. Train lâu hơn còn làm overfitting nặng hơn.
- **B.** *The test dataset is too large; reduce it until the accuracy matches the training accuracy* — Thao túng tập test chỉ che giấu vấn đề, không làm model tổng quát tốt hơn.
- **D.** *The model has data drift; redeploy the same model to a new endpoint* — Drift xảy ra sau khi triển khai khi dữ liệu thực tế thay đổi; đổi endpoint không thay đổi model.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 10 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A product team tests a generative AI assistant that answers questions about the company's warranty terms. The team observes two problems:

1. When the same question is submitted several times, the assistant returns differently worded and sometimes contradictory answers.
2. The assistant sometimes cites a warranty clause that does not exist in any company document.

Which limitations of generative AI do these observations demonstrate? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Underfitting
- [ ] **B.** Data residency
- [x] **C.** Nondeterminism
- [ ] **D.** Cold start latency
- [x] **E.** Hallucination

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, E**
> - **C.** Nondeterminism
> - **E.** Hallucination

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
1. **Nondeterminism**: FM lấy mẫu token theo xác suất ⇒ cùng prompt có thể cho output khác nhau (giảm bằng temperature thấp, prompt rõ ràng).
2. **Hallucination**: model tạo nội dung **nghe hợp lý nhưng sai/bịa đặt** (ở đây là điều khoản không tồn tại). Giảm bằng **RAG grounding**, **contextual grounding check** của Bedrock Guardrails, yêu cầu trích dẫn nguồn, human review.

Các nhược điểm khác của GenAI trong exam guide: **interpretability** thấp, **inaccuracy**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Underfitting* — Underfitting là model quá đơn giản, hoạt động kém trên cả dữ liệu huấn luyện — không mô tả hiện tượng trả lời khác nhau hoặc bịa nội dung.
- **B.** *Data residency* — Data residency là yêu cầu về **vị trí lưu trữ dữ liệu**, không phải giới hạn chất lượng output.
- **D.** *Cold start latency* — Cold start là độ trễ khởi động hạ tầng, không liên quan nội dung câu trả lời.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 11 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company wants to evaluate thousands of responses from candidate foundation models for correctness, completeness, and helpfulness. Hiring enough human reviewers is too slow and expensive, and many responses do not have a single reference answer.

Which approach in Amazon Bedrock Model Evaluation BEST meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Use only the BLEU metric against a single reference answer for each response
- [x] **B.** Use an LLM-as-a-judge evaluation job in which another foundation model scores the responses against defined metrics
- [ ] **C.** Measure the average response latency of each model
- [ ] **D.** Deploy each model to production and wait for customer complaints

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Use an LLM-as-a-judge evaluation job in which another foundation model scores the responses against defined metrics

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Bedrock Model Evaluation** hỗ trợ:
- **Automatic (programmatic)**: metric tính sẵn trên dataset có sẵn hoặc của bạn (accuracy, robustness, toxicity…).
- **Human-based**: đội ngũ người đánh giá (human-in-the-loop) — chất lượng cao nhưng chậm/đắt.
- **LLM-as-a-judge**: một FM làm **evaluator** chấm theo metric như **correctness, completeness, helpfulness, faithfulness, harmfulness** — nhanh, mở rộng quy mô, gần với đánh giá của con người, không cần đáp án tham chiếu duy nhất.
- **RAG evaluation** cho Knowledge Bases.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Use only the BLEU metric against a single reference answer for each response* — BLEU cần văn bản tham chiếu và chỉ đo trùng n-gram — không đánh giá helpfulness hay correctness khi câu trả lời có nhiều cách diễn đạt.
- **C.** *Measure the average response latency of each model* — Latency là metric hiệu năng, không đo chất lượng nội dung.
- **D.** *Deploy each model to production and wait for customer complaints* — Rủi ro cao cho khách hàng và chậm — không phải phương pháp đánh giá trước triển khai.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 12 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company is building a semantic search feature so that employees can find documents by meaning rather than by exact keywords. For example, a search for "time off policy" should also return a document titled "Annual leave guidelines."

Which concept enables this capability?

### Các lựa chọn (Choices)
- [ ] **A.** Tokenization, which splits text into words or sub-words so that the model can count keyword frequency
- [x] **B.** Embeddings, which represent text as numerical vectors so that content with similar meaning is located close together in vector space
- [ ] **C.** Temperature, which controls how creative the search results are
- [ ] **D.** Model distillation, which compresses the documents into a smaller index

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Embeddings, which represent text as numerical vectors so that content with similar meaning is located close together in vector space

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Embedding** là vector số nhiều chiều do **embedding model** (ví dụ Amazon Titan Text Embeddings, Amazon Nova Multimodal Embeddings, Cohere Embed) tạo ra, mã hóa **ý nghĩa** của nội dung. Các đoạn có nghĩa tương tự có vector **gần nhau** (đo bằng cosine similarity…). Lưu vector vào **vector database** và tìm **k-nearest neighbors** ⇒ semantic search — nền tảng của RAG.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Tokenization, which splits text into words or sub-words so that the model can count keyword frequency* — Tokenization chỉ chia text thành token cho model xử lý; tự nó không biểu diễn ngữ nghĩa để so khớp "time off" với "annual leave".
- **C.** *Temperature, which controls how creative the search results are* — Temperature là inference parameter điều chỉnh độ ngẫu nhiên khi **sinh** text, không liên quan tìm kiếm ngữ nghĩa.
- **D.** *Model distillation, which compresses the documents into a smaller index* — Distillation là kỹ thuật huấn luyện model nhỏ (student) từ model lớn (teacher), không phải cơ chế tìm kiếm.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 13 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A pharmaceutical company has collected millions of unlabeled research papers and internal lab reports. The company wants a foundation model to better understand domain-specific terminology, such as compound names and assay methods, before the company builds downstream applications.

Which approach is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Instruction fine-tuning with prompt-response pairs
- [x] **B.** Continued pre-training on the unlabeled domain corpus
- [ ] **C.** Few-shot prompting with three example papers
- [ ] **D.** Reducing the temperature parameter

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Continued pre-training on the unlabeled domain corpus

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
| Phương pháp | Dữ liệu | Mục tiêu |
|---|---|---|
| **Continued pre-training** (domain adaptation) | **Lượng lớn dữ liệu KHÔNG nhãn** của miền | Học từ vựng, kiến thức miền |
| **Fine-tuning / instruction tuning** | Dữ liệu **có nhãn** (prompt–completion) | Học cách thực hiện tác vụ/định dạng cụ thể |
| **Transfer learning** | Tái sử dụng model đã học, thích nghi cho tác vụ mới | — |

Amazon Bedrock hỗ trợ cả **continued pre-training** và **fine-tuning** cho một số model.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Instruction fine-tuning with prompt-response pairs* — Instruction fine-tuning cần **dữ liệu có nhãn** dạng cặp prompt–response; công ty chỉ có văn bản không nhãn và mục tiêu là học **từ vựng/kiến thức miền**.
- **C.** *Few-shot prompting with three example papers* — Vài ví dụ trong prompt không thể truyền đạt kiến thức từ hàng triệu tài liệu.
- **D.** *Reducing the temperature parameter* — Inference parameter không bổ sung kiến thức miền cho model.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 14 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company deployed a generative AI agent that handles customer requests to change delivery addresses. Leadership asks for metrics that show whether the agent is meeting business objectives.

Which metrics should the company report? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Number of parameters in the underlying foundation model
- [ ] **B.** Training loss of the underlying foundation model
- [x] **C.** Task completion rate: the percentage of requests resolved by the agent without human escalation
- [x] **D.** Cost per interaction compared with the cost of a human-handled request
- [ ] **E.** ROUGE-L score of each response against a reference response

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, D**
> - **C.** Task completion rate: the percentage of requests resolved by the agent without human escalation
> - **D.** Cost per interaction compared with the cost of a human-handled request

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Business objective alignment metrics trong exam guide: **task completion rate, user satisfaction, cost per interaction**; cùng các chỉ số như productivity, user engagement, ROI.
- **Task completion rate** đo agent có thực sự hoàn thành công việc.
- **Cost per interaction** đo hiệu quả kinh tế so với phương án con người xử lý.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Number of parameters in the underlying foundation model* — Kích thước model không phản ánh mục tiêu kinh doanh.
- **B.** *Training loss of the underlying foundation model* — Training loss là metric kỹ thuật trong giai đoạn huấn luyện, không đo kết quả kinh doanh.
- **E.** *ROUGE-L score of each response against a reference response* — ROUGE là metric kỹ thuật về độ trùng văn bản; không trực tiếp đo việc agent có giải quyết được yêu cầu hay tiết kiệm chi phí.

#### 3. Tài liệu liên quan
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 15 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company runs a customer-facing generative AI application on Amazon Bedrock. Traffic is high and steady throughout the day, and the company needs guaranteed model throughput for a custom fine-tuned model. The company is willing to make a time-based commitment in exchange for reserved capacity.

Which Amazon Bedrock pricing option BEST fits this workload?

### Các lựa chọn (Choices)
- [ ] **A.** On-demand inference
- [ ] **B.** Batch inference
- [x] **C.** Provisioned Throughput
- [ ] **D.** Amazon EC2 Spot Instances

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Provisioned Throughput

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Provisioned Throughput** mua **model units** cung cấp throughput dành riêng, tính phí theo **giờ** (có lựa chọn không cam kết hoặc cam kết 1 tháng / 6 tháng với giá tốt hơn). Phù hợp: **traffic cao ổn định**, cần **throughput đảm bảo**, và thường cần cho nhiều **custom model** (fine-tuned/continued pre-training).

| Tùy chọn | Phù hợp |
|---|---|
| On-demand | Traffic biến động, trả theo token |
| Batch | Job offline, rẻ hơn |
| Provisioned Throughput | Traffic lớn ổn định, cần capacity đảm bảo, custom model |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *On-demand inference* — On-demand trả theo token, **không đảm bảo** capacity dành riêng và có thể bị throttling theo quota khi traffic cao.
- **B.** *Batch inference* — Batch inference xử lý bất đồng bộ cho job offline; không phù hợp ứng dụng tương tác với khách hàng.
- **D.** *Amazon EC2 Spot Instances* — Bedrock là dịch vụ serverless — khách hàng không chọn Spot Instances; Spot có thể bị thu hồi nên không "đảm bảo".

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)

---

## Câu 16 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A bank is launching a generative AI assistant for general account questions. Compliance requires that the assistant must never provide personalized investment advice, even if a user asks for it directly, and must instead return a standard message.

Which solution meets this requirement with the LEAST development effort?

### Các lựa chọn (Choices)
- [ ] **A.** Use an IAM policy to deny the bedrock:InvokeModel action for questions about investments
- [ ] **B.** Set the temperature to 0 so the model will not give advice
- [ ] **C.** Train a custom classifier with Amazon SageMaker AI to detect investment questions
- [x] **D.** Configure a denied topic for investment advice in Amazon Bedrock Guardrails and apply the guardrail to the assistant

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Configure a denied topic for investment advice in Amazon Bedrock Guardrails and apply the guardrail to the assistant

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Bedrock Guardrails** – các chính sách cấu hình được:

| Chính sách | Mục đích |
|---|---|
| **Denied topics** | Chặn chủ đề không mong muốn (mô tả bằng ngôn ngữ tự nhiên) |
| **Content filters** | Hate, insults, sexual, violence, misconduct, **prompt attack** |
| **Word filters** | Chặn từ/cụm từ cụ thể, profanity |
| **Sensitive information filters** | Block/mask PII, regex tùy chỉnh |
| **Contextual grounding check** | Phát hiện câu trả lời không dựa trên nguồn / không liên quan |
| **Automated Reasoning checks** | Kiểm tra tính đúng đắn theo chính sách logic |

Khi bị chặn, guardrail trả về **thông điệp cấu hình sẵn**. Guardrail có thể áp dụng cho mọi model qua API `ApplyGuardrail`.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Use an IAM policy to deny the bedrock:InvokeModel action for questions about investments* — IAM kiểm soát **ai được gọi API**, không hiểu nội dung câu hỏi.
- **B.** *Set the temperature to 0 so the model will not give advice* — Temperature thấp chỉ làm output ổn định hơn, **không ngăn** model trả lời một chủ đề.
- **C.** *Train a custom classifier with Amazon SageMaker AI to detect investment questions* — Khả thi nhưng tốn nhiều công phát triển và vận hành hơn so với tính năng có sẵn.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 17 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A subscription video service wants to use historical customer data to predict whether each subscriber will cancel their subscription in the next 30 days. The output must be either "will cancel" or "will not cancel."

Which ML technique is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Linear regression
- [x] **B.** Binary classification
- [ ] **C.** Clustering
- [ ] **D.** Time-series forecasting

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Binary classification

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Output là **một trong hai nhãn rời rạc** ⇒ **binary classification** (supervised learning) — bài toán **churn prediction** kinh điển. Mẹo chọn kỹ thuật:

| Output | Kỹ thuật |
|---|---|
| Nhãn rời rạc (có/không, loại A/B/C) | Classification |
| Số liên tục (giá, nhiệt độ) | Regression |
| Không có nhãn, tìm nhóm | Clustering |
| Giá trị tương lai theo thời gian | Forecasting |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Linear regression* — Regression dự đoán **giá trị số liên tục** (ví dụ số ngày đến khi hủy), không phải nhãn hai lớp.
- **C.** *Clustering* — Clustering là unsupervised — tìm nhóm khi không có nhãn; ở đây đã có nhãn lịch sử (đã hủy / chưa hủy).
- **D.** *Time-series forecasting* — Forecasting dự đoán giá trị tương lai của một chuỗi theo thời gian (ví dụ tổng số lượt hủy mỗi tháng), không phân loại từng khách hàng.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 18 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A security review of a generative AI application identifies two incidents:

1. A user wrote an elaborate role-play scenario that convinced the chatbot to ignore its safety instructions and produce prohibited content.
2. An attacker inserted manipulated documents into the dataset that was later used to fine-tune the model, which caused the model to produce biased recommendations.

Which risks do these incidents represent? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Model drift
- [x] **B.** Jailbreaking
- [ ] **C.** Underfitting
- [x] **D.** Poisoning
- [ ] **E.** Cold start

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, D**
> - **B.** Jailbreaking
> - **D.** Poisoning

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các rủi ro prompt engineering trong exam guide:

| Rủi ro | Mô tả |
|---|---|
| **Jailbreaking** | Dùng kỹ thuật (role-play, giả định…) để **vượt qua cơ chế an toàn** của model (sự cố 1) |
| **Poisoning** | Đưa **dữ liệu độc hại** vào dữ liệu huấn luyện/fine-tune hoặc nguồn RAG để thao túng hành vi model (sự cố 2) |
| **Hijacking / prompt injection** | Chèn chỉ dẫn khiến model làm việc khác với ý định ban đầu |
| **Exposure** | Model làm lộ dữ liệu nhạy cảm/system prompt |

Giảm thiểu: **Amazon Bedrock Guardrails** (prompt attack filter), kiểm soát và xác thực nguồn dữ liệu, data lineage, human review.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Model drift* — Model drift là chất lượng giảm dần do dữ liệu thực tế thay đổi theo thời gian, không phải tấn công có chủ đích.
- **C.** *Underfitting* — Underfitting là model quá đơn giản; không mô tả hai sự cố trên.
- **E.** *Cold start* — Cold start là độ trễ khởi động hạ tầng, không phải rủi ro bảo mật của prompt/dữ liệu.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 19 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company uses Amazon Bedrock on-demand inference for an internal document-summarization application. Monthly costs are higher than budgeted. Many summarization jobs are not time-sensitive and can be completed within 24 hours.

Which actions will reduce inference costs? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Remove unnecessary instructions and irrelevant context from prompts to reduce the number of input tokens.
- [ ] **B.** Increase the temperature inference parameter.
- [ ] **C.** Switch to a larger model with more parameters.
- [x] **D.** Submit the non-time-sensitive summarization jobs by using Amazon Bedrock batch inference.
- [ ] **E.** Increase the maximum output token limit for each request.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, D**
> - **A.** Remove unnecessary instructions and irrelevant context from prompts to reduce the number of input tokens.
> - **D.** Submit the non-time-sensitive summarization jobs by using Amazon Bedrock batch inference.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Bedrock on-demand tính tiền theo **số input tokens + output tokens** (giá khác nhau theo model).
- **Giảm input tokens** (prompt ngắn gọn, chỉ đưa context cần thiết) ⇒ giảm chi phí trực tiếp.
- **Batch inference**: gửi lô request (file JSONL trên S3), xử lý bất đồng bộ với **giá thấp hơn đáng kể (khoảng 50%) so với on-demand** cho các model hỗ trợ — phù hợp job không cần kết quả tức thì.

Các đòn bẩy khác: chọn model nhỏ hơn vẫn đạt chất lượng, **prompt caching** cho phần prefix lặp lại, giới hạn output tokens.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Increase the temperature inference parameter.* — Temperature chỉ thay đổi độ ngẫu nhiên của output, **không** ảnh hưởng chi phí.
- **C.** *Switch to a larger model with more parameters.* — Model lớn hơn thường có **giá mỗi token cao hơn** ⇒ tăng chi phí.
- **E.** *Increase the maximum output token limit for each request.* — Cho phép output dài hơn có thể làm **tăng** output tokens và chi phí.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)

---

## Câu 20 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A developer is preparing hundreds of long PDF manuals for a Retrieval Augmented Generation (RAG) application. Before generating embeddings, the developer splits each manual into smaller passages of a few hundred tokens with some overlap.

What is the PRIMARY reason for this step?

### Các lựa chọn (Choices)
- [ ] **A.** To encrypt each document so that the vector database can store it securely
- [ ] **B.** To fine-tune the foundation model on each passage
- [ ] **C.** To reduce the number of output tokens that the model generates
- [x] **D.** To create focused passages that fit within the embedding model input limits so that the most relevant pieces can be retrieved and added to the prompt

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** To create focused passages that fit within the embedding model input limits so that the most relevant pieces can be retrieved and added to the prompt

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Chunking** chia tài liệu thành các đoạn nhỏ để:
- Phù hợp giới hạn token đầu vào của **embedding model**.
- Mỗi vector đại diện cho **một ý tập trung** ⇒ truy xuất chính xác hơn.
- Chỉ đưa các đoạn liên quan vào prompt ⇒ **giảm input tokens và chi phí**.

Amazon Bedrock Knowledge Bases hỗ trợ các chiến lược: fixed-size (có overlap), hierarchical, semantic, không chunk, hoặc custom chunking bằng Lambda.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *To encrypt each document so that the vector database can store it securely* — Chunking không liên quan mã hóa; mã hóa do AWS KMS / cấu hình vector store đảm nhiệm.
- **B.** *To fine-tune the foundation model on each passage* — RAG **không thay đổi trọng số model**; chunking phục vụ truy xuất, không phải fine-tuning.
- **C.** *To reduce the number of output tokens that the model generates* — Chunking ảnh hưởng tới phần context **đầu vào** được truy xuất, không trực tiếp giới hạn output tokens.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)

---

## Câu 21 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A payroll provider must calculate employee tax withholding exactly according to formulas that are published by the government each year. Every calculation must produce the same, legally correct result, and auditors must be able to trace each step.

The company is evaluating where to apply machine learning. For which of the following tasks is an ML solution LEAST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** Forecasting the number of support tickets expected during the next tax season
- [ ] **B.** Detecting unusual payroll transactions that might indicate fraud
- [ ] **C.** Routing incoming customer emails to the correct support team
- [x] **D.** Calculating tax withholding amounts from the published government formulas

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Calculating tax withholding amounts from the published government formulas

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
ML trả về **dự đoán mang tính xác suất**, có thể sai. Khi bài toán đã có **quy tắc xác định (deterministic)**, cần **kết quả chính xác tuyệt đối** và có thể truy vết từng bước, thì lập trình rule-based truyền thống rẻ hơn, chính xác hơn và dễ audit hơn.

Các tín hiệu "ML không phù hợp" trong đề thi: *cần một kết quả cụ thể thay vì dự đoán*, *đã có công thức rõ ràng*, *chi phí–lợi ích không xứng đáng*, *thiếu dữ liệu*.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Forecasting the number of support tickets expected during the next tax season* — Forecasting từ dữ liệu lịch sử là ứng dụng điển hình của ML (time-series forecasting).
- **B.** *Detecting unusual payroll transactions that might indicate fraud* — Fraud/anomaly detection là use case ML kinh điển — quy luật gian lận thay đổi và khó viết thành rule cố định.
- **C.** *Routing incoming customer emails to the correct support team* — Phân loại văn bản (text classification/NLP) là use case phù hợp cho ML hoặc AI service như Amazon Comprehend.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)

---

## Câu 22 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
Before fine-tuning a model, a company must verify that its training data stored in several Amazon S3 buckets does not contain personally identifiable information (PII) such as names, credit card numbers, or passport numbers.

Which AWS service should the company use to automatically discover this sensitive data?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Inspector
- [x] **B.** Amazon Macie
- [ ] **C.** AWS Config
- [ ] **D.** AWS Trusted Advisor

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Amazon Macie

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Macie** dùng ML và pattern matching để **phát hiện dữ liệu nhạy cảm (PII, thông tin tài chính, credential…)** trong **Amazon S3**, đánh giá tình trạng bảo mật/quyền truy cập của bucket và tạo findings. Đây là bước quan trọng của **secure data engineering** và **data leakage prevention** trước khi dùng dữ liệu để train/fine-tune hoặc đưa vào Knowledge Base.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon Inspector* — Inspector quét **lỗ hổng phần mềm** (CVE) và network exposure cho EC2, container image, Lambda — không quét PII trong S3.
- **C.** *AWS Config* — Config ghi nhận và đánh giá **cấu hình tài nguyên** (ví dụ bucket có bật mã hóa không), không đọc nội dung đối tượng để tìm PII.
- **D.** *AWS Trusted Advisor* — Trusted Advisor kiểm tra best practices của tài khoản, không phân loại dữ liệu nhạy cảm.

#### 3. Tài liệu liên quan
- [Security Detection & Response Services](../../AWS_Services/Security/Security_Detection_Response_Services.md)
- [Data Protection, Secrets & Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md)

---

## Câu 23 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A company runs an AI agent on Amazon Bedrock AgentCore. The agent must call third-party SaaS APIs, such as a ticketing system and a calendar service, on behalf of each signed-in employee by using OAuth. The security team prohibits hard-coding credentials or storing tokens in the agent's code.

Which AgentCore capability should the company use?

### Các lựa chọn (Choices)
- [x] **A.** Amazon Bedrock AgentCore Identity
- [ ] **B.** Amazon Bedrock AgentCore Memory
- [ ] **C.** Amazon Bedrock Guardrails
- [ ] **D.** Environment variables in the agent container that contain long-lived API keys

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Amazon Bedrock AgentCore Identity

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AgentCore Identity** quản lý danh tính và quyền truy cập cho agent:
- **Inbound auth**: xác thực người dùng/ứng dụng gọi agent (tích hợp IdP như Amazon Cognito, Okta, Microsoft Entra ID).
- **Outbound auth**: agent truy cập dịch vụ AWS và bên thứ ba **thay mặt người dùng** bằng OAuth / API key được lưu an toàn trong **token vault**, không cần đưa secret vào code.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Amazon Bedrock AgentCore Memory* — Memory lưu ngữ cảnh hội thoại/kiến thức dài hạn của agent, không quản lý credential hay OAuth token.
- **C.** *Amazon Bedrock Guardrails* — Guardrails lọc nội dung input/output, không xử lý xác thực tới API bên ngoài.
- **D.** *Environment variables in the agent container that contain long-lived API keys* — Đây chính là cách **hard-code credential** mà đội bảo mật cấm; khó xoay vòng và dễ bị lộ.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)

---

## Câu 24 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A law firm is evaluating Amazon Bedrock. The firm's partners are concerned that confidential client information included in prompts could be used to improve the foundation models or be shared with the model providers.

Which statement accurately addresses this concern?

### Các lựa chọn (Choices)
- [ ] **A.** Prompts are shared with model providers so that the providers can fine-tune their models for the customer
- [ ] **B.** The firm must self-host all models on Amazon EC2 because managed AI services cannot protect confidential data
- [x] **C.** Amazon Bedrock does not use customer prompts and completions to train AWS models and does not distribute them to third parties, including model providers
- [ ] **D.** Customer data is private only if the firm purchases Provisioned Throughput

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Amazon Bedrock does not use customer prompts and completions to train AWS models and does not distribute them to third parties, including model providers

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Theo tài liệu AWS về data protection của Amazon Bedrock: Bedrock **không lưu hay log prompt và completion** của bạn (trừ khi bạn tự bật model invocation logging), **không dùng chúng để huấn luyện bất kỳ model AWS nào**, và **không phân phối cho bên thứ ba**. Model provider **không có quyền truy cập** vào môi trường deployment hay dữ liệu của khách hàng. Kết hợp thêm mã hóa (AWS KMS), IAM, AWS PrivateLink ⇒ lợi thế **security, compliance, privacy** của hạ tầng AWS cho GenAI.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Prompts are shared with model providers so that the providers can fine-tune their models for the customer* — Sai — Bedrock **không chia sẻ** prompt/completion với model provider.
- **B.** *The firm must self-host all models on Amazon EC2 because managed AI services cannot protect confidential data* — Không cần thiết; Bedrock có bảo vệ dữ liệu, mã hóa, IAM, PrivateLink và hỗ trợ nhiều chương trình tuân thủ.
- **D.** *Customer data is private only if the firm purchases Provisioned Throughput* — Cam kết bảo mật dữ liệu áp dụng cho Bedrock nói chung, không phụ thuộc lựa chọn pricing.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [Data Protection, Secrets & Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md)

---

## Câu 25 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company is designing a voice-based assistant for its drive-through restaurants. Customers expect a spoken response in well under one second. The assistant only needs to handle a limited menu-ordering task, and response quality from several candidate models is acceptable.

Which factor should the company prioritize MOST when selecting the foundation model?

### Các lựa chọn (Choices)
- [ ] **A.** Maximum model size, because larger models always produce better business outcomes
- [ ] **B.** Image-generation capability
- [x] **C.** Latency, by selecting a smaller, faster model that meets the quality requirement
- [ ] **D.** Support for the longest available context window

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Latency, by selecting a smaller, faster model that meets the quality requirement

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các tiêu chí chọn model trong exam guide: **model type/modality, performance, capabilities, constraints, compliance, cost, latency, model size/complexity, multi-lingual, input/output length, customization, prompt caching**.

Yêu cầu nổi bật là **độ trễ dưới 1 giây** và chất lượng đã đạt ⇒ ưu tiên **latency** — chọn model **nhỏ hơn, nhanh hơn** (thường cũng **rẻ hơn**). Đề thi hay dùng mẫu: "*chất lượng đủ + cần nhanh/rẻ ⇒ model nhỏ hơn*".

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Maximum model size, because larger models always produce better business outcomes* — Model lớn hơn thường **chậm hơn và đắt hơn**; với tác vụ hẹp, model nhỏ đã đạt chất lượng là đủ.
- **B.** *Image-generation capability* — Tác vụ là hội thoại đặt món bằng giọng nói, không cần sinh ảnh.
- **D.** *Support for the longest available context window* — Tác vụ đặt món không cần context cực dài; context dài không giải quyết yêu cầu độ trễ.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)

---

## Câu 26 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
An application on Amazon Bedrock answers questions about a 150-page product manual. Every request sends the full manual as the first part of the prompt, followed by a short user question. The company wants to reduce latency and the cost of processing the repeated portion of the prompt without changing the model.

Which feature should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Continued pre-training
- [ ] **B.** A higher maximum output token setting
- [ ] **C.** Amazon Bedrock Guardrails
- [x] **D.** Prompt caching

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Prompt caching

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Prompt caching** lưu lại phần **prefix lặp lại** của prompt (system prompt, tài liệu dài, ví dụ few-shot) tại các **cache checkpoint**. Các request sau dùng lại prefix đã cache ⇒ **giảm độ trễ** và **giảm chi phí input tokens** cho phần được cache (với các model hỗ trợ trên Bedrock). Prompt caching là một tiêu chí chọn FM được nêu trong exam guide.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Continued pre-training* — Thay đổi trọng số model — tốn kém và trái yêu cầu "không thay đổi model".
- **B.** *A higher maximum output token setting* — Chỉ ảnh hưởng độ dài output; không giảm chi phí xử lý phần prompt lặp lại.
- **C.** *Amazon Bedrock Guardrails* — Guardrails lọc nội dung an toàn, không tối ưu chi phí/độ trễ.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 27 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A foundation model frequently returns wrong final answers to multi-step pricing problems, such as calculating discounts and taxes for an order with several line items. A prompt engineer modifies the prompt to ask the model to work through the problem step by step and show its intermediate reasoning before giving the final answer.

Which technique is the prompt engineer applying?

### Các lựa chọn (Choices)
- [ ] **A.** Prompt caching
- [ ] **B.** Few-shot prompting
- [x] **C.** Chain-of-thought prompting
- [ ] **D.** Model distillation

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Chain-of-thought prompting

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Chain-of-thought (CoT) prompting** yêu cầu model **chia bài toán thành các bước trung gian** ("Let's think step by step") trước khi kết luận ⇒ cải thiện độ chính xác cho bài toán **nhiều bước, logic, số học**. Có thể kết hợp few-shot (đưa ví dụ có lời giải từng bước).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Prompt caching* — Prompt caching tối ưu chi phí/độ trễ cho prefix lặp lại, không cải thiện suy luận.
- **B.** *Few-shot prompting* — Few-shot là cung cấp ví dụ input/output; đề bài mô tả yêu cầu **suy luận từng bước**.
- **D.** *Model distillation* — Distillation là huấn luyện model nhỏ từ model lớn, không phải kỹ thuật prompt.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 28 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A retail company uses a generative AI model to create advertising images. The legal team discovers that some generated images closely resemble a well-known copyrighted cartoon character.

Which legal risk of generative AI does this situation MOST directly represent?

### Các lựa chọn (Choices)
- [ ] **A.** Model underfitting
- [ ] **B.** Data residency violations
- [ ] **C.** Increased inference latency
- [x] **D.** Intellectual property infringement claims

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Intellectual property infringement claims

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Rủi ro pháp lý của GenAI trong exam guide: **intellectual property (IP) infringement claims**, **biased model outputs**, **loss of customer trust**, **end-user risk**, **hallucinations**. Nội dung sinh ra giống tác phẩm có bản quyền ⇒ nguy cơ bị kiện **vi phạm IP**.

Giảm thiểu: chọn model có chính sách/bồi thường IP rõ ràng (một số model và dịch vụ AWS có **uncapped IP indemnity** cho output), dùng guardrails, human review trước khi xuất bản, ghi nhận nguồn gốc dữ liệu.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Model underfitting* — Underfitting là vấn đề kỹ thuật về chất lượng model, không phải rủi ro pháp lý trong tình huống này.
- **B.** *Data residency violations* — Data residency liên quan **nơi lưu trữ dữ liệu**, không liên quan việc hình ảnh giống nhân vật có bản quyền.
- **C.** *Increased inference latency* — Latency là vấn đề hiệu năng, không phải rủi ro pháp lý.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)

---

## Câu 29 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A RAG-based assistant built with Amazon Bedrock Knowledge Bases sometimes gives incorrect answers. The team cannot tell whether the problem is caused by the wrong passages being retrieved or by the model misusing correct passages.

Which evaluation approach will BEST identify the root cause?

### Các lựa chọn (Choices)
- [ ] **A.** Evaluate only the final answers by using the BLEU metric
- [ ] **B.** Increase the number of retrieved passages to the maximum and measure latency
- [x] **C.** Evaluate retrieval quality (for example, context relevance and coverage) separately from generation quality (for example, faithfulness and correctness) by using a RAG evaluation job
- [ ] **D.** Fine-tune the foundation model and compare the training loss

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Evaluate retrieval quality (for example, context relevance and coverage) separately from generation quality (for example, faithfulness and correctness) by using a RAG evaluation job

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Ứng dụng RAG có **hai giai đoạn** cần đánh giá riêng:
1. **Retrieval**: đoạn tài liệu lấy về có **liên quan và đầy đủ** không (context relevance, context coverage).
2. **Generation**: câu trả lời có **trung thành với context (faithfulness)**, đúng và đầy đủ không.

Amazon Bedrock hỗ trợ **RAG evaluation** cho Knowledge Bases ở chế độ *retrieve only* và *retrieve and generate* (dùng LLM-as-a-judge). Tương tự, với **agent/workflow** cần đánh giá cả việc chọn tool, thứ tự bước và tỷ lệ hoàn thành tác vụ.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Evaluate only the final answers by using the BLEU metric* — Chỉ đánh giá câu trả lời cuối không tách được lỗi **truy xuất** hay lỗi **sinh câu trả lời**.
- **B.** *Increase the number of retrieved passages to the maximum and measure latency* — Thay đổi tham số và đo latency không chẩn đoán được nguyên nhân chất lượng.
- **D.** *Fine-tune the foundation model and compare the training loss* — Training loss không cho biết retriever có lấy đúng đoạn tài liệu không; fine-tune cũng có thể không cần thiết.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 30 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A startup has built a small text-classification model. The model is called from an internal web form only a few hundred times per day, with long idle periods overnight and on weekends. Each request has a small payload and the form waits for the prediction before it continues. The team can tolerate occasional extra latency on the first request after an idle period and does not want to manage or pay for instances when there is no traffic.

Which deployment option meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Run an Amazon SageMaker AI batch transform job every hour
- [ ] **B.** Deploy the model to a SageMaker AI real-time endpoint on a GPU instance
- [x] **C.** Deploy the model to an Amazon SageMaker AI Serverless Inference endpoint
- [ ] **D.** Deploy the model to a SageMaker AI Asynchronous Inference endpoint

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Deploy the model to an Amazon SageMaker AI Serverless Inference endpoint

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**SageMaker AI Serverless Inference** tự động cấp phát và **scale về 0** khi không có request, tính tiền theo thời gian xử lý và lượng dữ liệu. Đổi lại có thể có **cold start** ở request đầu tiên sau thời gian idle — đề bài nói rõ chấp nhận được. Request đồng bộ, payload nhỏ, traffic thưa ⇒ đúng "sweet spot" của serverless inference.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Run an Amazon SageMaker AI batch transform job every hour* — Batch transform là xử lý offline theo lô; web form cần **phản hồi đồng bộ** cho từng request nên không đáp ứng.
- **B.** *Deploy the model to a SageMaker AI real-time endpoint on a GPU instance* — Real-time endpoint với instance cố định tính tiền cả khi không có traffic; GPU còn đắt hơn — trái với yêu cầu không trả tiền khi idle.
- **D.** *Deploy the model to a SageMaker AI Asynchronous Inference endpoint* — Async Inference trả kết quả **bất đồng bộ** (ghi ra S3, thông báo qua SNS) — không phù hợp form cần chờ kết quả ngay trong request.

#### 3. Tài liệu liên quan
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)

---

## Câu 31 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A team of business analysts wants to build a model that predicts which sales leads are most likely to convert. The analysts are familiar with spreadsheets but do not write code. They want to import data, train a model, and generate predictions through a visual interface.

Which AWS service should they use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon SageMaker AI training jobs with the SageMaker Python SDK
- [ ] **B.** Kiro
- [x] **C.** Amazon SageMaker Canvas
- [ ] **D.** Amazon Rekognition Custom Labels

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Amazon SageMaker Canvas

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon SageMaker Canvas** là giao diện **no-code** cho business analyst: import dữ liệu, chuẩn bị dữ liệu, tự động huấn luyện (AutoML) model cho classification/regression/forecasting, xem giải thích và tạo dự đoán — không cần viết code. Canvas cũng cho phép truy cập FM để hỏi đáp/sinh nội dung.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon SageMaker AI training jobs with the SageMaker Python SDK* — Cần viết code Python — trái với yêu cầu no-code.
- **B.** *Kiro* — Kiro là **agentic IDE cho developer** (spec-driven development), không phải công cụ ML no-code cho business analyst.
- **D.** *Amazon Rekognition Custom Labels* — Rekognition Custom Labels dùng cho phân loại/nhận diện **hình ảnh**, không phải dự đoán trên dữ liệu bảng bán hàng.

#### 3. Tài liệu liên quan
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)
- [AI & Machine Learning Services](../../AWS_Services/AI_Machine_Learning_Services.md)

---

## Câu 32 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A data science team is choosing between two models for an insurance pricing use case. Model A is a deep neural network that is slightly more accurate. Model B is a decision tree whose logic can be inspected directly but is slightly less accurate.

Which statement BEST describes this trade-off?

### Các lựa chọn (Choices)
- [ ] **A.** Model A is more interpretable because it has more parameters
- [ ] **B.** Both models are equally transparent because both are machine learning models
- [x] **C.** Model B is more transparent and interpretable, while Model A may provide higher performance but requires post-hoc explainability methods to explain its predictions
- [ ] **D.** Interpretability and performance are unrelated, so the team should always choose Model A

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Model B is more transparent and interpretable, while Model A may provide higher performance but requires post-hoc explainability methods to explain its predictions

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Transparent / interpretable model** (decision tree, linear regression): con người có thể hiểu trực tiếp logic ra quyết định.
- **Black-box model** (deep neural network, FM lớn): thường hiệu năng cao hơn nhưng cần **post-hoc explainability** (ví dụ SHAP qua **SageMaker Clarify**) và vẫn khó giải thích đầy đủ.

Exam guide nhấn mạnh việc **đo lường interpretability và performance** để cân bằng trade-off, đặc biệt trong lĩnh vực bị quản lý (tài chính, bảo hiểm, y tế).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Model A is more interpretable because it has more parameters* — Nhiều tham số hơn thường **khó giải thích hơn**, không phải dễ hơn.
- **B.** *Both models are equally transparent because both are machine learning models* — Mức độ minh bạch khác nhau đáng kể giữa các loại model.
- **D.** *Interpretability and performance are unrelated, so the team should always choose Model A* — Thường tồn tại **trade-off** giữa interpretability và performance; với ngành bị quản lý, khả năng giải thích có thể quan trọng hơn vài điểm phần trăm accuracy.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 33 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company uses a foundation model to generate short summaries of long technical reports. The company has a set of reference summaries written by experts and wants an automatic metric that measures how much of the important content in the reference summaries appears in the generated summaries.

Which metric is MOST appropriate?

### Các lựa chọn (Choices)
- [x] **A.** ROUGE (Recall-Oriented Understudy for Gisting Evaluation)
- [ ] **B.** BLEU (Bilingual Evaluation Understudy)
- [ ] **C.** Root mean squared error (RMSE)
- [ ] **D.** Recall of a binary classification model

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** ROUGE (Recall-Oriented Understudy for Gisting Evaluation)

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
| Metric | Dùng cho | Cơ chế |
|---|---|---|
| **ROUGE** | **Summarization** | Độ trùng n-gram, hướng **recall** (nội dung tham chiếu được bao phủ bao nhiêu) |
| **BLEU** | **Machine translation** | Độ trùng n-gram, hướng **precision** |
| **BERTScore** | Tương đồng **ngữ nghĩa** | So sánh contextual embeddings |
| **LLM-as-a-judge** | Đánh giá chất lượng tổng quát (correctness, helpfulness…) | Dùng một LLM chấm điểm |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *BLEU (Bilingual Evaluation Understudy)* — BLEU là metric **precision-oriented**, truyền thống dùng cho **dịch máy**.
- **C.** *Root mean squared error (RMSE)* — RMSE dùng cho regression với giá trị số.
- **D.** *Recall of a binary classification model* — Recall phân loại đo tỷ lệ phát hiện lớp dương trong bài toán classification, không so sánh văn bản sinh ra với văn bản tham chiếu.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 34 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A marketing team uses an image-generation model to create product photos. Many generated images include unwanted text watermarks and blurry backgrounds. The team wants to tell the model which elements to exclude from the generated images.

Which prompt engineering construct should the team use?

### Các lựa chọn (Choices)
- [ ] **A.** A zero-shot prompt
- [ ] **B.** Chain-of-thought prompting
- [ ] **C.** A higher temperature value
- [x] **D.** A negative prompt

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** A negative prompt

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Negative prompt** mô tả những gì model **không được** đưa vào output (ví dụ: *"text, watermark, blurry, low quality"*). Nhiều model sinh ảnh trên Amazon Bedrock hỗ trợ tham số negative prompt riêng. Các thành phần prompt khác: **instruction, context, input data, output indicator**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *A zero-shot prompt* — Zero-shot chỉ có nghĩa là không đưa ví dụ; không phải cơ chế chỉ định những thứ cần loại trừ.
- **B.** *Chain-of-thought prompting* — CoT dùng cho suy luận nhiều bước trong mô hình ngôn ngữ, không áp dụng để loại bỏ yếu tố trong ảnh.
- **C.** *A higher temperature value* — Temperature cao làm kết quả ngẫu nhiên hơn, không loại trừ được watermark hay nền mờ.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 35 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A logistics company wants an AI solution in which one coordinating agent receives a customer request, breaks it into subtasks, delegates each subtask to specialized agents for billing, shipment tracking, and returns, and then combines their results into a single response.

Which agentic AI pattern does this describe?

### Các lựa chọn (Choices)
- [ ] **A.** A single-turn zero-shot prompt
- [ ] **B.** A batch inference pipeline
- [ ] **C.** A retrieval-only knowledge base
- [x] **D.** A supervisor (orchestrator) multi-agent pattern

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** A supervisor (orchestrator) multi-agent pattern

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Trong **supervisor / orchestrator pattern**, agent điều phối **lập kế hoạch, phân rã nhiệm vụ, ủy quyền** cho các **specialist agent** rồi **tổng hợp** kết quả. Ví dụ AWS: **Amazon Bedrock multi-agent collaboration** (supervisor agent + collaborator agents), hoặc tự xây với **Strands Agents** (agents-as-tools, graph, swarm) và chạy trên **AgentCore Runtime**.

Các pattern multi-agent khác: sequential/workflow, swarm (peer-to-peer), graph; các thành phần chung: **tool usage, memory management, workflow orchestration**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *A single-turn zero-shot prompt* — Zero-shot prompt là kỹ thuật prompt một lượt, không có điều phối nhiều agent.
- **B.** *A batch inference pipeline* — Batch inference xử lý lô request offline; không có phân rã nhiệm vụ và ủy quyền giữa các agent.
- **C.** *A retrieval-only knowledge base* — Knowledge base chỉ truy xuất thông tin, không điều phối các agent chuyên biệt.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 36 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company is choosing AWS tools for different generative AI initiatives.

Which statements about these tools are correct? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Strands Agents is a fully managed AWS service that hosts agents and is billed per agent-hour.
- [x] **B.** Kiro is an AI-powered development environment that supports spec-driven development by turning prompts into requirements, designs, and implementation tasks before generating code.
- [x] **C.** Amazon Quick gives business users an agentic workspace to chat with company data, perform research, build BI dashboards, and automate workflows without writing code.
- [ ] **D.** Amazon Bedrock AgentCore can run only agents that were created with the Amazon Bedrock Agents console.
- [ ] **E.** Amazon SageMaker JumpStart is a no-code dashboarding tool for business analysts.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, C**
> - **B.** Kiro is an AI-powered development environment that supports spec-driven development by turning prompts into requirements, designs, and implementation tasks before generating code.
> - **C.** Amazon Quick gives business users an agentic workspace to chat with company data, perform research, build BI dashboards, and automate workflows without writing code.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Kiro**: agentic IDE (và CLI) của AWS; **spec-driven development** (requirements → design → tasks), agent hooks, steering.
- **Amazon Quick** (ra mắt 10/2025 với tên Amazon Quick Suite; đổi tên thành **AWS Quick** — cập nhật 11/2026; đề thi hiện vẫn dùng tên "Amazon Quick"): gồm Quick Sight (BI), Quick Research, Quick Flows, Quick Automate, chat agents cho người dùng doanh nghiệp.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Strands Agents is a fully managed AWS service that hosts agents and is billed per agent-hour.* — **Strands Agents** là **SDK mã nguồn mở** (model-driven) để *xây dựng* agent bằng code; muốn host managed thì dùng AgentCore Runtime hoặc compute khác.
- **D.** *Amazon Bedrock AgentCore can run only agents that were created with the Amazon Bedrock Agents console.* — AgentCore **framework-agnostic và model-agnostic** — chạy được agent viết bằng Strands, LangGraph, CrewAI, LlamaIndex… và model trong hoặc ngoài Bedrock.
- **E.** *Amazon SageMaker JumpStart is a no-code dashboarding tool for business analysts.* — SageMaker JumpStart là **ML hub** chứa FM/model pre-trained và solution template để deploy/fine-tune trên SageMaker AI, không phải công cụ dashboard.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI & Machine Learning Services](../../AWS_Services/AI_Machine_Learning_Services.md)

---

## Câu 37 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A telecom company is deploying a customer-service chatbot on Amazon Bedrock. The chatbot must meet two requirements:

1. Block hateful and insulting language in both user inputs and model responses.
2. Mask customer phone numbers and email addresses that appear in model responses.

Which Amazon Bedrock Guardrails policies should the company configure? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Content filters
- [ ] **B.** Denied topics
- [ ] **C.** Contextual grounding check
- [x] **D.** Sensitive information filters
- [ ] **E.** Automated Reasoning checks

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, D**
> - **A.** Content filters
> - **D.** Sensitive information filters

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Content filters**: phát hiện và lọc các category **Hate, Insults, Sexual, Violence, Misconduct, Prompt attack** với mức độ (strength) cấu hình riêng cho **input** và **output**.
- **Sensitive information filters**: phát hiện **PII** (phone, email, SSN…) và regex tùy chỉnh, với hành động **Block** hoặc **Mask (anonymize)**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Denied topics* — Denied topics chặn **chủ đề** (ví dụ tư vấn đầu tư), không phải để phân loại mức độ thù ghét/xúc phạm hay mask PII.
- **C.** *Contextual grounding check* — Contextual grounding check phát hiện **hallucination** (câu trả lời không dựa trên nguồn/không liên quan), không lọc ngôn từ hay PII.
- **E.** *Automated Reasoning checks* — Automated Reasoning checks kiểm chứng câu trả lời theo **chính sách logic hình thức**, không mask PII.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 38 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company is building several AI agents. Developers want a standard way for the agents to discover and use external tools and data sources, such as a ticketing system and an internal database, without writing a custom integration for every agent-tool combination.

Which technology is designed for this purpose?

### Các lựa chọn (Choices)
- [x] **A.** Model Context Protocol (MCP)
- [ ] **B.** Retrieval Augmented Generation (RAG)
- [ ] **C.** Reinforcement learning from human feedback (RLHF)
- [ ] **D.** Amazon Bedrock Prompt Management

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Model Context Protocol (MCP)

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Model Context Protocol (MCP)** là **giao thức mở** theo mô hình client–server: MCP **server** công bố *tools, resources, prompts*; MCP **client** trong ứng dụng/agent khám phá và gọi chúng qua giao diện thống nhất. Một MCP server có thể được dùng bởi nhiều agent ⇒ tránh viết N×M tích hợp riêng.

Trên AWS: **Amazon Bedrock AgentCore Gateway** có thể chuyển API, Lambda function, OpenAPI spec thành tool tương thích MCP cho agent.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Retrieval Augmented Generation (RAG)* — RAG là **pattern** truy xuất tài liệu để bổ sung context, không phải giao thức chuẩn để agent kết nối và gọi tool.
- **C.** *Reinforcement learning from human feedback (RLHF)* — RLHF là kỹ thuật **huấn luyện** model theo đánh giá của con người.
- **D.** *Amazon Bedrock Prompt Management* — Prompt Management quản lý/version prompt, không chuẩn hóa kết nối agent ↔ tool.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 39 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
During which stage of the foundation model (FM) lifecycle is a model trained on a very large, mostly unlabeled corpus of text by using self-supervised learning to acquire broad, general-purpose knowledge?

### Các lựa chọn (Choices)
- [x] **A.** Pre-training
- [ ] **B.** Fine-tuning
- [ ] **C.** Evaluation
- [ ] **D.** Deployment

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Pre-training

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Vòng đời FM: **data selection → model selection → pre-training → fine-tuning → evaluation → deployment → feedback**.

**Pre-training** dùng **self-supervised learning** (ví dụ dự đoán token kế tiếp) trên lượng dữ liệu khổng lồ không gán nhãn ⇒ model học ngôn ngữ và kiến thức tổng quát. Đây là giai đoạn tốn kém nhất (hàng nghìn GPU, nhiều tuần/tháng).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Fine-tuning* — Fine-tuning dùng tập dữ liệu **nhỏ hơn, thường có nhãn** để thích nghi model đã pre-train cho tác vụ/miền cụ thể.
- **C.** *Evaluation* — Evaluation đo chất lượng model (benchmark, human evaluation, LLM-as-a-judge), không huấn luyện.
- **D.** *Deployment* — Deployment đưa model vào phục vụ inference, không huấn luyện kiến thức tổng quát.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 40 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A marketing team has a table of 2 million customer purchase transactions. The table contains no labels or predefined categories. The team wants to discover natural groupings of customers with similar buying behavior so they can design targeted campaigns.

Which type of machine learning approach should the team use?

### Các lựa chọn (Choices)
- [x] **A.** Unsupervised learning with a clustering algorithm
- [ ] **B.** Supervised learning with a classification algorithm
- [ ] **C.** Reinforcement learning with a reward function
- [ ] **D.** Supervised learning with a regression algorithm

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Unsupervised learning with a clustering algorithm

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Dữ liệu dạng **tabular, structured, unlabeled** + mục tiêu "tìm nhóm tự nhiên" ⇒ **unsupervised learning – clustering** (ví dụ k-means). Đây là bài toán **customer segmentation** kinh điển.

| Loại học | Dữ liệu | Ví dụ |
|---|---|---|
| Supervised | Có nhãn | Classification, regression |
| Unsupervised | Không nhãn | Clustering, anomaly detection, dimensionality reduction |
| Reinforcement | Phần thưởng từ môi trường | Robot, game, tối ưu quyết định tuần tự |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Supervised learning with a classification algorithm* — Classification cần **dữ liệu có nhãn** (biết trước khách hàng thuộc nhóm nào). Dữ liệu ở đây không có nhãn.
- **C.** *Reinforcement learning with a reward function* — Reinforcement learning học qua **thử–sai với phần thưởng** trong một môi trường (ví dụ robot, game, tối ưu chiến lược) — không dùng để phân nhóm dữ liệu tĩnh.
- **D.** *Supervised learning with a regression algorithm* — Regression dự đoán **giá trị số liên tục** (giá, doanh thu) và cũng cần dữ liệu có nhãn.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 41 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A company wants to use an open-source foundation model. Its security team requires the model to run on infrastructure that the company controls, with a specific GPU instance type inside the company's VPC, and the ability to customize the serving container.

Which approach meets these requirements?

### Các lựa chọn (Choices)
- [ ] **A.** Call the model through Amazon Bedrock on-demand inference
- [ ] **B.** Use Amazon Comprehend custom classification
- [ ] **C.** Use Amazon Quick to host the model
- [x] **D.** Deploy the model from Amazon SageMaker JumpStart to an Amazon SageMaker AI endpoint that the company configures and manages

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Deploy the model from Amazon SageMaker JumpStart to an Amazon SageMaker AI endpoint that the company configures and manages

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Hai cách chính để dùng model trong production:

| Cách | Dịch vụ | Đặc điểm |
|---|---|---|
| **Managed API service** | Amazon Bedrock | Serverless, trả theo token, ít vận hành nhất, không quản lý hạ tầng |
| **Self-hosted API** | SageMaker AI endpoint (qua **JumpStart**), EC2, EKS | Chọn instance/GPU, VPC, container, kiểm soát model weights — nhiều trách nhiệm vận hành hơn |

Yêu cầu chọn GPU instance cụ thể, tùy biến container ⇒ **self-hosted trên SageMaker AI**, JumpStart giúp deploy model open-source nhanh.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Call the model through Amazon Bedrock on-demand inference* — Bedrock là **managed API serverless** — khách hàng không chọn instance GPU hay tùy biến container phục vụ model; phù hợp khi muốn ít vận hành nhất, không phải khi cần kiểm soát hạ tầng.
- **B.** *Use Amazon Comprehend custom classification* — Comprehend là AI service cho NLP, không host model open-source tùy ý.
- **C.** *Use Amazon Quick to host the model* — Amazon Quick (nay là **AWS Quick**, cập nhật 11/2026) là workspace agentic/BI cho người dùng doanh nghiệp, không phải nền tảng host model.

#### 3. Tài liệu liên quan
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 42 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A company's AI assistant handles long, multi-step support conversations and calls several tools. Answer quality drops later in each conversation. Investigation shows that the prompt now contains the entire chat history, many verbose tool outputs, and several documents that are unrelated to the current question.

Which approach will MOST effectively improve answer quality?

### Các lựa chọn (Choices)
- [ ] **A.** Increase the temperature so that the model explores more possible answers
- [x] **B.** Apply context engineering: summarize earlier turns, keep durable facts in memory and retrieve them when relevant, and pass only the information that the current step needs
- [ ] **C.** Switch to a model with a larger context window and continue to include all history and tool outputs
- [ ] **D.** Fine-tune the model on the company's past chat transcripts

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Apply context engineering: summarize earlier turns, keep durable facts in memory and retrieve them when relevant, and pass only the information that the current step needs

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Context engineering** là việc thiết kế có chủ đích *cái gì* đi vào context window của FM ở mỗi bước: system instructions, lịch sử đã tóm tắt, **memory** (ngắn hạn/dài hạn — ví dụ **AgentCore Memory**), tài liệu truy xuất bằng RAG, kết quả tool đã rút gọn. Mục tiêu: context **đủ và liên quan** ⇒ chất lượng cao hơn, ít token hơn, độ trễ thấp hơn.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Increase the temperature so that the model explores more possible answers* — Tăng temperature làm câu trả lời **ngẫu nhiên hơn**, không giải quyết context bị nhiễu.
- **C.** *Switch to a model with a larger context window and continue to include all history and tool outputs* — Context lớn hơn vẫn chứa thông tin nhiễu, **tăng chi phí token và độ trễ**; model vẫn có thể bỏ sót thông tin quan trọng nằm giữa context dài.
- **D.** *Fine-tune the model on the company's past chat transcripts* — Fine-tuning tốn kém và không giải quyết vấn đề **mỗi request đang chứa quá nhiều thông tin không liên quan**.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 43 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A regional bank wants to automate credit-limit decisions by using 10 years of structured, tabular customer data. Regulators require the bank to explain the main factors behind every individual decision, and the model must return results in milliseconds at low cost per prediction.

Which approach is MOST appropriate?

### Các lựa chọn (Choices)
- [x] **A.** Train a traditional ML model, such as a gradient-boosted decision tree, on the tabular data and use feature-attribution tools to explain individual predictions
- [ ] **B.** Send each customer record to a large language model in Amazon Bedrock and ask it to decide the credit limit
- [ ] **C.** Use a diffusion model to generate synthetic credit decisions
- [ ] **D.** Train a foundation model from scratch on the bank's customer data

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Train a traditional ML model, such as a gradient-boosted decision tree, on the tabular data and use feature-attribution tools to explain individual predictions

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Dữ liệu **structured/tabular** + yêu cầu **explainability theo quy định** + **độ trễ thấp, chi phí thấp** ⇒ **ML truyền thống** (XGBoost, logistic regression…) thường là lựa chọn tốt hơn FM. Có thể dùng **Amazon SageMaker Clarify** để tính **feature attribution (SHAP)** cho từng dự đoán.

Nguyên tắc: FM mạnh với dữ liệu không cấu trúc và tác vụ sinh nội dung; với bài toán dự đoán trên dữ liệu bảng có ràng buộc pháp lý, ML truyền thống thường rẻ, nhanh, dễ giải thích hơn.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Send each customer record to a large language model in Amazon Bedrock and ask it to decide the credit limit* — LLM có tính **nondeterministic**, khó giải thích, chi phí theo token cao hơn và có thể hallucinate — không phù hợp quyết định tín dụng bị quản lý chặt.
- **C.** *Use a diffusion model to generate synthetic credit decisions* — Diffusion model dùng để sinh ảnh/media, không phải dự đoán trên dữ liệu bảng.
- **D.** *Train a foundation model from scratch on the bank's customer data* — Pre-train FM từ đầu cực kỳ tốn kém, cần dữ liệu khổng lồ và vẫn kém giải thích hơn mô hình ML truyền thống cho dữ liệu bảng.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)

---

## Câu 44 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
A design agency wants to generate high-resolution marketing images from text descriptions. The model they are evaluating creates images by starting from random noise and refining it over many steps until the image matches the prompt.

Which type of model is the agency evaluating?

### Các lựa chọn (Choices)
- [ ] **A.** A transformer-based large language model that generates only text
- [ ] **B.** A k-means clustering model
- [ ] **C.** A linear regression model
- [x] **D.** A diffusion model

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** A diffusion model

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Diffusion model** học cách **đảo ngược quá trình thêm nhiễu**: bắt đầu từ nhiễu ngẫu nhiên và **khử nhiễu dần qua nhiều bước** (có điều kiện theo prompt) để tạo ảnh/video/audio. Ví dụ trên Amazon Bedrock: các model sinh ảnh của Stability AI và Amazon Nova.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *A transformer-based large language model that generates only text* — LLM text-only không sinh ảnh; dù kiến trúc transformer có thể là thành phần trong hệ thống, mô tả "khử nhiễu từng bước" là đặc trưng của diffusion.
- **B.** *A k-means clustering model* — k-means là unsupervised clustering, không sinh nội dung.
- **C.** *A linear regression model* — Regression dự đoán giá trị số, không sinh ảnh.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 45 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A company builds a generative AI application by using Amazon Bedrock. The security team is documenting responsibilities under the AWS shared responsibility model.

Which responsibilities belong to the customer? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Patching the operating systems of the servers that host the foundation models
- [ ] **B.** Maintaining physical security of the data centers that run Amazon Bedrock
- [x] **C.** Defining IAM policies that control which users and roles can invoke which models
- [x] **D.** Classifying and protecting the data that the company includes in prompts, fine-tuning datasets, and knowledge bases
- [ ] **E.** Managing the hardware lifecycle of the GPUs that Amazon Bedrock uses

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C, D**
> - **C.** Defining IAM policies that control which users and roles can invoke which models
> - **D.** Classifying and protecting the data that the company includes in prompts, fine-tuning datasets, and knowledge bases

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Shared responsibility model** với dịch vụ AI managed:
- **AWS – security OF the cloud**: data center, phần cứng (GPU), mạng, hypervisor, hạ tầng và phần mềm vận hành dịch vụ Bedrock.
- **Khách hàng – security IN the cloud**: **IAM** (ai được gọi model nào), **dữ liệu** (phân loại, mã hóa với **AWS KMS**, PII), cấu hình **Guardrails**, mạng (PrivateLink), logging, và output của ứng dụng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Patching the operating systems of the servers that host the foundation models* — Bedrock là dịch vụ managed — AWS chịu trách nhiệm hạ tầng tính toán và OS phục vụ model.
- **B.** *Maintaining physical security of the data centers that run Amazon Bedrock* — An ninh vật lý data center là trách nhiệm của **AWS** ("security OF the cloud").
- **E.** *Managing the hardware lifecycle of the GPUs that Amazon Bedrock uses* — Phần cứng thuộc trách nhiệm của AWS.

#### 3. Tài liệu liên quan
- [IAM – Identity and Access Management](../../AWS_Services/IAM_Identity_and_Access_Management.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Câu 46 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A retail company runs a demand-forecasting model that must score 40 million product records once every week. The results are loaded into a reporting database the next morning. The company does not need predictions in real time and wants to avoid paying for idle infrastructure between runs.

Which Amazon SageMaker AI inference option is the MOST cost-effective for this requirement?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon SageMaker AI real-time inference endpoint
- [x] **B.** Amazon SageMaker AI batch transform
- [ ] **C.** Amazon SageMaker AI Serverless Inference
- [ ] **D.** Amazon SageMaker AI Asynchronous Inference with an always-on instance

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Amazon SageMaker AI batch transform

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Batch transform** (batch inference) chạy inference **offline trên toàn bộ dataset** lưu trong Amazon S3: SageMaker AI khởi tạo compute, xử lý hết dữ liệu, ghi kết quả ra S3 rồi **tự tắt tài nguyên**. Không có endpoint thường trực ⇒ không trả tiền khi idle.

| Kiểu inference | Khi nào dùng |
|---|---|
| **Real-time** | Độ trễ thấp, traffic ổn định, request liên tục |
| **Serverless** | Traffic gián đoạn, chấp nhận cold start, trả theo thời gian xử lý |
| **Asynchronous** | Payload lớn (đến ~1 GB), xử lý lâu (đến ~1 giờ), kết quả trả qua S3 + SNS |
| **Batch transform** | Chấm điểm cả dataset theo lịch, không cần kết quả tức thì |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon SageMaker AI real-time inference endpoint* — Real-time endpoint chạy instance **liên tục 24/7** để trả kết quả độ trễ thấp cho từng request — trả tiền cho cả thời gian idle giữa các lần chạy hàng tuần, lãng phí.
- **C.** *Amazon SageMaker AI Serverless Inference* — Serverless Inference phù hợp traffic **gián đoạn, request nhỏ, cần phản hồi đồng bộ**; không được thiết kế để chấm điểm một dataset 40 triệu bản ghi trong một lần (giới hạn payload/concurrency, cold start).
- **D.** *Amazon SageMaker AI Asynchronous Inference with an always-on instance* — Asynchronous Inference xếp hàng **từng request** có payload lớn/xử lý lâu (near real-time). Với một job offline xử lý toàn bộ dataset, batch transform đơn giản và rẻ hơn; hơn nữa "always-on instance" lại phát sinh chi phí idle.

#### 3. Tài liệu liên quan
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 47 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company uses a large, high-accuracy foundation model in Amazon Bedrock to classify and route support tickets. The results are good, but inference cost and latency are too high for the expected volume. The company wants a smaller model that achieves similar accuracy on this specific task without manually labeling a new training dataset.

Which approach BEST meets these requirements?

### Các lựa chọn (Choices)
- [x] **A.** Use Amazon Bedrock Model Distillation, with the large model as the teacher and a smaller model as the student
- [ ] **B.** Continue pre-training the large model on support tickets
- [ ] **C.** Purchase Provisioned Throughput for the large model
- [ ] **D.** Increase the temperature of the large model

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Use Amazon Bedrock Model Distillation, with the large model as the teacher and a smaller model as the student

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Model distillation**: model **teacher** (lớn, chính xác) sinh câu trả lời cho các prompt mẫu; dữ liệu tổng hợp này được dùng để **fine-tune model student** (nhỏ, nhanh, rẻ) cho tác vụ cụ thể. **Amazon Bedrock Model Distillation** tự động hóa quy trình (có thể dùng prompt mẫu hoặc invocation logs) ⇒ không cần tự gán nhãn thủ công.

Thứ tự chi phí customization thường gặp: **prompt engineering / in-context learning < RAG < distillation / fine-tuning < continued pre-training < pre-training từ đầu**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Continue pre-training the large model on support tickets* — Continued pre-training vẫn giữ model lớn (chi phí/độ trễ cao) và còn tốn thêm chi phí huấn luyện.
- **C.** *Purchase Provisioned Throughput for the large model* — Provisioned Throughput đảm bảo capacity nhưng **không giảm** chi phí trên mỗi request của model lớn.
- **D.** *Increase the temperature of the large model* — Temperature không liên quan chi phí hay độ trễ.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 48 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A healthcare company is designing an AI tool that recommends follow-up actions to nurses. The company wants to apply human-centered design principles for explainable AI.

Which design choices support this goal? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Hide the fact that recommendations are generated by AI so that users trust them more.
- [x] **B.** Show the key factors and source information that led to each recommendation.
- [ ] **C.** Apply every recommendation automatically without human review to maximize efficiency.
- [ ] **D.** Display the raw model weights so that nurses can verify each prediction.
- [x] **E.** Provide a way for nurses to give feedback on, correct, or override recommendations.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, E**
> - **B.** Show the key factors and source information that led to each recommendation.
> - **E.** Provide a way for nurses to give feedback on, correct, or override recommendations.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Nguyên tắc **human-centered design for explainable AI** trong exam guide:
- **AI decision transparency**: cho người dùng biết **vì sao** có khuyến nghị (yếu tố chính, nguồn trích dẫn) và rằng đó là đầu ra của AI.
- **User-feedback mechanisms**: cho phép phản hồi, sửa, **override** ⇒ con người giữ quyền quyết định, đồng thời tạo dữ liệu cải thiện model (có thể kết hợp **Amazon Augmented AI (A2I)** cho human review).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Hide the fact that recommendations are generated by AI so that users trust them more.* — Che giấu việc AI tham gia vi phạm **AI decision transparency** và làm mất niềm tin khi bị phát hiện.
- **C.** *Apply every recommendation automatically without human review to maximize efficiency.* — Loại bỏ con người khỏi vòng lặp trong quyết định y tế rủi ro cao trái với nguyên tắc human-centered và an toàn.
- **D.** *Display the raw model weights so that nurses can verify each prediction.* — Trọng số model không có ý nghĩa với người dùng cuối — không phải giải thích hữu ích.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 49 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A company wants to follow responsible and sustainable AI practices when it selects a foundation model for a high-volume internal text-classification task. Several models meet the accuracy requirement.

Which approach BEST aligns with environmental and sustainability considerations?

### Các lựa chọn (Choices)
- [x] **A.** Select the smallest model that meets the accuracy requirement and reuse an existing pre-trained model instead of training a new model from scratch
- [ ] **B.** Select the largest available model to maximize accuracy regardless of resource usage
- [ ] **C.** Pre-train a new foundation model from scratch so that the company owns all model weights
- [ ] **D.** Run inference on dedicated instances 24/7 even when there are no requests

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Select the smallest model that meets the accuracy requirement and reuse an existing pre-trained model instead of training a new model from scratch

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Thực hành chọn model có trách nhiệm (**environmental considerations, sustainability**):
- **Right-size**: model nhỏ nhất đạt yêu cầu ⇒ ít compute/năng lượng mỗi request, thường rẻ và nhanh hơn.
- **Tái sử dụng** FM pre-trained, tùy chỉnh nhẹ (prompting, RAG, fine-tuning) thay vì train từ đầu.
- Dùng dịch vụ managed/serverless để tránh tài nguyên idle; chọn phần cứng hiệu quả năng lượng (ví dụ AWS Inferentia/Trainium) — phù hợp **Sustainability pillar** của Well-Architected.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Select the largest available model to maximize accuracy regardless of resource usage* — Model lớn tiêu tốn nhiều năng lượng/tài nguyên hơn cho mỗi inference; đề bài nói các model đều đã đạt yêu cầu.
- **C.** *Pre-train a new foundation model from scratch so that the company owns all model weights* — Pre-training từ đầu tiêu thụ **lượng năng lượng và compute rất lớn** — kém bền vững nhất.
- **D.** *Run inference on dedicated instances 24/7 even when there are no requests* — Tài nguyên idle lãng phí năng lượng và chi phí.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 50 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
An HR department wants an assistant that answers employee questions by using internal policy documents stored in Amazon S3. The policies are updated every week, answers must include citations to the source documents, and the company wants to avoid retraining a model whenever a policy changes.

Which solution meets these requirements with the LEAST operational overhead?

### Các lựa chọn (Choices)
- [x] **A.** Use Amazon Bedrock Knowledge Bases to implement Retrieval Augmented Generation (RAG) over the S3 documents
- [ ] **B.** Fine-tune a foundation model on the policy documents every week
- [ ] **C.** Continue pre-training a foundation model on all company documents
- [ ] **D.** Paste all policy documents into the system prompt of every request

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Use Amazon Bedrock Knowledge Bases to implement Retrieval Augmented Generation (RAG) over the S3 documents

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**RAG** truy xuất các đoạn tài liệu liên quan tại thời điểm hỏi và đưa vào prompt ⇒ câu trả lời dựa trên dữ liệu **mới nhất** mà **không thay đổi model**.

**Amazon Bedrock Knowledge Bases** là RAG **fully managed**: kết nối data source (S3, web crawler, Confluence, SharePoint…), tự động **chunking → embedding → lưu vector store**, đồng bộ (sync) khi dữ liệu thay đổi, API `RetrieveAndGenerate` trả lời **kèm citation**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Fine-tune a foundation model on the policy documents every week* — Fine-tune hằng tuần tốn kém, chậm, không tự cung cấp **citation**, và kiến thức vẫn "đóng băng" giữa các lần huấn luyện.
- **C.** *Continue pre-training a foundation model on all company documents* — Continued pre-training còn tốn kém hơn fine-tuning và vẫn phải lặp lại mỗi khi tài liệu thay đổi.
- **D.** *Paste all policy documents into the system prompt of every request* — Tốn rất nhiều input tokens mỗi request (chi phí, độ trễ), có thể vượt context window, khó trích dẫn chính xác.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 51 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A company's generative AI assistant answers questions about internal engineering standards. Users report that the assistant sometimes states requirements that do not exist in any standard.

Which actions will MOST effectively reduce these hallucinations? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Ground responses in the company's standards documents by using Retrieval Augmented Generation (RAG) with Amazon Bedrock Knowledge Bases and return source citations.
- [x] **B.** Enable the contextual grounding check in Amazon Bedrock Guardrails to filter responses that are not supported by the retrieved source content.
- [ ] **C.** Increase the temperature so that the model considers more possible answers.
- [ ] **D.** Increase the maximum output token limit.
- [ ] **E.** Remove the system prompt so that the model is not constrained by instructions.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, B**
> - **A.** Ground responses in the company's standards documents by using Retrieval Augmented Generation (RAG) with Amazon Bedrock Knowledge Bases and return source citations.
> - **B.** Enable the contextual grounding check in Amazon Bedrock Guardrails to filter responses that are not supported by the retrieved source content.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Phương pháp phát hiện hallucination và **grounding** trong exam guide: **RAG grounding**, **output validation**, **confidence scoring**.
- **RAG + citation**: model trả lời dựa trên tài liệu được truy xuất; người dùng kiểm chứng qua nguồn.
- **Contextual grounding check** (Bedrock Guardrails): chấm điểm **grounding** (có dựa trên nguồn) và **relevance** (có trả lời đúng câu hỏi) rồi chặn câu trả lời dưới ngưỡng. Có thể bổ sung **Automated Reasoning checks** để xác thực theo chính sách logic.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **C.** *Increase the temperature so that the model considers more possible answers.* — Temperature cao làm output ngẫu nhiên hơn ⇒ có thể **tăng** hallucination.
- **D.** *Increase the maximum output token limit.* — Cho phép trả lời dài hơn không làm câu trả lời chính xác hơn.
- **E.** *Remove the system prompt so that the model is not constrained by instructions.* — Bỏ system prompt làm mất chỉ dẫn như "chỉ trả lời dựa trên tài liệu", khiến hallucination nhiều hơn.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 52 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A project sponsor is preparing a training session for business stakeholders about AI terminology.

Which statements are accurate? (Choose TWO.)

### Các lựa chọn (Choices)
- [ ] **A.** Generative AI is a broader field than artificial intelligence and includes all machine learning techniques.
- [x] **B.** Deep learning is a subset of machine learning that uses neural networks with many layers to learn patterns from large amounts of data.
- [ ] **C.** All machine learning models are neural networks.
- [ ] **D.** Agentic AI systems cannot use external tools or APIs and can only generate text responses.
- [x] **E.** Agentic AI systems use models, typically foundation models, to reason, plan, and take actions by calling tools to achieve a goal with limited human intervention.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B, E**
> - **B.** Deep learning is a subset of machine learning that uses neural networks with many layers to learn patterns from large amounts of data.
> - **E.** Agentic AI systems use models, typically foundation models, to reason, plan, and take actions by calling tools to achieve a goal with limited human intervention.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Deep learning** = tập con của ML, dùng **neural network nhiều lớp**, mạnh với dữ liệu không cấu trúc (ảnh, text, audio).
- **Agentic AI** = hệ thống dùng FM làm "bộ não" để **suy luận, lập kế hoạch, gọi tool, ghi nhớ** và thực hiện chuỗi hành động hướng mục tiêu, giảm thiểu can thiệp của con người.

Quan hệ: **AI ⊃ ML ⊃ Deep Learning ⊃ Generative AI**; agentic AI xây dựng *trên* GenAI/FM cộng với tools, memory và orchestration.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Generative AI is a broader field than artificial intelligence and includes all machine learning techniques.* — Sai quan hệ tập hợp: **AI ⊃ ML ⊃ Deep Learning ⊃ GenAI** (GenAI là một nhánh của deep learning), không phải ngược lại.
- **C.** *All machine learning models are neural networks.* — Nhiều thuật toán ML không phải neural network: linear/logistic regression, decision tree, XGBoost, k-means…
- **D.** *Agentic AI systems cannot use external tools or APIs and can only generate text responses.* — Ngược lại — khả năng **sử dụng tool/API** (tool use) để hành động là đặc trưng cốt lõi của agentic AI.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 53 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 2 – Fundamentals of GenAI*

### Đề bài (Question)
An online retailer launched a generative AI feature that writes product descriptions for new listings. Leadership wants to know whether the feature is creating business value.

Which metric MOST directly measures the business impact of this feature?

### Các lựa chọn (Choices)
- [ ] **A.** The BLEU score of the generated descriptions
- [x] **B.** The conversion rate of product pages that use AI-generated descriptions compared with pages that do not
- [ ] **C.** The number of parameters in the foundation model
- [ ] **D.** The average GPU utilization of the inference infrastructure

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** The conversion rate of product pages that use AI-generated descriptions compared with pages that do not

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Business metrics cho GenAI trong exam guide: **conversion rate, ROI, efficiency, average revenue per user (ARPU), customer lifetime value (CLV), accuracy, cross-domain performance**.

Mô tả sản phẩm tốt hơn nhằm **tăng tỷ lệ mua hàng** ⇒ so sánh **conversion rate** (A/B test) là thước đo trực tiếp nhất.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *The BLEU score of the generated descriptions* — BLEU là metric **kỹ thuật** đo độ trùng n-gram với văn bản tham chiếu, không đo giá trị kinh doanh.
- **C.** *The number of parameters in the foundation model* — Kích thước model không phản ánh doanh thu hay hành vi khách hàng.
- **D.** *The average GPU utilization of the inference infrastructure* — GPU utilization là metric vận hành hạ tầng; Bedrock serverless thậm chí không lộ chỉ số này cho khách hàng.

#### 3. Tài liệu liên quan
- [AI Business Strategy & Value](../../AWS_Services/AI_Business_Strategy_Value.md)

---

## Câu 54 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A company plans to take a foundation model from Amazon Bedrock and fine-tune it with the company's proprietary customer-support data to create a customized model for its application. The security team uses the AWS Generative AI Security Scoping Matrix to determine which security controls apply.

Which scope does this use case belong to?

### Các lựa chọn (Choices)
- [ ] **A.** Scope 1: Consumer apps
- [ ] **B.** Scope 2: Enterprise apps
- [x] **C.** Scope 4: Fine-tuned models
- [ ] **D.** Scope 5: Self-trained models

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Scope 4: Fine-tuned models

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Generative AI Security Scoping Matrix** (AWS) chia 5 scope theo mức độ sở hữu/kiểm soát:

| Scope | Mô tả | Mức kiểm soát |
|---|---|---|
| 1 – Consumer app | Dùng app GenAI công cộng | Thấp nhất |
| 2 – Enterprise app | Dùng SaaS doanh nghiệp có GenAI | |
| 3 – Pre-trained models | Xây app trên FM có sẵn (ví dụ gọi Bedrock API, RAG) | |
| **4 – Fine-tuned models** | **Fine-tune FM có sẵn bằng dữ liệu của mình** | |
| 5 – Self-trained models | Train model từ đầu | Cao nhất |

Scope càng cao, khách hàng càng chịu nhiều trách nhiệm về **governance, dữ liệu huấn luyện, bảo mật model**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Scope 1: Consumer apps* — Scope 1 là dùng ứng dụng GenAI công khai dành cho người tiêu dùng (ví dụ chatbot miễn phí trên web).
- **B.** *Scope 2: Enterprise apps* — Scope 2 là dùng ứng dụng SaaS doanh nghiệp có tích hợp GenAI của bên thứ ba.
- **D.** *Scope 5: Self-trained models* — Scope 5 là **tự huấn luyện model từ đầu** trên dữ liệu của mình — ở đây công ty fine-tune một FM có sẵn.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [Data Protection, Secrets & Certificates](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md)

---

## Câu 55 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A bank's customer-support assistant built on Amazon Bedrock must give consistent, factual answers about account fees. Testers report that the same question sometimes receives creative or varied wording and occasionally includes speculative details.

Which inference parameter change will MOST directly make responses more consistent?

### Các lựa chọn (Choices)
- [ ] **A.** Raise the temperature value
- [ ] **B.** Increase the maximum number of output tokens
- [ ] **C.** Increase the top P value
- [x] **D.** Lower the temperature value

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Lower the temperature value

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Temperature** điều khiển độ ngẫu nhiên khi chọn token:
- **Thấp (≈0)** ⇒ chọn token xác suất cao nhất ⇒ **nhất quán, bảo thủ, factual** (Q&A, trích xuất, phân loại).
- **Cao** ⇒ đa dạng, sáng tạo (viết quảng cáo, brainstorm).

Các tham số liên quan: **Top P / Top K** (giới hạn tập token ứng viên), **max tokens / response length**, **stop sequences**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Raise the temperature value* — Temperature cao ⇒ phân phối xác suất "phẳng" hơn ⇒ output **đa dạng, sáng tạo, ngẫu nhiên hơn** — ngược với mục tiêu.
- **B.** *Increase the maximum number of output tokens* — Max tokens chỉ giới hạn **độ dài** output, không làm câu trả lời nhất quán hơn.
- **C.** *Increase the top P value* — Top P cao hơn cho phép chọn từ tập token rộng hơn ⇒ đa dạng hơn, không nhất quán hơn.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 56 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
An insurance company receives thousands of scanned claim forms each day. The company needs to automatically extract printed and handwritten values, such as policy number and claim amount, together with the field names they belong to, and the tables in each form.

Which AWS service should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon Rekognition
- [ ] **B.** Amazon Comprehend
- [ ] **C.** Amazon Transcribe
- [x] **D.** Amazon Textract

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** Amazon Textract

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon Textract** là dịch vụ document AI: OCR chữ in và chữ viết tay, trích xuất **forms (key-value pairs)**, **tables**, queries, và các API chuyên biệt (AnalyzeExpense cho hóa đơn, AnalyzeID cho giấy tờ tùy thân, AnalyzeLending cho hồ sơ vay).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon Rekognition* — Rekognition có thể phát hiện chữ trong ảnh (text in image) nhưng **không hiểu cấu trúc form** (cặp key-value) hay bảng biểu trong tài liệu.
- **B.** *Amazon Comprehend* — Comprehend phân tích văn bản **đã có sẵn dạng text** (entity, sentiment); không OCR ảnh scan.
- **C.** *Amazon Transcribe* — Transcribe chuyển **giọng nói** thành văn bản, không xử lý tài liệu scan.

#### 3. Tài liệu liên quan
- [AI & Machine Learning Services](../../AWS_Services/AI_Machine_Learning_Services.md)

---

## Câu 57 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
A company's loan-approval model has a noticeably lower approval rate for applicants from one age group, even though those applicants have similar financial profiles to other groups. Analysis shows that this age group is underrepresented in the training data. The company wants to measure bias in the dataset before training and in the model's predictions after training.

Which AWS capability should the company use?

### Các lựa chọn (Choices)
- [ ] **A.** Amazon SageMaker Model Cards
- [x] **B.** Amazon SageMaker Clarify
- [ ] **C.** Amazon Macie
- [ ] **D.** AWS Trusted Advisor

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** Amazon SageMaker Clarify

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon SageMaker Clarify** cung cấp:
- **Pre-training bias metrics** (ví dụ Class Imbalance, Difference in Proportions of Labels) để phát hiện dữ liệu **mất cân bằng/không đại diện**.
- **Post-training bias metrics** trên dự đoán của model theo **subgroup** (ví dụ nhóm tuổi).
- **Explainability** (SHAP feature attribution) và theo dõi bias drift cùng SageMaker Model Monitor.

Cách khắc phục gốc rễ: thu thập dữ liệu **đa dạng, cân bằng, đại diện (inclusive, diverse, balanced, curated)**, kết hợp **human audit** và **subgroup analysis**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Amazon SageMaker Model Cards* — Model Cards dùng để **ghi lại tài liệu** (mục đích sử dụng, kết quả đánh giá…), không tự tính bias metrics.
- **C.** *Amazon Macie* — Macie phát hiện **dữ liệu nhạy cảm (PII)** trong S3, không đo thiên lệch của model.
- **D.** *AWS Trusted Advisor* — Trusted Advisor đưa khuyến nghị về chi phí, bảo mật, hiệu năng, giới hạn dịch vụ cho tài khoản AWS — không phân tích bias của ML.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)

---

## Câu 58 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A travel company wants an AI assistant that can understand a customer's request, check flight availability through an internal API, book the selected flight, and then update the customer record in a CRM system, all within one conversation.

Which solution is MOST appropriate?

### Các lựa chọn (Choices)
- [ ] **A.** An Amazon Bedrock knowledge base without any tools
- [x] **B.** An AI agent that uses a foundation model to plan the steps and call the required APIs as tools, for example with Amazon Bedrock Agents or Amazon Bedrock AgentCore
- [ ] **C.** Amazon Translate with custom terminology
- [ ] **D.** A fine-tuned foundation model with no access to external systems

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **B**
> - **B.** An AI agent that uses a foundation model to plan the steps and call the required APIs as tools, for example with Amazon Bedrock Agents or Amazon Bedrock AgentCore

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AI agent** = FM + **tools/actions** + **memory** + **orchestration**: hiểu mục tiêu, **lập kế hoạch nhiều bước**, gọi API (action groups trong Bedrock Agents, hoặc tool qua AgentCore Gateway/MCP), xử lý kết quả và hoàn thành tác vụ. Ứng dụng kinh doanh: tự động hóa đặt chỗ, xử lý đơn hàng, hỗ trợ khách hàng, quy trình nội bộ.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *An Amazon Bedrock knowledge base without any tools* — Knowledge base chỉ **truy xuất thông tin**; không thể gọi API đặt vé hay cập nhật CRM.
- **C.** *Amazon Translate with custom terminology* — Translate chỉ dịch ngôn ngữ.
- **D.** *A fine-tuned foundation model with no access to external systems* — Fine-tuning thay đổi hành vi/văn phong của model nhưng model vẫn **không thể thực hiện hành động** trên hệ thống bên ngoài nếu không có tool.

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 59 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A developer wants a foundation model to convert free-form customer addresses into a specific JSON structure. Instead of fine-tuning, the developer includes three examples of raw addresses and their correctly formatted JSON outputs in the prompt before the new address.

Which prompt engineering technique is the developer using?

### Các lựa chọn (Choices)
- [ ] **A.** Zero-shot prompting
- [ ] **B.** Chain-of-thought prompting
- [x] **C.** Few-shot prompting
- [ ] **D.** Negative prompting

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Few-shot prompting

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **Zero-shot**: chỉ chỉ dẫn, không ví dụ.
- **One-shot / single-shot**: 1 ví dụ.
- **Few-shot**: vài ví dụ (ở đây là 3) ⇒ model học định dạng/phong cách qua **in-context learning** mà không thay đổi trọng số.

Few-shot rất hiệu quả cho định dạng output có cấu trúc. Có thể kết hợp **prompt template** để tái sử dụng.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Zero-shot prompting* — Zero-shot **không** đưa ví dụ nào, chỉ có chỉ dẫn.
- **B.** *Chain-of-thought prompting* — Chain-of-thought yêu cầu model **trình bày các bước suy luận**, không phải cung cấp cặp ví dụ input/output.
- **D.** *Negative prompting* — Negative prompt mô tả **những gì cần tránh** (thường dùng trong sinh ảnh).

#### 3. Tài liệu liên quan
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 60 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 4 – Guidelines for Responsible AI*

### Đề bài (Question)
An ML team must give auditors a single, standardized record for each production model that documents the model's intended uses, training data details, evaluation results, and risk rating. The record should be versioned and exportable.

Which AWS capability should the team use?

### Các lựa chọn (Choices)
- [x] **A.** Amazon SageMaker Model Cards
- [ ] **B.** Amazon SageMaker Model Monitor
- [ ] **C.** AWS CloudTrail
- [ ] **D.** Amazon SageMaker Ground Truth

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** Amazon SageMaker Model Cards

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Amazon SageMaker Model Cards** là nơi ghi lại thông tin quan trọng của model trong suốt vòng đời: **intended uses, risk rating, training details, evaluation results**, ghi chú về bias/explainability… Model card có **version**, có thể **export PDF** để chia sẻ với auditor/stakeholder ⇒ hỗ trợ **transparency, documentation, governance**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Amazon SageMaker Model Monitor* — Model Monitor **giám sát** data/model quality và drift trong production, không phải tài liệu hóa model cho audit.
- **C.** *AWS CloudTrail* — CloudTrail ghi log **API call** trong tài khoản AWS, không mô tả mục đích sử dụng hay kết quả đánh giá của model.
- **D.** *Amazon SageMaker Ground Truth* — Ground Truth dùng để **gán nhãn dữ liệu**, không dùng để tài liệu hóa model.

#### 3. Tài liệu liên quan
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 61 (Chọn nhiều đáp án (Multiple Choice) - Chọn 2)
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company is preparing a dataset to fine-tune a foundation model that will draft responses to customer support tickets.

Which practices will MOST improve the quality and governance of the fine-tuning data? (Choose TWO.)

### Các lựa chọn (Choices)
- [x] **A.** Curate high-quality, de-duplicated examples that represent the full range of ticket types, products, and customer groups that the model will handle.
- [ ] **B.** Include as many tickets as possible without reviewing them, because data volume matters more than data quality.
- [ ] **C.** Use only tickets from the largest customer segment to keep the dataset consistent.
- [ ] **D.** Add the evaluation test set to the training data to increase accuracy.
- [x] **E.** Remove or mask personal data and confirm that the company has the rights and consent to use each data source for training.

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, E**
> - **A.** Curate high-quality, de-duplicated examples that represent the full range of ticket types, products, and customer groups that the model will handle.
> - **E.** Remove or mask personal data and confirm that the company has the rights and consent to use each data source for training.

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Chuẩn bị dữ liệu fine-tune theo exam guide gồm: **data curation, governance, size, labeling, representativeness, RLHF**.
- **Curation & representativeness**: ví dụ chất lượng cao, đa dạng, cân bằng, loại trùng lặp.
- **Governance**: bảo vệ PII (có thể phát hiện bằng Amazon Macie/Amazon Comprehend), xác minh **bản quyền, giấy phép, consent**, ghi lại **data lineage**.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Include as many tickets as possible without reviewing them, because data volume matters more than data quality.* — Dữ liệu nhiễu, sai, trùng lặp sẽ dạy model hành vi xấu — **chất lượng quan trọng hơn số lượng** khi fine-tune.
- **C.** *Use only tickets from the largest customer segment to keep the dataset consistent.* — Dữ liệu **không đại diện** ⇒ model kém và có thể thiên lệch với các nhóm khách hàng khác.
- **D.** *Add the evaluation test set to the training data to increase accuracy.* — Gây **data leakage** — kết quả đánh giá bị thổi phồng, không phản ánh hiệu năng thực.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)

---

## Câu 62 (Chọn nhiều đáp án (Multiple Choice) - Chọn 3)
**Domain:** *Domain 3 – Applications of Foundation Models*

### Đề bài (Question)
A company is building a RAG application and needs a place to store and search vector embeddings. The company prefers AWS services.

Which AWS services can store embeddings and perform vector similarity search? (Choose THREE.)

### Các lựa chọn (Choices)
- [x] **A.** Amazon OpenSearch Service
- [ ] **B.** Amazon Polly
- [x] **C.** Amazon Aurora PostgreSQL-Compatible Edition with the pgvector extension
- [ ] **D.** AWS Glue DataBrew
- [ ] **E.** Amazon Translate
- [x] **F.** Amazon Neptune Analytics

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A, C, F**
> - **A.** Amazon OpenSearch Service
> - **C.** Amazon Aurora PostgreSQL-Compatible Edition with the pgvector extension
> - **F.** Amazon Neptune Analytics

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
Các lựa chọn vector store trên AWS được nêu trong exam guide và tài liệu AWS:

| Dịch vụ | Cơ chế vector |
|---|---|
| **Amazon OpenSearch Service** (managed & Serverless) | k-NN / vector search engine |
| **Amazon Aurora PostgreSQL**, **Amazon RDS for PostgreSQL** | extension **pgvector** |
| **Amazon Neptune Analytics** | vector search + graph (GraphRAG) |
| Khác | Amazon S3 Vectors, Amazon DocumentDB, Amazon MemoryDB… |

Bedrock Knowledge Bases tích hợp sẵn với OpenSearch Serverless/Managed, Aurora PostgreSQL, Neptune Analytics, S3 Vectors và một số vector DB bên thứ ba (Pinecone, MongoDB Atlas, Redis Enterprise Cloud).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *Amazon Polly* — Polly là dịch vụ text-to-speech.
- **D.** *AWS Glue DataBrew* — DataBrew là công cụ visual data preparation, không lưu/tìm kiếm vector.
- **E.** *Amazon Translate* — Translate là dịch vụ dịch máy.

#### 3. Tài liệu liên quan
- [GenAI RAG, Vector Stores & SageMaker Data](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)

---

## Câu 63 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
An auditor asks a company to prove which IAM principals invoked Amazon Bedrock models and when, and to provide the full text of prompts and model responses for a sample of interactions.

Which combination of features should the company enable?

### Các lựa chọn (Choices)
- [ ] **A.** AWS Config and Amazon Inspector
- [ ] **B.** Amazon Macie and AWS Trusted Advisor
- [ ] **C.** Amazon CloudWatch metrics only
- [x] **D.** AWS CloudTrail for API activity and Amazon Bedrock model invocation logging to Amazon CloudWatch Logs or Amazon S3 for prompts and responses

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **D**
> - **D.** AWS CloudTrail for API activity and Amazon Bedrock model invocation logging to Amazon CloudWatch Logs or Amazon S3 for prompts and responses

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
- **AWS CloudTrail**: ghi lại **API call** (ai — IAM principal, khi nào, từ đâu, hành động gì) ⇒ audit trail.
- **Amazon Bedrock model invocation logging** (tắt mặc định, khách hàng tự bật): ghi **input/output đầy đủ** (prompt, response, metadata) vào **CloudWatch Logs** và/hoặc **S3**.

Kết hợp hai tính năng đáp ứng yêu cầu **audit trail and logging for AI interactions**. Lưu ý: log có thể chứa dữ liệu nhạy cảm ⇒ mã hóa bằng KMS và giới hạn quyền truy cập.

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *AWS Config and Amazon Inspector* — Config ghi lại **cấu hình** tài nguyên; Inspector quét **lỗ hổng** — không lưu ai gọi model hay nội dung prompt.
- **B.** *Amazon Macie and AWS Trusted Advisor* — Macie phát hiện PII trong S3; Trusted Advisor đưa khuyến nghị best practice — không ghi log tương tác với model.
- **C.** *Amazon CloudWatch metrics only* — Metric (số lần invoke, latency, token count) không chứa danh tính người gọi chi tiết hay nội dung prompt/response.

#### 3. Tài liệu liên quan
- [CloudWatch, CloudTrail & Observability](../../AWS_Services/CloudWatch_CloudTrail_Observability.md)
- [GenAI – Bedrock, Agents & AgentCore](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)

---

## Câu 64 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 1 – Fundamentals of AI and ML*

### Đề bài (Question)
A payment company builds a model to flag fraudulent transactions. Fraud is rare, and the business states that missing a fraudulent transaction is far more costly than having an analyst review a legitimate transaction that was flagged by mistake.

Which evaluation metric should the team prioritize?

### Các lựa chọn (Choices)
- [ ] **A.** Accuracy
- [ ] **B.** Precision
- [x] **C.** Recall
- [ ] **D.** Root mean squared error (RMSE)

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **C**
> - **C.** Recall

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**Recall = TP / (TP + FN)** — tỷ lệ ca gian lận thật được phát hiện. Khi **false negative** (bỏ sót gian lận) đắt hơn false positive ⇒ tối ưu **recall**.

| Metric | Ưu tiên khi |
|---|---|
| Precision | False positive tốn kém (ví dụ spam filter chặn nhầm email quan trọng) |
| Recall | False negative tốn kém (gian lận, chẩn đoán bệnh) |
| F1 | Cần cân bằng precision & recall, dữ liệu mất cân bằng |
| Accuracy | Dữ liệu cân bằng |

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **A.** *Accuracy* — Với dữ liệu **mất cân bằng** (gian lận rất hiếm), mô hình đoán "không gian lận" cho mọi giao dịch vẫn có accuracy rất cao nhưng vô dụng.
- **B.** *Precision* — Precision ưu tiên giảm **false positive** (báo nhầm). Doanh nghiệp chấp nhận báo nhầm, điều cần tránh là bỏ sót.
- **D.** *Root mean squared error (RMSE)* — RMSE là metric cho **regression**, không dùng cho bài toán phân loại.

#### 3. Tài liệu liên quan
- [AI/ML Fundamentals & Responsible AI](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)
- [SageMaker ML Engineering & MLOps](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)

---

## Câu 65 (Chọn 1 đáp án (Single Choice))
**Domain:** *Domain 5 – Security, Compliance, and Governance for AI Solutions*

### Đề bài (Question)
A healthcare company's compliance officer needs to download AWS's SOC 2 and ISO 27001 reports and review the AWS Business Associate Addendum (BAA) before the company uses AWS AI services to process patient data.

Which AWS service provides these documents?

### Các lựa chọn (Choices)
- [x] **A.** AWS Artifact
- [ ] **B.** AWS Config
- [ ] **C.** AWS Trusted Advisor
- [ ] **D.** Amazon Inspector

### Đáp án đúng (Correct Answer)
> **Đáp án đúng:** **A**
> - **A.** AWS Artifact

### Giải thích chi tiết (Explanation)

#### 1. Vì sao đáp án đúng? (Correct Answer Rationale)
**AWS Artifact** là cổng tự phục vụ cung cấp **AWS compliance reports** (SOC 1/2/3, PCI DSS, ISO 27001/27017/27018, ISO 42001 về AI management system…) và quản lý **agreements** (ví dụ **BAA** cho HIPAA). Các dịch vụ governance khác trong exam guide: **AWS Config** (tuân thủ cấu hình), **Amazon Inspector** (lỗ hổng), **AWS CloudTrail** (audit), **AWS Trusted Advisor** (best practices).

#### 2. Vì sao các phương án khác sai? (Incorrect Options Rationale)
- **B.** *AWS Config* — Config đánh giá cấu hình tài nguyên của **chính khách hàng** theo rule/conformance pack, không cung cấp báo cáo kiểm toán của AWS.
- **C.** *AWS Trusted Advisor* — Trusted Advisor đưa khuyến nghị best practice, không chứa báo cáo tuân thủ của bên thứ ba.
- **D.** *Amazon Inspector* — Inspector quét lỗ hổng phần mềm, không cung cấp tài liệu compliance.

#### 3. Tài liệu liên quan
- [Security Detection & Response Services](../../AWS_Services/Security/Security_Detection_Response_Services.md)
- [Cloud Foundations, Billing & Support](../../AWS_Services/Cloud_Foundations_Billing_Support.md)

---

## Bảng đáp án (Answer Key)

| Câu | Đáp án | Domain |
|---|---|---|
| 1 | A | D2 – Fundamentals of GenAI |
| 2 | A | D2 – Fundamentals of GenAI |
| 3 | B | D5 – Security, Compliance, and Governance for AI Solutions |
| 4 | D | D3 – Applications of Foundation Models |
| 5 | A | D3 – Applications of Foundation Models |
| 6 | B | D5 – Security, Compliance, and Governance for AI Solutions |
| 7 | C | D1 – Fundamentals of AI and ML |
| 8 | B | D1 – Fundamentals of AI and ML |
| 9 | C | D4 – Guidelines for Responsible AI |
| 10 | C, E | D2 – Fundamentals of GenAI |
| 11 | B | D3 – Applications of Foundation Models |
| 12 | B | D2 – Fundamentals of GenAI |
| 13 | B | D3 – Applications of Foundation Models |
| 14 | C, D | D3 – Applications of Foundation Models |
| 15 | C | D2 – Fundamentals of GenAI |
| 16 | D | D4 – Guidelines for Responsible AI |
| 17 | B | D1 – Fundamentals of AI and ML |
| 18 | B, D | D3 – Applications of Foundation Models |
| 19 | A, D | D2 – Fundamentals of GenAI |
| 20 | D | D2 – Fundamentals of GenAI |
| 21 | D | D1 – Fundamentals of AI and ML |
| 22 | B | D5 – Security, Compliance, and Governance for AI Solutions |
| 23 | A | D5 – Security, Compliance, and Governance for AI Solutions |
| 24 | C | D2 – Fundamentals of GenAI |
| 25 | C | D2 – Fundamentals of GenAI |
| 26 | D | D3 – Applications of Foundation Models |
| 27 | C | D3 – Applications of Foundation Models |
| 28 | D | D4 – Guidelines for Responsible AI |
| 29 | C | D3 – Applications of Foundation Models |
| 30 | C | D1 – Fundamentals of AI and ML |
| 31 | C | D1 – Fundamentals of AI and ML |
| 32 | C | D4 – Guidelines for Responsible AI |
| 33 | A | D3 – Applications of Foundation Models |
| 34 | D | D3 – Applications of Foundation Models |
| 35 | D | D2 – Fundamentals of GenAI |
| 36 | B, C | D2 – Fundamentals of GenAI |
| 37 | A, D | D4 – Guidelines for Responsible AI |
| 38 | A | D2 – Fundamentals of GenAI |
| 39 | A | D2 – Fundamentals of GenAI |
| 40 | A | D1 – Fundamentals of AI and ML |
| 41 | D | D1 – Fundamentals of AI and ML |
| 42 | B | D2 – Fundamentals of GenAI |
| 43 | A | D1 – Fundamentals of AI and ML |
| 44 | D | D2 – Fundamentals of GenAI |
| 45 | C, D | D5 – Security, Compliance, and Governance for AI Solutions |
| 46 | B | D1 – Fundamentals of AI and ML |
| 47 | A | D3 – Applications of Foundation Models |
| 48 | B, E | D4 – Guidelines for Responsible AI |
| 49 | A | D4 – Guidelines for Responsible AI |
| 50 | A | D3 – Applications of Foundation Models |
| 51 | A, B | D5 – Security, Compliance, and Governance for AI Solutions |
| 52 | B, E | D1 – Fundamentals of AI and ML |
| 53 | B | D2 – Fundamentals of GenAI |
| 54 | C | D5 – Security, Compliance, and Governance for AI Solutions |
| 55 | D | D3 – Applications of Foundation Models |
| 56 | D | D1 – Fundamentals of AI and ML |
| 57 | B | D4 – Guidelines for Responsible AI |
| 58 | B | D3 – Applications of Foundation Models |
| 59 | C | D3 – Applications of Foundation Models |
| 60 | A | D4 – Guidelines for Responsible AI |
| 61 | A, E | D3 – Applications of Foundation Models |
| 62 | A, C, F | D3 – Applications of Foundation Models |
| 63 | D | D5 – Security, Compliance, and Governance for AI Solutions |
| 64 | C | D1 – Fundamentals of AI and ML |
| 65 | A | D5 – Security, Compliance, and Governance for AI Solutions |
