# ⚡ AIF-C01 — Keyword Quick Select

> **Cách dùng**: Nhấn `Ctrl + F` tìm cụm từ trong đề $\rightarrow$ đọc ✅ **CHỌN** $\rightarrow$ đọc 💡 **Vì Sao / Móc Nhớ** để hiểu bản chất $\rightarrow$ gạch bỏ ❌ **KHÔNG CHỌN** (distractor).
>
> Bám theo [exam guide AIF-C01 bản 1.2 (29/10/2026)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html) — 5 domain: D1 20% · D2 24% · D3 28% · D4 14% · D5 14%. Xem bản đồ đầy đủ tại [README.md](./README.md).
>
> 🆕 **Cập nhật 11/2026**: SageMaker **Clarify / Model Monitor / Ground Truth / A2I**, **Bedrock Agents (Classic)** và **Kendra** không nhận khách hàng mới từ 30/07/2026; **Amazon Q Business → Amazon Quick**, **Amazon Q Developer → Kiro**. Đề thi (và tài liệu cũ) vẫn có thể dùng tên cũ — khi chỉ đáp án cũ khớp logic thì chọn theo logic câu hỏi.

---

## 🟦 DOMAIN 1: FUNDAMENTALS OF AI AND ML (20%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"predict a continuous number"** (giá nhà, doanh thu, nhiệt độ) | **Regression** | Output là **số liên tục**. | ~~Classification~~ ~~Clustering~~ |
| **"assign to a category"**, "spam / not spam", "approve / reject" | **Classification** | Output là **nhãn rời rạc** (binary hoặc multi-class). | ~~Regression~~ ~~Clustering~~ |
| **"group customers with no labels"**, "customer segmentation" | **Clustering (unsupervised)** | Không có nhãn sẵn → tự tìm nhóm tương đồng (vd. K-means). | ~~Classification~~ (cần nhãn) |
| **"historical labeled data"**, "known outcomes" | **Supervised learning** | Học từ cặp input–nhãn đúng. | ~~Unsupervised~~ ~~Reinforcement~~ |
| **"reward / penalty"**, "agent learns by trial and error", "maximize cumulative reward" | **Reinforcement learning** | Agent tương tác môi trường, nhận thưởng/phạt. | ~~Supervised~~ |
| **"LLM learns from huge unlabeled text"** | **Self-supervised learning (pre-training)** | Tự tạo nhãn từ chính dữ liệu (đoán token tiếp theo). | ~~Supervised~~ |
| **"large dataset offline, no need for immediate results"** | **Batch inference** (SageMaker **Batch Transform** / Bedrock **batch inference**) | Xử lý hàng loạt, không cần endpoint chạy 24/7, rẻ nhất. | ~~Real-time endpoint~~ |
| **"millisecond response for each user request"** | **Real-time inference** (endpoint luôn bật) | Độ trễ thấp, đồng bộ. | ~~Batch~~ ~~Async~~ |
| **"large payload (up to 1 GB), long processing, queue requests"** | **Asynchronous inference** | Hàng đợi nội bộ, xử lý tới ~1 giờ, có thể scale về 0. | ~~Real-time~~ ~~Serverless~~ |
| **"intermittent / unpredictable traffic, no infrastructure, tolerate cold start"** | **Serverless inference** | Trả theo lượt dùng, tự scale về 0; có cold start. | ~~Real-time endpoint 24/7~~ |
| **"need exact, deterministic, rule-based outcome"**, "calculation must always be the same" | **Không dùng AI/ML** (rule-based / code truyền thống) | ML trả **dự đoán xác suất**, không đảm bảo kết quả cụ thể. | ~~Train custom model~~ ~~LLM~~ |
| **"cost of solution exceeds business benefit"** | **Không nên dùng AI/ML** | Cost-benefit analysis là lý do hợp lệ để từ chối AI. | ~~Fine-tune FM~~ |
| **"regulator requires explaining every decision"** (credit scoring) | **Traditional ML dễ giải thích** (linear/logistic regression, decision tree) | Explainability & quy định → model minh bạch hơn FM. | ~~Large LLM black-box~~ |
| **"speech to text"**, "transcribe call recordings", "redact PII in transcripts" | **Amazon Transcribe** | ASR; có custom vocabulary, PII redaction, Call Analytics. | ~~Polly~~ (ngược chiều) ~~Comprehend~~ |
| **"text to lifelike speech"**, "read articles aloud" | **Amazon Polly** | TTS; SSML, Neural voices. | ~~Transcribe~~ ~~Lex~~ |
| **"chatbot / voice bot with intents & slots"**, "IVR" | **Amazon Lex** | ASR + NLU dựng bot hội thoại (cùng công nghệ Alexa). | ~~Polly~~ ~~Comprehend~~ |
| **"sentiment, entities, key phrases, detect PII in text"** | **Amazon Comprehend** | NLP managed, không cần ML expertise. | ~~Textract~~ ~~Translate~~ |
| **"extract text, forms, tables from scanned documents"** | **Amazon Textract** | OCR + hiểu cấu trúc (forms, tables, queries). | ~~Rekognition~~ (ảnh, không phải tài liệu) ~~Comprehend~~ |
| **"detect objects, faces, unsafe content in images/video"** | **Amazon Rekognition** | Computer vision managed; có content moderation, Custom Labels. | ~~Textract~~ |
| **"translate product catalog to 10 languages"** | **Amazon Translate** | Neural machine translation; custom terminology. | ~~Comprehend~~ ~~Transcribe~~ |
| **"personalized product recommendations"** ("customers who bought…") | **Amazon Personalize** | Recommendation managed dựa trên lịch sử tương tác. | ~~Forecast~~ ~~Comprehend~~ |
| **"build, train, deploy custom ML model, full control"** | **Amazon SageMaker AI** | Nền tảng ML end-to-end (đổi tên từ "Amazon SageMaker"). | ~~Dịch vụ AI tầng cao~~ (không tùy biến model) |
| **"business analyst, no-code ML predictions"** | **SageMaker Canvas** | Giao diện point-and-click, không cần code. | ~~SageMaker Studio notebooks~~ |
| **"model performance degrades over time in production"** | **Model monitoring → re-training** (MLOps) | Data/concept drift; giám sát rồi train lại. *(Model Monitor không nhận khách mới từ 30/07/2026 nhưng vẫn là đáp án kinh điển.)* | ~~Tăng instance size~~ |
| **"missing a positive case is very costly"** (ung thư, gian lận) | **Recall** | Recall = TP/(TP+FN) — giảm bỏ sót. | ~~Precision~~ ~~Accuracy~~ |
| **"false alarms are very costly"** (chặn nhầm email quan trọng) | **Precision** | Precision = TP/(TP+FP) — giảm báo nhầm. | ~~Recall~~ |
| **"imbalanced dataset, balance precision & recall"** | **F1 score** | Trung bình điều hòa của precision và recall; accuracy dễ đánh lừa khi lệch lớp. | ~~Accuracy~~ |
| **"evaluate business value of ML project"** | **Business metrics**: ROI, cost per user, development cost, customer feedback | Model metrics ≠ giá trị kinh doanh. | ~~Chỉ F1/accuracy~~ |

---

## 🟩 DOMAIN 2: FUNDAMENTALS OF GENAI (24%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"numerical representation capturing semantic meaning"** | **Embeddings (vectors)** | Văn bản giống nghĩa → vector gần nhau → semantic search. | ~~Tokens~~ ~~Chunks~~ |
| **"unit of text the model processes and bills by"** | **Token** | Giá & giới hạn context tính theo token (input + output). | ~~Character~~ ~~Word~~ |
| **"split long documents into smaller pieces before embedding"** | **Chunking** | Vừa context window, tăng độ chính xác retrieval. | ~~Tokenization~~ |
| **"generate images by iteratively removing noise"** | **Diffusion model** | Học khử nhiễu dần thành ảnh. | ~~Transformer LLM~~ ~~GAN~~ (không phải đáp án AWS hay dùng) |
| **"large model pre-trained on broad data, adaptable to many tasks"** | **Foundation Model (FM)** | Một model – nhiều tác vụ; tùy biến bằng prompt/RAG/fine-tune. | ~~Task-specific ML model~~ |
| **"same prompt returns different answers"** | **Nondeterminism** | Bản chất lấy mẫu xác suất; giảm bằng temperature thấp. | ~~Hallucination~~ (khác: sai sự thật) |
| **"confident but factually wrong answer"** | **Hallucination** | Giảm bằng RAG grounding, guardrails, kiểm tra output. | ~~Nondeterminism~~ ~~Bias~~ |
| **"what drives Bedrock on-demand cost"** | **Số input + output tokens** | Prompt dài, output dài → đắt và chậm hơn. | ~~Số giờ instance~~ |
| **"steady high-volume, guaranteed throughput"**, "required for many custom models" | **Provisioned Throughput** (model units, cam kết thời hạn hoặc không cam kết) | Trả theo giờ cho dung lượng dành riêng. | ~~On-Demand~~ |
| **"large offline prompt set, lowest cost, not time-sensitive"** | **Bedrock batch inference** | Rẻ hơn on-demand (~50% với model hỗ trợ), trả kết quả vào S3. | ~~Provisioned Throughput~~ |
| **"repeated long system prompt / document prefix"** | **Prompt caching** | Tái dùng phần prefix đã cache → giảm chi phí & độ trễ. | ~~Fine-tuning~~ |
| **"choose what information goes into the context window"** (memory, tool results, docs) | **Context engineering** | Quản lý ngữ cảnh động, không chỉ viết prompt. | ~~Pre-training~~ |
| **"open standard to connect agents to external tools/data"** | **Model Context Protocol (MCP)** | Agent ↔ MCP server ↔ API/DB; AgentCore Gateway biến API/Lambda thành MCP tools. | ~~Custom REST cho từng tool~~ |
| **"supervisor agent delegates to specialist agents"** | **Multi-agent (supervisor / orchestrator–worker) pattern** | Chia bài toán phức tạp cho agent chuyên trách. | ~~Một prompt khổng lồ~~ |
| **"agent remembers user preferences across sessions"** | **Long-term memory** (vd. AgentCore Memory) | Short-term = trong phiên; long-term = xuyên phiên. | ~~Tăng context window~~ |
| **"fully managed API access to many FMs (Anthropic, Meta, Mistral, Amazon Nova…)"** | **Amazon Bedrock** | Serverless, trả theo token, không quản hạ tầng. | ~~SageMaker AI endpoint tự quản~~ |
| **"deploy & run AI agents securely at scale, any framework"** | **Amazon Bedrock AgentCore** | Runtime, Memory, Gateway, Identity, Code Interpreter, Browser, Observability, Policy. | ~~Bedrock Agents Classic~~ (không nhận khách mới) ~~EC2 tự dựng~~ |
| **"open-source SDK to build agents in a few lines of code"** | **Strands Agents** | Model-driven: model tự lập kế hoạch & gọi tool; chạy tốt trên AgentCore. | ~~AWS Step Functions~~ |
| **"agentic IDE, spec-driven development, generate code from requirements"** | **Kiro** | IDE/CLI agentic của AWS; kế nhiệm Amazon Q Developer. | ~~Cloud9~~ ~~CodeCommit~~ |
| **"employees ask questions over company data, dashboards, automate workflows — no code"** | **Amazon Quick** | Trợ lý agentic doanh nghiệp + BI (Quick Sight), kế nhiệm Amazon Q Business. | ~~Tự dựng RAG trên EC2~~ ~~Kendra~~ |
| **"browse & deploy open-source pre-trained models into own account/VPC"** | **SageMaker JumpStart** | Model hub + deploy/fine-tune một chạm trên hạ tầng SageMaker AI. | ~~Bedrock~~ (khi cần kiểm soát instance) |
| **"Amazon's own family of FMs (text, image, video, speech)"** | **Amazon Nova** | Nova (Micro/Lite/Pro/Premier, Nova 2), Canvas (ảnh), Reel (video), Sonic (giọng nói). | ~~Amazon Titan~~ (thế hệ cũ) |
| **"agentic AI to modernize mainframe / .NET / VMware workloads"** | **AWS Transform** | Ví dụ agentic AI ứng dụng vào migration/modernization. | ~~Migration Hub~~ (out-of-scope, ngừng nhận khách mới) |
| **"measure GenAI business value"** | **ROI, conversion rate, ARPU, customer lifetime value, efficiency** | Metrics kinh doanh, không phải metrics model. | ~~BLEU~~ ~~ROUGE~~ |

---

## 🟨 DOMAIN 3: APPLICATIONS OF FOUNDATION MODELS (28%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"more consistent / deterministic / factual responses"** | **Giảm temperature** | Temperature thấp → chọn token xác suất cao nhất. | ~~Tăng temperature~~ ~~Tăng max tokens~~ |
| **"more creative / diverse output"** (slogan, thơ) | **Tăng temperature** (hoặc Top P) | Phân phối "phẳng" hơn → đa dạng hơn. | ~~Giảm temperature~~ |
| **"responses are cut off mid-sentence"** | **Tăng max tokens (output length)** | Output bị giới hạn độ dài. | ~~Temperature~~ |
| **"answer from company documents that change frequently, cite sources"** | **RAG — Amazon Bedrock Knowledge Bases** | Retrieve tài liệu liên quan → đưa vào prompt; cập nhật không cần train lại; có citation. | ~~Fine-tuning~~ ~~Pre-training~~ |
| **"store and search vector embeddings"** | **Amazon OpenSearch Service** (vector engine / Serverless) | Vector store phổ biến nhất cho Knowledge Bases. | ~~DynamoDB~~ ~~S3 Glacier~~ |
| **"vectors + relational data in existing PostgreSQL"** | **Aurora PostgreSQL / RDS for PostgreSQL + pgvector** | Lưu chung bảng quan hệ & vector, lọc bằng SQL. | ~~Redshift~~ |
| **"relationships between entities, GraphRAG"** | **Amazon Neptune (Analytics)** | Đồ thị + vector cho truy vấn quan hệ nhiều bước. | ~~OpenSearch~~ (khi cần quan hệ) |
| **"cheapest way to adapt model behavior, no training"** | **Prompt engineering / in-context learning** | Rẻ nhất: chỉ đổi prompt, thêm ví dụ. | ~~Fine-tuning~~ ~~Pre-training~~ |
| **"smaller, faster, cheaper model with similar accuracy for a specific use case"** | **Model distillation** | Teacher (lớn) sinh dữ liệu → train Student (nhỏ). | ~~Continued pre-training~~ |
| **"AI that executes multi-step tasks, calls APIs, takes actions"** | **AI agents** (AgentCore; đề cũ: Agents for Amazon Bedrock) | Agent = FM + kế hoạch + tool + memory. | ~~Single prompt~~ ~~Knowledge Base đơn thuần~~ |
| **"no examples in the prompt"** | **Zero-shot** | Chỉ có chỉ dẫn. | ~~Few-shot~~ |
| **"several examples to show the format"** | **Few-shot prompting** | Model bắt chước định dạng/phong cách. | ~~Fine-tuning~~ (đắt hơn) |
| **"think step by step"**, "show reasoning for math/logic" | **Chain-of-thought (CoT)** | Tách bước suy luận → tăng độ chính xác bài nhiều bước. | ~~Zero-shot thuần~~ |
| **"reusable prompt structure with placeholders"** | **Prompt template** | Chuẩn hóa, giảm lỗi, dễ tái sử dụng. | ~~Viết tay mỗi lần~~ |
| **"specify what the output must NOT contain"** | **Negative prompt** | Phổ biến với sinh ảnh (no text, no blur). | ~~Temperature~~ |
| **"store, version, compare and reuse prompts across apps"** | **Amazon Bedrock Prompt Management** | Versioning, variables, so sánh biến thể. | ~~Lưu prompt trong S3 thủ công~~ ~~Parameter Store~~ |
| **"user input overrides system instructions"**, "ignore previous instructions" | **Prompt injection / hijacking** | Giảm bằng Guardrails (prompt attack filter), tách dữ liệu & chỉ dẫn. | ~~Hallucination~~ |
| **"bypass safety rules with role-play"** | **Jailbreaking** | Lách cơ chế an toàn của model. | ~~Poisoning~~ |
| **"malicious data inserted into training set or RAG source"** | **Poisoning** | Làm hỏng dữ liệu nguồn → model/RAG trả sai. | ~~Jailbreaking~~ |
| **"model reveals system prompt or sensitive data"** | **Exposure / prompt leaking** | Rò rỉ thông tin qua output. | ~~Poisoning~~ |
| **"teach model to follow instructions using labeled prompt–response pairs"** | **Fine-tuning (instruction tuning)** | Cần dữ liệu **có nhãn**. | ~~Continued pre-training~~ |
| **"large unlabeled domain corpus (legal, medical)"** | **Continued pre-training** | Dữ liệu **không nhãn** → làm quen thuật ngữ miền. | ~~Fine-tuning~~ (cần nhãn) |
| **"humans rank model responses to align with preferences"** | **RLHF** | Human feedback → reward model → tối ưu policy. | ~~Supervised fine-tuning thuần~~ |
| **"reuse pre-trained model knowledge for a new related task"** | **Transfer learning** | Không train từ đầu. | ~~Pre-training~~ |
| **"fine-tuning dataset quality"** | **Curated, governed, đủ kích thước, labeled đúng, representative** | Rác vào → rác ra; thiếu đại diện → bias. | ~~Càng nhiều dữ liệu thô càng tốt~~ |
| **"evaluate summarization quality"** | **ROUGE** | Recall n-gram so với bản tóm tắt tham chiếu. | ~~BLEU~~ |
| **"evaluate machine translation"** | **BLEU** | Precision n-gram so với bản dịch tham chiếu. | ~~ROUGE~~ |
| **"semantic similarity, paraphrase still counts"** | **BERTScore** | So sánh embedding, không chỉ trùng từ. | ~~BLEU~~ ~~ROUGE~~ |
| **"use a model to grade another model's outputs at scale"** | **LLM-as-a-judge** (Bedrock Model Evaluation) | Gần chất lượng human eval, rẻ & nhanh hơn. | ~~Chỉ human eval~~ |
| **"compare FMs on your own data with built-in metrics / human reviewers"** | **Amazon Bedrock Model Evaluation** | Automatic, LLM-as-a-judge, human, RAG evaluation. | ~~Tự viết script~~ ~~CloudWatch~~ |
| **"subjective quality: tone, brand voice, helpfulness"** | **Human-in-the-loop evaluation** | Metric tự động không đo tốt yếu tố chủ quan. | ~~BLEU~~ |
| **"evaluate a RAG application"** | **Retrieval quality + generation quality** (context relevance, faithfulness/groundedness, citation) | Đánh giá cả 2 tầng, không chỉ model. | ~~Chỉ ROUGE~~ |
| **"business alignment of AI assistant"** | **Task completion rate, user satisfaction, cost per interaction** | Metrics căn chỉnh mục tiêu kinh doanh. | ~~Perplexity~~ |

---

## 🟧 DOMAIN 4: GUIDELINES FOR RESPONSIBLE AI (14%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"block harmful content, denied topics, mask PII in GenAI app"** | **Amazon Bedrock Guardrails** | Content filters, denied topics, word filters, sensitive information filters. | ~~IAM policy~~ ~~AWS WAF~~ (out-of-scope) |
| **"check response is grounded in source documents"** | **Guardrails – contextual grounding check** | Chấm điểm grounding & relevance, chặn câu trả lời không bám nguồn. | ~~Temperature~~ |
| **"verify answer against formal rules/policies with logic"** | **Guardrails – Automated Reasoning checks** | Kiểm chứng bằng suy luận logic hình thức. | ~~Few-shot~~ |
| **"model performs worse for a demographic group"** | **Bias → subgroup analysis**, cân bằng dataset | Đánh giá theo từng nhóm, không chỉ tổng thể. | ~~Tăng model size~~ |
| **"training data under-represents some groups"** | **Diverse, inclusive, balanced, curated dataset** | Dataset thiếu đại diện → output thiên lệch. | ~~Thêm epoch~~ |
| **"high training accuracy, low test accuracy"** | **Overfitting (high variance)** | Học thuộc nhiễu; giảm bằng thêm dữ liệu, regularization, early stopping. | ~~Underfitting~~ |
| **"poor accuracy on both training and test data"** | **Underfitting (high bias)** | Model quá đơn giản / thiếu feature. | ~~Overfitting~~ |
| **"generated content may copy copyrighted material"** | **Rủi ro IP infringement** | Rủi ro pháp lý GenAI; kiểm tra nguồn, điều khoản license, indemnity. | ~~Hallucination~~ |
| **"detect bias / explain feature importance in ML model"** | **SageMaker Clarify** *(đề cũ; không nhận khách mới từ 30/07/2026)* | Bias metrics trước/sau training, SHAP explainability. | ~~Model Cards~~ (chỉ tài liệu hóa) |
| **"document intended use, risk rating, training details, evaluation results"** | **Amazon SageMaker Model Cards** | Tài liệu hóa minh bạch cho governance & audit. | ~~CloudTrail~~ ~~Clarify~~ |
| **"AWS documentation of intended use & limitations of its AI services"** | **AWS AI Service Cards** | Minh bạch phía AWS (Rekognition, Textract, Nova…). | ~~AWS Artifact~~ |
| **"need full transparency into weights, training data, license"** | **Open-source models / open data / license rõ ràng** | Minh bạch nguồn gốc tốt hơn model đóng. | ~~Closed proprietary API~~ |
| **"choose model responsibly considering environmental impact"** | **Model nhỏ nhất đủ đáp ứng + hạ tầng hiệu quả năng lượng** | Sustainability là tiêu chí chọn model có trách nhiệm. | ~~Model lớn nhất mặc định~~ |
| **"human review when model confidence is low"** | **Human-in-the-loop review** (đề cũ: **Amazon A2I**) | Kết hợp phán đoán con người cho quyết định rủi ro. | ~~Tự động 100%~~ |
| **"users understand why AI made a decision and can give feedback"** | **Human-centered explainable AI** (decision transparency + feedback loop) | Nguyên tắc thiết kế lấy con người làm trung tâm. | ~~Ẩn logic để bảo mật~~ |
| **"tradeoff: higher accuracy but less interpretable"** | **Interpretability ↔ performance tradeoff** | Model phức tạp thường chính xác hơn nhưng khó giải thích. | ~~Luôn chọn model phức tạp~~ |

---

## 🟥 DOMAIN 5: SECURITY, COMPLIANCE, AND GOVERNANCE FOR AI SOLUTIONS (14%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"least privilege access to Bedrock models / SageMaker"** | **IAM roles & policies** | Giới hạn action & resource (model ARN). | ~~Root user~~ ~~Access key dùng chung~~ |
| **"call Bedrock privately without traversing the internet"** | **AWS PrivateLink (interface VPC endpoint)** | Traffic đi trong mạng AWS. | ~~NAT Gateway~~ ~~Internet Gateway~~ |
| **"discover PII in S3 training datasets"** | **Amazon Macie** | ML phát hiện dữ liệu nhạy cảm trong S3. | ~~Inspector~~ ~~GuardDuty~~ (out-of-scope) |
| **"encrypt training data, custom models, knowledge bases with customer-managed keys"** | **AWS KMS (customer managed key)** | Kiểm soát & audit việc dùng khóa. | ~~Secrets Manager~~ |
| **"agent needs OAuth tokens to call third-party tools on behalf of users"** | **Amazon Bedrock AgentCore Identity** | Quản lý danh tính agent, inbound auth & kho credential outbound. | ~~IAM user access keys~~ ~~Cognito~~ (out-of-scope) |
| **"deterministic rules controlling which tools an agent can call, outside agent code"** | **Policy in AgentCore** (Cedar) | Chặn/cho phép tool call tại Gateway, độc lập prompt. GA 03/2026. | ~~System prompt "please don't"~~ ~~Guardrails~~ (lọc nội dung) |
| **"who invoked which Bedrock API and when"** | **AWS CloudTrail** | Audit trail API calls. | ~~CloudWatch metrics~~ |
| **"record full prompts and responses for audit"** | **Bedrock model invocation logging** (→ CloudWatch Logs / S3) | CloudTrail không ghi nội dung prompt/response. | ~~CloudTrail~~ ~~Config~~ |
| **"track configuration changes & compliance rules of AI resources"** | **AWS Config** | Rules + lịch sử cấu hình. | ~~CloudTrail~~ ~~Artifact~~ |
| **"scan EC2 / container images / Lambda for vulnerabilities"** | **Amazon Inspector** | Vulnerability management tự động. | ~~Macie~~ ~~Trusted Advisor~~ |
| **"download AWS SOC / ISO reports, sign BAA"** | **AWS Artifact** | Cổng tài liệu tuân thủ của AWS. | ~~AWS Config~~ ~~Audit Manager~~ (đã rời in-scope) |
| **"best-practice checks: security, cost, limits"** | **AWS Trusted Advisor** | Kiểm tra khuyến nghị tự động. | ~~Inspector~~ |
| **"who is responsible for securing prompts, data and access in Bedrock"** | **Khách hàng** (shared responsibility) | AWS bảo mật hạ tầng & hosting model; khách lo IAM, dữ liệu, guardrails, ứng dụng. | ~~AWS chịu toàn bộ~~ |
| **"will Bedrock use our prompts to train models?"** | **Không** | Dữ liệu không dùng để train base model, không chia sẻ cho model provider. | ~~Có, trừ khi opt-out~~ |
| **"trace where training data came from"**, "source citation" | **Data lineage + data catalog** (Glue Data Catalog / Lake Formation) + **Model Cards** | Ghi nhận nguồn gốc dữ liệu & mô hình. | ~~S3 versioning đơn thuần~~ |
| **"reduce hallucination, ground answers"** | **RAG grounding + output validation + confidence scoring** (+ contextual grounding check) | Bám nguồn tin cậy, kiểm tra trước khi trả. | ~~Tăng temperature~~ |
| **"data must stay in a specific country/region"** | **Data residency** — chọn Region phù hợp, kiểm soát cross-Region inference | Governance dữ liệu: residency, retention, lifecycle. | ~~CloudFront~~ |
| **"classify GenAI use case risk: consumer app vs enterprise app vs pre-trained vs fine-tuned vs self-trained"** | **Generative AI Security Scoping Matrix** (Scope 1–5) | Scope 1–2 "mua/dùng" app; 3–5 "xây" trên model → trách nhiệm bảo mật tăng dần. | ~~Well-Architected pillars~~ |

---

## 🪤 Top Bẫy AIF-C01

1. **RAG trước fine-tuning** — dữ liệu thay đổi thường xuyên / cần trích dẫn nguồn → **RAG**; chỉ fine-tune khi cần đổi **phong cách/hành vi/định dạng** ổn định.
2. **Fine-tuning = labeled**, **continued pre-training = unlabeled** — đề hay đảo 2 khái niệm này.
3. **Temperature thấp = nhất quán**, cao = sáng tạo. "Câu trả lời bị cụt" → **max tokens**, không phải temperature.
4. **ROUGE = tóm tắt, BLEU = dịch, BERTScore = ngữ nghĩa**, **LLM-as-a-judge** = chấm tự động quy mô lớn.
5. **Recall khi bỏ sót nguy hiểm, Precision khi báo nhầm tốn kém**; dataset lệch lớp → **F1**, không phải accuracy.
6. **Guardrails ≠ IAM ≠ Policy in AgentCore**: Guardrails lọc **nội dung**, IAM kiểm soát **ai gọi API**, Policy in AgentCore kiểm soát **agent được gọi tool nào**.
7. **CloudTrail ghi API call, không ghi nội dung prompt** → cần **model invocation logging**.
8. **Artifact ≠ Config**: Artifact = báo cáo tuân thủ **của AWS**; Config = tuân thủ **cấu hình của bạn**.
9. **Bài toán khớp dịch vụ AI chuyên dụng** (Textract, Transcribe, Comprehend, Rekognition…) → chọn dịch vụ đó thay vì tự train trên SageMaker AI hay gọi LLM.
10. **Cần kết quả chính xác tuyệt đối / chi phí > lợi ích** → **không dùng AI**.
11. **Tên dịch vụ đã đổi/ngừng (11/2026)**: Q Business → **Amazon Quick**, Q Developer → **Kiro**, Bedrock Agents → **AgentCore**, Kendra → **Knowledge Bases**; Clarify/Model Monitor/A2I vẫn có thể là đáp án trong câu hỏi kiểu cũ.
12. **Dịch vụ out-of-scope** (Cognito, GuardDuty, WAF, Security Hub, Route 53…) xuất hiện trong đáp án → gần như chắc chắn là distractor.

---

> 🔗 Bảng phản xạ chung toàn bộ AWS: [../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · Cập nhật dịch vụ: [../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md) · Exam Guide Map: [README.md](./README.md) · Luyện đề: [Practice_Questions.md](./Practice_Questions.md)
