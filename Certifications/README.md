# 🎓 Lộ Trình Toàn Bộ Chứng Chỉ AWS (AWS Certification Hub)

> **Cập nhật:** 30/11/2026 — theo trang [AWS Certification Exam Guides](https://docs.aws.amazon.com/aws-certification/latest/examguides/aws-certification-exam-guides.html).
> Mỗi thư mục chứng chỉ gồm 3 file: **`README.md`** (Exam Guide Map: domain, trọng số, task statements → tài liệu học), **`KEYWORD_QUICK_SELECT.md`** (từ khóa → đáp án + bẫy), **`Practice_Questions.md`** (65 câu tự soạn kèm giải thích đúng/sai).
> Thông số thi (thời gian, điểm đậu, phí) có thể thay đổi — luôn kiểm tra lại exam guide chính thức trước khi đăng ký.

---

## 1. Danh Sách 13 Chứng Chỉ Đang Hoạt Động

| # | Cấp độ | Mã đề | Chứng chỉ | Thông số (tham khảo) | Thư mục |
|:-:|---|---|---|---|---|
| 1 | Foundational | **CLF-C02** | AWS Certified Cloud Practitioner | 90 phút · 65 câu · 700/1000 · 100 USD | [01_CLF-C02_Cloud_Practitioner](./01_CLF-C02_Cloud_Practitioner/README.md) |
| 2 | Foundational | **AIF-C01** | AWS Certified AI Practitioner | 90 phút · 65 câu · 700/1000 · 100 USD | [02_AIF-C01_AI_Practitioner](./02_AIF-C01_AI_Practitioner/README.md) |
| 3 | Business | **AIB-C01** | AWS Certified AI Business Strategist | Xem README | [03_AIB-C01_AI_Business_Strategist](./03_AIB-C01_AI_Business_Strategist/README.md) |
| 4 | Associate | **SAA-C03** | AWS Certified Solutions Architect – Associate | 130 phút · 65 câu · 720/1000 · 150 USD | [04_SAA-C03_Solutions_Architect_Associate](./04_SAA-C03_Solutions_Architect_Associate/README.md) |
| 5 | Associate | **DVA-C03** | AWS Certified Developer – Associate | Xem README | [05_DVA-C03_Developer_Associate](./05_DVA-C03_Developer_Associate/README.md) |
| 6 | Associate | **SOA-C03** | AWS Certified CloudOps Engineer – Associate | Xem README | [06_SOA-C03_CloudOps_Engineer_Associate](./06_SOA-C03_CloudOps_Engineer_Associate/README.md) |
| 7 | Associate | **DEA-C01** | AWS Certified Data Engineer – Associate | 130 phút · 65 câu · 720/1000 · 150 USD | [07_DEA-C01_Data_Engineer_Associate](./07_DEA-C01_Data_Engineer_Associate/README.md) |
| 8 | Associate | **MLA-C02** | AWS Certified Machine Learning Engineer – Associate | Xem README | [08_MLA-C02_Machine_Learning_Engineer_Associate](./08_MLA-C02_Machine_Learning_Engineer_Associate/README.md) |
| 9 | Professional | **SAP-C03** | AWS Certified Solutions Architect – Professional | Xem README | [09_SAP-C03_Solutions_Architect_Professional](./09_SAP-C03_Solutions_Architect_Professional/README.md) |
| 10 | Professional | **DOP-C02** | AWS Certified DevOps Engineer – Professional | 180 phút · 75 câu · 750/1000 · 300 USD | [10_DOP-C02_DevOps_Engineer_Professional](./10_DOP-C02_DevOps_Engineer_Professional/README.md) |
| 11 | Professional | **AIP-C01** | AWS Certified Generative AI Developer – Professional | Xem README | [11_AIP-C01_GenAI_Developer_Professional](./11_AIP-C01_GenAI_Developer_Professional/README.md) |
| 12 | Specialty | **SCS-C03** | AWS Certified Security – Specialty | Xem README | [12_SCS-C03_Security_Specialty](./12_SCS-C03_Security_Specialty/README.md) |
| 13 | Specialty | **ANS-C01** | AWS Certified Advanced Networking – Specialty | 170 phút · 65 câu · 750/1000 · 300 USD — nghỉ hưu 31/12/2026 | [13_ANS-C01_Advanced_Networking_Specialty](./13_ANS-C01_Advanced_Networking_Specialty/README.md) |

### Thay đổi phiên bản gần đây
| Cũ → Mới | Mốc thời gian | Ghi chú |
|---|---|---|
| SOA-C02 SysOps Administrator → **SOA-C03 CloudOps Engineer** | SOA-C03 thi từ 30/09/2025 | Bỏ lab thực hành, tăng trọng tâm automation, container, multi-account |
| SCS-C02 → **SCS-C03** | SCS-C02 kết thúc 01/12/2025 | Thêm bảo mật GenAI/ML |
| MLS-C01 Machine Learning Specialty | **Đã khai tử** 31/03/2026 | Thay thế bằng lộ trình MLA + AIP |
| MLA-C01 → **MLA-C02** | MLA-C01 (EN) kết thúc 28/09/2026 | |
| AIP-C01 GenAI Developer Pro | Bản chuẩn mở đăng ký 03/2026 | |
| SAP-C02 → **SAP-C03** | SAP-C02 kết thúc 16/11/2026 | |
| DVA-C02 → **DVA-C03** | DVA-C02 kết thúc 30/11/2026 | Thêm AI-assisted development tools |
| ANS-C01 Advanced Networking | **Nghỉ hưu 31/12/2026** | Chỉ nên thi nếu đã sẵn sàng trước hạn |

---

## 2. Lộ Trình Học Đề Xuất

```mermaid
flowchart LR
    CLF[CLF-C02] --> SAA[SAA-C03]
    AIF[AIF-C01] --> MLA[MLA-C02]
    AIF --> AIB[AIB-C01]
    SAA --> DVA[DVA-C03]
    SAA --> SOA[SOA-C03]
    SAA --> DEA[DEA-C01]
    SAA --> SAP[SAP-C03]
    DVA --> DOP[DOP-C02]
    SOA --> DOP
    MLA --> AIP[AIP-C01]
    DVA --> AIP
    SAA --> SCS[SCS-C03]
    SAA --> ANS[ANS-C01]
```

| Định hướng nghề nghiệp | Thứ tự đề xuất |
|---|---|
| Solutions Architect | CLF → SAA → SAP → ANS/SCS |
| DevOps / Platform | SAA → DVA → SOA → DOP |
| Data / Analytics | SAA → DEA → MLA |
| AI / GenAI Engineer | AIF → MLA → AIP |
| Quản lý / Business | CLF → AIF → AIB |
| Security | SAA → SOA → SCS |

> 💡 **Mẹo tối ưu thời gian:** SAA → DVA → SOA trùng nhau ~50% dịch vụ; học SAA kỹ trước rồi thi DVA/SOA cách nhau 2–3 tuần.

---

## 3. Kho Tài Liệu Dùng Chung

| Loại | Đường dẫn |
|---|---|
| Deep-dive dịch vụ (chuẩn 8 phần) | [`AWS_Services/`](../AWS_Services/) · Bản đồ: [`_KNOWLEDGE_MAP.md`](../AWS_Services/_KNOWLEDGE_MAP.md) |
| Data Engineering (DEA-C01) | [`AWS_Services/Data_Engineering/`](../AWS_Services/Data_Engineering/) |
| Ghi chú bài học SAA | [`Lesson_Notes/`](../Lesson_Notes/) |
| Phản xạ từ khóa chung | [`KEYWORD_QUICK_SELECT/`](../KEYWORD_QUICK_SELECT/README.md) · Cập nhật dịch vụ: [`15_SERVICE_UPDATES_2024_2026.md`](../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md) |
| Đề luyện SAA/SAP (1,129+ câu) | [`Practices_Test/`](../Practices_Test/README.md) |
| Từ điển thuật ngữ | [`GLOSSARY.md`](../GLOSSARY.md) |
