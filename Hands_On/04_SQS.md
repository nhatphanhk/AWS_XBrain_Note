# 04 · Cô lập một đơn hàng mà worker xử lý thất bại

Worker gửi hàng đọc một đơn nhưng dừng trước khi xác nhận hoàn tất. Đơn phải xuất hiện lại để worker khác xử lý. Nếu một đơn liên tục gây lỗi, đội vận hành cần xem được nội dung của nó trong dead-letter queue (DLQ).

**Chuẩn bị.** Dùng SQS Console và Bash trong CloudShell cùng Region. Cần quyền tạo, cấu hình, nhận, gửi và xóa queue/message của lab. Bài phát sinh request SQS. Trong console tạo hai **Standard queue**, giữ SSE-SQS. Tạo `lab-orders-dlq` trước, sau đó tạo `lab-orders-source` với **Visibility timeout** 15 giây, **Dead-letter queue** trỏ tới DLQ vừa tạo và **Maximum receives** bằng 2. Chỉ dùng một consumer trong bài.

## Chạy thử một đơn thành công

```bash
src=$(aws sqs get-queue-url --queue-name lab-orders-source --query QueueUrl --output text)
dlq=$(aws sqs get-queue-url --queue-name lab-orders-dlq --query QueueUrl --output text)
aws sqs send-message --queue-url "$src" --message-body '{"order_id":"A100","sku":"BOOK"}'
ok=$(aws sqs receive-message --queue-url "$src" --wait-time-seconds 10 \
  --visibility-timeout 60 --query 'Messages[0].ReceiptHandle' --output text)
```

Nếu kết quả `echo "$ok"` là `None`, chạy lại dòng nhận. Khi có receipt handle, xác nhận đã xử lý bằng `aws sqs delete-message --queue-url "$src" --receipt-handle "$ok"` trong vòng 60 giây. Worker thật chỉ xác nhận sau khi lưu kết quả thành công.

## Tái hiện lỗi thiếu mã sản phẩm

```bash
aws sqs send-message --queue-url "$src" --message-body '{"order_id":"A101"}'
receive_order() {
  aws sqs receive-message --queue-url "$1" --wait-time-seconds 10 \
    --message-system-attribute-names ApproximateReceiveCount \
    --query 'Messages[].[Body,Attributes.ApproximateReceiveCount]' --output table
}
receive_order "$src"
```

1. Ghi body và số lần nhận của A101. Đóng vai worker gặp lỗi vì thiếu `sku`: bỏ qua bước xóa message. Trong thời gian visibility timeout, message đang xử lý bị ẩn với consumer khác.
2. Đợi hơn 15 giây rồi chạy lại `receive_order "$src"`. Với queue mới, bạn thường thấy A101 lần thứ hai. Đợi thêm hơn 15 giây rồi tiếp tục poll source để SQS áp dụng redrive policy. Nếu lần poll trả rỗng, kiểm tra thời gian ẩn và poll lại. Tránh poll từ cả console trong lúc đếm.
3. Chạy `receive_order "$dlq"`. **Đạt** khi tìm được A101 thiếu `sku` trong DLQ, còn A100 đã xử lý không xuất hiện ở đó. DLQ giúp giữ dữ liệu lỗi để điều tra. Sửa hợp đồng dữ liệu hoặc worker trước khi redrive.

**Câu hỏi ôn thi.** Nếu worker đã tạo phiếu giao hàng nhưng dừng trước `DeleteMessage`, lần nhận tiếp theo có thể tạo thêm phiếu. Thiết kế nào ngăn việc này? **Đối chiếu:** dùng mã đơn làm khóa idempotency, ghi kết quả nghiệp vụ có điều kiện hoặc trong cùng giao dịch với dấu đã xử lý. Tăng visibility timeout chỉ giảm khả năng hai worker xử lý đồng thời.

**Dọn dẹp.** Xóa `lab-orders-source` rồi `lab-orders-dlq` trong SQS Console. [Ghi chú SQS](../Lesson_Notes/17_Decoupling_SQS_SNS_Kinesis.md) · [AWS hướng dẫn dùng DLQ](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
