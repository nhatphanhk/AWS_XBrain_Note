# 🎓 AWS Certified AI Business Strategist (AIB-C01) — Exam Guide Map

> **Ngày kiểm tra nguồn:** 30/11/2026 · Nguồn chính thức: [AIB-C01 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html) · [Trang chứng chỉ](https://aws.amazon.com/certification/certified-ai-business-strategist/) · [Index exam guides](https://docs.aws.amazon.com/aws-certification/latest/examguides/aws-certification-exam-guides.html)
>
> AIB-C01 là chứng chỉ thuộc nhóm mới **Business Certifications** — dành cho người **định hướng chiến lược, quản trị và thúc đẩy áp dụng AI** cùng đội kỹ thuật, **không** tự xây dựng giải pháp. Đề thi **ưu tiên quyết định chiến lược hơn triển khai kỹ thuật** ("prioritizes strategic decision-making over technical implementation").

---

## 1. Thông Tin Kỳ Thi

| Hạng mục | Chi tiết | Nguồn |
|---|---|---|
| **Mã đề / Cấp độ** | AIB-C01 · **Business** (nhóm chứng chỉ riêng, không phải Foundational/Associate) | Index exam guides |
| **Đối tượng** | Product manager, program manager, sales, line-of-business manager, consultant, marketer, business analyst — người **đánh giá, ủng hộ (champion) hoặc mở rộng (scale)** sáng kiến AI | Exam guide |
| **Kinh nghiệm khuyến nghị** | ~**6 tháng** làm việc cùng/trong đội đang áp dụng AI; **không cần coding**, không cần kinh nghiệm triển khai AWS hands-on; không có điều kiện tiên quyết | Exam guide + trang chứng chỉ |
| **Thời gian (bản chuẩn)** | **130 phút** | Exam guide |
| **Bản beta (hiện tại)** | **85 câu · 170 phút · 50 USD** (giá chuẩn **100 USD**). Đạt trước **15/02/2027** được thêm badge **Early Adopter** | Trang chứng chỉ (30/11/2026) |
| **Số câu bản chuẩn (scored/unscored)** | ⚠️ **Exam guide không nêu**. Trang chứng chỉ chỉ ghi 85 câu (beta), không tách scored/unscored | — |
| **Dạng câu hỏi** | **Multiple choice** (1 đúng / 3 nhiễu) và **Multiple response** (≥ 2 đúng trong ≥ 5 lựa chọn, phải chọn đủ mới có điểm). **Không** có ordering/matching/case study trong guide | Exam guide |
| **Chấm điểm** | Thang **100–1.000**, đậu **700**. Mô hình **compensatory** (không cần đậu từng domain). Bỏ trống = sai, **không trừ điểm đoán** | Exam guide |
| **Ngôn ngữ** | English, Japanese | Trang chứng chỉ |
| **Hình thức thi** | Pearson VUE test center hoặc online proctored | Trang chứng chỉ |
| **Thời hạn chứng chỉ** | ⚠️ Trang chứng chỉ không nêu (thông lệ AWS là 3 năm — cần tự kiểm tra lại) | — |

> 💡 **Kiến thức AWS khuyến nghị (theo guide, chỉ ở mức chiến lược):** Amazon Bedrock (nền tảng GenAI, **pricing tiers**, **Guardrails**, **Knowledge Bases**), Amazon SageMaker AI (custom ML, khi nào managed vs custom), **Amazon Quick** (AI-powered business assistants); **AWS CAF**, **shared responsibility model cho AI**, **Well-Architected Responsible AI Lens**; cấu trúc giá AI (**consumption-based / instance-based / seat-based**), **Savings Plans**, **AWS Pricing Calculator**, **AWS Cost Explorer**, **AWS Marketplace** (build-buy-partner).

> 🆕 **(cập nhật 11/2026) Tên dịch vụ:** Amazon QuickSight → **Amazon Quick Suite** (10/2025) → **Amazon Quick** (2026, tên dùng trong exam guide) → **AWS Quick** (đổi tên 09/11/2026; BI component là **AWS Quick Sight**). Đề thi dùng tên trong guide — gặp "Amazon Quick", "Quick Suite" hay "AWS Quick" đều là **cùng một sản phẩm**.

### Ngoài phạm vi công việc (job tasks out of scope)
Không bị hỏi về: viết code/xây model, data/feature engineering, hyperparameter tuning, xây pipeline ML, phân tích toán/thống kê model, **triển khai** bảo mật/compliance, cấu hình/triển khai/quản trị dịch vụ AWS, chọn/tinh chỉnh thuật toán & kiến trúc, tiền xử lý/gán nhãn dữ liệu, vận hành kỹ thuật AI trong production (monitor hạ tầng, debug pipeline, troubleshoot model).

---

## 2. Domain & Trọng Số

| Domain | Tên | Trọng số | Số task |
|:-:|---|:-:|:-:|
| **1** | AI Fundamentals and Literacy | **24%** | 3 |
| **2** | AI Strategy and Business Value Creation | **28%** | 3 |
| **3** | AI Governance and Responsible AI Leadership | **24%** | 3 |
| **4** | Business Readiness, Leadership, and AI Transformation | **24%** | 4 |
| | **Tổng** | **100%** | **13 task / 58 skill** |

```mermaid
pie showData
    title AIB-C01 - Trong so domain (%)
    "D1 AI Fundamentals and Literacy" : 24
    "D2 AI Strategy and Business Value" : 28
    "D3 AI Governance and Responsible AI" : 24
    "D4 Readiness, Leadership, Transformation" : 24
```

> 📌 Domain 2 nặng nhất (28%) — **đo lường giá trị (KPI, baseline, ROI)** và **build-buy-partner** là trọng tâm. Ba domain còn lại bằng nhau → không được bỏ domain nào.

---

## 3. Task Statements Chi Tiết

### Domain 1 — AI Fundamentals and Literacy (24%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **1.1** Describe core AI concepts and define terminology | • Giải thích khái niệm nền trong bối cảnh kinh doanh: **algorithm, model, training, inference, prediction**<br>• Phân biệt **AI ⊃ ML ⊃ Deep Learning ⊃ GenAI**<br>• **Structured** (bảng, CRM, ERP) vs **unstructured** (văn bản, ảnh, audio, email) và vì sao loại dữ liệu quyết định loại giải pháp<br>• Vì sao **data quality** quyết định kết quả ("garbage in, garbage out")<br>• Huấn luyện model từ **dữ liệu lịch sử** (học pattern → dự đoán tương lai; dữ liệu cũ/lệch → dự đoán sai)<br>• Bộ từ vựng & khung toàn cầu: **ISO/IEC 23053** (framework cho AI system dùng ML), **ISO/IEC 42001** (AI management system — chứng nhận được), tham chiếu thêm ISO/IEC 22989 (thuật ngữ AI) | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) · [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) |
| **1.2** Identify and select appropriate AI solution types | • Khi nào dùng **rule-based automation** (logic cố định, cần tính tất định, audit được, ít dữ liệu) vs **AI** (pattern phức tạp, dữ liệu lớn, chấp nhận xác suất)<br>• **AI agents** khác chatbot/model đơn lẻ: **autonomy**, **tool use**, **agent-to-agent communication**, **orchestration strategies** (multi-agent, supervisor)<br>• AI cần **giám sát & cập nhật liên tục** để phát hiện **model drift** và suy giảm hiệu năng<br>• **Phân loại công cụ AI minh bạch** (approved / blocked / under evaluation) để giảm **shadow AI** | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) · [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) |
| **1.3** Apply GenAI concepts and techniques | • **Prompt engineering** cơ bản: vai trò (role), ngữ cảnh, chỉ dẫn rõ, ví dụ (**few-shot**), định dạng đầu ra, ràng buộc<br>• Nhận biết khi **token limit / context window** ảnh hưởng hiệu năng (tài liệu quá dài bị cắt, quên phần đầu hội thoại, chi phí/latency tăng theo token)<br>• **Model adaptation**: **RAG** (bổ sung kiến thức mới/riêng, có trích dẫn, cập nhật nhanh) vs **fine-tuning** (đổi phong cách/hành vi/thuật ngữ ngành) — chọn theo nhu cầu kinh doanh | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) · [GenAI_RAG_VectorStores_SageMaker_Data.md](../../AWS_Services/Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) |

### Domain 2 — AI Strategy and Business Value Creation (28%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **2.1** Develop AI strategies that align with business objectives | • Xác định **use case tác động cao** theo chức năng (customer operations, sales & marketing, R&D, software development) và **map năng lực AI → business outcome**<br>• **Build-buy-partner**: cân nhắc budget, timeline, năng lực nội bộ, đề xuất vendor, yêu cầu tuân thủ<br>• **Ưu tiên** sáng kiến theo business value, feasibility, **sustainability**, strategic alignment → quyết định **scale / pause / terminate**<br>• Nhận biết khi **AI không phải giải pháp phù hợp**<br>• Chuyển quy trình sang AI hoặc **giữa các nền tảng AI**: business continuity, chi phí, data readiness, ảnh hưởng hiệu năng | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) · [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) |
| **2.2** Measure and demonstrate AI business value | • Định nghĩa **KPI**: lợi ích **hữu hình** (giảm chi phí, tăng doanh thu) và **vô hình** (CSAT, năng suất nhân viên)<br>• Thiết lập **baseline metrics TRƯỚC khi triển khai** để đo đúng tác động<br>• Tính **ROI** bằng khung toàn diện (tiết kiệm thời gian, giảm chi phí, tăng doanh thu, tăng năng suất)<br>• **Leading indicators** dự báo thành công (tỷ lệ adoption, active users, tần suất dùng, phản hồi sớm)<br>• **Cost controls** cơ bản: lập kế hoạch chi phí (Pricing Calculator), theo dõi (Cost Explorer), tối ưu (chọn model nhỏ hơn, batch, Savings Plans) | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) · [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [Cost_Optimization_Database_Migration.md](../../AWS_Services/Cost_Optimization_Database_Migration.md) |
| **2.3** Position AI for competitive advantage | • Đánh giá **bối cảnh cạnh tranh**, xác định lợi thế khi áp dụng AI<br>• Cơ hội **chuyển đổi business model** bằng AI (sản phẩm mới, cá nhân hóa, dịch vụ dựa trên dữ liệu)<br>• AI tạo **lợi thế cạnh tranh bền vững** (dữ liệu độc quyền, flywheel, quy trình tích hợp sâu) và cải tiến vận hành<br>• Xác định **mức đầu tư AI** phù hợp theo **độ trưởng thành ngành** và **động lực cạnh tranh** | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) |

### Domain 3 — AI Governance and Responsible AI Leadership (24%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **3.1** Apply responsible AI principles to business decisions | • Áp dụng các **dimension** responsible AI (fairness, explainability, privacy, safety, transparency, robustness — AWS còn có controllability, veracity, security, governance) vào tình huống kinh doanh<br>• Xử lý **tradeoff** khi mục tiêu kinh doanh xung đột với nguyên tắc RAI (ví dụ: độ chính xác vs khả năng giải thích; tốc độ ra mắt vs kiểm thử bias)<br>• Tích hợp RAI **ngay từ khâu lập kế hoạch** → **governance by design**<br>• Khi nào cần **human oversight** & safeguard: **hallucination detection, guardrails, escalation criteria** (quyết định rủi ro cao, độ tin cậy thấp) | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) · [AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) |
| **3.2** Establish AI governance structures and ensure regulatory compliance | • Cấu trúc governance **liên chức năng** (business, tech, legal, compliance, risk, HR) với **accountability rõ ràng**<br>• Nhận diện & xử lý **rủi ro tuân thủ pháp lý** cho quy trình dùng AI (dữ liệu cá nhân, quyết định tự động, ngành có quy định)<br>• **Access controls** và **data security** phù hợp cho AI system (least privilege, mã hóa, phân loại dữ liệu — ở mức governance)<br>• Áp dụng **AI risk classification framework** (ví dụ phân tầng rủi ro kiểu EU AI Act: unacceptable / high / limited / minimal) để ưu tiên governance xuyên suốt vòng đời | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [IAM_Identity_and_Access_Management.md](../../AWS_Services/IAM_Identity_and_Access_Management.md) · [Data_Protection_Secrets_Certificates.md](../../AWS_Services/Security/Data_Protection_Secrets_Certificates.md) · [Multi_Account_Governance_ControlTower.md](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) |
| **3.3** Identify enterprise AI risks and direct mitigation strategies | • Cần **risk controls & monitoring** cho AI trong production<br>• **Bias** có thể xuất hiện ở **nhiều giai đoạn** (thu thập dữ liệu, gán nhãn, huấn luyện, triển khai, phản hồi) → giám sát **bias drift** liên tục<br>• Quản lý rủi ro **harmful content** và **intellectual property (IP)** (bản quyền dữ liệu huấn luyện, quyền sở hữu output, lộ bí mật kinh doanh)<br>• Rủi ro **reliability**: **hallucinations, data quality degradation, model drift** → RAG/grounding, guardrails, human review, giám sát | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) · [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) |

### Domain 4 — Business Readiness, Leadership, and AI Transformation (24%)

| Task | Kiến thức/kỹ năng trọng tâm | Tài liệu học |
|---|---|---|
| **4.1** Assess AI business readiness and maturity | • Đánh giá **readiness** theo các chiều: leadership alignment, data quality, cultural preparedness, technical infrastructure, governance frameworks<br>• Áp dụng **AI maturity model** (từ **experimentation** → **enterprise-scale deployment**)<br>• Xác định **capability gap** theo **people, process, technology, governance**<br>• Ưu tiên đầu tư & **lộ trình phát triển** theo mục tiêu chiến lược và mức trưởng thành hiện tại | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) · [AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) |
| **4.2** Establish data and infrastructure foundations for AI | • Đánh giá **data readiness**: chất lượng, khả năng truy cập, ảnh hưởng của **data silos**<br>• Tầm quan trọng của **data strategy, data ownership, data sharing framework**<br>• Đánh giá yêu cầu **hạ tầng/công nghệ nền** cho AI (cloud, nền tảng dữ liệu, bảo mật — ở mức chiến lược) | [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) · [Glue_LakeFormation_Athena_Iceberg.md](../../AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) · [OpenSearch_QuickSight_BI_Analytics.md](../../AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md) |
| **4.3** Lead enterprise-wide change and build AI-ready workforce capabilities | • **Executive sponsorship** & leadership alignment; xác định và trao quyền cho **AI champions**<br>• **Cross-functional team** (business, tech, legal, compliance) với accountability rõ<br>• **Truyền thông minh bạch** về lo ngại của nhân viên (timeline, kỳ vọng kết quả, ảnh hưởng vai trò)<br>• Nhận diện **rào cản văn hóa** (risk aversion, resistance to change, fear of failure) và can thiệp lãnh đạo<br>• Phát triển nhân lực: **POC programs, hackathons, training, responsible AI training**<br>• Chuyển vai trò con người từ **thao tác thủ công → giám sát & cộng tác với AI**; cân bằng thế mạnh con người (critical thinking, empathy, creativity) | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) |
| **4.4** Scale AI from pilots to enterprise-wide deployments | • Chuyển đổi **lặp theo giai đoạn** (guide nêu ví dụ: **envision, experiment, launch, scale**; AWS CAF dùng **Envision → Align → Launch → Scale**)<br>• Bắt đầu bằng **short-term wins** rồi mở rộng toàn doanh nghiệp<br>• Thành lập **AI Center of Excellence (CoE)** và cơ chế cộng tác liên chức năng<br>• **Feedback loop liên tục** và **success metrics** để theo dõi giá trị dài hạn<br>• Chuyển từ **experimental → production-grade** (governance + yêu cầu vận hành)<br>• Đánh giá nhiều yếu tố khi scale để đảm bảo **business continuity** và hiệu năng | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) · [AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) · [CloudWatch_CloudTrail_Observability.md](../../AWS_Services/CloudWatch_CloudTrail_Observability.md) |

### Kiến thức nền bổ sung (tự tổng hợp — không nằm nguyên văn trong guide)

| Khung / khái niệm | Điểm cần nhớ cho AIB-C01 |
|---|---|
| **AWS CAF (và CAF for AI)** | 6 perspectives: **Business, People, Governance** (nghiêng về business) + **Platform, Security, Operations** (nghiêng về kỹ thuật). CAF for AI bổ sung capability riêng cho AI, trong đó có **responsible use of AI**. 4 phase: **Envision → Align → Launch → Scale** (Align = xác định capability gap qua 6 perspective) |
| **AWS responsible AI dimensions** | Trang AWS Responsible AI: **fairness, explainability, privacy & security, safety, controllability, veracity & robustness, governance, transparency** (8). WA **Responsible AI Lens** (19/11/2025) tách thành 10 (privacy và security riêng; veracity và robustness riêng); lens có **8 focus areas** theo vòng đời AI |
| **Shared responsibility cho AI** | AWS: bảo mật hạ tầng & dịch vụ managed (ví dụ Bedrock không dùng prompt/output của khách để huấn luyện base model, không chia sẻ cho model provider). Khách hàng: dữ liệu, quyền truy cập, cấu hình guardrails, **chọn use case & dùng AI có trách nhiệm**, kiểm chứng output, tuân thủ pháp lý |
| **ISO/IEC** | **22989** thuật ngữ AI · **23053** framework AI system dùng ML · **23894** quản trị rủi ro AI · **42001** AI management system (AIMS) — chuẩn **chứng nhận** được |
| **NIST AI RMF** | 4 function: **Govern, Map, Measure, Manage** |
| **Pricing models** | **Consumption-based** (Bedrock on-demand theo token) · **Instance-based** (SageMaker AI theo instance-hour; Bedrock Provisioned Throughput theo model unit) · **Seat-based** (Amazon/AWS Quick theo user/tháng) |
| **Bedrock tiers (cập nhật 11/2026)** | On-Demand theo tier **Standard / Priority (đắt hơn, latency ưu tiên) / Flex (rẻ hơn, chấp nhận chậm)**, **Reserved** (capacity cam kết), **Batch inference** (rẻ hơn on-demand), **Provisioned Throughput**. Tài liệu cũ chỉ nói On-Demand / Batch / Provisioned Throughput |

---

## 4. Dịch Vụ In-Scope & Out-of-Scope

### In-scope (theo nhóm của guide — đều ở mức "basic application only")

| Nhóm | Dịch vụ / tính năng | Cần biết ở mức nào | Tài liệu |
|---|---|---|---|
| **AI and Machine Learning** | **Amazon Bedrock** | Nền tảng GenAI managed, nhiều foundation model qua 1 API; **Guardrails** (lọc nội dung, PII, denied topics, grounding); **Knowledge Bases** (RAG managed); **Agents/AgentCore**; các pricing tier | [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) |
| | **Amazon SageMaker AI** | Xây/huấn luyện/triển khai **custom ML**; chọn khi cần kiểm soát model, dữ liệu độc quyền, use case ML truyền thống (dự báo, phân loại) | [SageMaker_ML_Engineering_MLOps.md](../../AWS_Services/AI_ML/SageMaker_ML_Engineering_MLOps.md) · [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) |
| **Business Intelligence** | **Amazon Quick** (nay AWS Quick) | AI workspace cho người dùng doanh nghiệp: chat agent, research, flows/automation, dashboards (Quick Sight); **seat-based** | [OpenSearch_QuickSight_BI_Analytics.md](../../AWS_Services/Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md) |
| **Cloud Strategy and Governance** | **AWS CAF** | Lập kế hoạch & scale AI toàn tổ chức (6 perspectives, 4 phases) | [AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) · [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |
| | **AWS shared responsibility model** | Phân định trách nhiệm AWS vs khách hàng cho AI workload ở mức governance | [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |
| **Pricing and Cost Management** | **AI service pricing structures** | consumption / instance / seat-based | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) |
| | **AWS Cost Explorer** | Phân tích chi phí **đã phát sinh** + forecast | [Cost_Optimization_Database_Migration.md](../../AWS_Services/Cost_Optimization_Database_Migration.md) |
| | **AWS Pricing Calculator** | **Ước tính trước** chi phí cho business case | [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |
| | **AWS Marketplace** | Mua giải pháp/model bên thứ ba → hỗ trợ quyết định **buy/partner** | [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) |

> Guide còn nhắc **Savings Plans** (tối ưu chi phí) và **Well-Architected Responsible AI Lens** trong phần "Recommended AWS knowledge".

### Out-of-scope (theo guide)
- Infrastructure & compute (ví dụ **Amazon EC2, AWS Lambda**)
- Networking & content delivery (**Amazon VPC, Amazon CloudFront**)
- Databases & storage (**Amazon RDS, Amazon S3**)
- Containers (**Amazon ECS, Amazon EKS**)
- Developer tools & DevOps (**AWS CodePipeline, AWS CloudFormation**)
- Security implementation (**IAM policy writing, AWS KMS**)
- IoT, media và các dịch vụ chuyên biệt khác

> ⚠️ Guide nói rõ: **mọi dịch vụ ngoài danh sách in-scope đều out-of-scope**, và thí sinh **không cần biết cấu hình/triển khai/quản trị** bất kỳ dịch vụ nào. Nếu đáp án yêu cầu cấu hình kỹ thuật chi tiết → thường là **nhiễu**.

---

## 5. Điểm Khác Biệt So Với Chứng Chỉ Gần Nhất

AIB-C01 là **phiên bản đầu tiên** (đang beta tại 30/11/2026) — không có bản trước. So sánh với các chứng chỉ AI gần nhất:

| Tiêu chí | **AIF-C01** AI Practitioner | **AIB-C01** AI Business Strategist | **AIP-C01** GenAI Developer Pro |
|---|---|---|---|
| Cấp độ | Foundational | **Business** | Professional |
| Câu hỏi trọng tâm | "AI/ML/GenAI **là gì**, dịch vụ AWS nào làm gì?" | "**Nên làm gì** với AI để tạo giá trị, quản trị rủi ro, scale toàn doanh nghiệp?" | "**Xây dựng** giải pháp GenAI thế nào?" |
| Dịch vụ AWS | Nhiều AI service (Rekognition, Comprehend, Textract...) + Bedrock, SageMaker | **Rất ít**: Bedrock, SageMaker AI, Quick + công cụ chi phí, CAF | Bedrock, AgentCore, SageMaker, vector stores... chi tiết |
| Nội dung đặc thù | Metric ML, các loại học, prompt | **ROI/KPI/baseline, build-buy-partner, maturity model, change management, CoE, risk classification, shadow AI** | Kiến trúc, triển khai, tối ưu |
| Thời gian | 90 phút | 130 phút (chuẩn) / 170 phút (beta) | — |

> 💡 Ai đã có **AIF-C01** sẽ nắm sẵn ~60–70% Domain 1 và một phần Domain 3; phần mới chủ yếu là **Domain 2 và Domain 4** (tư duy quản trị/kinh doanh).

---

## 6. Lộ Trình Học (4 tuần, ~6–8 giờ/tuần)

| Tuần | Trọng tâm | Việc cần làm | Tài liệu |
|:-:|---|---|---|
| **1** | Domain 1 — AI literacy | AI vs ML vs GenAI, dữ liệu, training/inference, drift; rule-based vs AI; agent; prompt, token/context window; RAG vs fine-tuning; ISO 23053/42001 | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [GenAI_Bedrock_Agents_AgentCore.md](../../AWS_Services/GenAI_Bedrock_Agents_AgentCore.md) · [AI_Machine_Learning_Services.md](../../AWS_Services/AI_Machine_Learning_Services.md) |
| **2** | Domain 2 — Chiến lược & giá trị | Use case mapping, build-buy-partner, ma trận value × feasibility, KPI hữu hình/vô hình, **baseline**, ROI/TCO/payback, leading vs lagging indicator; pricing model, Pricing Calculator vs Cost Explorer, Marketplace | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) · [Cloud_Foundations_Billing_Support.md](../../AWS_Services/Cloud_Foundations_Billing_Support.md) · [Cost_Optimization_Database_Migration.md](../../AWS_Services/Cost_Optimization_Database_Migration.md) |
| **3** | Domain 3 — Governance & RAI | Các dimension RAI và tradeoff, governance by design, human-in-the-loop, Bedrock Guardrails, governance board liên chức năng, risk classification, shared responsibility, IP & harmful content, bias drift | [AI_ML_Fundamentals_Responsible_AI.md](../../AWS_Services/AI_ML_Fundamentals_Responsible_AI.md) · [AWS_Well_Architected_Framework.md](../../AWS_Services/AWS_Well_Architected_Framework.md) · [Multi_Account_Governance_ControlTower.md](../../AWS_Services/Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) |
| **4** | Domain 4 + ôn tập | Readiness/maturity, gap people-process-technology-governance, data silos & data ownership, CAF (6 perspectives, 4 phases), change management, AI champions, CoE, pilot → production; làm đề + ôn bẫy | [AI_Business_Strategy_Value.md](../../AWS_Services/AI_Business_Strategy_Value.md) · [Data_Engineering_Fundamentals.md](../../AWS_Services/Data_Engineering/Data_Engineering_Fundamentals.md) · [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md) · [Practice_Questions.md](./Practice_Questions.md) |

```mermaid
flowchart LR
    W1["Tuần 1: AI literacy (D1)"] --> W2["Tuần 2: Strategy & Value (D2)"]
    W2 --> W3["Tuần 3: Governance & RAI (D3)"]
    W3 --> W4["Tuần 4: Readiness & Scale (D4) + đề luyện"]
    W4 --> EXAM(("AIB-C01"))
```

---

## 7. Chiến Thuật Làm Bài & Bẫy Thường Gặp

**Chiến thuật**
1. **Đọc như một lãnh đạo, không như kỹ sư**: đáp án đúng thường là quyết định **chiến lược/quản trị/con người**, không phải cấu hình dịch vụ.
2. **Tìm "giai đoạn" của tổ chức** trong đề (mới thử nghiệm? đang pilot? sẵn sàng scale?) → chọn hành động **phù hợp mức trưởng thành**, không nhảy cóc.
3. Ưu tiên đáp án **đo lường được** (có baseline, KPI, success metrics) và **lặp nhỏ – thắng nhanh** (short-term wins).
4. Đáp án có **con người trong vòng lặp**, **liên chức năng**, **minh bạch**, **governance từ đầu** thường đúng hơn đáp án "tự động hóa toàn bộ ngay".
5. Câu multiple response: đếm số đáp án yêu cầu; loại phương án **cực đoan** ("cấm hoàn toàn AI", "thay thế toàn bộ nhân viên", "triển khai đồng loạt toàn công ty").
6. Không có điểm trừ — **không bỏ trống** câu nào. Đánh dấu câu dài để quay lại; 130 phút cho bản chuẩn là khá dư nếu không sa đà.

**Bẫy thường gặp**

| Bẫy | Cách nhận biết đúng |
|---|---|
| Đo ROI **sau** khi triển khai mà không có baseline | Phải **đặt baseline trước** khi triển khai |
| Chọn **AI cho mọi vấn đề** | Quy tắc cố định, cần tất định, ít dữ liệu → **rule-based automation** hoặc không cần AI |
| **Fine-tuning** để cập nhật kiến thức thay đổi hằng ngày | Dữ liệu thay đổi thường xuyên/cần trích dẫn → **RAG (Knowledge Bases)** |
| Xử lý shadow AI bằng **cấm toàn bộ** | **Phân loại minh bạch approved/blocked/under evaluation** + cung cấp công cụ được duyệt + đào tạo |
| Governance chỉ do **IT/Data team** | Governance **liên chức năng** (legal, compliance, business, risk) và **accountability rõ** |
| Kiểm tra bias **một lần** trước khi go-live | Bias xuất hiện **nhiều giai đoạn** → **giám sát bias drift liên tục** |
| Scale **ngay** toàn công ty sau 1 demo | Envision → experiment/pilot → launch → scale; **CoE** + **feedback loop** |
| Nhầm **Pricing Calculator** với **Cost Explorer** | Ước tính **trước** = Pricing Calculator; phân tích **đã chi** = Cost Explorer |
| Chỉ đo **lợi ích hữu hình** | KPI phải gồm cả **vô hình** (CSAT, năng suất, trải nghiệm nhân viên) |
| Coi **rủi ro hallucination** là lỗi có thể "tắt" | Giảm thiểu bằng **RAG/grounding + Guardrails + human review + escalation** |
| Nghĩ shared responsibility = AWS chịu hết | Khách hàng chịu trách nhiệm **dữ liệu, truy cập, use case, cấu hình guardrails, kiểm chứng output** |

---

## 8. Liên Kết

- ⚡ [KEYWORD_QUICK_SELECT.md](./KEYWORD_QUICK_SELECT.md) — Từ khóa → đáp án nhanh cho AIB-C01
- 📝 [Practice_Questions.md](./Practice_Questions.md) — Đề luyện tự soạn kèm giải thích
- 🗂️ [../README.md](../README.md) — Lộ trình toàn bộ chứng chỉ AWS
- 🧠 [../../AWS_Services/_KNOWLEDGE_MAP.md](../../AWS_Services/_KNOWLEDGE_MAP.md) — Bản đồ kiến thức dịch vụ
- 🔁 [../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [15_SERVICE_UPDATES_2024_2026.md](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md)
