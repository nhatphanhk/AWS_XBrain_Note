# Tài Liệu Học Tập Chuyên Sâu: Chiến Lược Kinh Doanh AI, Giá Trị Doanh Nghiệp, Quản Trị & Chuyển Đổi AI Trên AWS

> **Phạm vi**: Toàn bộ 4 domain / 13 task statements của kỳ thi **AWS Certified AI Business Strategist (AIB-C01)**: AI literacy cho lãnh đạo, chiến lược & giá trị kinh doanh (KPI, ROI, TCO, cost model GenAI), quyết định **build-buy-partner** (Amazon Quick / Amazon Bedrock / Amazon SageMaker AI / AWS Marketplace / Partner), **AWS CAF-AI**, Responsible AI & quản trị rủi ro, sẵn sàng dữ liệu, quản trị thay đổi, mở rộng từ pilot lên toàn doanh nghiệp.
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (giữ nguyên thuật ngữ tiếng Anh chuẩn AWS). Cập nhật **11/2026**.
> **Phục vụ**: **AIB-C01** (chính); bổ trợ phần business/responsible AI cho **AIF-C01**, **AIP-C01**.
> **Lưu ý phong cách đề**: AIB-C01 ưu tiên **ra quyết định chiến lược** thay vì cấu hình kỹ thuật — đáp án đúng thường là phương án *đo lường được, có quản trị, lặp dần, lấy business outcome làm gốc*, không phải phương án "dùng công nghệ mạnh nhất".

---

## 1. Tổng Quan Dịch Vụ (Service Overview)

### 1. Thông tin kỳ thi AIB-C01 (theo exam guide chính thức)

| Hạng mục | Chi tiết |
| :--- | :--- |
| **Nhóm chứng chỉ** | **Business Certifications** (nhóm mới, tách khỏi Foundational) — dành cho người *định hình chiến lược, quản trị và áp dụng công nghệ* nhưng **không tự xây giải pháp** |
| **Thí sinh mục tiêu** | Product/Program Manager, Sales, Line-of-Business Manager, Consultant, Marketer, Business Analyst. Khuyến nghị **≥ 6 tháng** làm việc cùng các nhóm đang áp dụng AI. **Không cần coding / hands-on AWS** |
| **Thời gian** | **130 phút** |
| **Dạng câu hỏi** | **Multiple choice** (1 đúng / 3 nhiễu) và **Multiple response** (≥ 2 đúng trong ≥ 5 lựa chọn, phải chọn đủ mới có điểm). Không trừ điểm đoán bừa |
| **Chấm điểm** | Thang **100–1.000**, đạt **700**. **Compensatory scoring** — không cần đạt từng domain, chỉ cần đạt tổng |
| **Số câu / lệ phí** | Bản chuẩn: exam guide **không công bố** số câu, lệ phí tham khảo \$100 USD. *(Giai đoạn Beta tới 15/02/2027: **85 câu / 170 phút**, lệ phí **\$50 USD**, chỉ thi **1 lần** trong kỳ beta, trả kết quả qua email trong **5 ngày làm việc** kèm **Early Adopter Digital Badge**)* |
| **Quy tắc phòng thi** | Thi online hoặc tại Pearson (cần **2 giấy tờ tùy thân**); tuyệt đối không ghi chú, không bút, không nói thành tiếng |

| Domain | Tỷ trọng | Task statements |
| :--- | :--- | :--- |
| **1. AI Fundamentals and Literacy** | **24%** | 1.1 Khái niệm & thuật ngữ AI · 1.2 Chọn loại giải pháp AI · 1.3 Áp dụng kỹ thuật GenAI |
| **2. AI Strategy and Business Value Creation** | **28%** *(nặng nhất)* | 2.1 Chiến lược AI gắn mục tiêu kinh doanh · 2.2 Đo lường & chứng minh giá trị · 2.3 Định vị AI tạo lợi thế cạnh tranh |
| **3. AI Governance and Responsible AI Leadership** | **24%** | 3.1 Áp dụng nguyên tắc Responsible AI · 3.2 Cấu trúc quản trị & tuân thủ · 3.3 Rủi ro AI doanh nghiệp & giảm thiểu |
| **4. Business Readiness, Leadership, and AI Transformation** | **24%** | 4.1 Đánh giá readiness & maturity · 4.2 Nền tảng dữ liệu & hạ tầng · 4.3 Dẫn dắt thay đổi & năng lực lực lượng lao động · 4.4 Mở rộng từ pilot lên enterprise |

### 2. Phạm vi dịch vụ AWS (In-scope vs Out-of-scope)

| Nhóm | **In-scope** (chỉ ở mức ứng dụng cơ bản / chiến lược) |
| :--- | :--- |
| AI & ML | **Amazon Bedrock** (nền tảng GenAI, pricing tiers, **Guardrails**, **Knowledge Bases**), **Amazon SageMaker AI** (khi nào dùng ML custom vs managed) |
| Business Intelligence | **Amazon Quick** (AI-powered business assistants — kế nhiệm Amazon Q Business, bao gồm khả năng BI của QuickSight) |
| Cloud Strategy & Governance | **AWS Cloud Adoption Framework (AWS CAF / CAF-AI)**, **AWS Shared Responsibility Model** (cho AI workloads) |
| Pricing & Cost | Cấu trúc giá AI (**consumption-based**, **instance-based**, **seat-based**), **AWS Cost Explorer**, **AWS Pricing Calculator**, **AWS Marketplace**, **Savings Plans** |
| Framework bổ trợ | **AWS Well-Architected Framework – Responsible AI Lens** |

* ❌ **Out-of-scope** (đề **không** hỏi cấu hình): EC2, Lambda, VPC, CloudFront, RDS, S3, ECS/EKS, CodePipeline, CloudFormation, viết IAM policy, KMS, IoT/media. Không hỏi: viết code model, feature engineering, hyperparameter tuning, dựng pipeline MLOps, thống kê toán học, gán nhãn dữ liệu, debug vận hành production.
* 👉 **Mẹo**: Nếu một phương án đòi "cấu hình VPC endpoint / viết policy JSON / chọn thuật toán XGBoost" → gần như chắc chắn là **distractor** trong AIB-C01.

### 3. Bài toán cốt lõi mà AI Business Strategist giải quyết
1. **Chọn đúng bài toán**: Trả lời 3 câu hỏi cho mọi sáng kiến — *AI có phải công cụ đúng không? Chi phí & lợi ích là gì? Quản trị & duy trì hoạt động ra sao?* Biết khi nào **KHÔNG** dùng AI (*Rules Before AI*).
2. **Chọn đúng con đường**: **Build / Buy / Partner** theo ngân sách, thời gian, năng lực, rủi ro tuân thủ.
3. **Chứng minh giá trị**: Baseline → KPI → Value Statement (tách yếu tố gây nhiễu) → ROI/TCO → leading indicators → quyết định **scale / pause / terminate**.
4. **Quản trị có trách nhiệm**: Responsible AI by design (chốt 3 quyết định rẻ-để-sửa ngay lúc lập kế hoạch), phân loại rủi ro, human oversight, tuân thủ quy trình ngành (EU AI Act, ISO/IEC 42001).
5. **Chuyển đổi tổ chức**: Readiness theo nguyên tắc **chiều yếu nhất quyết định tất cả**, dữ liệu, văn hóa, kỹ năng, **AI CoE**, mở rộng theo **Envision → Align → Launch → Scale**.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 2.1. Domain 1 — AI Literacy cho lãnh đạo (Task 1.1)

#### a) AI vs ML vs Deep Learning vs GenAI

| Khái niệm | Định nghĩa ngắn (góc nhìn business) | Ví dụ kinh doanh |
| :--- | :--- | :--- |
| **Artificial Intelligence (AI)** | Lĩnh vực rộng: hệ thống thực hiện tác vụ cần "trí tuệ" (nhận thức, suy luận, ra quyết định) | Chatbot, phát hiện gian lận, xe tự hành |
| **Machine Learning (ML)** | Tập con của AI: **học pattern từ dữ liệu lịch sử** thay vì lập trình luật cố định | Dự báo nhu cầu, chấm điểm tín dụng, churn prediction |
| **Deep Learning (DL)** | Tập con ML dùng **neural network nhiều lớp**, mạnh với dữ liệu phi cấu trúc | Nhận diện ảnh, speech-to-text |
| **Generative AI (GenAI)** | Tập con DL dùng **Foundation Models (FM) / LLM** để **tạo nội dung mới** (text, ảnh, code, audio) | Soạn email, tóm tắt hợp đồng, sinh code, trợ lý tri thức nội bộ |

**Thuật ngữ cốt lõi (Skill 1.1.1, 1.1.5):**

| Thuật ngữ | Ý nghĩa | Hệ quả kinh doanh |
| :--- | :--- | :--- |
| **Algorithm** | Phương pháp học (công thức/quy trình) | Business không chọn thuật toán — out-of-scope |
| **Model** | Kết quả của việc chạy algorithm trên dữ liệu training — "bộ não" đã học | Là **tài sản** cần quản trị vòng đời (version, owner, model card) |
| **Training** | Quá trình model học từ **dữ liệu lịch sử** (có nhãn → supervised; không nhãn → unsupervised; thưởng/phạt → reinforcement) | Tốn chi phí một lần/định kỳ; chất lượng phụ thuộc dữ liệu quá khứ |
| **Inference** | Dùng model đã train để đưa ra **prediction** trên dữ liệu mới | Chi phí **lặp lại theo lượng sử dụng** — thường chiếm phần lớn TCO GenAI |
| **Prediction / Output** | Kết quả có tính **xác suất**, không chắc chắn 100% | Phải thiết kế ngưỡng tin cậy và human review |
| **Training data bias** | Dữ liệu lịch sử phản ánh định kiến quá khứ → model tái tạo định kiến | Rủi ro pháp lý & uy tín (tuyển dụng, cho vay) |
| **Overfitting / Underfitting** | Học thuộc dữ liệu train / học quá ít | Model "đẹp trong pilot, tệ ngoài thực tế" |

#### b) Dữ liệu: loại & chất lượng (Skill 1.1.3, 1.1.4)

| Loại dữ liệu | Ví dụ | Phù hợp với |
| :--- | :--- | :--- |
| **Structured** | Bảng ERP/CRM, giao dịch, số liệu tài chính | ML truyền thống (dự báo, phân loại, tabular) |
| **Semi-structured** | JSON, log, XML, email có header | ML + GenAI (trích xuất) |
| **Unstructured** | Văn bản, PDF, ảnh, audio, video, ticket hỗ trợ | **GenAI / DL** (RAG, tóm tắt, computer vision, NLP) |

* **Shared vocabulary & Quy tắc đọc Output (không đọc động từ)**: Nói "chúng tôi dùng AI" không đủ để lập ngân sách hay quản trị — trợ lý GenAI tính phí theo token và có rủi ro hallucination, mô hình ML tính phí theo prediction và có rủi ro drift, còn script rule-based chỉ tốn công viết một lần và không drift. Khi phân loại bài toán trong đề, hãy nhìn vào **đầu ra (output)** chứ không nhìn động từ (ví dụ *"generate a ranked list"* là **ML** vì đầu ra là bảng xếp hạng/điểm số, không phải GenAI sinh nội dung mới).
* **History Sets the Ceiling**: Chuỗi tạo mô hình luôn đi theo thứ tự `Historical Data + Algorithm → Training → Model → Inference (trên dữ liệu mới) → Prediction`. Mô hình chỉ tổng quát hóa được từ mẫu có trong dữ liệu lịch sử; khi đánh giá, luôn đặt 2 câu hỏi: *Dữ liệu phủ giai đoạn thời gian nào?* và *Phủ phân khúc/danh mục nào?* Nếu phát sinh danh mục hoàn toàn mới ngoài dữ liệu lịch sử, đổi thuật toán hay chạy thêm inference đều vô ích — chỉ có **bổ sung dữ liệu mới vào tập lịch sử và train lại**.
* **~80%+ dữ liệu doanh nghiệp là unstructured** → GenAI mở khóa giá trị dữ liệu trước đây "chết" (nhưng khối lượng dữ liệu lớn không bao giờ bù được cho sai kiểu dữ liệu).
* **Các chiều chất lượng dữ liệu**: **Accuracy, Completeness** (thiếu trường), **Consistency** (một thực thể mang nhiều mã ID khác nhau), **Timeliness / Currency** (phản ánh quy trình hiện tại thay vì quy trình cũ), **Validity, Uniqueness, Relevance, Representativeness** (đại diện đủ các nhóm phục vụ).
* **"Garbage in, garbage out"**: Model không tự từ chối bản ghi lỗi mà âm thầm học và trả lời sai một cách tự tin. Cách sửa hợp lệ duy nhất là **sửa dữ liệu tại nguồn rồi train lại** (thêm dữ liệu cùng chất lượng kém hay đổi model xịn hơn đều không giải quyết được). CAF-AI: khi model "đứng" ở độ chính xác, **cải thiện dữ liệu thường dễ hơn tinh chỉnh model**.

#### c) Khung chuẩn & từ vựng toàn cầu (Skill 1.1.6)

| Chuẩn / Khung | Nội dung | Ghi nhớ thi |
| :--- | :--- | :--- |
| **ISO/IEC 22989** | **Khái niệm & thuật ngữ AI** (AI concepts and terminology) | "Từ vựng thống nhất" |
| **ISO/IEC 23053** | **Framework cho hệ thống AI dùng ML** — mô tả các thành phần, chức năng hệ AI/ML | Ngôn ngữ chung giữa business & kỹ thuật |
| **ISO/IEC 42001** | **AI Management System (AIMS)** — chuẩn quản lý **có thể chứng nhận (certifiable)**, tương tự ISO 27001 cho AI | AWS đạt chứng nhận ISO/IEC 42001 (11/2024) cho Amazon Bedrock, Amazon Q Business, Textract, Transcribe; audit giám sát 2025 & 2026 không có finding. **Khi thẩm định nhà cung cấp**: chỉ chứng nhận chuẩn AI độc lập mới có giá trị — chứng nhận bảo mật (`ISO 27001`, `SOC 2`) hay trang web tiếp thị "Responsible AI" không thay thế được |
| **ISO/IEC 23894** | Hướng dẫn **quản lý rủi ro AI** (dựa ISO 31000) | Risk management |
| **NIST AI RMF 1.0** | 4 function: **Govern, Map, Measure, Manage** | Khung rủi ro tự nguyện (Mỹ) |
| **EU AI Act** | Luật **dựa trên rủi ro**: Unacceptable / High / Limited / Minimal | Xem 2.6 |
| **OECD AI Principles** | Nguyên tắc AI đáng tin cậy liên chính phủ | Tham chiếu chính sách |

### 2.2. Domain 1 — Chọn loại giải pháp AI (Task 1.2)

#### a) Rule-based automation vs AI (Skill 1.2.1)

| Tiêu chí | **Rule-based / RPA / workflow** | **ML truyền thống** | **GenAI / Agent** |
| :--- | :--- | :--- | :--- |
| Logic | Xác định, rõ ràng, ít thay đổi | Pattern phức tạp trong dữ liệu có cấu trúc | Ngôn ngữ, nội dung, suy luận mở |
| Đầu ra | **Deterministic**, giải thích 100% | Xác suất, cần dữ liệu lịch sử có nhãn | Xác suất, có thể **hallucinate** |
| Chi phí | Thấp, dễ audit | Trung bình (data + training) | Theo token/seat, biến động |
| Khi nào chọn | Quy tắc pháp lý cứng, tính toán chính xác (thuế, lãi), ngưỡng phê duyệt cố định | Dự báo, scoring, phát hiện bất thường | Văn bản phi cấu trúc, hội thoại, sáng tạo nội dung, tác vụ đa bước |

> 🎯 **Quy tắc vàng (*Rules Before AI*)**: Nếu viết được logic đúng từ trước và quy tắc đó ổn định (đòi hỏi chính xác tuyệt đối, giải thích 100%) → dùng **rule-based** và ghi rõ ranh giới vào đề xuất dự án (ví dụ: *"Không dùng AI cho hoàn tiền dưới \$20"*). Khối lượng lớn, tự động hóa, tích hợp 5 hệ thống hay giải thích bằng ngôn ngữ tự nhiên **không** phải lý do để chọn AI.

* **Chẩn đoán sự cố chất lượng theo biểu hiện & thời gian (Skill 1.2.3 & 1.3.3)**:
  * **Sai giọng văn / cấu trúc / định dạng**: lỗi chỉ dẫn → sửa bằng **Prompt engineering** (mỗi lần chỉ đổi **1 biến**).
  * **Quên lượt hội thoại đầu / hỏng với input dài**: lỗi dung lượng **Context window** → dùng **compaction** (tóm tắt lịch sử) hoặc giảm số chunk RAG, *không phải nâng cấp gói cước* (pricing tier chỉ đổi chi phí, không đổi năng lực model).
  * **Sự kiện sai hoặc lỗi thời**: lỗi tri thức → sửa bằng **Grounding / RAG**.
  * **Đúng sự kiện nhưng sai hành vi/phong cách dai dẳng**: lỗi hành vi → **Fine-tuning**.
  * **Theo hình dạng suy giảm theo thời gian**: sụt đột ngột ở **1 request đơn lẻ** = **Hallucination**; sụt đột ngột và **giữ nguyên mức thấp** sau thay đổi upstream = **Data quality degradation** (sửa nguồn, tuyệt đối không retrain trên dữ liệu hỏng); suy giảm **từ từ theo thời gian** = **Model drift** (train lại trên dữ liệu mới).

#### b) AI Agents (Skill 1.2.2)

| Tiêu chí | Chatbot / trợ lý GenAI | **AI Agent** |
| :--- | :--- | :--- |
| Hành vi | Trả lời theo lượt hỏi | **Tự lập kế hoạch** đa bước để đạt mục tiêu |
| Công cụ | Chủ yếu sinh text | **Tool use**: gọi API, truy vấn hệ thống, thực thi hành động |
| Mức tự chủ | Thấp | **Autonomy** có giới hạn (cần guardrails, phê duyệt) |
| Phối hợp | Đơn lẻ | **Multi-agent orchestration** (supervisor/collaborator), **agent-to-agent (A2A) communication**, truy cập tool chuẩn qua **MCP (Model Context Protocol)** |
| Bộ nhớ | Ngữ cảnh phiên | **Memory** ngắn hạn + dài hạn |

* **Orchestration strategies**: *Single agent + tools*; *Supervisor/hierarchical* (agent điều phối giao việc cho agent chuyên trách); *Sequential/workflow* (pipeline cố định); *Peer-to-peer/A2A*.
* **AWS**: **Amazon Bedrock Agents**, **Amazon Bedrock AgentCore** (runtime, memory, identity, gateway, observability cho agent production), agents trong **Amazon Quick**, danh mục **AI Agents and Tools** trên **AWS Marketplace**. Chi tiết kỹ thuật → [GenAI_Bedrock_Agents_AgentCore.md](./GenAI_Bedrock_Agents_AgentCore.md).
* **Agentic AI Security Scoping Matrix** (AWS): 4 scope theo mức tự chủ — **No agency → Prescribed agency → Supervised agency → Full agency**. Agency càng cao → kiểm soát, giám sát, phê duyệt càng chặt.

#### c) Giám sát liên tục & Model drift (Skill 1.2.3)

| Hiện tượng | Ý nghĩa | Ví dụ |
| :--- | :--- | :--- |
| **Data drift** | Phân phối dữ liệu đầu vào thay đổi so với lúc train | Hành vi mua sắm đổi sau đại dịch |
| **Concept drift** | Quan hệ input → output thay đổi | Kiểu gian lận mới |
| **Bias drift** | Mức độ thiên lệch thay đổi theo thời gian trên nhóm đối tượng | Model duyệt vay lệch dần với vùng địa lý mới |
| **Model/FM version change** | Nhà cung cấp cập nhật/khai tử phiên bản FM | Prompt cũ cho kết quả khác; model **end-of-life** |

> AI **không phải dự án "làm một lần"**: cần ngân sách & owner cho monitoring, đánh giá lại, retrain/cập nhật prompt — tính vào **TCO**. AWS: **SageMaker Model Monitor**, **SageMaker Clarify** (bias drift), **Amazon Bedrock Evaluations**.

#### d) Shadow AI & phân loại công cụ AI (Skill 1.2.4)

* **Shadow AI** = nhân viên dùng công cụ AI **chưa được phê duyệt** (dán dữ liệu khách hàng/mã nguồn vào chatbot công cộng) → rò rỉ dữ liệu, vi phạm IP, tuân thủ.
* **Giải pháp đúng** (không phải cấm tuyệt đối): công bố **danh mục phân loại minh bạch** — **Approved** / **Blocked** / **Under evaluation** (+ điều kiện sử dụng, loại dữ liệu được phép) **và** cung cấp **lựa chọn thay thế được phê duyệt** (ví dụ Amazon Quick hoặc ứng dụng nội bộ trên Amazon Bedrock).
* 🪤 Cấm hoàn toàn mà không có thay thế → shadow AI tăng (nhân viên dùng thiết bị cá nhân).

### 2.3. Domain 1 — Áp dụng GenAI (Task 1.3)

#### a) Prompt engineering cơ bản (Skill 1.3.1)

| Kỹ thuật / Thành phần | Mô tả | Khi dùng |
| :--- | :--- | :--- |
| **Clear instruction + Context** | Nêu rõ nhiệm vụ, bối cảnh, đối tượng đọc | Luôn luôn |
| **Role / Persona** | "Bạn là chuyên viên pháp chế..." | Điều chỉnh giọng văn, chuyên môn |
| **Zero-shot** | Không ví dụ | Tác vụ phổ thông |
| **Few-shot** | Kèm vài ví dụ input → output mẫu | Cần định dạng/phong cách nhất quán |
| **Chain-of-Thought** | Yêu cầu suy luận từng bước | Bài toán logic, phân tích nhiều bước |
| **Output format & constraints** | JSON/bảng, độ dài, "chỉ trả lời dựa trên tài liệu" | Tích hợp hệ thống, giảm hallucination |
| **Prompt template** | Chuẩn hóa prompt dùng lại (Bedrock Prompt Management) | Mở rộng quy mô, quản trị chất lượng |
| **Inference parameters** | **Temperature** thấp → ổn định/thực tế; cao → sáng tạo. **Max tokens** giới hạn độ dài & chi phí | Kiểm soát chất lượng/chi phí |

* **Negative prompting / prompt injection**: người dùng có thể chèn lệnh độc hại → cần **Guardrails (prompt attack filter)**.

#### b) Token & Context window (Skill 1.3.2)

* **Token** = đơn vị văn bản model xử lý (tiếng Anh ≈ 0,75 từ/token; **tiếng Việt và nhiều ngôn ngữ khác tốn nhiều token hơn** cho cùng nội dung → chi phí cao hơn).
* **Context window** = tổng token **input + output** model xử lý trong một lượt (gồm system prompt, lịch sử hội thoại, tài liệu RAG).
* **Triệu chứng chạm giới hạn**: câu trả lời bị cắt cụt, "quên" đầu hội thoại dài, bỏ sót thông tin giữa tài liệu dài (*lost in the middle*), lỗi vượt giới hạn, độ trễ & chi phí tăng.
* **Giải pháp business-level**: tóm tắt/chia nhỏ tài liệu, **RAG** chỉ đưa đoạn liên quan, chọn model context lớn hơn (đắt hơn), quản lý lịch sử hội thoại, **prompt caching** cho phần ngữ cảnh lặp lại.

#### c) Phổ kỹ thuật thích ứng model (Skill 1.3.3)

| Kỹ thuật | Cơ chế | Chi phí / Thời gian | Khi nào dùng |
| :--- | :--- | :--- | :--- |
| **Prompt engineering** | Thiết kế chỉ dẫn, không đổi model | **Thấp nhất**, nhanh nhất | Luôn thử đầu tiên |
| **RAG (Retrieval Augmented Generation)** | Truy xuất tài liệu nội bộ liên quan và đưa vào prompt (Amazon Bedrock **Knowledge Bases**) | Thấp–trung bình | Cần **tri thức riêng, cập nhật thường xuyên, trích dẫn nguồn**; giảm hallucination; **không cần retrain** |
| **Fine-tuning** | Huấn luyện tiếp FM với **dữ liệu có nhãn** chuyên biệt | Trung bình–cao (dữ liệu + training + hosting) | Cần **phong cách/định dạng/hành vi** chuyên biệt, thuật ngữ ngành; tác vụ hẹp lặp lại |
| **Model distillation** | Model "thầy" lớn dạy model "trò" nhỏ | Trung bình; giảm chi phí inference | Cần chất lượng gần model lớn với chi phí/độ trễ thấp |
| **Continued pre-training** | Huấn luyện tiếp với **lượng lớn dữ liệu không nhãn** của domain | Cao | Domain rất chuyên biệt (y khoa, luật) |
| **Train from scratch** | Tự xây FM | **Rất cao** | Hiếm khi hợp lý về kinh tế |

> 🎯 **Thứ tự kinh tế**: Prompt engineering → RAG → Fine-tuning → Continued pre-training → Train from scratch. **Dữ liệu thay đổi thường xuyên → RAG, không phải fine-tuning.**

### 2.4. Domain 2 — Chiến lược AI gắn mục tiêu kinh doanh (Task 2.1)

#### a) Use case AI giá trị cao theo chức năng (Skill 2.1.1)

| Chức năng | Use case tiêu biểu | Business outcome | Loại AI / Dịch vụ AWS (mức chiến lược) |
| :--- | :--- | :--- | :--- |
| **Customer operations** | Trợ lý tổng đài, tóm tắt cuộc gọi, self-service | ↓ AHT, ↑ CSAT, ↑ first-contact resolution | GenAI (Bedrock), Amazon Connect + AI |
| **Sales & Marketing** | Cá nhân hóa nội dung, lead scoring, đề xuất sản phẩm | ↑ conversion, ↑ revenue/customer | Recommendation engine, GenAI tạo nội dung |
| **R&D** | Tổng hợp tài liệu nghiên cứu, khám phá thuốc, thiết kế sinh | ↓ time-to-market | GenAI + ML custom (SageMaker AI) |
| **Software development** | Trợ lý code, sinh test, hiện đại hóa mã cũ | ↑ developer productivity | Coding assistant (Kiro, Amazon Q Developer), Bedrock |
| **Back office / Finance / HR** | Trích xuất hóa đơn, xử lý hồ sơ, hỏi đáp chính sách | ↓ chi phí xử lý, ↓ lỗi | Document extraction (Textract/IDP), Amazon Quick |
| **Operations / Supply chain** | Dự báo nhu cầu, bảo trì dự đoán, phát hiện bất thường | ↓ tồn kho, ↓ downtime | ML truyền thống |
| **Knowledge workers** | Tìm kiếm tri thức doanh nghiệp, nghiên cứu, báo cáo | ↓ thời gian tìm thông tin | **Amazon Quick** (Research, Index, Spaces) |

* **Map capability → outcome**: luôn viết dưới dạng "*Dùng [năng lực AI] để [thay đổi quy trình] nhằm đạt [KPI có baseline + mục tiêu]*". Phương pháp AWS: **Working Backwards** (bắt đầu từ khách hàng/outcome).

#### b) Build – Buy – Partner (Skill 2.1.2)

| Lựa chọn | Trên AWS | Ưu điểm | Nhược điểm | Phù hợp khi |
| :--- | :--- | :--- | :--- | :--- |
| **Buy (SaaS / ứng dụng sẵn)** | **Amazon Quick**, ứng dụng AI trên **AWS Marketplace**, AI services chuyên dụng | Nhanh nhất, ít nhân lực, chi phí dự đoán được (**seat-based**) | Ít khác biệt cạnh tranh, phụ thuộc lộ trình vendor | Năng suất chung (tìm kiếm, tóm tắt, BI), không phải lợi thế lõi |
| **Build trên nền tảng managed** | **Amazon Bedrock** (FM qua API, Knowledge Bases, Agents, Guardrails, AgentCore) | Tùy biến cao, dùng dữ liệu riêng, không quản lý hạ tầng, **consumption-based** | Cần đội kỹ thuật, chi phí biến động theo token | Ứng dụng GenAI **khác biệt hóa** gắn quy trình/dữ liệu riêng |
| **Build custom ML** | **Amazon SageMaker AI** (train/fine-tune/host model riêng) | Kiểm soát tối đa, IP model thuộc về bạn | Đắt nhất, lâu nhất, cần data scientist & MLOps; **instance-based** | Bài toán ML độc quyền là lợi thế lõi, yêu cầu đặc thù không FM nào đáp ứng |
| **Partner** | **AWS Partners** (SI/consulting, ISV), **AWS Generative AI Innovation Center**, **AWS Professional Services**, **AWS Forward Deployed Engineering** | Bù thiếu hụt kỹ năng, tăng tốc, giảm rủi ro | Chi phí dịch vụ, cần chuyển giao tri thức | Thiếu năng lực nội bộ, cần tốc độ, use case phức tạp/regulated |

**Tiêu chí đánh giá** (theo exam guide): **budget, timelines, capabilities (năng lực nội bộ), vendor proposals, regulatory compliance** + mức khác biệt cạnh tranh, data sensitivity, lock-in & khả năng chuyển đổi, TCO dài hạn.

**Generative AI Security Scoping Matrix** (AWS) — gắn build/buy với trách nhiệm:

| Scope | Mô tả | Quan điểm | Trách nhiệm của bạn |
| :--- | :--- | :--- | :--- |
| **1. Consumer app** | Dùng dịch vụ GenAI công cộng | **Buyer** | Chính sách sử dụng, dữ liệu được phép nhập |
| **2. Enterprise app** | SaaS/ứng dụng doanh nghiệp có tính năng GenAI (ví dụ Amazon Quick) | **Buyer** | Điều khoản hợp đồng, quyền truy cập, dữ liệu |
| **3. Pre-trained models** | Xây app trên FM có sẵn (Amazon Bedrock) | **Builder** | App, prompt, RAG data, guardrails |
| **4. Fine-tuned models** | Tinh chỉnh FM bằng dữ liệu riêng | **Builder** | + dữ liệu fine-tune, model tùy biến |
| **5. Self-trained models** | Tự train model từ đầu (SageMaker AI) | **Builder** | Toàn bộ: dữ liệu, model, vòng đời |

#### c) Ưu tiên hóa danh mục AI (Skill 2.1.3)

| Ma trận Value × Feasibility | Feasibility **cao** | Feasibility **thấp** |
| :--- | :--- | :--- |
| **Value cao** | ✅ **Quick wins / Ưu tiên ngay** (pilot đầu tiên) | 🎯 **Strategic bets** — đầu tư nền tảng (dữ liệu, kỹ năng) trước |
| **Value thấp** | 🔄 **Low-hanging / tự động hóa nhỏ** — dùng giải pháp mua sẵn | ❌ **Tránh / loại bỏ** |

* **Tiêu chí chấm điểm**: Business value (doanh thu, chi phí, rủi ro, trải nghiệm) · **Feasibility** (dữ liệu sẵn có, kỹ năng, công nghệ, độ phức tạp tích hợp) · **Sustainability** (chi phí vận hành dài hạn, khả năng duy trì, năng lượng) · **Strategic alignment** · **Risk level** (Responsible AI, pháp lý).
* **Quyết định danh mục định kỳ (stage-gate)**:
  * **Scale** — đạt KPI, leading indicators tốt, có owner & ngân sách vận hành.
  * **Pause** — giá trị tiềm năng còn nhưng thiếu điều kiện (dữ liệu, quy định chưa rõ, chi phí cao bất thường).
  * **Terminate** — không đạt tiêu chí sau thời gian định trước, giá trị không còn phù hợp chiến lược, hoặc rủi ro không chấp nhận được. *Kết thúc sớm dự án kém = quản trị tốt, không phải thất bại* (tránh **sunk cost fallacy**).

#### d) Khi nào AI **KHÔNG** phù hợp (Skill 2.1.4)

* Có **giải pháp rule-based/quy trình đơn giản** đáp ứng được.
* **Không có/không đủ dữ liệu** chất lượng và không thể thu thập.
* Yêu cầu **độ chính xác/giải thích 100%** mà sai số xác suất không chấp nhận được (tính thuế, quyết định pháp lý cuối cùng không có người duyệt).
* **Chi phí > giá trị** (tần suất thấp, khối lượng nhỏ).
* Vấn đề gốc là **quy trình/con người/chính sách** chứ không phải công nghệ.
* Rủi ro đạo đức/pháp lý không thể giảm thiểu (thuộc nhóm **prohibited** theo EU AI Act).

#### e) Chuyển đổi quy trình sang AI hoặc giữa các nền tảng AI (Skill 2.1.5)

| Yếu tố | Câu hỏi cần trả lời |
| :--- | :--- |
| **Business continuity** | Có chạy song song (parallel run), fallback thủ công/rule-based, rollback? Kế hoạch khi FM bị khai tử phiên bản? |
| **Cost implications** | Chi phí chuyển đổi (re-prompting, re-evaluation, đào tạo), thay đổi mô hình giá (seat ↔ token ↔ instance), hợp đồng cũ |
| **Data readiness** | Dữ liệu đã sạch, truy cập được, đúng quyền? Di chuyển index/knowledge base? |
| **Performance impact** | Chất lượng, độ trễ, độ chính xác so với baseline — cần **đánh giá A/B trên bộ test chuẩn** trước khi cắt chuyển |
| **Người dùng & quy trình** | Đào tạo lại, thay đổi SOP, truyền thông |
| **Compliance** | Data residency, hợp đồng xử lý dữ liệu, chứng nhận của nền tảng mới |

> Ví dụ thực tế (cập nhật 11/2026): **Amazon Q Business không còn nhận khách hàng mới**; AWS định vị **Amazon Quick** là bước tiến hóa kế tiếp — khách hàng hiện hữu có thể tiếp tục dùng hoặc dùng **Q index** hiện có với Quick. Đây là dạng "chuyển đổi giữa nền tảng AI" cần đánh giá theo bảng trên. Tài liệu học cũ có thể vẫn nhắc **Amazon Q Business (Lite/Pro)**.

### 2.5. Domain 2 — Đo lường & chứng minh giá trị (Task 2.2)

#### a) KPI hữu hình & vô hình (Skill 2.2.1)

| Loại | KPI ví dụ |
| :--- | :--- |
| **Tangible – Cost** | Chi phí/giao dịch, FTE-giờ tiết kiệm, chi phí outsourcing giảm, lỗi/rework giảm |
| **Tangible – Revenue** | Conversion rate, AOV, upsell/cross-sell, doanh thu sản phẩm mới, churn giảm |
| **Tangible – Speed** | Cycle time, time-to-market, AHT, thời gian xử lý hồ sơ |
| **Tangible – Risk** | Tổn thất gian lận giảm, sự cố tuân thủ giảm |
| **Intangible** | **CSAT / NPS**, **employee productivity & satisfaction (eNPS)**, chất lượng quyết định, thương hiệu đổi mới, khả năng thu hút nhân tài |
| **Adoption / Usage** | % người dùng hoạt động hằng tuần, số tác vụ hoàn thành bằng AI, tỷ lệ chấp nhận gợi ý (acceptance rate) |
| **Quality / Trust** | Độ chính xác, tỷ lệ hallucination, tỷ lệ escalation sang người, tỷ lệ phản hồi tiêu cực |

#### b) Baseline (Skill 2.2.2)
* **Đo trước khi triển khai** (AHT hiện tại, chi phí/hồ sơ, tỷ lệ lỗi…), cùng định nghĩa & phương pháp đo sẽ dùng sau triển khai.
* Dùng **nhóm đối chứng (control group) / A/B test** để tách tác động của AI khỏi yếu tố khác (mùa vụ, chiến dịch marketing).
* 🪤 Không có baseline → **không thể chứng minh ROI** → dự án dễ bị cắt ngân sách dù hiệu quả.

#### c) ROI & TCO (Skill 2.2.3)

$$ROI = \frac{\text{Tổng lợi ích} - \text{Tổng chi phí (TCO)}}{\text{Tổng chi phí (TCO)}} \times 100\%$$

* **Payback period** = Chi phí đầu tư ban đầu / Lợi ích ròng mỗi kỳ. Bổ sung **NPV/IRR** cho dự án nhiều năm.
* **Khung lợi ích toàn diện**: **time savings** (giờ × chi phí/giờ × tỷ lệ thời gian tái phân bổ vào việc giá trị cao) · **cost reduction** · **revenue growth** · **productivity gains** · **risk avoidance**.
* **TCO của AI** gồm: chi phí model/inference (token, seat, instance) · dữ liệu (chuẩn bị, lưu trữ, tích hợp) · nhân sự (build + vận hành + governance) · tích hợp hệ thống · **monitoring, evaluation, guardrails** · đào tạo & change management · bảo mật/tuân thủ/audit · chi phí chuyển đổi & retraining.
* 🪤 **Bẫy ROI**: chỉ tính chi phí license/token, bỏ qua chi phí change management & vận hành; hoặc tính 100% thời gian tiết kiệm thành tiền dù nhân viên không được tái phân bổ.

#### d) Leading vs Lagging indicators (Skill 2.2.4)

| Leading (dự báo thành công — đo sớm) | Lagging (kết quả — đo sau) |
| :--- | :--- |
| Tỷ lệ adoption & active users, tần suất sử dụng | ROI, doanh thu tăng, chi phí giảm |
| Acceptance rate gợi ý AI, user feedback (thumbs up/down) | CSAT/NPS dài hạn |
| Chất lượng output trên bộ đánh giá, tỷ lệ escalation giảm | Thị phần, lợi thế cạnh tranh |
| Executive sponsorship rõ ràng, dữ liệu sẵn sàng, có KPI & owner | Tỷ lệ churn |
| Tốc độ đi từ POC → production | |

#### e) Kiểm soát chi phí cơ bản (Skill 2.2.5) — chi tiết ở **Mục 6**.

### 2.6. Domain 2 — Lợi thế cạnh tranh (Task 2.3)

* **Đánh giá bối cảnh cạnh tranh** (Skill 2.3.1): đối thủ đang dùng AI ở đâu, kỳ vọng khách hàng thay đổi, rào cản gia nhập giảm, nguy cơ bị *disrupt*.
* **Chuyển đổi mô hình kinh doanh** (Skill 2.3.2): từ bán sản phẩm → **dịch vụ thông minh/subscription**; **siêu cá nhân hóa**; sản phẩm dữ liệu; tự động hóa cho phép mô hình giá mới (outcome-based pricing); trải nghiệm **agentic** (khách hàng giao việc cho agent).
* **Lợi thế bền vững** (Skill 2.3.3) — đến từ thứ đối thủ khó sao chép:
  * **Dữ liệu độc quyền + AI flywheel** (CAF-AI): dữ liệu chất lượng → model tốt → outcome tốt → nhiều khách hàng/tương tác hơn → nhiều dữ liệu hơn.
  * **Tích hợp sâu vào quy trình**, năng lực tổ chức (kỹ năng, văn hóa thử nghiệm), niềm tin thương hiệu (Responsible AI).
  * 🪤 **Bản thân FM không phải lợi thế bền vững** — đối thủ cũng gọi được cùng FM qua API.
* **Mức đầu tư phù hợp** (Skill 2.3.4):

| Bối cảnh ngành | Chiến lược đầu tư |
| :--- | :--- |
| Ngành **sơ khai** về AI, đối thủ chưa hành động | Thử nghiệm có kiểm soát, đầu tư nền tảng dữ liệu, có thể giành **first-mover advantage** ở use case lõi |
| Ngành **đang chuyển động nhanh**, đối thủ đã triển khai | **Fast follower**: mua/partner để bắt kịp nhanh, tập trung khác biệt ở dữ liệu & trải nghiệm |
| Ngành **trưởng thành**, AI là chuẩn chung (table stakes) | Đầu tư để **không bị tụt lại** + tối ưu chi phí; khác biệt ở quy mô & hiệu quả vận hành |
| Ngành **regulated cao** | Đầu tư mạnh vào governance trước; tốc độ vừa phải |

* **Danh mục đầu tư cân bằng** (gợi ý phổ biến): phần lớn cho **core** (tối ưu quy trình hiện tại), một phần cho **adjacent** (mở rộng), phần nhỏ cho **transformational** (mô hình mới).

### 2.7. Domain 3 — Responsible AI trong quyết định kinh doanh (Task 3.1)

#### a) Các chiều Responsible AI của AWS (Skill 3.1.1)

| Chiều | Câu hỏi kinh doanh | Biện pháp / Công cụ AWS (mức chiến lược) |
| :--- | :--- | :--- |
| **Fairness** | Kết quả có công bằng giữa các nhóm khách hàng/nhân viên? | Đánh giá bias (**SageMaker Clarify**), dữ liệu đại diện |
| **Explainability** | Có giải thích được *vì sao* AI quyết định vậy? | Clarify (feature attribution), trích dẫn nguồn trong RAG |
| **Privacy & Security** | Dữ liệu được thu thập/sử dụng/bảo vệ đúng mục đích? | Lọc PII (**Bedrock Guardrails – sensitive information filters**), phân quyền |
| **Safety** | Có chặn nội dung độc hại & lạm dụng? | **Guardrails** (content filters, denied topics, prompt attack) |
| **Controllability** | Có cơ chế giám sát & điều hướng hành vi AI? | Human oversight, giới hạn hành động agent |
| **Veracity & Robustness** | Output đúng sự thật, ổn định với input bất thường? | RAG, **contextual grounding check**, **Automated Reasoning checks**, đánh giá model |
| **Governance** | Thực hành tốt có được nhúng vào chuỗi cung ứng AI (provider & deployer)? | Chính sách, **SageMaker Model Cards**, ML Governance |
| **Transparency** | Các bên liên quan có biết họ đang tương tác với AI & giới hạn của nó? | **AWS AI Service Cards**, công bố AI-generated, watermark |

* AWS liệt kê **8 chiều** trên trang Responsible AI (Privacy *and* Security gộp, Veracity *and* Robustness gộp); **Responsible AI Lens** tách thành **10 chiều** (Controllability, Privacy, Security, Safety, Veracity, Robustness, Fairness, Explainability, Transparency, Governance). Nội dung như nhau — chỉ khác cách nhóm.
* Chi tiết khái niệm RAI/AI cơ bản → [AI_ML_Fundamentals_Responsible_AI.md](./AI_ML_Fundamentals_Responsible_AI.md).

#### b) Well-Architected **Responsible AI Lens** (xuất bản 19/11/2025)

* **3 design principles**: **Support narrowly defined use cases** (làm ngược từ use case — use case hẹp → rủi ro hẹp) · **Responsible by design** (nhúng RAI từ thiết kế đến vận hành) · **Follow the science**.
* **8 focus areas** theo vòng đời: **Use case → Benefits and risks → Release criteria → Dataset planning → System planning → Evaluate and release → User guidance → Monitoring**.
* Điểm thi đáng nhớ: best practice đầu tiên là **"Clarify the business problem"** và **"Verify that AI is required to solve the problem"**; **release criteria** là phép thử nhị phân (chỉ số định lượng + ngưỡng); nếu không đạt release criteria → **thu hẹp use case**.
* Đối tượng: AI builders, AI technical leaders, Responsible AI specialists. Bổ trợ cho **Generative AI Lens** và **Machine Learning Lens** → [AWS_Well_Architected_Framework.md](./AWS_Well_Architected_Framework.md).

#### c) Đánh đổi (trade-offs) khi mục tiêu kinh doanh xung đột với RAI (Skill 3.1.2)

| Xung đột | Hướng xử lý được kỳ vọng |
| :--- | :--- |
| **Accuracy vs Explainability** (model phức tạp chính xác hơn nhưng khó giải thích) | Quyết định ảnh hưởng lớn tới cá nhân (tín dụng, tuyển dụng, y tế) → ưu tiên **explainability** + human review |
| **Personalization vs Privacy** | Data minimization, consent, ẩn danh hóa; không dùng dữ liệu nhạy cảm nếu không cần |
| **Speed-to-market vs Safety** | Ra mắt **phạm vi hẹp** (internal/beta), guardrails + release criteria; không bỏ qua đánh giá |
| **Automation (cắt giảm chi phí) vs Human oversight** | Tự động hóa tác vụ rủi ro thấp; giữ **human-in-the-loop** cho quyết định rủi ro cao |
| **Hiệu năng tổng thể vs Fairness nhóm thiểu số** | Đánh giá theo từng nhóm, chấp nhận đánh đổi nhỏ về accuracy để giảm bất công |

> 🎯 Đáp án đúng trong đề hiếm khi "hy sinh hoàn toàn" một bên — thường là **thu hẹp phạm vi, thêm kiểm soát, minh bạch hóa và có người chịu trách nhiệm**.

#### d) Governance by design & Human oversight (Skill 3.1.3, 3.1.4)

* **Thời điểm tích hợp RAI**: **ngay từ giai đoạn lập kế hoạch/định nghĩa use case** (Envision), không phải trước khi go-live hay sau sự cố. Retrofit sau = đắt & rủi ro.
* **Khi nào bắt buộc human oversight**: quyết định ảnh hưởng quyền lợi/pháp lý/sức khỏe/tài chính cá nhân · độ tin cậy model thấp · tình huống mới/ngoài phân phối · hành động **không thể đảo ngược** của agent (thanh toán, xóa dữ liệu) · yêu cầu pháp lý.

| Mô hình | Mô tả | Ví dụ |
| :--- | :--- | :--- |
| **Human-in-the-loop (HITL)** | Người **phê duyệt trước** khi hành động | Duyệt khoản vay, phê duyệt hành động agent giá trị lớn (**Amazon A2I** cho review ngưỡng tin cậy thấp) |
| **Human-on-the-loop (HOTL)** | AI tự hành động, người **giám sát & can thiệp** | Kiểm duyệt nội dung theo mẫu, dashboard cảnh báo |
| **Human-in-command** | Người quyết định khi nào/có dùng AI hay không | Chính sách cấp lãnh đạo |

* **Safeguards**: **hallucination detection** (contextual grounding, Automated Reasoning checks — xác minh dựa trên logic hình thức), **guardrails** (Amazon Bedrock Guardrails: content filters, denied topics, word filters, sensitive information filters/PII, prompt attack filter, contextual grounding, Automated Reasoning), **escalation criteria** (ngưỡng tin cậy, chủ đề nhạy cảm, khách hàng yêu cầu gặp người, cảm xúc tiêu cực, giao dịch vượt hạn mức), audit log, kill switch.

### 2.8. Domain 3 — Cấu trúc quản trị & tuân thủ (Task 3.2)

#### a) Cấu trúc quản trị AI (Skill 3.2.1)

| Cấp | Thành phần | Vai trò |
| :--- | :--- | :--- |
| **Chiến lược** | **AI Steering Committee / Executive Council** (CEO/COO, CFO, CIO/CTO, CDO, CRO, Legal) | Phê duyệt chiến lược, khẩu vị rủi ro, ngân sách, danh mục |
| **Chính sách & đạo đức** | **Responsible AI Council / Ethics Board** (Legal, Compliance, Privacy, Security, HR, business, đại diện bên ngoài nếu cần) | Chính sách RAI, phân loại rủi ro, xét duyệt use case rủi ro cao |
| **Thực thi** | **AI Center of Excellence (CoE)** | Chuẩn, nền tảng chung, best practice, đào tạo, đánh giá |
| **Vận hành** | **Use case owner** (business) + **model owner** (kỹ thuật) + data owner/steward | Chịu trách nhiệm KPI, chất lượng, sự cố |

* **Accountability rõ ràng**: mỗi hệ thống AI có **một business owner chịu trách nhiệm cuối cùng** (dùng **RACI**). 🪤 "Ủy ban chung chịu trách nhiệm" hoặc "đội data science tự quyết" đều là phương án sai.
* **Cross-functional representation** là bắt buộc — governance chỉ có IT là sai.
* CAF-AI **Governance perspective** thêm capability mới **Responsible use of AI** (cùng Cloud Financial Management, Data curation, Risk management).

#### b) Rủi ro tuân thủ pháp lý (Skill 3.2.2)

| Khung pháp lý | Điểm chính cho AI |
| :--- | :--- |
| **EU AI Act** | 4 mức: **Unacceptable** (cấm — social scoring, thao túng…; áp dụng từ 2/2/2025) · **High-risk** (tuyển dụng, tín dụng, giáo dục, hạ tầng trọng yếu… — quản lý rủi ro, chất lượng dữ liệu, log, human oversight, đánh giá sự phù hợp) · **Limited** (nghĩa vụ **minh bạch**: thông báo chatbot, gắn nhãn deepfake) · **Minimal**. **GPAI** (general-purpose AI models) có nghĩa vụ từ 2/8/2025 |
| **EU AI Act – Digital Omnibus** *(cập nhật 11/2026)* | Regulation (EU) 2026/1744, hiệu lực 27/7/2026: hạn chót nghĩa vụ **high-risk Annex III lùi sang 2/12/2027**, **Annex I** (nhúng trong sản phẩm được quản lý) sang **2/8/2028**. Tài liệu cũ ghi mốc **2/8/2026** — đề có thể vẫn dùng mốc cũ; cấu trúc risk-based không đổi |
| **GDPR / luật bảo vệ dữ liệu** (bao gồm Nghị định 13/2023 và Luật Bảo vệ dữ liệu cá nhân của Việt Nam) | Cơ sở pháp lý xử lý dữ liệu, quyền của chủ thể, hạn chế quyết định **hoàn toàn tự động** có tác động pháp lý |
| **Ngành** | HIPAA (y tế Mỹ), quy định ngân hàng về model risk, chống phân biệt đối xử trong tín dụng/tuyển dụng |
| **Data residency / sovereignty** | Dữ liệu phải ở trong khu vực địa lý — chú ý **cross-Region inference** của Bedrock có thể xử lý ở Region khác (chọn geography-based inference profile phù hợp) |

#### c) Kiểm soát truy cập & bảo mật dữ liệu (mức governance — Skill 3.2.3)

* **Least privilege** & phân quyền theo vai trò; AI chỉ truy xuất tài liệu **người dùng đó được phép xem** (permission-aware RAG — Amazon Quick tôn trọng ACL nguồn).
* **Phân loại dữ liệu** (public/internal/confidential/restricted) → quy định loại dữ liệu nào được đưa vào công cụ AI nào.
* **Mã hóa** at rest/in transit, audit logging, data retention.
* **Cam kết dữ liệu của Amazon Bedrock**: prompt & output **không dùng để train base model** và **không chia sẻ với model provider**; fine-tuning tạo **bản sao model riêng**.
* **AWS Shared Responsibility Model cho AI**: AWS chịu trách nhiệm **"security OF the cloud"** (hạ tầng, dịch vụ managed, bảo mật nền tảng FM hosting); khách hàng chịu **"security IN the cloud"** — dữ liệu, quyền truy cập, cấu hình guardrails, prompt, đánh giá output, **sử dụng có trách nhiệm**, tuân thủ của use case. Trách nhiệm khách hàng **tăng dần** từ Scope 1 → Scope 5 của Scoping Matrix.

#### d) Phân loại rủi ro AI (Skill 3.2.4)

| Tier nội bộ | Ví dụ | Mức governance |
| :--- | :--- | :--- |
| **Tier 1 – Thấp** | Tóm tắt tài liệu nội bộ, gợi ý viết email | Tự phục vụ, chính sách sử dụng chung |
| **Tier 2 – Trung bình** | Chatbot khách hàng FAQ, nội dung marketing | Đánh giá trước go-live, guardrails, giám sát |
| **Tier 3 – Cao** | Quyết định tín dụng, sàng lọc ứng viên, khuyến nghị y tế | Review Responsible AI Council, HITL bắt buộc, kiểm tra bias, audit định kỳ, tài liệu hóa đầy đủ |
| **Cấm** | Use case thuộc nhóm unacceptable | Không triển khai |

> Phân loại rủi ro giúp **tập trung nguồn lực governance** vào nơi quan trọng — 🪤 áp cùng một quy trình nặng nề cho mọi use case làm chậm đổi mới và đẩy nhân viên sang shadow AI.

### 2.9. Domain 3 — Rủi ro AI doanh nghiệp & giảm thiểu (Task 3.3)

| Rủi ro | Biểu hiện | Biện pháp giảm thiểu |
| :--- | :--- | :--- |
| **Hallucination** (Skill 3.3.4) | Câu trả lời sai nhưng tự tin | **RAG** + trích dẫn nguồn, **contextual grounding check**, **Automated Reasoning checks**, temperature thấp, human review cho output quan trọng |
| **Data quality degradation** | Nguồn dữ liệu cũ/lỗi, KB lỗi thời | Data ownership, quy trình cập nhật, kiểm tra chất lượng tự động |
| **Model drift / performance change** | Độ chính xác giảm dần | Monitoring, đánh giá định kỳ trên bộ test chuẩn, retrain/cập nhật prompt, quản lý phiên bản FM |
| **Bias** (Skill 3.3.2) | Xuất hiện ở **nhiều giai đoạn**: thu thập dữ liệu (không đại diện), gán nhãn (định kiến người gán), thiết kế model/feature (proxy variables), triển khai (dùng sai bối cảnh), **feedback loop** | Dữ liệu đại diện, đánh giá theo nhóm, **giám sát bias drift liên tục** (SageMaker Clarify + Model Monitor) |
| **Harmful content** (Skill 3.3.3) | Nội dung độc hại, thù ghét, nguy hiểm, deepfake | **Guardrails** (content filters, denied topics), kiểm duyệt, watermark (Amazon Nova Canvas gắn invisible watermark), chính sách sử dụng |
| **Intellectual Property** (Skill 3.3.3) | Dữ liệu train vi phạm bản quyền; output giống tác phẩm có bản quyền; rò rỉ IP của chính công ty vào công cụ công cộng; quyền sở hữu output | Chọn nhà cung cấp có **IP indemnity** (AWS cung cấp **uncapped IP indemnity** cho output của các dịch vụ GenAI Amazon đủ điều kiện như **Amazon Nova**), điều khoản hợp đồng, chặn shadow AI, rà soát pháp lý output thương mại |
| **Security** | **Prompt injection**, data exfiltration, jailbreak, agent bị lạm dụng quyền | Prompt attack filter, least privilege cho agent, giới hạn công cụ, audit |
| **Vendor / concentration risk** | Phụ thuộc một FM, giá/phiên bản thay đổi | Nền tảng **đa model** (Bedrock), lớp trừu tượng, đánh giá định kỳ |
| **Reputational** | Sự cố AI lan truyền mạng xã hội | Release criteria, ra mắt theo giai đoạn, kế hoạch truyền thông sự cố |

* **Risk controls & monitoring production** (Skill 3.3.1): dashboard KPI chất lượng, log prompt/response (tuân thủ privacy), cảnh báo bất thường, quy trình **incident response cho AI**, feedback người dùng, audit định kỳ.

### 2.10. Domain 4 — Readiness, Maturity & Nền tảng dữ liệu (Task 4.1, 4.2)

#### a) Các chiều AI readiness (Skill 4.1.1, 4.1.3)

| Chiều | Câu hỏi đánh giá | Dấu hiệu chưa sẵn sàng |
| :--- | :--- | :--- |
| **Leadership alignment** | Có executive sponsor, tầm nhìn & ngân sách? | Mỗi phòng ban làm AI riêng, không ai sở hữu |
| **Data quality & access** | Dữ liệu đủ, sạch, truy cập được, có owner? | **Data silos**, không catalog, quyền truy cập rối |
| **Cultural preparedness** | Văn hóa thử nghiệm, chấp nhận thất bại nhỏ? | Sợ mất việc, né rủi ro |
| **Technical infrastructure** | Nền tảng cloud, bảo mật, tích hợp, MLOps/LLMOps? | Hệ thống on-prem cũ không có API |
| **Governance frameworks** | Chính sách RAI, phân loại rủi ro, quy trình phê duyệt? | Không có chính sách → shadow AI |
| **Skills (people)** | AI literacy toàn công ty + chuyên gia? | Phụ thuộc hoàn toàn vào vendor |

* **Gap analysis 4 trụ**: **People** (kỹ năng, vai trò, văn hóa) · **Process** (quy trình chưa được thiết kế lại, không có stage-gate) · **Technology** (dữ liệu, nền tảng, tích hợp) · **Governance** (chính sách, trách nhiệm, rủi ro).

#### b) Mô hình AI maturity (Skill 4.1.2, 4.1.4)

| Giai đoạn (mô hình minh họa) | Đặc điểm | Ưu tiên đầu tư để tiến lên |
| :--- | :--- | :--- |
| **1. Awareness / Exploration** | Tìm hiểu, thử công cụ cá nhân, chưa có chiến lược | AI literacy, chính sách sử dụng, xác định use case |
| **2. Experimentation** | Nhiều POC rời rạc, ngân sách dự án | Tiêu chí ưu tiên, executive sponsor, nền tảng dữ liệu |
| **3. Operational / Production** | Một số use case chạy production, đo được giá trị | CoE, governance chuẩn hóa, nền tảng dùng chung, MLOps |
| **4. Scaling / Systemic** | AI nhúng vào nhiều quy trình, danh mục được quản lý | Tái sử dụng, FinOps AI, quản lý rủi ro hệ thống |
| **5. Transformational / AI-native** | AI định hình mô hình kinh doanh & sản phẩm | Đổi mới liên tục, hệ sinh thái partner |

* Exam guide dùng ví dụ "**experimentation → enterprise-scale deployment**". Nguyên tắc: **đầu tư phù hợp với mức maturity hiện tại** — không nhảy cóc (công ty ở giai đoạn 1 không nên xây model custom quy mô lớn); tạo **lộ trình tiến triển** (progression pathway) gắn mục tiêu chiến lược. CAF-AI dùng bộ **foundational capabilities** để đánh giá mức trưởng thành từng năng lực.

#### c) Nền tảng dữ liệu (Skill 4.2.1, 4.2.2)

* **Data readiness** = quality + **accessibility** + quyền sử dụng hợp pháp + metadata/catalog. **Data silos** → AI chỉ thấy một phần bức tranh, câu trả lời thiếu/mâu thuẫn, nhân bản chi phí tích hợp.
* **Data strategy**: dữ liệu nào là tài sản chiến lược, thu thập "với ML trong đầu" (CAF-AI), **data as a product**, **data mesh** (sở hữu phân tán theo domain + chuẩn chung), catalog dễ tìm.
* **Data ownership**: **Data owner** (chịu trách nhiệm & quyết định truy cập) vs **Data steward** (quản lý chất lượng, định nghĩa hằng ngày) vs **Data custodian** (vận hành kỹ thuật).
* **Data sharing frameworks**: thỏa thuận chia sẻ nội bộ/đối tác, phân loại & quyền, hợp đồng xử lý dữ liệu, chia sẻ có kiểm soát thay vì sao chép. Kỹ thuật chi tiết → [Data_Engineering_Fundamentals.md](./Data_Engineering/Data_Engineering_Fundamentals.md), RAG data → [GenAI_RAG_VectorStores_SageMaker_Data.md](./Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md).
* **Hạ tầng nền tảng** (Skill 4.2.3, mức đánh giá): cloud có khả năng mở rộng, truy cập FM/GPU theo nhu cầu, tích hợp API với hệ thống lõi, bảo mật & identity, observability, môi trường thử nghiệm an toàn (sandbox), nền tảng dùng chung (tránh mỗi đội tự dựng). CAF-AI **Platform perspective**: platform architecture, AI lifecycle management, data architecture, data engineering, CI/CD…

### 2.11. Domain 4 — Dẫn dắt thay đổi & Mở rộng (Task 4.3, 4.4)

#### a) Change management & workforce (Task 4.3)

| Skill | Hành động lãnh đạo đúng |
| :--- | :--- |
| **4.3.1 Executive sponsorship** | Sponsor cấp C có ngân sách & quyền quyết định; xác định và trao quyền **AI champions** ở từng đơn vị để duy trì động lực |
| **4.3.2 Cross-functional teams** | Business lead + technical experts + **legal + compliance** + security + HR + end users; mỗi sáng kiến có **accountability rõ** |
| **4.3.3 Truyền thông minh bạch** | Nói rõ **timeline**, **kỳ vọng kết quả** (kể cả giới hạn AI), **tác động tới vai trò** công việc, kế hoạch reskill; truyền thông sớm & hai chiều |
| **4.3.4 Rào cản văn hóa** | *Risk aversion* → sandbox an toàn + guardrails; *resistance to change* → đồng thiết kế với người dùng, champions; *fear of failure* → "fail fast, learn fast", ghi nhận bài học; *fear of job loss* → cam kết reskill/redeploy |
| **4.3.5 AI literacy toàn công ty** | **POC programs**, **hackathons**, **training programs** theo vai trò (AWS Skill Builder, PartyRock để thử GenAI không cần code), **responsible AI training** bắt buộc |
| **4.3.6 Human–AI collaboration** | Chuyển vai trò từ **thao tác thủ công → giám sát & cộng tác với AI**; giữ cho con người phần **critical thinking, empathy, creativity**, phán đoán đạo đức, quan hệ khách hàng |

* CAF-AI **People perspective**: capability mới **ML fluency** (ngôn ngữ chung về AI), Workforce transformation, Organizational alignment, Culture evolution.

#### b) Mở rộng từ pilot lên enterprise (Task 4.4)

* **Chu trình lặp CAF/CAF-AI**: **Envision** (xác định & ưu tiên cơ hội, gắn stakeholder và outcome đo được, xác định dữ liệu cần) → **Align** (foundational capabilities, phụ thuộc liên phòng ban, mối lo của stakeholder, change management) → **Launch** (pilot từ POC lên production, chứng minh giá trị gia tăng, học trước khi scale) → **Scale** (mở rộng cả kỹ thuật lẫn phạm vi tiếp cận để đạt giá trị bền vững). Exam guide diễn đạt ví dụ là **envision, experiment, launch, scale** — cùng tinh thần lặp, tăng dần.
* **Short-term wins → enterprise** (Skill 4.4.2): chọn pilot **tác động cao + khả thi**, chứng minh giá trị trong vài tuần–vài tháng, tái sử dụng thành phần (guardrails, KB, prompt template) cho use case tiếp theo; "đừng cố làm mọi thứ trong một chu kỳ".
* **AI CoE** (Skill 4.4.3):

| Mô hình CoE | Đặc điểm | Phù hợp |
| :--- | :--- | :--- |
| **Centralized** | Một đội trung tâm làm hầu hết | Giai đoạn đầu, ít chuyên gia |
| **Federated / Hub-and-spoke** | Hub đặt chuẩn, nền tảng, governance; spoke ở BU triển khai | **Mở rộng quy mô** — mô hình được khuyến nghị nhiều nhất |
| **Decentralized** | Mỗi BU tự làm | Tổ chức rất trưởng thành; rủi ro trùng lặp & thiếu chuẩn |

* **Feedback & success metrics** (Skill 4.4.4): vòng phản hồi người dùng, review danh mục định kỳ, dashboard KPI, đo **giá trị dài hạn** chứ không chỉ kết quả pilot.
* **Experimental → production-grade** (Skill 4.4.5): owner vận hành, SLA, monitoring, đánh giá chất lượng liên tục, bảo mật & tuân thủ, quản lý chi phí, tài liệu (model card), quy trình sự cố, quản lý phiên bản, kế hoạch hỗ trợ người dùng. 🪤 **"Pilot purgatory"** — nhiều POC không bao giờ lên production vì thiếu những yếu tố này.
* **Yếu tố cần cân nhắc khi scale** (Skill 4.4.6): chi phí tăng phi tuyến theo lượng dùng, quota/throughput, độ trễ, chất lượng ở dữ liệu đa dạng hơn, tác động tới quy trình & nhân sự, rủi ro tập trung, **business continuity** (fallback, đa model, kế hoạch khi FM khai tử phiên bản), tuân thủ ở thị trường mới.

### 2.12. Dịch vụ & chương trình AWS ở mức chiến lược

| Dịch vụ / Chương trình | Định vị business | Mô hình giá |
| :--- | :--- | :--- |
| **Amazon Quick** *(cập nhật 11/2026)* | Không gian làm việc AI cho nhân viên: chat với dữ liệu doanh nghiệp, **Research**, **Flows** (tự động hóa tác vụ), **Automate** (quy trình nhiều bước có human-in-the-loop, gói Enterprise), **Index**, **Spaces**, agents, dashboards/BI (năng lực QuickSight), connectors (Slack, Jira, Salesforce, Microsoft 365…) | **Seat-based** + phí hạ tầng + **agent hours** |
| **Amazon Bedrock** | Nền tảng GenAI managed: nhiều FM của nhiều nhà cung cấp qua một API, **Knowledge Bases** (RAG), **Agents/AgentCore**, **Guardrails**, Evaluations, model customization | **Consumption-based** (token) / Reserved (Provisioned Throughput) |
| **Amazon SageMaker AI** | Xây, train, fine-tune, deploy model ML custom; **JumpStart** model có sẵn; Clarify, Model Monitor, Model Cards | **Instance-based** (giờ instance) + **SageMaker Savings Plans** |
| **AWS Marketplace** | Mua model, ứng dụng AI, **AI agents & tools**, dịch vụ chuyên môn của partner; mua sắm qua hóa đơn AWS | Theo listing (SaaS, hợp đồng, usage) |
| **AWS Generative AI Innovation Center** | Đội chuyên gia AWS (strategist, scientist, engineer) giúp khách hàng xác định use case, xây POC/production. Đầu tư **\$100M (2023)** + **\$100M bổ sung (7/2025)** tập trung **agentic AI** | Chương trình/hợp tác |
| **AWS Forward Deployed Engineering (FDE)** | Kỹ sư AWS làm việc cùng đội khách hàng trong môi trường AWS của khách hàng theo **sprint 45 ngày**, giá cố định | Theo sprint |
| **AWS Professional Services / AWS Partners** | Tư vấn, triển khai, quản trị thay đổi; **Generative AI Partner Innovation Alliance** | Hợp đồng dịch vụ |
| **AWS Skill Builder / PartyRock** | Đào tạo AI literacy; PartyRock = sân chơi tạo app GenAI không cần code | Free/subscription |
| **AWS CAF-AI** | Khung áp dụng AI: 6 perspectives, foundational capabilities, chu trình Envision–Align–Launch–Scale | Miễn phí |
| **AWS Pricing Calculator / Cost Explorer** | Ước tính chi phí trước / phân tích chi phí thực tế sau | Miễn phí |

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn

#### 1. Ngân hàng muốn tăng năng suất nhân viên tìm kiếm chính sách nội bộ trong 1 quý, ít nhân lực kỹ thuật
* **Giải pháp**: **Buy** — **Amazon Quick** kết nối kho tài liệu, tôn trọng phân quyền nguồn; bắt đầu với 1 phòng ban, baseline "thời gian tìm thông tin/tuần".
* **Vì sao**: seat-based dễ dự toán, triển khai nhanh, không phải lợi thế cạnh tranh lõi → không đáng build.

#### 2. Hãng bảo hiểm muốn trợ lý bồi thường dùng quy trình & dữ liệu độc quyền, khác biệt với đối thủ
* **Giải pháp**: **Build trên Amazon Bedrock** (Knowledge Bases + Guardrails + Agents), có thể thêm **Partner** nếu thiếu kỹ năng; HITL cho quyết định chi trả.
* **Vì sao**: cần tích hợp sâu & khác biệt; FM qua API tránh chi phí train model; quyết định ảnh hưởng quyền lợi khách hàng → human oversight.

#### 3. Nhà bán lẻ có dữ liệu giao dịch 10 năm, cần dự báo nhu cầu đặc thù theo cửa hàng
* **Giải pháp**: **ML truyền thống trên Amazon SageMaker AI** (hoặc partner/giải pháp Marketplace), không phải GenAI.
* **Vì sao**: dữ liệu structured, bài toán dự báo số → ML chuyên biệt hiệu quả & rẻ hơn LLM.

#### 4. Tuyển dụng tự động sàng lọc CV
* **Giải pháp**: phân loại **High-risk**; Responsible AI Council review, kiểm tra bias theo nhóm, **HITL bắt buộc**, minh bạch với ứng viên, audit định kỳ, giám sát bias drift.

#### 5. Nhân viên dán dữ liệu khách hàng vào chatbot công cộng
* **Giải pháp**: chính sách phân loại công cụ **Approved / Blocked / Under evaluation** + cung cấp công cụ được phê duyệt + đào tạo responsible AI + phân loại dữ liệu.

#### 6. Chi phí GenAI tăng 4 lần sau khi mở rộng toàn công ty
* **Giải pháp**: phân tích bằng **Cost Explorer** (tag/inference profile theo ứng dụng), chọn model nhỏ hơn cho tác vụ đơn giản, **prompt caching**, **batch/Flex** cho tác vụ không cần real-time, **Provisioned Throughput** cho tải ổn định, giới hạn max tokens, hạn mức theo phòng ban.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai

| # | Tình huống | ❌ Phương án hấp dẫn nhưng sai | ✅ Phương án đúng |
| :--- | :--- | :--- | :--- |
| 1 | Tri thức nội bộ thay đổi hằng tuần | Fine-tune model mỗi tuần | **RAG** (Knowledge Bases) — cập nhật dữ liệu không cần retrain |
| 2 | Tính phí phạt theo hợp đồng có công thức cố định | Dùng LLM để tính | **Rule-based** — deterministic, audit được |
| 3 | Chứng minh giá trị pilot cho CFO | Đo sau khi triển khai rồi so với "cảm nhận" | **Baseline trước** + control group + KPI định nghĩa sẵn |
| 4 | Pilot không đạt KPI sau 2 chu kỳ, đã tốn nhiều tiền | Tiếp tục đầu tư vì "đã chi quá nhiều" | **Pause/Terminate** theo stage-gate — tránh sunk cost |
| 5 | Ai chịu trách nhiệm hệ thống AI | Đội data science / "cả công ty" | **Business owner cụ thể** + RACI, governance đa chức năng |
| 6 | Khi nào đưa Responsible AI vào | Trước go-live / sau sự cố | **Ngay từ lập kế hoạch** (by design) |
| 7 | Ngăn shadow AI | Chặn toàn bộ công cụ AI | Phân loại minh bạch + **thay thế được phê duyệt** + đào tạo |
| 8 | Nguồn lợi thế cạnh tranh bền vững | Dùng FM mạnh nhất | **Dữ liệu độc quyền + flywheel + tích hợp quy trình + năng lực tổ chức** |
| 9 | Công ty mới ở giai đoạn thử nghiệm muốn "AI toàn diện" | Xây nền tảng ML custom quy mô lớn ngay | Quick wins + nền tảng dữ liệu + literacy, tiến theo maturity |
| 10 | Nhân viên lo mất việc | Giữ bí mật kế hoạch đến khi triển khai | **Truyền thông minh bạch sớm**: timeline, tác động vai trò, reskill |
| 11 | Chatbot trả lời sai chính sách | Tăng temperature / đổi sang model lớn hơn ngay | Grounding bằng RAG + **contextual grounding check** + trích dẫn + escalation |
| 12 | Tính ROI | Chỉ chi phí token/license | **TCO đầy đủ** (dữ liệu, nhân sự, tích hợp, governance, change mgmt, vận hành) |
| 13 | Mô hình CoE để scale | Mỗi BU tự làm (decentralized) | **Federated / hub-and-spoke** |
| 14 | Agent thực hiện thanh toán tự động | Cho agent toàn quyền để tối đa tự động hóa | Giới hạn quyền, **phê duyệt người cho hành động không thể đảo ngược** |
| 15 | Dịch vụ cấu hình VPC/IAM trong đáp án | Chọn vì "an toàn hơn" | Thường là **out-of-scope distractor** — chọn phương án ở mức chính sách/quản trị |

### 📊 III. Ma Trận Quyết Định Nhanh

| Nếu đề nói... | Chọn |
| :--- | :--- |
| "Nhanh nhất, ít kỹ năng kỹ thuật, năng suất nhân viên chung" | **Amazon Quick** (Buy, seat-based) |
| "Ứng dụng GenAI tùy biến, dữ liệu riêng, không quản lý hạ tầng" | **Amazon Bedrock** |
| "Model ML độc quyền, kiểm soát hoàn toàn, có đội data science" | **Amazon SageMaker AI** |
| "Mua giải pháp/agent của bên thứ ba, mua sắm qua hóa đơn AWS" | **AWS Marketplace** |
| "Thiếu chuyên môn, cần chuyên gia AWS đồng hành xác định & xây use case GenAI" | **AWS Generative AI Innovation Center** / Professional Services / Partners |
| "Khung lập kế hoạch & mở rộng áp dụng AI toàn tổ chức" | **AWS CAF (CAF-AI)** |
| "Best practice quản trị RAI cho workload" | **Well-Architected Responsible AI Lens** |
| "Ước tính chi phí trước khi triển khai" | **AWS Pricing Calculator** |
| "Phân tích/theo dõi chi phí thực tế, xu hướng" | **AWS Cost Explorer** |
| "Tải inference ổn định, khối lượng lớn, cần throughput đảm bảo" | **Provisioned Throughput** (Bedrock) |
| "Xử lý hàng loạt không cần real-time" | **Batch inference** (≈ 50% rẻ hơn on-demand) |
| "Chi phí SageMaker ổn định dài hạn" | **SageMaker Savings Plans** (tới 64%) |
| "Giảm hallucination với tài liệu doanh nghiệp" | **RAG + Guardrails contextual grounding** |
| "Chặn nội dung độc hại/PII" | **Amazon Bedrock Guardrails** |
| "Phát hiện bias, giải thích model" | **SageMaker Clarify** |
| "Chuẩn quản lý AI có thể chứng nhận" | **ISO/IEC 42001** |
| "Từ vựng/thuật ngữ AI thống nhất" | **ISO/IEC 22989**; framework hệ ML → **ISO/IEC 23053** |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### 3.1. Vòng đời một sáng kiến AI từ ý tưởng đến quy mô doanh nghiệp

```mermaid
flowchart TD
    A["Business problem\n(Working Backwards từ outcome)"] --> B{"Cần AI không?\n(rule-based đủ? có dữ liệu?)"}
    B -->|Không| R["Rule-based / cải tiến quy trình"]
    B -->|Có| C["Chấm điểm Value x Feasibility\n+ phân loại rủi ro (Tier)"]
    C --> D{"Build / Buy / Partner?"}
    D -->|Buy| Q["Amazon Quick / Marketplace SaaS\n(seat-based)"]
    D -->|Build GenAI| BR["Amazon Bedrock\n(consumption-based)"]
    D -->|Build ML custom| SM["Amazon SageMaker AI\n(instance-based)"]
    D -->|Partner| P["GenAI Innovation Center /\nAWS Partners / ProServe"]
    Q --> E["Baseline KPI + release criteria\n+ Responsible AI review"]
    BR --> E
    SM --> E
    P --> E
    E --> F["Pilot giới hạn (Launch)\nleading indicators, feedback"]
    F --> G{"Stage-gate"}
    G -->|Đạt| H["Production-grade: owner, SLA,\nmonitoring, guardrails, FinOps"]
    G -->|Chưa đủ điều kiện| PA["Pause: bổ sung dữ liệu/kỹ năng"]
    G -->|Không đạt| T["Terminate + ghi nhận bài học"]
    H --> S["Scale qua AI CoE (hub-and-spoke)\ntái sử dụng thành phần"]
    S --> M["Giám sát liên tục: drift, bias,\nchi phí, KPI dài hạn"]
    M -->|Phản hồi| C
```

### 3.2. Chu trình chuyển đổi CAF-AI (lặp nhiều vòng)

```mermaid
flowchart LR
    EN["Envision\nƯu tiên cơ hội, stakeholder,\noutcome đo được, dữ liệu cần"] --> AL["Align\nFoundational capabilities,\nphụ thuộc, change management"]
    AL --> LA["Launch\nPilot POC đến production,\nchứng minh giá trị gia tăng"]
    LA --> SC["Scale\nMở rộng kỹ thuật và phạm vi,\ngiá trị bền vững"]
    SC -->|"Vòng lặp kế tiếp"| EN
```

**6 perspectives của CAF-AI** (stakeholder điển hình) và capability nổi bật cho AI:

| Perspective | Stakeholder | Foundational capabilities nổi bật cho AI |
| :--- | :--- | :--- |
| **Business** | CEO, CFO, COO, CIO, CTO | Strategy management, Product management, Business insights, Portfolio management, Innovation management, **New: Generative AI** |
| **People** | CHRO, CIO, COO, CTO | **New: ML fluency**, Workforce transformation, Organizational alignment, Culture evolution |
| **Governance** | Chief Transformation Officer, CIO, CTO, CFO, CDO, CRO | Cloud Financial Management, Data curation, Risk management, **Responsible use of AI** (mới) |
| **Platform** | CTO, technology leaders, MLOps engineers, data scientists | Platform architecture, Modern app development, AI lifecycle management, Data architecture, Platform engineering, Data engineering, Provisioning & orchestration, CI/CD |
| **Security** | CISO, CCO, internal audit | Vulnerability management, Security governance, Security assurance, Threat detection, Infrastructure protection, Data protection, Application security |
| **Operations** | Infrastructure & operations leaders | Incident & problem management, Performance & capacity |

* **4 yếu tố hành trình CAF-AI**: *Đích đến* (business outcomes, làm ngược lại) · **AI flywheel** (động cơ) · **Dữ liệu & data strategy** (nhiên liệu giữ flywheel quay) · **Foundational capabilities** (quyết định thành bại).

* **3 quyết định "rẻ-để-sửa" phải chốt ngay ở giai đoạn Planning (Governance by Design)**: (1) Nguồn dữ liệu nào được phép dùng, (2) Phạm vi quyết định tự chủ của AI, và (3) Cách giải thích kết quả. Hội đồng quản trị cần đủ 4 chức năng (**Business, Technical, Legal/Compliance, Risk**) và **1 accountable owner** — nếu không có owner chịu trách nhiệm, hội đồng chỉ họp bàn mà không ra quyết định.
* **Kiểm soát vận hành thực chất**: Mọi control trong production phải đủ 3 yếu tố: **Tín hiệu đo được (Measured signal) + Ngưỡng cảnh báo (Threshold) + Chủ sở hữu định danh (Named owner)**. Một dashboard không có owner hay một chính sách không có chỉ số đo không phải là control.
* **Rủi ro IP hai chiều**: Dữ liệu/prompt bí mật đưa vào model công cộng có nguy cơ rò rỉ hoặc bị dùng để train; ngược lại, đầu ra của model có thể không có quyền sở hữu độc quyền hoặc vô tình vi phạm bản quyền bên thứ ba — cần kiểm tra điều khoản nhà cung cấp, phân tầng duyệt theo rủi ro và rà soát pháp lý với sản phẩm xuất bản/thương mại hóa.
* **Đánh giá độ sẵn sàng theo chiều yếu nhất (*Weakest Dimension Rule*)**: Mức sẵn sàng tổng thể **không** tính bằng trung bình cộng hay đa số biểu quyết — **chiều yếu nhất quyết định trần sẵn sàng của cả tổ chức** và phải chỉ đích danh hạng mục còn thiếu (ví dụ thiếu mã định danh đơn hàng dùng chung giữa hai hệ thống, thiếu quy trình bàn giao vận hành).
* **Cloud-ready ≠ AI-ready**: Hạ tầng đã lên cloud chưa đồng nghĩa sẵn sàng cho AI — AI đòi hỏi thêm năng lực GPU compute, ML pipelines, theo dõi thử nghiệm (experiment tracking), tách biệt môi trường dev/prod và giám sát mô hình sau triển khai.
* **Product Manager không thay thế Legal**: Đội xây dựng (*Building Team*) phải có Business, Tech và **Legal/Compliance ngay từ Ngày 1** (PM chỉ điều phối, không thể ký thay thẩm định pháp lý).

### 3.3. Case Study Xuyên Suốt: CozyCo (Chuyển Đổi AI Từ Nghiệp Vụ Tới Quy Mô Doanh Nghiệp)

*(Tình huống thực chiến xuyên suốt 4 domain AIB-C01 giúp liên kết bài toán kinh doanh, ROI, quản trị rủi ro và mở rộng quy mô)*

| Giai đoạn / Dự án | Bối cảnh & Số liệu gốc | Quyết định kiến trúc & Quản trị | Kết quả & Bài học thi |
| :--- | :--- | :--- | :--- |
| **Domain 1–2: Phân loại Ticket & Trợ lý hỗ trợ** | Nhà bán lẻ nội thất **1.200 nhân viên**, **40.000 ticket/tháng** qua 3 đội; thời gian xử lý **3,1 ngày**, tỷ lệ chuyển nhầm đội (**bounce rate**) **14%**, chi phí hàng trả về **\$18M/năm**; có 6 năm dữ liệu đơn hàng & ticket từ 2019 | • Hoàn tiền **< \$20**: giữ **Rule-based** (*Rules Before AI*).<br>• **Support Assistant**: **Buy** + RAG tài liệu chính sách.<br>• **Ticket Routing**: **ML phân loại** (đầu ra là nhãn đội), **Buy** mô hình managed để đi nhanh; chạy **song song bàn phân loại thủ công 2 tháng** kèm kill switch (\$60K tích hợp).<br>• **Demand Forecast**: **Build** trên 6 năm dữ liệu bán hàng độc quyền.<br>• **Damage Assessment**: **Partner** (nội bộ thiếu kỹ năng, tự xây mất 4 tháng). | • **Routing** đạt **85%** sau 6 tuần (lên **91%** đúng đội lúc vào, giảm thời gian xử lý **3,1 → 1,5 ngày**, bounce **14% → 2%**) → **Scale**. Chi phí **\$0,02/ticket** chuyển từ ngân sách thử nghiệm trung tâm về **cost center của đội Support** (two-stage funding).<br>• **Demand Forecast**: dữ liệu sản phẩm chưa hợp nhất → **Pause** (sửa xong vào Q2 mới đánh giá lại).<br>• **Website Chatbot**: chỉ **2%** khách dùng → **Terminate** (tránh bẫy sunk cost).<br>• **Value Statement & ROI năm 1**: Tách riêng doanh thu tăng thêm do AI (**\$780K**) + giờ agent tiết kiệm (**\$100K**) + tránh liên hệ lặp (**\$50K**, CSAT 3,9 → 4,2) = **\$930K** lợi ích vs **\$310K** TCO (xây dựng \$310K + vận hành \$130K/năm cho kịch bản 3 năm \$700K) → **200% ROI** (đã loại trừ nhiễu mùa vụ tháng 12 và quy mô ticket giữ ổn định). |
| **Domain 3: CozyCo PayLater (Trả góp 4 kỳ)** | **9.000 hồ sơ/tháng**; test đạt **94% accuracy**, tự duyệt **70%** và chuyển chuyên viên tín dụng **30%**, nhưng **không giải thích được** lý do từ chối | • **Xung đột Accuracy vs Explainability**: Luật tín dụng bắt buộc nêu lý do từ chối → bổ sung lớp giải thích khiến accuracy giảm **94% → 92%** và trễ **6 tuần**; **CFO** làm accountable owner.<br>• **Risk Tier**: Xếp nhóm **High risk** (tác động tiền bạc, pháp lý, khó đảo ngược).<br>• **Confidence-based routing**: Chỉ tự động khi **confidence ≥ 70%** và số tiền **< \$2.000**; dưới ngưỡng hoặc **> \$2.000** chuyển chuyên viên (quyết định người dùng để train lại).<br>• **Kiểm soát Bias drift**: Tỷ lệ duyệt cho khách cũ tăng dần từ **55% → 68% → 80%** ở năm 2; thiết lập ngưỡng cảnh báo chênh lệch nhóm **> 5 điểm %** báo **credit risk lead** + lấy mẫu duyệt ngẫu nhiên một phần nhỏ hồ sơ bị từ chối để quan sát khả năng trả nợ thật. | • **Governance by Design**: Xây xong 5 tháng mới trình hội đồng khiến phải sửa tốn kém để ghi log lý do từ chối.<br>• Phân biệt **Accuracy tổng thể (94%)** với **Fairness (61% vs 48%** giữa hai nhóm có lịch sử trả nợ ngang nhau). |
| **Domain 4: Mở rộng Pilot toàn doanh nghiệp** | Pilot Team 1 đạt **86%** accuracy (**3,1 → 1,5 ngày**); muốn mở rộng cho cả **3 đội Support + đội Returns** | • **Lỗ hổng ẩn chặn Scale**: chỉ có **2 data scientist** (thiếu tài liệu bàn giao & quy trình deploy), đội Returns dùng **công cụ khác với mã đơn hàng khác** (data silo), **Head of Support** chưa được tham vấn (thiếu aligned leader), Team 2–3 **sợ cắt giảm việc**.<br>• **Đánh giá Readiness**: Ở pha **Experiment** → bước tiếp theo là **Launch** (không nhảy cóc lên Scale); điểm yếu nhất là **Culture** và **Data**. | • **Thứ tự đầu tư**: Bổ sung nhân lực (**People**) → viết quy trình triển khai lặp lại (**Process**) → mở rộng Team 2–3 (**chạy song song bàn thủ công 4 tuần**) → cử **1 champion/đội** và truyền thông rõ *"không ai mất việc, agent chuyển sang xử lý ca khó"* → đưa **General Counsel** vào từ Tuần 1 → thống nhất mã đơn hàng trước khi nối đội Returns. |

### 3.4. Ví dụ business case mẫu (số liệu **minh họa**, không phải giá niêm yết)

| Hạng mục | Giả định | Giá trị/năm |
| :--- | :--- | :--- |
| Baseline | 200 nhân viên tổng đài, AHT 8 phút, 600.000 cuộc gọi/năm | — |
| Lợi ích: giảm AHT 20% nhờ tóm tắt & gợi ý | 600.000 × 1,6 phút = 16.000 giờ × \$30/giờ | **\$480.000** |
| Lợi ích: CSAT +5 điểm → giảm churn | Ước tính thận trọng (intangible → quy đổi có giải thích) | \$100.000 |
| Chi phí inference GenAI | Token on-demand + guardrails | \$90.000 |
| Chi phí tích hợp, vận hành, monitoring, governance | Nhân sự + partner | \$180.000 |
| Đào tạo & change management | | \$40.000 |
| **TCO năm 1** | | **\$310.000** |
| **ROI năm 1** | (580.000 − 310.000) / 310.000 | **≈ 87%** |

> Nguyên tắc trình bày: tách **tangible / intangible**, ghi rõ giả định, phân tích độ nhạy (adoption 50% thì sao?), theo dõi **leading indicators** (tỷ lệ agent dùng gợi ý AI) trước khi lagging KPI xuất hiện.

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

*(Góc nhìn business: dịch vụ/khung nào hỗ trợ quyết định nào)*

| Quyết định / Hoạt động | Dịch vụ / Khung AWS | Cách hỗ trợ |
| :--- | :--- | :--- |
| Lập chiến lược & lộ trình áp dụng AI | **AWS CAF-AI** | Perspectives, capabilities, chu trình Envision–Align–Launch–Scale |
| Đánh giá rủi ro & RAI cho workload | **Well-Architected Responsible AI Lens / Generative AI Lens / ML Lens** (Well-Architected Tool) | Câu hỏi & best practice theo vòng đời |
| Năng suất nhân viên, BI hỏi đáp ngôn ngữ tự nhiên | **Amazon Quick** | Trợ lý AI + dashboards + flows + agents |
| Ứng dụng GenAI tùy biến | **Amazon Bedrock** (Knowledge Bases, Agents, AgentCore, Guardrails, Evaluations) | FM đa nhà cung cấp, RAG, agent, an toàn |
| ML custom, bias & giám sát | **Amazon SageMaker AI** (Clarify, Model Monitor, Model Cards) | Kiểm soát model, đánh giá bias, tài liệu hóa |
| Đánh giá build-buy-partner | **AWS Marketplace** | So sánh giải pháp/agent bên thứ ba, mua qua hóa đơn AWS |
| Ước tính chi phí business case | **AWS Pricing Calculator** | Ước tính theo kịch bản sử dụng |
| Theo dõi & phân bổ chi phí thực tế | **AWS Cost Explorer** (+ cost allocation tags, application inference profiles) | Chi phí theo dịch vụ/ứng dụng/phòng ban, xu hướng, dự báo |
| Cam kết chi phí dài hạn | **Savings Plans** (SageMaker), **Provisioned Throughput / Reserved** (Bedrock) | Giảm đơn giá với tải ổn định |
| Phân định trách nhiệm bảo mật & tuân thủ | **Shared Responsibility Model**, **Generative AI Security Scoping Matrix**, AWS Artifact (báo cáo tuân thủ, ISO/IEC 42001) | Ai chịu trách nhiệm gì |
| Thiếu năng lực/tăng tốc | **GenAI Innovation Center**, **FDE**, **Professional Services**, **AWS Partners** | Chuyên gia đồng hành |
| Nâng AI literacy | **AWS Skill Builder**, **PartyRock** | Đào tạo, thử nghiệm không cần code |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

| Tiêu chí | **Amazon Quick** | **Amazon Bedrock** | **Amazon SageMaker AI** | **AWS Marketplace / Partner** |
| :--- | :--- | :--- | :--- | :--- |
| **Chiến lược** | Buy | Build (managed GenAI) | Build (custom ML) | Buy / Partner |
| **Người dùng chính** | Nhân viên nghiệp vụ, analyst | Đội phát triển ứng dụng | Data scientist, ML engineer | Tùy giải pháp |
| **Time-to-value** | **Ngày–tuần** | Tuần–tháng | Tháng+ | Tuần–tháng |
| **Mức tùy biến** | Thấp–trung bình (flows, agents, spaces) | Cao | **Cao nhất** | Tùy vendor |
| **Mô hình giá** | **Seat-based** (+ phí hạ tầng, agent hours) | **Consumption-based** (token, request); Reserved | **Instance-based** (giờ instance, storage) | Theo listing / hợp đồng |
| **Kỹ năng cần** | Thấp | Trung bình | Cao | Thấp–trung bình + quản lý vendor |
| **Khác biệt cạnh tranh** | Thấp (đối thủ cũng mua được) | Trung bình–cao (nhờ dữ liệu & quy trình riêng) | Cao | Thấp–trung bình |
| **Trách nhiệm (Scoping Matrix)** | Scope 2 | Scope 3–4 | Scope 4–5 | Scope 1–2 (SaaS) |

| So sánh khung | Dùng để |
| :--- | :--- |
| **AWS CAF / CAF-AI** | **Áp dụng & chuyển đổi tổ chức** (con người, quy trình, quản trị, nền tảng) |
| **Well-Architected (RAI/GenAI/ML Lens)** | **Đánh giá thiết kế workload** cụ thể theo best practice |
| **Generative AI Security Scoping Matrix** | Xác định **phạm vi trách nhiệm bảo mật** theo mức build/buy |
| **ISO/IEC 42001** | **Hệ thống quản lý AI có chứng nhận** cấp tổ chức |
| **NIST AI RMF** | Khung **quản trị rủi ro AI** (Govern–Map–Measure–Manage) |
| **EU AI Act** | **Nghĩa vụ pháp lý** theo mức rủi ro |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

### 6.1. Ba mô hình giá AI trên AWS

| Mô hình | Dịch vụ | Đặc điểm chi phí | Rủi ro |
| :--- | :--- | :--- | :--- |
| **Consumption-based** | Amazon Bedrock (input/output tokens, ảnh, request; guardrails theo text unit) | Trả theo dùng, không cam kết, **biến động** theo lượng dùng & độ dài prompt | Chi phí tăng vọt khi scale; output token thường đắt hơn input |
| **Instance-based** | Amazon SageMaker AI (training, endpoint, notebook) | Trả theo giờ instance kể cả khi idle | Endpoint chạy 24/7 lãng phí |
| **Seat-based** | Amazon Quick (per user/month) | **Dễ dự toán**, chi phí cố định theo người dùng | Trả tiền cho seat không dùng (adoption thấp) |

### 6.2. Các tùy chọn giá Amazon Bedrock (cập nhật 11/2026)

| Tùy chọn | So với Standard on-demand | Khi dùng |
| :--- | :--- | :--- |
| **On-Demand (Standard tier)** | Baseline, trả theo token | Tải biến động, thử nghiệm |
| **Priority tier** | **+75%** | Ứng dụng quan trọng cần ưu tiên xử lý/độ trễ thấp |
| **Flex tier** | **−50%** | Tác vụ chịu được độ trễ (agentic workflow nền, đánh giá) |
| **Batch inference** | **≈ −50%** (model hỗ trợ) | Xử lý hàng loạt không cần real-time (tóm tắt kho tài liệu) |
| **Provisioned Throughput / Reserved** | Tính **theo giờ/model unit**: không cam kết, **cam kết 1 tháng** hoặc **6 tháng** (cam kết dài → đơn giá thấp hơn) | Tải lớn ổn định, cần throughput đảm bảo; bắt buộc khi dùng model custom (fine-tuned) ở nhiều trường hợp |
| **Prompt caching** | Token đọc từ cache **rẻ hơn nhiều** so với input thường | Ngữ cảnh lặp lại (system prompt dài, tài liệu dùng chung) |
| **Intelligent Prompt Routing** | Định tuyến giữa model lớn/nhỏ cùng họ — giảm chi phí **tới ~30%** | Truy vấn có độ khó khác nhau |
| **Model distillation / model nhỏ hơn** | Giảm chi phí & độ trễ inference | Tác vụ hẹp, khối lượng lớn |
| **Cross-Region inference (Global)** | Global thường rẻ hơn geography-specific | Không bị ràng buộc data residency |

* Tài liệu cũ chỉ nêu **On-Demand / Batch / Provisioned Throughput**; các tier **Priority / Flex** là bổ sung mới hơn — đề có thể chỉ hỏi 3 mô hình cũ.
* **Bedrock không có Savings Plans riêng**; cam kết chi phí qua **Provisioned Throughput/Reserved**.

### 6.3. Giá Amazon Quick (cập nhật 11/2026)

| Gói tổ chức (cần AWS account) | Giá/user/tháng | Ghi chú |
| :--- | :--- | :--- |
| **Essentials** | \$3 | Xem dashboard, RBAC, SSO; agent hours thấp |
| **Professional** | \$20 | + prompt & data source guardrails, group-based permissions |
| **Enterprise** | \$40 | + tạo dashboard/dataset, **Quick Automate** (workflow nhiều bước) |
| Phí hạ tầng | \$250/account/tháng | Áp dụng cho các gói tổ chức |
| Agent hours vượt mức | \$3/agent-hour | Admin đặt giới hạn (Limit Profile) |

* Gói cá nhân/nhóm: Free, Plus, Max. Tài liệu cũ: **Amazon Q Business Lite (\$3) / Pro (\$20)** và **QuickSight Author/Reader** — cùng logic **seat-based**.

### 6.4. Đòn bẩy tối ưu chi phí (Skill 2.2.5)

1. **Right-size model**: model nhỏ/rẻ cho tác vụ đơn giản (phân loại, trích xuất); model lớn chỉ cho suy luận phức tạp. Đánh giá bằng **Bedrock Evaluations** trước khi chọn.
2. **Tối ưu prompt & output**: prompt ngắn gọn, giới hạn **max tokens**, RAG chỉ đưa đoạn liên quan, **prompt caching**.
3. **Chọn đúng tier**: batch/Flex cho tác vụ không gấp; Provisioned Throughput cho tải ổn định cao.
4. **SageMaker Savings Plans** (cam kết \$/giờ 1 hoặc 3 năm, tiết kiệm **tới 64%**); tắt endpoint/notebook idle; dùng serverless/async inference cho tải thất thường.
5. **Prompt engineering/RAG trước fine-tuning** — tránh chi phí training & hosting model custom không cần thiết.
6. **Quản lý seat**: theo dõi adoption, thu hồi seat không dùng, chọn gói phù hợp từng nhóm người dùng.
7. **Ước tính trước bằng AWS Pricing Calculator**; **theo dõi bằng AWS Cost Explorer** với cost allocation tags / application inference profiles theo phòng ban → **showback/chargeback**; thiết lập ngân sách & cảnh báo.
8. **Đo chi phí trên đơn vị giá trị** (chi phí/cuộc gọi được xử lý, chi phí/tài liệu) thay vì chỉ tổng hóa đơn.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

*(Các failure mode phổ biến của sáng kiến AI và cách lãnh đạo xử lý)*

| Vấn đề | Nguyên nhân khả dĩ | Cách nhận biết | Giải pháp |
| :--- | :--- | :--- | :--- |
| **"Pilot purgatory"** — nhiều POC, không cái nào lên production | Thiếu owner, KPI, ngân sách vận hành, governance; chọn use case "cho vui" | Tỷ lệ POC → production thấp | Stage-gate rõ, chọn use case theo value × feasibility, kế hoạch production từ đầu |
| **Không chứng minh được ROI** | Không có baseline, KPI mơ hồ | CFO yêu cầu số liệu, dự án bị cắt | Baseline trước triển khai, control group, leading indicators |
| **Adoption thấp** dù công cụ tốt | Thiếu đào tạo, không gắn vào quy trình, sợ mất việc, thiếu tin tưởng | Active users thấp, seat bỏ trống | Champions, đào tạo theo vai trò, đồng thiết kế, truyền thông minh bạch, tích hợp vào workflow |
| **Chi phí GenAI vượt dự toán** | Prompt dài, model quá lớn, không giới hạn usage, không phân bổ chi phí | Cost Explorer tăng đột biến | Right-size model, caching, batch/Flex, hạn mức, tag/inference profile, chargeback |
| **Hallucination gây mất niềm tin** | Không grounding, dữ liệu nguồn cũ | Phản hồi tiêu cực, khiếu nại | RAG + trích dẫn, contextual grounding, human review cho nội dung quan trọng, cập nhật KB |
| **Chất lượng giảm dần sau vài tháng** | Data/concept drift, FM đổi phiên bản, KB lỗi thời | KPI chất lượng giảm | Monitoring liên tục, đánh giá định kỳ, ngân sách & owner cho bảo trì |
| **Phát hiện kết quả thiên lệch** | Dữ liệu không đại diện, proxy variables, bias drift | Khiếu nại, audit theo nhóm | Dừng/HITL, đánh giá bias (Clarify), sửa dữ liệu, giám sát bias drift |
| **Rò rỉ dữ liệu qua shadow AI** | Không có chính sách & công cụ thay thế | Audit, sự cố bảo mật | Danh mục Approved/Blocked/Under evaluation + công cụ được duyệt + đào tạo |
| **Kháng cự từ nhân viên / quản lý cấp trung** | Văn hóa né rủi ro, sợ thất bại, thiếu sponsor | Trì hoãn, không chia sẻ dữ liệu | Executive sponsorship, ghi nhận thử nghiệm, KPI cho quản lý, reskill |
| **Data silos chặn use case** | Mỗi phòng ban giữ dữ liệu riêng, không owner | Dự án chậm vì "chờ dữ liệu" | Data strategy, data ownership, data sharing framework, catalog |
| **Vướng tuân thủ sát ngày go-live** | Legal/compliance tham gia muộn | Bị chặn phát hành | Governance by design, legal/compliance trong đội cross-functional từ đầu |
| **Gián đoạn khi FM khai tử/đổi giá** | Phụ thuộc một model, không có kế hoạch chuyển đổi | Thông báo end-of-life | Nền tảng đa model, bộ test đánh giá chuẩn, kế hoạch business continuity |
| **Mỗi BU tự xây, trùng lặp chi phí** | Không có CoE/nền tảng chung | Nhiều công cụ trùng chức năng | AI CoE hub-and-spoke, thành phần tái sử dụng, danh mục tập trung |

---

## 8. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 10 Nguyên Tắc Vàng Của AI Business Strategist
1. **Bắt đầu từ business outcome** (Working Backwards), không từ công nghệ; xác minh **AI có thực sự cần thiết** (rule-based có đủ không?).
2. **Prompt engineering → RAG → fine-tuning → train mới**: chọn phương án rẻ & đơn giản nhất đáp ứng yêu cầu; dữ liệu thay đổi thường xuyên → **RAG**.
3. **Build-buy-partner** theo mức khác biệt cạnh tranh, ngân sách, thời gian, năng lực, tuân thủ: **Quick** (buy, seat) · **Bedrock** (build GenAI, consumption) · **SageMaker AI** (custom ML, instance) · **Marketplace/Partners/Innovation Center**.
4. **Baseline trước – KPI rõ – TCO đầy đủ – leading indicators** → quyết định **scale / pause / terminate** khách quan.
5. **Lợi thế bền vững = dữ liệu độc quyền + AI flywheel + tích hợp quy trình + năng lực tổ chức**, không phải bản thân FM.
6. **Responsible AI by design** ngay từ lập kế hoạch; human oversight cho quyết định rủi ro cao & hành động không thể đảo ngược.
7. **Governance đa chức năng + một business owner chịu trách nhiệm** cho mỗi hệ thống AI; **phân loại rủi ro** để tập trung nguồn lực.
8. **Shadow AI**: phân loại minh bạch (Approved/Blocked/Under evaluation) + cung cấp công cụ thay thế an toàn.
9. **Readiness đa chiều** (leadership, data, culture, technology, governance) và đầu tư **phù hợp mức maturity**.
10. **Scale theo vòng lặp Envision → Align → Launch → Scale**, quick wins trước, **AI CoE hub-and-spoke**, giám sát & phản hồi liên tục.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Nắm format AIB-C01: 130 phút, MC + MR, thang 100–1.000, đạt 700, compensatory; 4 domain 24/28/24/24%.
- [ ] Phân biệt AI / ML / DL / GenAI; algorithm vs model; training vs inference; structured vs unstructured; các chiều chất lượng dữ liệu.
- [ ] Biết vai trò ISO/IEC 22989, 23053, 42001, 23894, NIST AI RMF, EU AI Act (4 mức rủi ro + mốc thời gian cũ/mới).
- [ ] Quyết định rule-based vs AI; đặc điểm AI agents (autonomy, tool use, A2A, orchestration); Agentic AI Security Scoping Matrix.
- [ ] Giải thích model drift / data drift / concept drift / bias drift và vì sao cần ngân sách monitoring.
- [ ] Áp dụng prompt engineering cơ bản; nhận biết triệu chứng giới hạn token/context window; chọn RAG vs fine-tuning.
- [ ] Xác định use case giá trị cao theo chức năng; ma trận value × feasibility; khi nào AI không phù hợp.
- [ ] Đánh giá build-buy-partner và map vào Quick / Bedrock / SageMaker AI / Marketplace / Partners; Generative AI Security Scoping Matrix 5 scope.
- [ ] Định nghĩa KPI tangible/intangible, baseline, ROI, TCO, payback, leading vs lagging indicators.
- [ ] Nắm 3 mô hình giá (consumption / instance / seat), các tier Bedrock (On-Demand, Priority, Flex, Batch, Provisioned Throughput), SageMaker Savings Plans, Pricing Calculator vs Cost Explorer.
- [ ] Áp dụng 8 chiều Responsible AI (và 10 chiều trong RAI Lens), 8 focus areas của RAI Lens, các trade-off điển hình.
- [ ] Thiết kế governance: steering committee, RAI council, CoE, owner, RACI; phân loại rủi ro theo tier; Shared Responsibility Model cho AI.
- [ ] Nhận diện rủi ro: hallucination, bias ở nhiều giai đoạn, harmful content, IP, prompt injection, vendor risk — và biện pháp tương ứng (Guardrails, RAG, Clarify, HITL, indemnity).
- [ ] Đánh giá readiness & maturity; gap analysis People–Process–Technology–Governance; data ownership, data silos, data sharing.
- [ ] Dẫn dắt thay đổi: executive sponsor, champions, đội cross-functional, truyền thông minh bạch, rào cản văn hóa, POC/hackathon/training, human–AI collaboration.
- [ ] Scale: CAF-AI Envision–Align–Launch–Scale, 6 perspectives, capability mới (Generative AI, ML fluency, Responsible use of AI), mô hình CoE, chuyển từ thử nghiệm sang production-grade, business continuity.
- [ ] Biết Amazon Q Business đã ngừng nhận khách hàng mới, Amazon Quick là kế nhiệm (cập nhật 11/2026); GenAI Innovation Center (\$100M + \$100M) và FDE.

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo
- 📖 [Nền tảng AI/ML & Responsible AI](./AI_ML_Fundamentals_Responsible_AI.md)
- 📖 [Dịch vụ AI & Machine Learning trên AWS](./AI_Machine_Learning_Services.md)
- 📖 [GenAI: Amazon Bedrock, Agents & AgentCore](./GenAI_Bedrock_Agents_AgentCore.md)
- 📖 [SageMaker ML Engineering & MLOps](./AI_ML/SageMaker_ML_Engineering_MLOps.md)
- 📖 [GenAI, RAG, Vector Stores & dữ liệu cho SageMaker](./Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)
- 📖 [Nền tảng Kỹ thuật Dữ liệu](./Data_Engineering/Data_Engineering_Fundamentals.md)
- 📖 [OpenSearch, QuickSight & BI Analytics](./Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md)
- 📖 [Cloud Foundations, Billing & Support](./Cloud_Foundations_Billing_Support.md)
- 📖 [Tối ưu chi phí](./Cost_Optimization_Database_Migration.md)
- 📖 [AWS Well-Architected Framework](./AWS_Well_Architected_Framework.md)
- 📖 [Quản trị đa tài khoản & Control Tower](./Enterprise_Architecture/Multi_Account_Governance_ControlTower.md)
- 📖 [Bảo vệ dữ liệu, Secrets & Certificates](./Security/Data_Protection_Secrets_Certificates.md)
- 📖 [Lộ trình chứng chỉ AIB-C01](../Certifications/03_AIB-C01_AI_Business_Strategist/)
- 📖 [Phản xạ từ khóa tổng hợp](../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · [Cập nhật dịch vụ 2024–2026](../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md)
- 📖 [Bản Đồ Tri Thức Master](./_KNOWLEDGE_MAP.md)
- 🌐 Tham khảo chính thức: [AIB-C01 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html) · [AWS CAF for AI](https://docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/aws-caf-for-ai.html) · [Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html) · [AWS Responsible AI](https://aws.amazon.com/ai/responsible-ai/) · [Amazon Bedrock Pricing](https://aws.amazon.com/bedrock/pricing/) · [Amazon Quick Pricing](https://aws.amazon.com/quick/pricing/)
