# 🎓 AWS Certified AI Practitioner (AIF-C01) — Exam Guide Map

> **Cấp độ:** Foundational · **Đối tượng:** người **dùng** (không nhất thiết **xây dựng**) giải pháp AI/ML trên AWS, tối đa ~6 tháng tiếp xúc AI/ML — business analyst, PM, sales/presales, IT, developer mới làm quen GenAI.
> **Nguồn:** [Exam guide chính thức AIF-C01](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html) (bản **1.2 — 29/10/2026**) · [Trang chứng chỉ](https://aws.amazon.com/certification/certified-ai-practitioner/) · **Ngày kiểm tra: 30/11/2026**.
> Toàn bộ tóm tắt/diễn giải dưới đây là nội dung tự biên soạn, không sao chép câu hỏi thi thật hay đề luyện thương mại.

---

## 1. Thông Tin Kỳ Thi

| Hạng mục | Chi tiết | Nguồn |
|:---|:---|:---|
| **Mã đề** | AIF-C01 | Exam guide |
| **Thời gian** | **90 phút** | Trang chứng chỉ (exam guide không ghi) |
| **Số câu** | **65 câu** = **50 câu tính điểm** + **15 câu không tính điểm** (không được đánh dấu, nằm lẫn trong đề) | Exam guide |
| **Dạng câu hỏi** | **Multiple choice** (1 đúng / 3 sai) và **Multiple response** (≥ 2 đúng trong ≥ 5 lựa chọn) | Exam guide bản 1.2 |
| **Điểm** | Thang **100–1,000**, đậu **≥ 700**; mô hình **compensatory** (không cần đậu từng domain) | Exam guide |
| **Đoán bừa** | Câu bỏ trống = sai, **không trừ điểm** khi đoán sai → không bao giờ bỏ trống | Exam guide |
| **Lệ phí** | **100 USD** (chưa gồm thuế/tỷ giá) | Trang chứng chỉ |
| **Hình thức** | Pearson VUE tại trung tâm hoặc online proctored | Trang chứng chỉ |
| **Ngôn ngữ** | Arabic, English, French (France), German, Italian, Japanese, Korean, Portuguese (Brazil), Spanish (Latin America), Spanish (Spain) | Trang chứng chỉ |
| **Hiệu lực chứng chỉ** | Exam guide **không nêu** — theo chính sách chung của AWS Certification (thường 3 năm), kiểm tra lại trên trang policies | — |

> ⚠️ **Dạng câu hỏi (cập nhật 11/2026):** exam guide bản cũ (v1.4, 2024–2025) liệt kê thêm **Ordering** (sắp xếp 3–5 bước), **Matching** (ghép 3–7 cặp) và **Case study** (1 tình huống – nhiều câu). Exam guide hiện hành (bản 1.2, 29/10/2026) **chỉ còn Multiple choice và Multiple response**. Tài liệu luyện thi cũ vẫn có thể nhắc 3 dạng kia — vẫn nên luyện qua để không bỡ ngỡ.

### Ứng viên KHÔNG bị yêu cầu (out-of-scope job tasks)
Viết code/thuật toán ML · làm data engineering/feature engineering · **hyperparameter tuning** · dựng pipeline/hạ tầng ML · phân tích toán/thống kê mô hình · **triển khai** giao thức bảo mật/tuân thủ · **xây dựng** framework quản trị. → Đề hỏi ở mức **"nhận biết – chọn đúng – giải thích"**, không hỏi cấu hình chi tiết.

### Kiến thức AWS nền tảng được kỳ vọng
Core services (**EC2, S3, Lambda, Bedrock, SageMaker AI**) · **Shared responsibility model** · **IAM** · **mô hình định giá AWS** (On-Demand, token-based, provisioned…). Ôn nhanh: [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md), [IAM_Identity_and_Access_Management.md](../../AWS_Services/IAM_Identity_and_Access_Management.md).

---

## 2. Domain & Trọng Số

| # | Domain | Trọng số | ≈ Số câu tính điểm (/50) | Task statements |
|:-:|:---|:-:|:-:|:-:|
| 1 | **Fundamentals of AI and ML** | **20%** | ~10 | 1.1 – 1.3 |
| 2 | **Fundamentals of GenAI** | **24%** | ~12 | 2.1 – 2.3 |
| 3 | **Applications of Foundation Models** | **28%** | ~14 | 3.1 – 3.4 |
| 4 | **Guidelines for Responsible AI** | **14%** | ~7 | 4.1 – 4.2 |
| 5 | **Security, Compliance, and Governance for AI Solutions** | **14%** | ~7 | 5.1 – 5.2 |
| | **Tổng** | **100%** | 50 | 14 tasks |

```mermaid
pie showData
    title AIF-C01 — Trọng số domain (%)
    "D1 Fundamentals of AI and ML" : 20
    "D2 Fundamentals of GenAI" : 24
    "D3 Applications of Foundation Models" : 28
    "D4 Guidelines for Responsible AI" : 14
    "D5 Security, Compliance, Governance" : 14
```

> 💡 **D2 + D3 = 52%** → hơn nửa đề xoay quanh **GenAI, Amazon Bedrock, RAG, prompt engineering, fine-tuning, đánh giá FM và agentic AI**. Trọng số giữ nguyên so với bản cũ, nhưng **nội dung bên trong đã đổi nhiều** (xem mục 5).

---

## 3. Task Statements Chi Tiết

### Domain 1 — Fundamentals of AI and ML (20%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|:---|:---|:---|
| **1.1** Explain basic AI concepts and terminologies | • Định nghĩa: **AI ⊃ ML ⊃ Deep learning (neural networks)**; computer vision, **NLP**, model vs algorithm, **training vs inferencing**, bias, fairness, **fit** (overfit/underfit), **LLM**, **GenAI**, **agentic AI**.<br>• Phân biệt AI / ML / DL / GenAI / agentic AI (GenAI = DL tạo nội dung mới; agentic AI = hệ tự lập kế hoạch + gọi tool để hoàn thành mục tiêu).<br>• Các kiểu inference: **batch, real-time, asynchronous, serverless**.<br>• Kiểu dữ liệu: **labeled/unlabeled**, tabular, **time-series**, image, text, **structured/unstructured**.<br>• Kiểu học: **supervised, unsupervised, reinforcement learning**. | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)<br>[AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) (mục 3.2 SageMaker Inference Options) |
| **1.2** Identify practical use cases for AI | • Khi nào AI/ML tạo giá trị: **hỗ trợ ra quyết định**, **scale**, **tự động hóa**.<br>• Khi nào **KHÔNG nên** dùng AI/ML: chi phí > lợi ích, cần **kết quả xác định/chính xác tuyệt đối** thay vì dự đoán xác suất (→ dùng rule-based).<br>• Chọn kỹ thuật: **regression** (số liên tục), **classification** (nhãn), **clustering** (nhóm không nhãn).<br>• Ứng dụng thực tế: computer vision, NLP, speech recognition, **recommendation**, **fraud detection**, **forecasting**, knowledge base, agentic AI.<br>• Năng lực dịch vụ AI managed: **SageMaker AI, Transcribe, Translate, Comprehend, Lex, Polly** (+ Rekognition, Textract, Personalize trong in-scope).<br>• **Traditional ML vs Foundation Model**: cân nhắc **quy định pháp lý, yêu cầu explainability, ràng buộc vận hành** (chi phí, độ trễ). | [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md)<br>[AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)<br>[AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) |
| **1.3** Describe the AI/ML development lifecycle | • Các thành phần **AI/ML pipeline**: thu thập dữ liệu → EDA → tiền xử lý → feature engineering → train → tune → evaluate → deploy → monitor (→ retrain).<br>• Nguồn mô hình: **open-source pre-trained** vs **tự train custom model**.<br>• Cách dùng model trong production: **managed API service** (Bedrock) vs **self-hosted API** (SageMaker AI endpoint, EC2/EKS).<br>• Dịch vụ theo từng giai đoạn: **Amazon Bedrock, Amazon Quick, Kiro, SageMaker AI**.<br>• **MLOps**: experimentation, quy trình lặp lại được, hệ thống scale, quản lý **technical debt**, production readiness, **model monitoring**, **re-training**.<br>• Metrics mô hình: **accuracy, precision, recall, F1** — và metrics kinh doanh: **cost per user, chi phí phát triển, customer feedback, ROI**. | [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)<br>[AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)<br>[GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) (mục 5 Amazon Quick) |

### Domain 2 — Fundamentals of GenAI (24%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|:---|:---|:---|
| **2.1** Explain the basic concepts of GenAI | • Khái niệm: **tokens, chunking, embeddings, vectors**, prompt engineering, **transformer-based LLM**, **foundation model (FM)**, **multi-modal**, **diffusion models** (sinh ảnh từ nhiễu).<br>• Use case: sinh ảnh/video/audio, **summarization**, AI assistant, translation, **code generation**, customer service agent, search, recommendation.<br>• **Vòng đời FM**: data selection → model selection → pre-training → fine-tuning → evaluation → deployment → feedback.<br>• **Token-based pricing** và ảnh hưởng tới chi phí/hiệu năng inference (input + output tokens, output thường đắt hơn).<br>• **Context engineering**: chọn lọc, sắp xếp, nén thông tin đưa vào context window (system prompt, tài liệu RAG, memory, kết quả tool, lịch sử hội thoại).<br>• **Agentic AI**: mẫu **multi-agent** (supervisor/orchestrator–worker, sequential, swarm/graph), **Model Context Protocol (MCP)** kết nối agent với hệ thống bên ngoài, giao tiếp giữa agent, **memory** (ngắn hạn/dài hạn), **tool use**, **workflow orchestration**. | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) |
| **2.2** Capabilities & limitations of GenAI for business problems | • Ưu điểm: **adaptability, responsiveness, hội thoại tự nhiên, khả năng sinh nội dung**.<br>• Nhược điểm: **hallucination**, khó **interpretability**, **inaccuracy**, **nondeterminism** (cùng prompt khác kết quả).<br>• Tiêu chí chọn model: loại model, yêu cầu hiệu năng, capability, ràng buộc, **compliance**, **cost**, **latency**, độ phức tạp.<br>• Business value & metrics: cross-domain performance, **ROI**, efficiency, **conversion rate**, **ARPU** (average revenue per user), accuracy, **customer lifetime value (CLV)**. | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md)<br>[AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) |
| **2.3** AWS infrastructure & technologies for GenAI | • Dịch vụ: **Amazon Bedrock**, **SageMaker AI**, **SageMaker JumpStart**, **Amazon Quick**, **Kiro**, **Strands Agents**, **Amazon Bedrock AgentCore**.<br>• Lợi ích dùng dịch vụ GenAI của AWS: dễ tiếp cận, **rào cản thấp**, hiệu quả, tiết kiệm, **speed to market**, đáp ứng mục tiêu kinh doanh.<br>• Lợi ích hạ tầng AWS: **security, compliance, responsibility (shared responsibility), safety**.<br>• **Cost tradeoffs**: responsiveness, availability, redundancy, performance, **regional coverage**, **token-based pricing (On-Demand)**, **Provisioned Throughput**, **custom models** (phí lưu trữ + throughput riêng). | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md)<br>[Developer_SDK_Serverless_Dev.md](../../AWS_Services/Development_and_Operations/Developer_SDK_Serverless_Dev.md) (Kiro, AI-assisted development)<br>[Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |

### Domain 3 — Applications of Foundation Models (28%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|:---|:---|:---|
| **3.1** Design considerations for FM applications | • Tiêu chí chọn FM: cost, **modality**, latency, **đa ngôn ngữ**, model size, độ phức tạp, khả năng customization, **độ dài input/output (context window)**, **prompt caching**.<br>• **Inference parameters**: **temperature** (thấp = ổn định/xác định, cao = sáng tạo), Top P/Top K, max tokens (độ dài output), stop sequences.<br>• **RAG** và ứng dụng kinh doanh — **Amazon Bedrock Knowledge Bases**.<br>• Vector database trên AWS: **OpenSearch Service, Aurora (pgvector), Neptune (Analytics – GraphRAG), RDS for PostgreSQL (pgvector)** (+ S3 Vectors, DocumentDB, ElastiCache/MemoryDB vector search ngoài đề).<br>• **Chi phí customization** tăng dần: in-context learning/prompt engineering < **RAG** < **fine-tuning** < continued pre-training < **pre-training**; **model distillation** tạo model nhỏ rẻ hơn.<br>• Vai trò **AI agents** và ứng dụng kinh doanh (tự động hóa tác vụ nhiều bước, gọi API/tool). | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) (mục 2–4)<br>[OpenSearch_QuickSight_BI_Analytics.md](../../AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md)<br>[RDS_Aurora_Databases.md](../../AWS_Services/RDS_Aurora_Databases.md) |
| **3.2** Choose effective prompt engineering techniques | • Cấu phần prompt: **context, instruction, input data, output indicator**, **negative prompts** (điều KHÔNG muốn).<br>• Kỹ thuật: **zero-shot, single-shot (one-shot), few-shot, chain-of-thought (CoT)**, **prompt templates**.<br>• Best practice: cải thiện chất lượng, thử nghiệm lặp, **guardrails**, discovery, **cụ thể & súc tích**, chia nhiều chỉ dẫn/comment rõ ràng.<br>• Rủi ro: **exposure/prompt leaking**, **poisoning**, **hijacking (prompt injection)**, **jailbreaking**.<br>• **Amazon Bedrock Prompt Management**: lưu, **version**, biến (variables), so sánh biến thể prompt, tái sử dụng trong ứng dụng/Flows. | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) |
| **3.3** Training & fine-tuning process for FMs | • Thành phần huấn luyện FM: **pre-training**, **fine-tuning**, **continued pre-training**, **distillation**.<br>• Phương pháp fine-tune: **instruction tuning**, **domain adaptation**, **transfer learning**, continued pre-training.<br>• Chuẩn bị dữ liệu: **data curation**, governance, **kích thước**, **labeling**, **representativeness** (đại diện), **RLHF** (con người xếp hạng câu trả lời → reward model). | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) |
| **3.4** Methods to evaluate FM performance | • Cách đánh giá: **human-in-the-loop**, **benchmark datasets**, **Amazon Bedrock Model Evaluation** (automatic, LLM-as-a-judge, human, RAG evaluation).<br>• Metrics: **ROUGE** (summarization), **BLEU** (translation), **BERTScore** (tương đồng ngữ nghĩa), **LLM-as-a-judge**.<br>• FM có đáp ứng mục tiêu kinh doanh: **productivity, user engagement, task engineering**.<br>• Đánh giá **ứng dụng** xây trên FM: **RAG** (retrieval + generation), **agents**, **workflows**.<br>• Metrics căn chỉnh mục tiêu: **task completion rate, user satisfaction, cost per interaction**. | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) |

### Domain 4 — Guidelines for Responsible AI (14%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|:---|:---|:---|
| **4.1** Development of responsible AI systems | • Đặc tính responsible AI: **bias, fairness, inclusivity, robustness, safety, veracity**.<br>• Công cụ: **Amazon Bedrock Guardrails** (content filters, denied topics, word filters, sensitive information/PII, contextual grounding, Automated Reasoning checks).<br>• Chọn model có trách nhiệm: **tác động môi trường, sustainability** (model nhỏ vừa đủ, hạ tầng hiệu quả năng lượng).<br>• Rủi ro pháp lý GenAI: **vi phạm sở hữu trí tuệ (IP)**, output thiên lệch, **mất niềm tin khách hàng**, rủi ro cho end user, **hallucination**.<br>• Đặc điểm dataset: **inclusivity, diversity, nguồn được curate, balanced**.<br>• **Bias vs variance**: ảnh hưởng nhóm nhân khẩu học, inaccuracy, **overfitting** (variance cao), **underfitting** (bias cao).<br>• Phát hiện & giám sát bias/độ tin cậy/tính trung thực: **phân tích chất lượng nhãn, human audit, subgroup analysis**. | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)<br>[GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) (Guardrails) |
| **4.2** Transparent & explainable models | • Khác biệt model **transparent/explainable** (linear regression, decision tree) vs **black-box** (deep neural network, LLM).<br>• Công cụ: **SageMaker Model Cards**, **Bedrock Model Evaluations**, **open-source models, data, licensing** (minh bạch nguồn gốc), AWS AI Service Cards.<br>• Tradeoff **safety ↔ transparency**, **interpretability ↔ performance**.<br>• **Human-centered design** cho explainable AI: **cơ chế phản hồi người dùng**, **minh bạch quyết định AI**. | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md)<br>[SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) |

### Domain 5 — Security, Compliance, and Governance for AI Solutions (14%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|:---|:---|:---|
| **5.1** Methods to secure AI systems | • Dịch vụ/tính năng: **IAM roles, policies, permissions**; **encryption (KMS)**; **Amazon Macie** (PII trong S3); **AWS PrivateLink**; **shared responsibility model**; **Amazon Bedrock AgentCore Identity**; **Policy in AgentCore** (Cedar, kiểm soát tool call qua Gateway); **Bedrock Guardrails**.<br>• **Source citation & nguồn gốc dữ liệu**: **data lineage**, **data cataloging**, **SageMaker Model Cards**.<br>• Secure data engineering: đánh giá **data quality**, **privacy-enhancing technologies** (ẩn danh, masking, tokenization), **access control**, **data integrity**.<br>• Bảo mật & riêng tư: application security, **threat detection**, **vulnerability management**, infrastructure protection, **prompt injection**, **encryption at rest/in transit**, **chống rò rỉ dữ liệu**, **lọc & kiểm tra output**, **audit trail/logging cho tương tác AI**, **toxicity**.<br>• **Phát hiện hallucination & grounding**: **RAG grounding**, **output validation**, **confidence scoring**. | [IAM_Identity_and_Access_Management.md](../../AWS_Services/IAM_Identity_and_Access_Management.md)<br>[KMS_Security_Encryption.md](../../AWS_Services/KMS_Security_Encryption.md)<br>[Data_Protection_Secrets_Certificates.md](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md)<br>[Security_Detection_Response_Services.md](../../AWS_Services/Security/Security_Detection_Response_Services.md)<br>[GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md)<br>[Glue_LakeFormation_Athena_Iceberg.md](../../AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) (catalog/lineage) |
| **5.2** Governance & compliance for AI systems | • Dịch vụ hỗ trợ governance/compliance: **AWS Config, Amazon Inspector, AWS Artifact, AWS CloudTrail, AWS Trusted Advisor**.<br>• Chiến lược **data governance**: data lifecycle, logging, **residency**, monitoring, observation, **retention**.<br>• Quy trình governance: policies, **review cadence**, review strategies, framework như **Generative AI Security Scoping Matrix**, transparency standards, **đào tạo đội ngũ**. | [CloudWatch_CloudTrail_Observability.md](../../AWS_Services/CloudWatch_CloudTrail_Observability.md)<br>[Security_Detection_Response_Services.md](../../AWS_Services/Security/Security_Detection_Response_Services.md)<br>[Multi_Account_Governance_ControlTower.md](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) (Config)<br>[Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) (Artifact, Trusted Advisor)<br>[AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) |

---

## 4. Dịch Vụ In-Scope & Out-of-Scope

> Danh sách theo exam guide bản 1.2 — **không đầy đủ tuyệt đối** và có thể thay đổi. Cột "Cần biết ở mức" là định hướng ôn tập do repo biên soạn.

### 4.1 In-scope theo nhóm

| Nhóm | Dịch vụ | Cần biết ở mức |
|:---|:---|:---|
| **Machine Learning** ⭐ | **Amazon Bedrock**, **Amazon Bedrock AgentCore**, **Amazon Nova**, **Amazon SageMaker AI**, **SageMaker JumpStart**, Amazon Comprehend, Amazon Lex, Amazon Personalize, Amazon Polly, Amazon Rekognition, Amazon Textract, Amazon Transcribe, Amazon Translate, **AWS Transform** | **Sâu nhất** — biết use case từng dịch vụ, tính năng Bedrock (Knowledge Bases, Guardrails, Model Evaluation, Prompt Management, customization, pricing), thành phần AgentCore |
| **Developer Tools** | **Kiro**, **Strands Agents** | Kiro = IDE/CLI agentic (spec-driven development); Strands = open-source SDK dựng agent |
| **Analytics** | AWS Data Exchange, Amazon EMR, AWS Glue, AWS Glue DataBrew, AWS Lake Formation, Amazon OpenSearch Service, **Amazon Quick**, Amazon Redshift | Vai trò trong chuẩn bị dữ liệu/RAG; OpenSearch = vector store; Quick = trợ lý agentic + BI doanh nghiệp |
| **Database** | Amazon Aurora, Amazon DocumentDB, Amazon DynamoDB, Amazon ElastiCache, Amazon Neptune, Amazon RDS | Đâu hỗ trợ **vector search** (Aurora/RDS PostgreSQL pgvector, Neptune Analytics, OpenSearch…) |
| **Compute / Containers** | Amazon EC2, AWS Lambda, Amazon ECS, Amazon EKS | Self-host model, chạy ứng dụng GenAI, instance GPU/Trainium/Inferentia ở mức khái niệm |
| **Storage** | Amazon S3, Amazon S3 Glacier | Lưu dataset huấn luyện, tài liệu nguồn RAG, lưu trữ dài hạn |
| **Security, Identity, Compliance** | AWS Artifact, IAM, Amazon Inspector, AWS KMS, Amazon Macie, AWS Secrets Manager | Chọn đúng dịch vụ cho từng yêu cầu bảo mật/tuân thủ |
| **Management & Governance** | AWS CloudTrail, Amazon CloudWatch, AWS Config, AWS Trusted Advisor, AWS Well-Architected Tool | Audit, giám sát, compliance, best practice |
| **Networking** | Amazon CloudFront, Amazon VPC | PrivateLink/VPC endpoint cho Bedrock, phân phối ứng dụng |
| **Cloud Financial Management** | AWS Budgets, AWS Cost Explorer | Theo dõi/cảnh báo chi phí GenAI |

### 4.2 Out-of-scope (tóm tắt — đáp án chứa các dịch vụ này gần như chắc chắn là distractor)

| Nhóm | Ví dụ out-of-scope |
|:---|:---|
| Security | **Amazon Cognito**, **GuardDuty**, **Security Hub**, Security Lake, Detective, **AWS WAF**, AWS Shield, Firewall Manager, ACM, CloudHSM, Private CA, Directory Service, RAM, Signer, Verified Permissions, Payment Cryptography |
| Machine Learning | AWS HealthImaging, AWS HealthOmics |
| Analytics / Integration | AWS Clean Rooms, CloudSearch, Amazon MSK, AppFlow, Amazon MQ, SWF |
| Networking | Route 53, Direct Connect, Global Accelerator, Cloud Map, Route 53 ARC, VPC IPAM |
| Management | Control Tower, Health Dashboard, Service Catalog, Resilience Hub, Managed Grafana/Prometheus, License Manager, Resource Explorer/Groups, Incident Manager, Service Quotas, User Notifications, Launch Wizard |
| Migration | DMS, DataSync, Application Migration Service, Application Discovery Service, Migration Hub, Mainframe Modernization, Transfer Family |
| Compute / Containers / Storage | Elastic Beanstalk, EC2 Image Builder, Lightsail, ROSA, AWS Backup, Elastic Disaster Recovery |
| Khác | AWS Support, AMS, re:Post Private, SES, Supply Chain, Wickr, Amplify, Device Farm, Location Service, WorkSpaces/AppStream, IoT (Core, Greengrass, SiteWise…), Elemental Media*, IVS, X-Ray, AppConfig, CloudShell, FIS, Application Composer, Application Cost Profiler, Billing Conductor |

> 📝 Revisions bản 1.2 chỉ **gỡ khỏi danh sách out-of-scope** các dịch vụ đã ngừng: Elastic Transcoder, Elemental MediaStore, IoT 1-Click, IoT Analytics, IoT Events, Nimble Studio.

---

## 5. Thay Đổi So Với Phiên Bản Trước & Khác Biệt Với Chứng Chỉ Gần Nhất

### 5.1 Exam guide AIF-C01 hiện hành (bản 1.x, 2026) vs bản cũ (v1.4, 2024–2025)

Mã đề **vẫn là AIF-C01**, **trọng số 5 domain giữ nguyên (20/24/28/14/14)**, nhưng nội dung được làm mới mạnh theo hướng **agentic AI**:

| Hạng mục | Bản cũ (v1.4) | Bản hiện hành (1.2 — 29/10/2026) |
|:---|:---|:---|
| Dạng câu hỏi | MC, MR, **Ordering, Matching, Case study** | **Chỉ MC và MR** |
| Khái niệm mới (D1–D2) | AI/ML/DL/GenAI | + **agentic AI**, **context engineering**, **MCP**, multi-agent patterns, memory, tool use |
| Dịch vụ theo pipeline (1.3) | SageMaker, Data Wrangler, Feature Store, Model Monitor | **Bedrock, Amazon Quick, Kiro, SageMaker AI** |
| Dịch vụ dựng GenAI (2.3) | Bedrock, SageMaker JumpStart, PartyRock, Amazon Q | **Bedrock, SageMaker AI, JumpStart, Amazon Quick, Kiro, Strands Agents, AgentCore** |
| Customization (3.1/3.3) | pre-training, fine-tuning, in-context, RAG | + **model distillation**, **prompt caching** là tiêu chí chọn FM |
| Prompt (3.2) | Kỹ thuật & rủi ro | + **Bedrock Prompt Management** (versioning) |
| Đánh giá (3.4) | ROUGE, BLEU, BERTScore | + **LLM-as-a-judge**, đánh giá **RAG/agents/workflows**, metrics task completion / cost per interaction |
| Responsible AI (4.1) | ví dụ công cụ: **SageMaker Clarify, Model Monitor, Amazon A2I** | Không còn nêu tên 3 công cụ này (chỉ còn label quality, human audit, subgroup analysis) |
| Security (5.1) | IAM, KMS, Macie, PrivateLink | + **AgentCore Identity, Policy in AgentCore, Guardrails**, audit trail tương tác AI, **hallucination detection & grounding** |
| Compliance (5.2) | ISO, SOC, algorithm accountability laws; **Audit Manager** | Bỏ mục chuẩn ISO/SOC và **Audit Manager** |
| In-scope ML | A2I, **Fraud Detector, Kendra, Amazon Q**, SageMaker… | Bỏ A2I, Fraud Detector, Kendra, Amazon Q; **thêm AgentCore, Nova, JumpStart, AWS Transform, Kiro, Strands, Lambda, Aurora**; QuickSight → **Amazon Quick**; bỏ MemoryDB |

> ⚠️ **Lưu ý trạng thái dịch vụ (cập nhật 11/2026)** — tài liệu cũ vẫn dạy nhiều, đề có thể còn câu cũ:
> * **SageMaker Clarify, Model Monitor, Ground Truth, Augmented AI (A2I)**: **không nhận khách hàng mới từ 30/07/2026** (khách cũ vẫn dùng). Nếu đề hỏi "phát hiện bias / giải thích dự đoán (SHAP)" và chỉ có Clarify khớp → vẫn chọn **Clarify**; "drift trong production" → **Model Monitor**; "human review khi confidence thấp" → **A2I**.
> * **Amazon Bedrock Agents** → nay gọi **Agents Classic**, không nhận khách mới từ **30/07/2026**; dự án agent mới → **Amazon Bedrock AgentCore**.
> * **Amazon Kendra**: không nhận khách mới từ **30/07/2026** → RAG mới dùng **Bedrock Knowledge Bases** hoặc **Amazon Quick**.
> * **Amazon Q Business** → kế nhiệm là **Amazon Quick** (Q Business ngừng nhận khách mới khoảng 30–31/07/2026 theo nguồn thứ ba). **Amazon Q Developer** → kế nhiệm là **Kiro** (Q Developer CLI đổi thành Kiro CLI từ 11/2025; đăng ký mới Q Developer đóng 15/05/2026 theo nguồn thứ ba).
> * **Amazon Quick** (từ Amazon QuickSight → Quick Suite 10/2025 → Amazon Quick 2026): một số nguồn thứ ba báo đã đổi tên tiếp thành **AWS Quick** từ 09/11/2026 — exam guide vẫn ghi "Amazon Quick", coi như cùng một dịch vụ.
> * **Amazon Fraud Detector**: không nhận khách mới từ 07/11/2025 (đã rời in-scope).

### 5.2 So với chứng chỉ gần nhất

| So với | Điểm giống | Điểm khác |
|:---|:---|:---|
| **CLF-C02** (Cloud Practitioner) | Cùng Foundational, 65 câu / 90 phút / 700 điểm / 100 USD; cùng hỏi shared responsibility, IAM, pricing | CLF rộng toàn bộ AWS (billing, support plan, global infra); AIF **sâu về AI/ML/GenAI**, chỉ cần nền AWS cơ bản |
| **AIB-C01** (AI Business Strategist) | Cùng góc nhìn business, ROI, responsible AI | AIB thiên về **chiến lược, governance, adoption ở quy mô tổ chức**; AIF thiên về **khái niệm & chọn đúng dịch vụ** |
| **MLA-C02** (ML Engineer – Associate) | Cùng vòng đời ML, SageMaker AI, metrics | MLA yêu cầu **làm thật**: feature engineering, tuning, deploy endpoint, MLOps pipeline — đúng những thứ AIF để out-of-scope |
| **AIP-C01** (GenAI Developer – Pro) | Cùng Bedrock, RAG, agents, guardrails | AIP đòi **thiết kế/triển khai production**, tối ưu chi phí–độ trễ, code tích hợp |

---

## 6. Lộ Trình Học (4 tuần — ~6–8 giờ/tuần)

| Tuần | Trọng tâm | Việc cần làm | Tài liệu |
|:-:|:---|:---|:---|
| **0** (tùy chọn) | Nền tảng AWS | Shared responsibility, IAM, Region/AZ, pricing model | [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md), [IAM_Identity_and_Access_Management.md](../../AWS_Services/IAM_Identity_and_Access_Management.md) |
| **1** | **D1** — AI/ML cơ bản | Thuật ngữ, kiểu học, kiểu dữ liệu, 4 kiểu inference, regression/classification/clustering, confusion matrix & metrics, MLOps; thuộc lòng bảng "dịch vụ AI managed → use case" | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md), [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md), [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) |
| **2** | **D2** — GenAI cơ bản | Token, embedding, transformer, diffusion; vòng đời FM; token pricing vs Provisioned Throughput; agentic AI, MCP, multi-agent, memory; Bedrock vs SageMaker JumpStart vs Quick vs Kiro vs Strands vs AgentCore | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md), [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) |
| **3** | **D3** — Ứng dụng FM (28%!) | Inference parameters; RAG + Knowledge Bases + vector store; thang chi phí customization; prompt techniques & rủi ro; fine-tuning vs continued pre-training vs distillation; ROUGE/BLEU/BERTScore/LLM-as-a-judge; Bedrock Model Evaluation | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md), [GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md), [OpenSearch_QuickSight_BI_Analytics.md](../../AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md) |
| **4** | **D4 + D5** + luyện đề | 8 khía cạnh responsible AI, bias/variance, Guardrails, Model Cards; IAM/KMS/Macie/PrivateLink/AgentCore Identity/Policy; CloudTrail/Config/Inspector/Artifact/Trusted Advisor; Generative AI Security Scoping Matrix. Làm [Practice_Questions.md](./Practice_Questions.md) + Official Practice Question Set trên Skill Builder, ôn [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md) | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md), [Data_Protection_Secrets_Certificates.md](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md), [KMS_Security_Encryption.md](../../AWS_Services/KMS_Security_Encryption.md), [Security_Detection_Response_Services.md](../../AWS_Services/Security/Security_Detection_Response_Services.md), [CloudWatch_CloudTrail_Observability.md](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) |

```mermaid
flowchart LR
    W0["Tuần 0: AWS nền tảng"] --> W1["Tuần 1: D1 AI/ML"]
    W1 --> W2["Tuần 2: D2 GenAI + Agentic"]
    W2 --> W3["Tuần 3: D3 RAG, Prompt, Fine-tune, Eval"]
    W3 --> W4["Tuần 4: D4 Responsible AI + D5 Security"]
    W4 --> EX["Luyện đề + Keyword Quick Select → Thi"]
```

> 💡 Ai đã có **CLF-C02** có thể bỏ tuần 0 và rút còn 3 tuần. Nên dành ≥ 40% thời gian cho **D2 + D3**.

---

## 7. Chiến Thuật Làm Bài & Bẫy Thường Gặp

### 7.1 Chiến thuật
1. **90 phút / 65 câu ≈ 80 giây/câu** — đủ thời gian; đánh dấu (flag) câu phân vân, quay lại sau.
2. **Không bỏ trống** — không trừ điểm đoán sai.
3. **Multiple response** ghi rõ "Choose TWO/THREE" — phải chọn đủ và đúng hết mới được điểm.
4. Đọc **động từ & ràng buộc**: "*least operational overhead*" → managed/serverless (Bedrock, dịch vụ AI tầng cao); "*most cost-effective*" → giải pháp nhẹ nhất đáp ứng yêu cầu (prompt engineering/RAG trước fine-tuning); "*without ML expertise*" → dịch vụ AI managed / SageMaker Canvas / Bedrock.
5. Ưu tiên **dịch vụ AI chuyên dụng** khi bài toán khớp đúng (Transcribe, Textract, Comprehend…) thay vì tự train trên SageMaker AI.
6. Loại nhanh đáp án chứa **dịch vụ out-of-scope** (Cognito, GuardDuty, WAF, Route 53…) trừ khi câu hỏi hỏi đích danh.

### 7.2 Bẫy thường gặp

| Bẫy | Hiểu đúng |
|:---|:---|
| "Model cần kiến thức mới cập nhật hằng ngày" → chọn fine-tuning | Chọn **RAG (Knowledge Bases)** — cập nhật dữ liệu không cần train lại, rẻ hơn |
| Muốn câu trả lời ổn định, ít "sáng tạo" → tăng temperature | **Giảm temperature** (và/hoặc Top P) |
| Fine-tuning vs continued pre-training | Fine-tuning = **labeled** (prompt–completion); continued pre-training = **unlabeled** dữ liệu miền |
| Precision vs Recall | Bỏ sót nguy hiểm (bệnh, gian lận) → **Recall**; báo nhầm tốn kém (spam chặn mail thật) → **Precision** |
| Overfitting vs Underfitting | Train tốt – test kém = **overfitting (variance cao)**; kém cả hai = **underfitting (bias cao)** |
| ROUGE vs BLEU | **ROUGE → tóm tắt** (recall); **BLEU → dịch máy** (precision) |
| Bedrock dùng prompt khách hàng để train model? | **Không** — prompt/output không dùng để train base model, không chia sẻ cho model provider |
| Guardrails vs IAM | IAM kiểm soát **ai được gọi API**; **Guardrails** kiểm soát **nội dung** vào/ra model |
| CloudTrail vs CloudWatch | CloudTrail = **ai gọi API gì, khi nào (audit)**; CloudWatch = metrics/logs vận hành; nội dung prompt/response → **Bedrock model invocation logging** |
| AWS Artifact vs AWS Config | **Artifact** = tải báo cáo tuân thủ của AWS (SOC, ISO) & ký agreement; **Config** = theo dõi cấu hình tài nguyên của bạn |
| Macie vs Inspector | **Macie** = tìm PII trong S3; **Inspector** = quét lỗ hổng phần mềm (EC2, ECR, Lambda) |
| Custom model trên Bedrock dùng On-Demand như model gốc | Model đã fine-tune thường cần **Provisioned Throughput** (một số model hỗ trợ on-demand cho custom model — kiểm tra từng model) |
| Agent mới → Bedrock Agents | Kiến trúc mới (11/2026) → **AgentCore**; Agents Classic chỉ cho khách cũ. Đề cũ vẫn có thể chọn "Agents for Amazon Bedrock" |
| Shared responsibility với Bedrock | AWS lo hạ tầng & hosting model; **khách hàng** lo IAM, dữ liệu, cấu hình Guardrails, nội dung prompt, đánh giá output |
| "Explainability bắt buộc theo luật" → chọn LLM mạnh nhất | Chọn **model truyền thống dễ giải thích** (decision tree, linear) hoặc model có tài liệu Model Card |

---

## 8. Liên Kết

| Tài liệu | Đường dẫn |
|:---|:---|
| ⚡ Từ khóa → đáp án AIF-C01 | [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md) |
| 📝 65 câu luyện tập tự soạn | [Practice_Questions.md](./Practice_Questions.md) |
| 🎓 Hub toàn bộ chứng chỉ | [../README.md](../README.md) |
| 🧠 Phản xạ chung | [00_MASTER_REFLEX.md](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [15_SERVICE_UPDATES_2024_2026.md](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md) |
| 🗺️ Bản đồ kiến thức | [_KNOWLEDGE_MAP.md](../../AWS_Services/_KNOWLEDGE_MAP.md) |
| 🌐 Exam guide chính thức | [AIF-C01 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html) · [In-scope](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-in-scope-services.html) · [Out-of-scope](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-out-of-scope-services.html) |
