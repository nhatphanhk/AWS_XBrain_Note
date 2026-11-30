# Từ cảnh báo đến hồ sơ sự cố trên AWS

**Mục tiêu ôn thi.** Với SCS-C03, luyện chọn nguồn tín hiệu cho Domain 1 (Detection) và chứng cứ cho Domain 2 (Incident Response). Với SOA-C03, luyện đọc báo cáo rồi chuyển đúng việc cho chủ tài nguyên trong task 4.2.5. [Đề cương SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03.html) · [Domain 4 của SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain4.html)

## 1. Mỗi dịch vụ trả lời câu hỏi nào?

| Câu hỏi của đội trực | Nguồn phù hợp | Điều phải xác minh tiếp |
|---|---|---|
| Có hoạt động bất thường trên tài khoản hoặc workload? | GuardDuty phân tích telemetry và phát threat finding | Tài nguyên, thời điểm đầu/cuối và tính chất hành vi |
| Thành phần phần mềm nào có lỗ hổng đã biết? | Inspector đánh giá tài nguyên được hỗ trợ như EC2, image ECR và Lambda | Phiên bản thực sự được triển khai, scan coverage, bản sửa |
| Object nào trong S3 chứa dữ liệu nhạy cảm? | Macie phân loại nội dung S3, báo sensitive data findings | Phạm vi đã phân tích, quyền truy cập và chủ dữ liệu |
| Control nào không đạt chuẩn của tổ chức? | Security Hub CSPM, các standards và control findings | Control, trạng thái đánh giá mới nhất, tài nguyên liên quan |
| Tín hiệu nào kết hợp thành một exposure đáng điều tra? | Security Hub tương quan threat, vulnerability, configuration và quan hệ tài nguyên | Tín hiệu nguồn và đường truy cập hình thành exposure |
| Những thực thể nào liên quan trong cùng khoảng thời gian? | Detective cung cấp behavior graph để điều tra | Principal, tài khoản, IP, thời gian và các sự kiện gốc |
| Cần truy vấn log chuẩn hóa nhiều tài khoản trong nhiều tháng? | Security Lake lưu dữ liệu bảo mật chuẩn OCSF trên S3 | Nguồn đăng ký, Region, khoảng lưu giữ và quyền của subscriber |

## 2. Đọc một finding và nhận diện bẫy

Ghi **account, Region, resource ID, provider, finding ID, first seen, last seen** trước khi ghép hai cảnh báo. Một tên role có thể xuất hiện ở nhiều tài khoản. Số lần một finding được cập nhật cũng khác với số tài nguyên bị ảnh hưởng.

Trong GuardDuty, xem finding loại `AttackSequence:` trước để nắm chuỗi sự kiện liên quan. Trong Security Hub, bắt đầu từ **exposure finding**, rồi truy về từng nguồn. Security Hub dùng OCSF trong giao diện/API thế hệ mới. Security Hub CSPM dùng ASFF cho control và tích hợp CSPM. Khi bộ lọc trả rỗng, xác định giao diện và schema đang đọc. [Exposure findings](https://docs.aws.amazon.com/securityhub/latest/userguide/exposure-findings.html) · [Tích hợp CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html)

Một CVE Inspector gắn với image là đầu mối để cập nhật image. Để kết luận dữ liệu đã bị đọc cần chứng cứ hoạt động thích hợp, chẳng hạn CloudTrail S3 data events cho bucket liên quan nếu đã được ghi nhận trong khoảng cần xét. Macie có thể xác nhận loại dữ liệu trong bucket, còn lịch sử chia sẻ và tải object phải tra ở nguồn khác.

## 3. Xử lý sự cố tại một cửa hàng và bài thực hành

```mermaid
flowchart LR
  G[GuardDuty] --> H[Security Hub]
  I[Inspector] --> H
  M[Macie] --> H
  C[Security Hub CSPM] --> H
  H --> T[Phân loại và giao chủ sở hữu]
  T --> D[Detective và CloudTrail]
  D --> P[Hồ sơ sự cố]
  L[Security Lake] --> Q[Athena theo thời gian]
  Q --> P
```

**Tình huống.** Đội trực nhận cảnh báo cho workload thanh toán. Lập timeline, ghi điều đã biết và câu hỏi còn mở. Người phụ trách IR quyết định phạm vi cô lập cùng chủ ứng dụng; người giữ chứng cứ lưu bản gốc có giới hạn truy cập, thời điểm thu thập, nguồn, checksum và lịch sử bàn giao. Sau khắc phục, đối chiếu phiên bản mới, mức phủ giám sát và thời điểm hết tái diễn. [AWS Security Incident Response Guide](https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/welcome.html)

**Bài tập ngoại tuyến.** Đọc bốn bản ghi giả lập cùng tài khoản và Region, thời gian UTC. Ghép theo định danh tài nguyên trước khi đọc đáp án.

| Giờ | Nguồn | Bản ghi |
|---|---|---|
| 08:00 | Inspector | Image digest D7 chạy trên workload W1 có package cần cập nhật |
| 08:04 | GuardDuty | Hoạt động bất thường liên quan role R1 của W1 |
| 08:05 | CloudTrail S3 data event | Session của R1 thực hiện GetObject thành công trên object O2 của bucket B2 |
| 08:08 | Macie | Object O3 trong cùng bucket B2 chứa dữ liệu nhạy cảm |

1. Viết ba dòng mô tả hoạt động, kết luận và điểm chưa biết. Nêu chứng cứ cần xin thêm để trả lời câu hỏi “R1 đã đọc object có dữ liệu nhạy cảm chưa?”.
2. Đối chiếu: có bằng chứng đọc O2. Finding phân loại là của **O3**. Muốn xác định nội dung O2 cần kết quả phân loại của đúng object/version. Muốn biết O3 từng bị đọc cần tra data events cho O3 trong phạm vi thời gian có log.
3. Giao xử lý package D7 cho chủ workload và điều tra session R1 cho đội IR. Ghi lý do giữ cả hai việc trong hồ sơ. Bài dùng bốn bản ghi trên trang, không tạo tài nguyên và không cần dọn.

## 4. Tích hợp và bàn giao

| Điểm bàn giao | Hành động phân tích | Dấu hiệu đúng |
|---|---|---|
| Security Hub → đội trực | Gom các finding nguồn theo tài nguyên và exposure | Ticket có ARN/ID, Region, mốc thời gian và liên kết bằng chứng |
| Detective → CloudTrail | Từ entity trong graph, đối chiếu principal và thời gian trong sự kiện gốc | Phân biệt được bên gọi, API và kết quả |
| Security Lake → Athena | Chọn dataset, account, Region và partition thời gian | Ghi query cùng khoảng thời gian để đồng nghiệp tái kiểm tra |
| Inspector → đội phát hành | Đối chiếu digest có finding với digest đang chạy | Kiểm tra đánh giá mới cho artifact thay thế |

## 5. Chọn kiến trúc theo câu hỏi

- Kiểm toán viên cần bằng chứng control đã được đánh giá cho nhiều tài khoản. Dùng Security Hub CSPM, lưu control ID, trạng thái và phạm vi Region. Nếu cần chi tiết thay đổi cấu hình, lần theo AWS Config.
- Đội IR cần truy vết các bên đã tương tác với một role trong một cửa sổ thời gian. Dùng Detective để tìm liên hệ và CloudTrail để xác nhận API. Nếu đã thu đủ log vào Security Lake, dùng Athena đối chiếu trên nhiều tài khoản.
- Đội dữ liệu cần phân loại một tập object trước khi chia sẻ. Chọn Macie cho nhu cầu phát hiện nội dung nhạy cảm; kiểm tra quyền chia sẻ bằng IAM và chính sách của bucket. [Bản đồ IAM trong repo](../IAM_Identity_and_Access_Management.md)

## 6. Chi phí gắn với độ phủ

Lập bảng theo cặp account–Region và loại telemetry. Chi phí thay đổi theo protection plan của GuardDuty, loại tài nguyên Inspector quét, lượng dữ liệu Macie phân tích và dung lượng Security Lake lưu. Với truy vấn Athena, so sánh bytes scanned trên cùng khoảng thời gian trước và sau khi thêm điều kiện partition. Đối với dữ liệu điều tra, thống nhất thời hạn lưu với chủ dữ liệu trước khi rút ngắn vòng đời. [Security Lake](https://docs.aws.amazon.com/security-lake/latest/userguide/what-is-security-lake.html)

## 7. Chẩn đoán khi thiếu bằng chứng

| Triệu chứng | Phép kiểm tra đầu tiên | Cách diễn giải |
|---|---|---|
| Xem finding tại tài khoản nguồn nhưng dashboard trống | Account quản trị, Region tổng hợp, Region nguồn, bộ lọc, trạng thái tích hợp | Dashboard thiếu dữ liệu chưa đủ để kết luận tài nguyên an toàn |
| Event History không có GetObject | Loại event, cấu hình thu S3 data events, lúc bắt đầu ghi và nơi lưu | Tra đúng kho log của trail hoặc event data store có thu loại event đó |
| Phân loại Macie chưa có trên một object | Object có nằm trong phạm vi lần quét, Macie có thể đọc và giải mã hay không | Ghi “chưa xác minh” đến khi có kết quả đúng object |
| Log tập trung đến trễ | So sánh event time với ingestion time và trạng thái nguồn | Mở rộng cửa sổ truy vấn, ghi thời điểm chốt timeline |

## 8. Tự kiểm tra

- [ ] Nêu một câu hỏi cho GuardDuty, Inspector và Macie; chỉ ra loại chứng cứ mỗi dịch vụ tạo ra.
- [ ] Phân biệt exposure finding, control finding, raw event và đối chiếu chúng bằng tài nguyên cùng mốc thời gian.
- [ ] Dựa vào bốn bản ghi mẫu, chỉ ra kết luận nào phải hoãn và cần xin thêm bằng chứng nào.
- [ ] Giải thích lý do bản ghi forensics cần checksum, dấu thời gian và lịch sử người truy cập. [CloudWatch và CloudTrail trong repo](../CloudWatch_CloudTrail_Observability.md)
