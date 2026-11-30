# Phát triển ứng dụng serverless với AWS SDK

## 1. Từ yêu cầu nghiệp vụ đến hợp đồng API

Khách bấm thanh toán, mất kết nối rồi gửi lại đơn. API phải ghi nhận đúng một đơn cho cùng một mã yêu cầu. Trước khi chọn Lambda hay DynamoDB, hãy chốt ba điểm với phía gọi: ai cấp mã yêu cầu, hai payload nào được coi là cùng giao dịch, và API trả gì khi gặp lại mã cũ. Bài này luyện các kỹ năng phát triển, bảo mật, kiểm thử và tìm lỗi trong [exam guide DVA-C03](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/).

## 2. SDK, quyền và vòng đời của một lần gọi

| Quyết định | Cách thực hiện và hệ quả |
|---|---|
| SDK nhận danh tính từ đâu? | SDK for JavaScript v3 trên Node.js dùng credential provider chain. Khi phát triển cục bộ, dùng profile IAM Identity Center đã đăng nhập. Trên Lambda, dùng temporary credentials của execution role. Khi cùng tồn tại nhiều nguồn, biến môi trường có thể khiến ứng dụng sử dụng một danh tính khác dự kiến. |
| Xử lý lỗi tạm thời ra sao? | Đặt ngân sách timeout cho cả yêu cầu. Standard retry của SDK áp dụng backoff với jitter cho các lỗi có thể retry. Thêm vòng retry ở mọi tầng có thể nhân số lần gọi. Validation error cần sửa đầu vào. Với timeout sau một lần ghi, kết quả commit ở phía dịch vụ có thể chưa xác định được từ phía client. |
| Dùng API DynamoDB nào? | GetItem khi có đủ primary key, Query khi biết partition key, UpdateItem cho thay đổi nguyên tử một item. ConditionExpression bảo vệ một điều kiện khi ghi. TransactWriteItems phù hợp khi nhiều thay đổi trong DynamoDB phải cùng thành công. Tiếp tục các trang Query qua LastEvaluatedKey ngay cả khi filter trả một trang rỗng. |
| Đóng gói Lambda thế nào? | Published version cố định code và phần cấu hình được version hóa. Alias có tên ổn định để API gọi phiên bản đang phục vụ. Layer là dependency được version hóa cho function dạng zip. Pin version layer và đóng gói SDK nếu cần kiểm soát phiên bản. |
| Ai xử lý sự kiện lỗi? | Với asynchronous invocation của Lambda, destination có thể nhận invocation record sau thành công hoặc thất bại cuối cùng. Với SQS event source mapping, Lambda poll queue. Visibility timeout, redrive policy trên queue và partial batch response quyết định việc giao lại. |

Khởi tạo SDK client ngoài handler để tận dụng lại kết nối qua các invocation dùng lại môi trường. Chỉ đặt thông tin riêng của request trong phạm vi handler. Ghi log có cấu trúc với mã đơn và correlation ID. ADOT/OpenTelemetry có thể truyền trace context tới backend X-Ray để tách thời gian của handler khỏi thời gian gọi dịch vụ. [Credential provider chain](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-node.html) · [Lambda destinations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html) · [OpenTelemetry và X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html)

## 3. Thực hành ghi đơn hàng khi client gửi lại yêu cầu

```mermaid
flowchart LR
    C[Ứng dụng giữ request ID] --> A[API Gateway]
    A --> L[Lambda alias live]
    L -->|PutItem có điều kiện| D[(DynamoDB)]
    L -->|Đọc bản ghi khi trùng khóa| D
    L --> T[Log và trace]
```

API dùng cùng khóa khi client thử lại. Phép thử cô lập thao tác ghi của handler. Dùng Bash trong CloudShell và DynamoDB Console cùng Region. Tạo bảng on-demand riêng tên `lab-dev-orders`, partition key `request_id` kiểu String, đợi **Active**. Role cần quyền tạo, xóa bảng và thực hiện PutItem, GetItem trên bảng lab. Bảng phát sinh chi phí lưu trữ và request.

```bash
orders_table=lab-dev-orders
payload='{"request_id":{"S":"req-42"},"amount":{"N":"100"}}'
aws dynamodb put-item --table-name "$orders_table" --item "$payload" \
  --condition-expression 'attribute_not_exists(request_id)'
```

1. Lần đầu trên khóa mới thành công. Chạy lại cùng lệnh PutItem. Lần này DynamoDB trả `ConditionalCheckFailedException`.
2. Đổi số tiền thành 900 trong payload, giữ nguyên khóa và chạy lại. Điều kiện tiếp tục từ chối ghi. Kiểm tra bằng lệnh sau.

```bash
aws dynamodb get-item --table-name "$orders_table" --consistent-read \
  --key '{"request_id":{"S":"req-42"}}' --query 'Item.amount.N' --output text
```

**Nghiệm thu.** Giá trị vẫn là 100. Trong handler thật, đọc lại item rồi so dấu vân tay của nội dung nghiệp vụ. Nếu khớp, trả kết quả đã lưu. Nếu khác, trả lỗi xung đột mã. Khi hành động nghiệp vụ diễn ra ở hệ thống ngoài, cần cơ chế idempotency ở đích hoặc outbox và consumer xử lý lặp an toàn. Xóa đúng bảng lab sau bài. [DynamoDB condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

## 4. Tích hợp và kiểm thử theo lớp

| Ranh giới | Cách kiểm thử |
|---|---|
| API Gateway → Lambda | Test cả payload chuẩn, thiếu mã yêu cầu, token không hợp lệ. So request ID ở access log với log của Lambda. |
| IAM → DynamoDB | Chỉ cấp PutItem/GetItem trên ARN bảng cần dùng. Đối chiếu danh tính và Region trước khi sửa policy khi thấy AccessDenied. |
| SAM/CDK → CloudFormation | SAM mô tả function, event, alias và hỗ trợ chạy handler cục bộ. CDK tổng hợp constructs thành template. Kiểm tra output template và policy, sau đó xác nhận tích hợp trong tài khoản lab. |
| Công cụ AI → pull request | Dùng Amazon Q Developer hoặc Kiro với spec quy định lookup khi retry. Yêu cầu sinh test cho hai payload trùng và khác số tiền, review diff, chạy test và xác minh IAM action trong tài liệu. Dùng dữ liệu giả khi đưa ngữ cảnh vào công cụ. |

## 5. Chọn giao diện cho ứng dụng

| Nhu cầu | Lựa chọn | Dấu hiệu cần đổi thiết kế |
|---|---|---|
| Website gọi endpoint HTTP tạo đơn | API Gateway + Lambda | Khi có nhiều client muốn lấy các trường lồng nhau theo nhu cầu, đánh giá GraphQL. |
| Client cần GraphQL, resolver truy cập nhiều nguồn và subscription | AWS AppSync | Với một phép đọc DynamoDB đơn giản, cân nhắc resolver trực tiếp để giảm một lần gọi Lambda. |
| Đội frontend cần hosting và tích hợp auth/data vào web hoặc mobile | AWS Amplify | Quyền truy cập backend và hợp đồng API vẫn cần thiết kế, dù trợ lý sinh code hoặc thư viện client đã tạo sẵn các lời gọi. |
| Đơn cần xử lý lâu sau khi API phản hồi | SQS và worker có xử lý lặp an toàn | Trả mã tiếp nhận và cung cấp trạng thái cho client. Đồng bộ hóa thanh toán cần chính sách phục hồi riêng. |

## 6. FinOps theo mỗi đơn thành công

Theo dõi Lambda duration, memory, số request, số lượt ghi/đọc DynamoDB và lượng log. So chi phí trên số **đơn duy nhất hoàn thành** dưới cùng tải. Nếu một khách retry nhiều lần, request tăng trong khi số đơn giữ nguyên. Điều chỉnh timeout và chiến lược retry trước khi mua thêm năng lực. Provisioned concurrency phù hợp khi phép đo cold start và SLO chứng minh nhu cầu.

## 7. Tìm lỗi theo bằng chứng

| Triệu chứng | Bằng chứng cần thu | Cách xử lý |
|---|---|---|
| Lệnh CLI thành công nhưng handler bị từ chối | Principal, ARN bảng, Region của execution role | So quyền của hai danh tính, điều chỉnh action/resource đúng thao tác. |
| Có hai lần thu tiền dù bảng có một item | Mã idempotency đã gửi tới nhà cung cấp thanh toán, thứ tự ghi và gọi bên ngoài | Dùng khóa xuyên suốt, lưu kết quả và đối soát giao dịch chưa rõ kết quả. |
| SQS giao lại cả batch dù một record lỗi | Log theo message ID và event source mapping | Bật ReportBatchItemFailures, trả mã của từng message thất bại và kiểm thử retry. |
| Triển khai xong nhưng client vẫn thấy hành vi cũ | ARN tích hợp, qualifier, version mà alias trỏ tới | Kiểm tra đích gọi và cấu hình alias, sau đó chạy smoke test qua API thực tế. |

## 8. Tự kiểm tra

- [ ] Giải thích vì sao timeout của client chưa đủ để kết luận một lần ghi thất bại.
- [ ] Chỉ ra lúc nào conditional write đủ và lúc nào cần transaction hoặc idempotency phía đích.
- [ ] Đề xuất một test giúp phát hiện code do AI sinh đã bỏ mất điều kiện chống ghi đè.
- [ ] Từ một trace chậm, xác định đang chờ SDK, handler hay dịch vụ phụ thuộc.

Đọc tiếp [Lambda](../Lambda_Serverless_Architecture.md), [AppSync và tích hợp API](../Other_Services_Deployment_Management.md), [phân phối phiên bản](DevOps_Deployment_Strategies_Advanced.md) và [cách truy vấn DynamoDB](../DynamoDB_NoSQL_Databases.md).
