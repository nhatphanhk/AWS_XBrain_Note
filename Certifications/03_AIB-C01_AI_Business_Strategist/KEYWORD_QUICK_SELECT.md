# ⚡ AIB-C01 — Keyword Quick Select

> **Cách dùng**: Nhấn `Ctrl + F` tìm từ khóa trong đề → đọc ✅ **CHỌN** → đọc 💡 **Vì Sao / Móc Nhớ** → gạch bỏ ❌ **KHÔNG CHỌN**.
>
> AIB-C01 là đề **Business**: đáp án đúng thường là **quyết định chiến lược / quản trị / con người**, hiếm khi là cấu hình kỹ thuật. Nguồn: [exam guide AIB-C01](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html) (kiểm tra 30/11/2026). Toàn bộ nội dung tự soạn, không trích đề thi thật.
>
> 🆕 **(cập nhật 11/2026)**: Amazon QuickSight → Amazon Quick Suite (10/2025) → **Amazon Quick** (tên trong exam guide) → **AWS Quick** (09/11/2026). Bedrock on-demand có thêm tier **Standard / Priority / Flex** và **Reserved** — tài liệu cũ chỉ có On-Demand / Batch / Provisioned Throughput.

---

## 🟦 DOMAIN 1: AI Fundamentals and Literacy (24%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"system learns patterns from historical data to predict"** | **Machine Learning** | ML = học từ dữ liệu lịch sử → dự đoán. Không có ai viết luật thủ công. | ~~Rule-based automation~~ ~~GenAI~~ |
| **"creates new content: text, images, code, summaries"** | **Generative AI** | GenAI = **tạo ra** nội dung mới; ML truyền thống = **dự đoán/phân loại**. | ~~Predictive ML~~ ~~BI dashboard~~ |
| **"broadest term: machines mimicking human intelligence"** | **AI** | Vòng tròn đồng tâm: **AI ⊃ ML ⊃ Deep Learning ⊃ GenAI**. | ~~ML~~ ~~Deep Learning~~ |
| **"using a trained model to make predictions on new data"** | **Inference** | Training = học (tốn kém, định kỳ); **inference** = dùng model (liên tục, tính theo lượt/token). | ~~Training~~ ~~Labeling~~ |
| **"emails, PDFs, call recordings, images"** | **Unstructured data** | Không có schema hàng/cột → thường cần NLP/vision/GenAI. | ~~Structured data~~ |
| **"CRM tables, transaction records, spreadsheets"** | **Structured data** | Có schema rõ → phù hợp ML dự báo, BI. | ~~Unstructured data~~ |
| **"model accuracy dropped; data is incomplete, outdated, inconsistent"** | **Cải thiện data quality** | "Garbage in, garbage out" — model tốt không cứu được dữ liệu xấu. | ~~Đổi sang model lớn hơn~~ ~~Tăng compute~~ |
| **"historical data reflects past biased decisions"** | **Rà soát & cân bằng dữ liệu huấn luyện** | Model học từ quá khứ → **lặp lại thiên lệch** của quá khứ. | ~~Huấn luyện thêm cùng dữ liệu~~ |
| **"common vocabulary / terminology for AI across teams and regions"** | **ISO/IEC 22989 / ISO/IEC 23053** | 22989 = thuật ngữ AI; **23053** = framework mô tả AI system dùng ML → "ngôn ngữ chung". | ~~ISO/IEC 27001~~ (bảo mật thông tin) |
| **"certifiable AI management system standard"** | **ISO/IEC 42001** | 42001 = **AIMS**, tổ chức có thể được chứng nhận (giống 27001 cho ISMS). | ~~ISO/IEC 23053~~ ~~ISO 9001~~ |
| **"fixed, well-defined rules; must be deterministic and fully auditable"** | **Rule-based automation** | Logic không đổi, cần tất định → AI là **quá mức cần thiết** và khó giải thích. | ~~ML model~~ ~~GenAI~~ |
| **"too many variables/patterns to write rules; data is abundant"** | **AI/ML solution** | Khi luật quá phức tạp hoặc thay đổi liên tục → để model học. | ~~Rule-based engine~~ |
| **"plans multi-step tasks, calls tools/APIs, acts autonomously"** | **AI agent** | Agent = **autonomy + tool use + orchestration**; chatbot chỉ trả lời. | ~~Chatbot đơn thuần~~ ~~Rule-based workflow~~ |
| **"multiple specialized agents collaborate / hand off tasks"** | **Multi-agent orchestration (agent-to-agent)** | Supervisor agent điều phối agent chuyên biệt. | ~~1 prompt khổng lồ~~ |
| **"model performance degrades months after launch"** | **Model drift → giám sát & retrain/cập nhật định kỳ** | Thế giới thay đổi, dữ liệu thay đổi → AI **không phải "deploy rồi quên"**. | ~~Không làm gì vì model đã được kiểm thử~~ |
| **"employees using unapproved public AI tools with company data"** | **Shadow AI → phân loại công cụ approved / blocked / under evaluation** | Minh bạch + cung cấp lựa chọn được duyệt, không chỉ cấm. | ~~Cấm toàn bộ AI~~ ~~Phớt lờ~~ |
| **"output too generic; inconsistent format"** | **Prompt engineering** (role, context, instructions, examples, output format) | Rẻ nhất, nhanh nhất — thử **trước** fine-tuning. | ~~Fine-tuning ngay~~ ~~Train model mới~~ |
| **"provide a few examples in the prompt"** | **Few-shot prompting** | Ví dụ mẫu giúp model bắt chước định dạng/giọng văn. | ~~Fine-tuning~~ |
| **"long contract gets truncated / model forgets early conversation"** | **Token limit / context window constraint** | Vượt context window → mất thông tin; token nhiều → **chi phí & latency** tăng. | ~~Model hallucination do bias~~ |
| **"answers must use latest internal policies; cite sources"** | **RAG** (Bedrock **Knowledge Bases**) | Truy xuất tài liệu lúc hỏi → kiến thức luôn mới, có trích dẫn, không cần train lại. | ~~Fine-tuning~~ ~~Pre-train model~~ |
| **"adopt company tone, domain-specific style/terminology consistently"** | **Fine-tuning** | Fine-tuning thay đổi **hành vi/phong cách** của model; RAG bổ sung **kiến thức**. | ~~Chỉ RAG~~ |
| **"knowledge changes daily"** + đáp án "fine-tune weekly" | **RAG** | Fine-tune liên tục tốn kém và chậm; RAG chỉ cần cập nhật nguồn dữ liệu. | ~~Fine-tune lặp lại~~ |

---

## 🟩 DOMAIN 2: AI Strategy and Business Value Creation (28%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"where to start with AI?"** / "identify high-impact use cases" | **Map năng lực AI → business outcome theo từng chức năng** | Bắt đầu từ **vấn đề kinh doanh**, không từ công nghệ. | ~~Chọn model mạnh nhất rồi tìm chỗ dùng~~ |
| **"prioritize a portfolio of AI ideas"** | **Ma trận business value × feasibility** (+ strategic alignment, sustainability) | Chọn ô **giá trị cao – khả thi cao** làm quick win. | ~~Ưu tiên dự án công nghệ mới nhất~~ |
| **"pilot missed KPIs repeatedly, no path to value"** | **Pause hoặc terminate** | Quyết định scale/pause/terminate dựa trên dữ liệu — dừng đúng lúc là kỷ luật danh mục. | ~~Tăng ngân sách vô thời hạn~~ |
| **"pilot exceeded KPIs, users adopting"** | **Scale** (có governance & vận hành production) | Có bằng chứng giá trị → mở rộng có kiểm soát. | ~~Giữ mãi ở pilot~~ |
| **"commodity capability, fast time-to-value, limited AI talent"** | **Buy** (SaaS/managed service, AWS Marketplace) | Không tạo khác biệt cạnh tranh → mua để nhanh và rẻ. | ~~Build từ đầu~~ |
| **"core differentiator, proprietary data, need full control"** | **Build** (custom trên SageMaker AI / Bedrock) | Lợi thế cạnh tranh nằm ở dữ liệu & quy trình riêng → nên tự xây. | ~~Mua sản phẩm đóng gói~~ |
| **"lack internal expertise but need customization; share risk"** | **Partner** (AWS Partner / consulting) | Partner = bù năng lực + tăng tốc + chia sẻ rủi ro. | ~~Build một mình~~ |
| **"evaluate vendor AI proposals"** | **Tiêu chí: chi phí (TCO), timeline, năng lực, tuân thủ, data handling, lock-in, exit plan** | Không chọn chỉ vì giá rẻ hay demo đẹp. | ~~Chọn giá thấp nhất~~ |
| **"problem is rare, low-volume, or needs 100% accuracy with no tolerance"** | **AI không phù hợp** → quy trình thủ công / rule-based | Chi phí > lợi ích, hoặc rủi ro sai không chấp nhận được. | ~~Bắt buộc dùng AI~~ |
| **"no data available and cannot collect it"** | **Chưa nên làm AI** — đầu tư dữ liệu trước | Không có dữ liệu = không có ML. | ~~Huấn luyện model ngay~~ |
| **"migrate from one AI platform/model to another"** | **Đánh giá business continuity, chi phí chuyển đổi, data readiness, ảnh hưởng hiệu năng; chạy song song** | Chuyển nền tảng là quyết định kinh doanh, cần kế hoạch rollback. | ~~Cut-over ngay lập tức~~ |
| **"measure AI impact accurately"** | **Thiết lập baseline metrics TRƯỚC khi triển khai** | Không có "trước" thì không chứng minh được "sau". | ~~Đo sau khi go-live~~ |
| **"cost reduction, revenue growth"** | **Tangible benefits (lợi ích hữu hình)** | Quy ra tiền trực tiếp. | ~~Intangible~~ |
| **"customer satisfaction, employee productivity, brand"** | **Intangible benefits (lợi ích vô hình)** | Khó quy ra tiền nhưng vẫn phải đưa vào KPI. | ~~Bỏ qua vì không đo được~~ |
| **"calculate AI ROI"** | **(Tổng lợi ích − Tổng chi phí) / Tổng chi phí** với khung toàn diện: time savings, cost reduction, revenue growth, productivity | Chi phí phải gồm **TCO**: license/usage, dữ liệu, nhân sự, đào tạo, change management, vận hành. | ~~Chỉ tính tiền token/API~~ |
| **"early signal that the AI project will succeed"** | **Leading indicators**: adoption rate, active users, tần suất dùng, user feedback sớm, % task hoàn thành bằng AI | Leading = **dự báo**; lagging (doanh thu, lợi nhuận) = **đến muộn**. | ~~Lagging indicators như doanh thu năm~~ |
| **"estimate cost BEFORE building business case"** | **AWS Pricing Calculator** | Ước tính dịch vụ chưa dùng. | ~~AWS Cost Explorer~~ |
| **"analyze actual AI spend trends / forecast"** | **AWS Cost Explorer** | Dữ liệu chi phí **đã phát sinh** + dự báo. | ~~Pricing Calculator~~ |
| **"pay per token / per request, no commitment"** | **Consumption-based** (Bedrock on-demand) | Phù hợp tải không đều, giai đoạn thử nghiệm. | ~~Seat-based~~ ~~Instance-based~~ |
| **"pay per instance-hour for training/hosting custom models"** | **Instance-based** (SageMaker AI) | Trả theo thời gian chạy máy, dù dùng ít hay nhiều. | ~~Consumption-based~~ |
| **"per user per month for business AI assistant"** | **Seat-based** (Amazon Quick) | Dự đoán chi phí theo số người dùng. | ~~Per-token~~ |
| **"steady, predictable SageMaker AI usage; reduce cost"** | **SageMaker AI Savings Plans** | Cam kết 1 hoặc 3 năm mức chi \$/giờ → giảm giá. | ~~On-demand mãi~~ |
| **"large non-urgent GenAI jobs; minimize cost"** | **Bedrock Batch inference** (hoặc tier **Flex**) | Không cần realtime → rẻ hơn on-demand. | ~~Priority tier~~ ~~Provisioned Throughput~~ |
| **"guaranteed throughput for high, steady GenAI traffic"** | **Bedrock Provisioned Throughput / Reserved tier** | Cam kết capacity cho tải lớn ổn định. | ~~On-demand Standard~~ |
| **"reduce GenAI cost without hurting quality"** | **Chọn model nhỏ hơn phù hợp tác vụ, rút gọn prompt, cache, batch** | Không phải lúc nào cũng cần model lớn nhất. | ~~Luôn dùng model lớn nhất~~ |
| **"third-party AI solution, consolidated AWS billing, private offer"** | **AWS Marketplace** | Hỗ trợ **buy/partner**, mua qua hóa đơn AWS. | ~~Tự build~~ |
| **"AI creates durable competitive advantage"** | **Dữ liệu độc quyền + data flywheel + tích hợp sâu vào quy trình** | Model nền ai cũng mua được; **dữ liệu & quy trình** thì không. | ~~Dùng cùng model public như đối thủ~~ |
| **"transform the business model with AI"** | **Sản phẩm/dịch vụ mới, cá nhân hóa, mô hình doanh thu dựa trên dữ liệu** | Không chỉ tối ưu chi phí cũ. | ~~Chỉ tự động hóa tác vụ hiện có~~ |
| **"industry early in AI adoption; competitors not yet invested"** | **Đầu tư vừa phải, thử nghiệm nhanh để học, tạo first-mover advantage có kiểm soát** | Mức đầu tư theo **độ trưởng thành ngành & động lực cạnh tranh**. | ~~All-in ngân sách lớn ngay~~ ~~Chờ đợi vô thời hạn~~ |
| **"competitors already scaled AI; risk of falling behind"** | **Tăng đầu tư, tập trung use case đã được chứng minh, tăng tốc scale** | Ngành trưởng thành → AI thành điều kiện cần. | ~~Tiếp tục chỉ POC~~ |

---

## 🟨 DOMAIN 3: AI Governance and Responsible AI Leadership (24%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"loan/hiring model treats demographic groups differently"** | **Fairness** | Đánh giá tác động lên các nhóm stakeholder khác nhau. | ~~Robustness~~ ~~Transparency~~ |
| **"regulator/customer asks WHY the model made this decision"** | **Explainability** | Cơ chế hiểu hành vi/quyết định của model. | ~~Transparency~~ (thông tin để người dùng lựa chọn) |
| **"tell users they are interacting with AI; disclose limitations"** | **Transparency** | Giúp stakeholder ra quyết định có hiểu biết khi tương tác với AI. | ~~Explainability~~ |
| **"block harmful/toxic output and misuse"** | **Safety** (Bedrock **Guardrails**) | Safety = ngăn output độc hại & lạm dụng. | ~~Fairness~~ |
| **"correct output even with unexpected or adversarial inputs"** | **Robustness** | Ổn định với input bất thường. | ~~Veracity~~ |
| **"factually correct outputs; avoid made-up facts"** | **Veracity** (giảm hallucination) | Veracity = đúng sự thật. | ~~Robustness~~ |
| **"ability to monitor and steer AI behavior; override"** | **Controllability** | Cơ chế giám sát và điều khiển hành vi AI. | ~~Transparency~~ |
| **"personal data used to train/prompt models"** | **Privacy** (+ security) | Thu thập, sử dụng, quản lý dữ liệu đúng cách; tối thiểu hóa, ẩn danh. | ~~Explainability~~ |
| **"most accurate model is a black box; regulated decision"** | **Tradeoff → ưu tiên explainability/model dễ giải thích hoặc bổ sung giải thích + human review** | Ngành có quy định: giải thích được quan trọng hơn vài % accuracy. | ~~Chọn model chính xác nhất bất kể~~ |
| **"business wants launch next week; bias testing not done"** | **Không bỏ qua RAI — giới hạn phạm vi/phát hành có kiểm soát + hoàn tất đánh giá** | Tradeoff có kiểm soát, không hy sinh nguyên tắc cốt lõi. | ~~Launch toàn bộ rồi sửa sau~~ |
| **"when should responsible AI be considered?"** | **Ngay từ planning/use case definition (governance by design)** | Sửa sau tốn kém hơn nhiều. | ~~Sau khi deploy~~ ~~Khi có sự cố~~ |
| **"high-stakes decision (medical, credit, legal); low model confidence"** | **Human-in-the-loop + escalation criteria** | AI hỗ trợ, con người quyết định ở rủi ro cao. | ~~Tự động hoàn toàn~~ |
| **"detect/limit hallucinations in GenAI answers"** | **RAG/grounding + Guardrails (contextual grounding check) + human review** | Nhiều lớp phòng vệ, không có công tắc "tắt hallucination". | ~~Tin output vì model lớn~~ |
| **"filter PII, denied topics, harmful content in GenAI app"** | **Amazon Bedrock Guardrails** | Safeguard cấu hình được, áp dụng cho nhiều model. | ~~Viết lại model~~ |
| **"who should sit on the AI governance board?"** | **Liên chức năng**: business, technology, legal, compliance, risk, security, HR | Rủi ro AI là rủi ro doanh nghiệp, không chỉ là IT. | ~~Chỉ data science team~~ ~~Chỉ IT~~ |
| **"unclear who is accountable for AI outcomes"** | **Xác định accountability rõ (owner cho từng AI system) + RACI** | Không có owner = không có governance. | ~~Trách nhiệm chung chung~~ |
| **"prioritize governance effort across many AI use cases"** | **AI risk classification** (ví dụ tầng unacceptable / high / limited / minimal) | Rủi ro cao → kiểm soát chặt; rủi ro thấp → nhẹ hơn. | ~~Áp cùng mức kiểm soát cho tất cả~~ |
| **"AI used in a regulated process (hiring, credit, health)"** | **Đánh giá compliance risk sớm, tham vấn legal, lưu hồ sơ & khả năng audit** | Quy định khác nhau theo ngành/khu vực. | ~~Giả định vendor đã lo hết~~ |
| **"who secures data and model access in AWS AI services?"** | **Shared responsibility**: AWS bảo mật hạ tầng/dịch vụ; **khách hàng** quản lý dữ liệu, quyền truy cập, cấu hình, use case | Dùng managed service không chuyển hết trách nhiệm. | ~~AWS chịu toàn bộ~~ |
| **"restrict who can use which AI tools and data"** | **Access controls (least privilege) + phân loại dữ liệu + mã hóa** (mức governance) | AIB không hỏi viết IAM policy — chỉ hỏi **nguyên tắc**. | ~~Mọi nhân viên toàn quyền~~ |
| **"concern that Bedrock prompts are used to train models"** | **Bedrock không dùng prompt/output của khách để huấn luyện base model, không chia sẻ cho model provider** | Điểm cốt lõi khi trấn an về privacy. | ~~Phải tự host mọi model để bảo mật~~ |
| **"bias found after launch though tested before"** | **Bias drift → giám sát bias liên tục suốt vòng đời** | Bias có thể vào ở **thu thập, gán nhãn, huấn luyện, triển khai, feedback**. | ~~Kiểm tra 1 lần là đủ~~ |
| **"generated content may infringe copyright / leak trade secrets"** | **Chính sách IP + chọn model/vendor có điều khoản bảo vệ IP + review output + không đưa dữ liệu mật vào công cụ chưa duyệt** | IP là rủi ro pháp lý & kinh doanh. | ~~Bỏ qua vì AI tạo ra~~ |
| **"AI in production: how to know when it goes wrong?"** | **Risk controls + monitoring (chất lượng, drift, bias, sự cố) + incident response** | Production cần giám sát liên tục. | ~~Kiểm thử trước go-live là đủ~~ |
| **"governance best practices review for AI workload"** | **AWS Well-Architected Responsible AI Lens** | Lens 8 focus area theo vòng đời AI. | ~~Chỉ Security Pillar~~ |

---

## 🟧 DOMAIN 4: Business Readiness, Leadership, and AI Transformation (24%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"is the organization ready for AI?"** | **Đánh giá readiness: leadership alignment, data quality, culture, technical infrastructure, governance** | Readiness đa chiều, không chỉ công nghệ. | ~~Chỉ đánh giá hạ tầng IT~~ |
| **"many isolated POCs, no production deployments"** | **Giai đoạn experimentation** trong maturity model → cần chiến lược, governance, tiêu chí scale | Đặt đúng vị trí trên hành trình AI trước khi quyết định bước tiếp. | ~~Coi là enterprise-scale~~ |
| **"identify what blocks AI transformation"** | **Gap analysis: people, process, technology, governance** | Khung 4 chiều trong guide. | ~~Chỉ thiếu GPU/compute~~ |
| **"limited budget; where to invest first?"** | **Đầu tư theo mục tiêu chiến lược + mức trưởng thành hiện tại (lấp gap nền tảng trước)** | Progression pathway từng bước. | ~~Đầu tư dàn trải~~ |
| **"AI framework with Business, People, Governance, Platform, Security, Operations"** | **AWS CAF** (và CAF for AI) | 6 perspectives; 3 đầu nghiêng business, 3 sau nghiêng kỹ thuật. | ~~Well-Architected Framework~~ (6 pillars) |
| **"identify capability gaps across perspectives, align stakeholders"** | **CAF — Align phase** | Envision (cơ hội) → **Align (gap)** → Launch (pilot) → Scale. | ~~Launch phase~~ |
| **"data scattered across departments, inconsistent"** | **Phá data silos: data strategy + data ownership + data sharing framework** | AI cần dữ liệu truy cập được & đáng tin. | ~~Mua model tốt hơn~~ |
| **"no one owns data quality"** | **Data ownership / stewardship rõ ràng** | Có owner mới có trách nhiệm chất lượng. | ~~Giao hết cho IT~~ |
| **"departments refuse to share data for AI"** | **Data sharing framework + governance + executive sponsorship** | Vấn đề tổ chức, không phải kỹ thuật. | ~~Copy dữ liệu không xin phép~~ |
| **"AI initiative lacks momentum and funding"** | **Executive sponsorship + AI champions** | Lãnh đạo cấp cao bảo trợ; champions lan tỏa từ bên trong. | ~~Để team kỹ thuật tự thuyết phục~~ |
| **"employees fear AI will replace their jobs"** | **Truyền thông minh bạch** (timeline, kỳ vọng, ảnh hưởng vai trò) + **reskilling** | Im lặng nuôi tin đồn & kháng cự. | ~~Giữ bí mật kế hoạch~~ |
| **"risk aversion, fear of failure, resistance to change"** | **Can thiệp lãnh đạo: tạo môi trường an toàn để thử, ghi nhận bài học, làm gương** | Rào cản **văn hóa** cần giải pháp **con người**. | ~~Ép buộc bằng KPI phạt~~ |
| **"raise AI literacy quickly across the company"** | **Training programs + hackathons + POC programs + responsible AI training** | Học bằng làm, có cả RAI. | ~~Chỉ gửi tài liệu đọc~~ |
| **"redesign roles as AI automates manual tasks"** | **Chuyển người từ thao tác thủ công → giám sát & cộng tác với AI** | Giữ thế mạnh con người: **critical thinking, empathy, creativity**. | ~~Cắt giảm toàn bộ nhân sự~~ |
| **"tasks needing empathy, judgment, creativity"** | **Human-led, AI-assisted** | AI tăng cường con người, không thay thế ở các kỹ năng này. | ~~AI tự động hoàn toàn~~ |
| **"AI project team composition"** | **Cross-functional team** (business lead, technical experts, legal, compliance) + accountability | Thiếu business = sai bài toán; thiếu legal = rủi ro tuân thủ. | ~~Chỉ data scientists~~ |
| **"phased approach to AI transformation"** | **Envision → Experiment → Launch → Scale** (guide) / Envision → Align → Launch → Scale (CAF) | Lặp, tăng dần, chứng minh giá trị từng bước. | ~~Big-bang rollout~~ |
| **"build support for broader AI investment"** | **Short-term wins (quick wins) có số liệu → mở rộng dần** | Thành công nhỏ tạo niềm tin & ngân sách. | ~~Dự án lớn 3 năm mới có kết quả~~ |
| **"avoid duplicated efforts, share best practices, standardize"** | **AI Center of Excellence (CoE)** | CoE = chuẩn hóa, tái sử dụng, governance, enablement. | ~~Mỗi phòng ban tự làm riêng~~ |
| **"track long-term value after deployment"** | **Continuous feedback loop + success metrics** | Giá trị phải được đo liên tục, không chỉ lúc go-live. | ~~Đánh giá 1 lần~~ |
| **"move successful pilot to production-grade"** | **Bổ sung governance, monitoring, SLA, support, bảo mật, quy trình vận hành** | Pilot ≠ production; khác nhau ở độ tin cậy & kiểm soát. | ~~Dùng nguyên bản pilot cho toàn công ty~~ |
| **"scaling AI across regions/business units"** | **Đánh giá business continuity, hiệu năng, chi phí, tuân thủ địa phương, sẵn sàng của người dùng** | Scale có nhiều yếu tố ngoài kỹ thuật. | ~~Chỉ tăng compute~~ |

---

## 🚨 Top Bẫy AIB-C01

1. **Baseline sau triển khai** → sai. Baseline phải đo **TRƯỚC** khi triển khai.
2. **Fine-tuning cho kiến thức thay đổi thường xuyên** → sai. Dùng **RAG**.
3. **Cấm toàn bộ AI** để chống shadow AI → sai. **Phân loại approved/blocked/under evaluation** + công cụ được duyệt + đào tạo.
4. **AI cho mọi bài toán** → sai. Có lúc **rule-based** hoặc **không cần AI** mới đúng.
5. **Governance do IT/data team** → sai. Phải **liên chức năng**, có **accountability**.
6. **Kiểm tra bias 1 lần** → sai. **Giám sát bias drift liên tục**, bias vào ở nhiều giai đoạn.
7. **Big-bang rollout** → sai. **Short-term wins → scale**, có **CoE** và feedback loop.
8. **Pricing Calculator ↔ Cost Explorer**: ước tính trước ↔ phân tích chi phí đã phát sinh.
9. **Explainability ↔ Transparency**: "vì sao model quyết định" ↔ "cho người dùng biết đang dùng AI & giới hạn".
10. **Veracity ↔ Robustness**: "đúng sự thật" ↔ "ổn định với input bất thường".
11. **Shared responsibility**: dùng Bedrock/Quick **không** chuyển trách nhiệm dữ liệu, truy cập, use case sang AWS.
12. **Đáp án cấu hình kỹ thuật chi tiết** (EC2, Lambda, IAM policy JSON, KMS key...) → thường là **nhiễu**, nằm ngoài phạm vi.
13. **Chỉ đo lợi ích hữu hình** → thiếu. KPI cần cả **vô hình** (CSAT, năng suất).
14. **Thay thế hoàn toàn con người** → hiếm khi đúng. Ưu tiên **human oversight & collaboration**.

---

🔗 Xem thêm: [00_MASTER_REFLEX.md](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [README.md (Exam Guide Map)](./README.md) · [Practice_Questions.md](./Practice_Questions.md) · [../README.md](../README.md)
