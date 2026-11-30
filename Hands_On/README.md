# Thực hành AWS qua hệ thống đơn hàng

Một cửa hàng nhận đơn qua ứng dụng, chuyển việc sang hàng đợi và chốt doanh thu mỗi ngày. Theo nhánh **SAA-C03**, bạn thiết kế đường mạng, quyền truy cập và cách hệ thống phục hồi. Theo nhánh **DEA-C01**, bạn đi từ lô dữ liệu nguồn đến báo cáo có thể đối soát khi đối tác gửi lại tệp.

| Bài | Tình huống phải giải quyết | Miền kiến thức ôn thi | Kết quả cần chứng minh |
|---|---|---|---|
| [01 · Quyền đọc báo cáo](01_IAM.md) | Nhân viên BI chỉ được đọc dữ liệu đã tổng hợp | SAA 1 · Bảo mật; DEA 4 · Bảo mật và quản trị dữ liệu | Dự đoán đúng cả bốn quyết định IAM |
| [02 · Khôi phục bảng giá](02_S3.md) | Nhân viên xóa nhầm tệp vừa cập nhật | SAA 2 · Khả năng phục hồi | Lấy lại đúng nội dung và version ID trước khi xóa |
| [03 · Tách subnet](03_VPC.md) | Tầng web cần đường ra internet, tầng dữ liệu cần cô lập | SAA 1 · Bảo mật, 3 · Thiết kế mạng | Tìm và sửa đúng liên kết subnet bị gán nhầm |
| [04 · Đơn hàng bị kẹt](04_SQS.md) | Một thông điệp lỗi quay lại hàng đợi nhiều lần | SAA 2 · Kiến trúc ít phụ thuộc | Theo dấu cùng một mã đơn từ lần nhận đầu đến DLQ |
| [05 · Tra đơn theo khách](05_DynamoDB.md) | Trang lịch sử mua hàng đọc quá nhiều bản ghi | SAA 3 · Hiệu năng, 4 · Chi phí; DEA 2 · Quản lý kho dữ liệu | Đo số item được đọc khi dùng Query và Scan |
| [06 · Đối soát doanh thu](06_Athena_Quality.md) | Đối tác gửi trùng giao dịch và gửi sai số tiền | DEA 1 · Nạp và biến đổi, 3 · Vận hành và chất lượng | Nạp lại cả lô mà doanh thu từng ngày vẫn đúng |
| [07 · Tối ưu báo cáo ngày](07_Athena_Parquet.md) | Báo cáo chỉ cần một ngày nhưng truy vấn đọc nhiều ngày | DEA 1 · Biến đổi, 2 · Quản lý kho dữ liệu; SAA 4 · Chi phí | Xác nhận partition được chọn và số tiền khớp nguồn |

**Lộ trình SAA-C03.** Làm bài 01 → 03 → 02 → 04 → 05. Khi ôn chi phí phân tích dữ liệu, làm thêm cặp 06 → 07. **Lộ trình DEA-C01.** Làm bài 06 → 07 trong cùng buổi để dùng chung dữ liệu, sau đó làm 01 và 05. Các số trong bảng là domain của từng đề cương. [Exam guide SAA-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html) · [Exam guide DEA-C01](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01.html)

## Trước khi làm

Dùng một tài khoản thực hành và một Region xuyên suốt. Các bài dùng AWS Console hoặc Bash trong AWS CloudShell với AWS CLI v2. Kiểm tra tài khoản bằng `aws sts get-caller-identity` và Region bằng menu Console. Mỗi người dùng tài nguyên riêng. Nếu tên mẫu đã tồn tại, thêm hậu tố của bạn và thay đồng bộ trong các bước. Chỉ xóa tài nguyên do mình tạo cho bài.

Mỗi bài ghi quyền cần dùng, phần phát sinh phí và cách dọn. Các tệp mẫu chỉ chứa dữ liệu giả lập. Với S3, dùng HTTPS, bật Block Public Access và giữ mã hóa SSE-S3. Giữ lại bằng chứng dưới dạng kết quả lệnh, số liệu hoặc ảnh đã che thông tin tài khoản.

## Tự đánh giá sau mỗi bài

1. **Làm được.** Ghi đầu vào, kết quả đã dự đoán và kết quả quan sát. Nếu khác nhau, ghi bước nào đã giúp tìm ra nguyên nhân.
2. **Giải thích được.** Đóng hướng dẫn và trả lời câu hỏi cuối bài. Nêu yêu cầu nào của cửa hàng quyết định lựa chọn dịch vụ hoặc cấu hình.
3. **Áp dụng được.** Làm một câu cùng chủ đề trong bộ đề của repo. Với mỗi đáp án bị loại, chỉ ra yêu cầu mà phương án đó chưa đáp ứng. [Bộ đề thực hành](../Practices_Test/README.md)

## Hai tình huống tự làm trước khi dọn tài nguyên

**SAA-C03 · Gửi hàng hai lần.** Dùng queue và DLQ ở bài 04. Gửi một đơn mới có đủ SKU, giả lập worker ghi phiếu giao hàng thành công nhưng mất kết nối trước khi xóa message. Không xem lại lệnh mẫu, hãy nhận lại đúng mã đơn và xác nhận nó bằng receipt handle mới nhất. Ghi hai lần nhận vào nhật ký. Giải thích tại sao một đơn hợp lệ vẫn có thể được giao hai lần, DLQ giải quyết phần nào và nơi nào trong ứng dụng cần kiểm tra mã đơn. [Quay lại bước dọn SQS](04_SQS.md)

**DEA-C01 · Đơn đến sau giờ chốt.** Sau bài 07, tạo tệp CSV một dòng `A105,2026-11-02,20000` và tải lên `raw/late.csv`. Kế toán hỏi vì sao hai báo cáo của cùng ngày lệch nhau. Trước khi chạy SQL, hãy dự đoán kết quả của view và bảng Parquet. Đạt khi tìm được mã đơn gây lệch, giải thích được thời điểm tạo bảng CTAS và đề xuất cách cập nhật có thể chạy lại. Đối chiếu ngày 02/11: view phải là 150.000 VND, bảng Parquet vẫn là 130.000 VND. [Quay lại bước dọn Athena và S3](07_Athena_Parquet.md)
