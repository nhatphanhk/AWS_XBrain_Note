# 05 · Trang lịch sử mua hàng đang đọc bao nhiêu item?

Khách C01 chỉ muốn xem các đơn của mình. Hai cách triển khai trả về đúng dữ liệu khi cửa hàng còn nhỏ. Hãy đo số item DynamoDB phải xét để quyết định cách nào phù hợp khi có thêm khách.

**Chuẩn bị.** Trong DynamoDB Console, tạo bảng riêng `lab-order-history` với partition key `customer_id` (String), sort key `order_id` (String) và capacity mode **On-demand**. Đợi trạng thái **Active**. Cần quyền tạo, xóa bảng và thực hiện PutItem, Query, Scan. Chi phí gồm lượt ghi, lượt đọc và dung lượng lưu.

1. Trong Bash của CloudShell, nạp bốn đơn vào bảng trống. Chạy lại với cùng các khóa sẽ ghi đè đúng bốn item mẫu.

```bash
table=lab-order-history
for pair in C01:A100 C01:A101 C02:A102 C03:A103; do
  item=$(printf '{"customer_id":{"S":"%s"},"order_id":{"S":"%s"}}' "${pair%:*}" "${pair#*:}")
  aws dynamodb put-item --table-name "$table" --item "$item"
done
```

2. Trước khi chạy, ghi dự đoán cho `Count` (số item trả về) và `ScannedCount` (số item đã xét). Dùng cùng mức nhất quán cho cả hai phép đo.

```bash
values='{":c":{"S":"C01"}}'
aws dynamodb scan --table-name "$table" --consistent-read \
  --filter-expression 'customer_id = :c' --expression-attribute-values "$values" \
  --return-consumed-capacity TOTAL --output json

aws dynamodb query --table-name "$table" --consistent-read \
  --key-condition-expression 'customer_id = :c' --expression-attribute-values "$values" \
  --return-consumed-capacity TOTAL --output json
```

3. **Đạt** khi cả hai trả A100 và A101. Scan cho `Count=2, ScannedCount=4`, Query cho `Count=2, ScannedCount=2`. Ghi thêm `ConsumedCapacity.CapacityUnits`. Với mẫu nhỏ, không suy tỷ lệ tiền phải trả trực tiếp từ tỷ lệ số item. Scan đọc dữ liệu trước khi lọc, còn Query định vị bằng partition key.
4. Thêm đơn của khách khác bằng vòng lặp ở bước 1 với danh sách `C04:A104 C05:A105`. Lặp phép đo. **Tự kiểm tra:** ScannedCount của Scan tăng lên 6, của Query cho C01 vẫn bằng 2.

**Đổi yêu cầu.** Tổng đài chỉ có `order_id` và cần tra cứu thường xuyên. Khóa hiện tại buộc tổng đài Scan nếu không biết khách. Hãy phác thảo GSI có partition key `order_id`, liệt kê thuộc tính cần chiếu và giải thích chi phí duy trì index khi ghi đơn. Nếu yêu cầu mới là đọc nhất quán mạnh ngay sau ghi, GSI chỉ hỗ trợ eventually consistent reads, nên cần xem lại khóa của bảng chính.

**Dọn dẹp.** Xóa bảng lab, bỏ chọn tạo backup khi xóa nếu console đề xuất, rồi kiểm tra bảng đã biến mất. [DynamoDB trong repo](../AWS_Services/DynamoDB_NoSQL_Databases.md) · [AWS về Scan và filter](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html) · [AWS về Query và key condition](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.KeyConditionExpressions.html)
