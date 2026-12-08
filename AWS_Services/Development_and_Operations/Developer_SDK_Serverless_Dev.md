# Phát triển ứng dụng serverless với AWS SDK

**Mục tiêu ôn thi:** phục vụ **AWS Certified Developer – Associate (DVA-C03)**, trải trên các domain phát triển với dịch vụ AWS (SDK, Lambda, API Gateway, DynamoDB, Step Functions, AppSync), bảo mật ứng dụng (Cognito, IAM, token flow), triển khai (SAM, CDK, Amplify, CodeArtifact) và troubleshooting/tối ưu (X-Ray/ADOT, Powertools, mã lỗi SDK, retry), cùng phần mới về công cụ phát triển có AI (Amazon Q Developer, Kiro). Đối chiếu tên domain và tỷ trọng chính thức tại [exam guide DVA-C03](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html) hoặc [danh mục exam guide](https://docs.aws.amazon.com/aws-certification/latest/examguides/aws-certification-exam-guides.html).

## 1. Từ yêu cầu nghiệp vụ đến hợp đồng API

Khách bấm thanh toán, mất kết nối rồi gửi lại đơn. API phải ghi nhận đúng một đơn cho cùng một mã yêu cầu. Trước khi chọn Lambda hay DynamoDB, hãy chốt ba điểm với phía gọi: ai cấp mã yêu cầu, hai payload nào được coi là cùng giao dịch, và API trả gì khi gặp lại mã cũ. Bài này luyện các kỹ năng phát triển, bảo mật, kiểm thử và tìm lỗi trong [exam guide DVA-C03](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/).

### 1.1 Bản đồ chủ đề trong file

| Câu hỏi đề thi thường gặp | Chủ đề cần nắm | Mục |
|---|---|---|
| "Client nhận 429", "giảm tải backend bằng cache", "mỗi khách hàng một hạn mức" | API Gateway throttling, caching, usage plan | 2.2, 5 |
| "Người dùng đăng nhập rồi upload thẳng lên S3" | Cognito user pool + identity pool | 2.1 |
| "Retry gây trùng đơn", "SDK trả ThrottlingException" | Retry/backoff, idempotency, Powertools | 2.3, 2.5 |
| "Workflow chạy 3 ngày chờ người duyệt" vs "100.000 sự kiện IoT mỗi giây" | Step Functions Standard vs Express | 2.4 |
| "Test Lambda cục bộ", "đẩy code lên nhanh khi dev" | SAM local, sam sync, CDK diff/synth | 3 |
| "Ứng dụng mobile cần dữ liệu real-time" | AppSync subscriptions, Amplify Gen 2 | 4 |
| "Kho package nội bộ có proxy tới npm/PyPI" | CodeArtifact | 2.6 |
| "Tìm đoạn chậm trong chuỗi gọi dịch vụ" | X-Ray, ADOT, Powertools Tracer | 4, 7 |
| "Sinh unit test, nâng cấp phiên bản Java, code theo spec" | Amazon Q Developer, Kiro | 2.7 |

## 2. SDK, quyền và vòng đời của một lần gọi

| Quyết định | Cách thực hiện và hệ quả |
|---|---|
| SDK nhận danh tính từ đâu? | SDK for JavaScript v3 trên Node.js dùng credential provider chain. Khi phát triển cục bộ, dùng profile IAM Identity Center đã đăng nhập. Trên Lambda, dùng temporary credentials của execution role. Khi cùng tồn tại nhiều nguồn, biến môi trường có thể khiến ứng dụng sử dụng một danh tính khác dự kiến. |
| Xử lý lỗi tạm thời ra sao? | Đặt ngân sách timeout cho cả yêu cầu. Standard retry của SDK áp dụng backoff với jitter cho các lỗi có thể retry. Thêm vòng retry ở mọi tầng có thể nhân số lần gọi. Validation error cần sửa đầu vào. Với timeout sau một lần ghi, kết quả commit ở phía dịch vụ có thể chưa xác định được từ phía client. |
| Dùng API DynamoDB nào? | GetItem khi có đủ primary key, Query khi biết partition key, UpdateItem cho thay đổi nguyên tử một item. ConditionExpression bảo vệ một điều kiện khi ghi. TransactWriteItems phù hợp khi nhiều thay đổi trong DynamoDB phải cùng thành công. Tiếp tục các trang Query qua LastEvaluatedKey ngay cả khi filter trả một trang rỗng. |
| Đóng gói Lambda thế nào? | Published version cố định code và phần cấu hình được version hóa. Alias có tên ổn định để API gọi phiên bản đang phục vụ. Layer là dependency được version hóa cho function dạng zip. Pin version layer và đóng gói SDK nếu cần kiểm soát phiên bản. |
| Ai xử lý sự kiện lỗi? | Với asynchronous invocation của Lambda, destination có thể nhận invocation record sau thành công hoặc thất bại cuối cùng. Với SQS event source mapping, Lambda poll queue. Visibility timeout, redrive policy trên queue và partial batch response quyết định việc giao lại. |

Khởi tạo SDK client ngoài handler để tận dụng lại kết nối qua các invocation dùng lại môi trường. Chỉ đặt thông tin riêng của request trong phạm vi handler. Ghi log có cấu trúc với mã đơn và correlation ID. ADOT/OpenTelemetry có thể truyền trace context tới backend X-Ray để tách thời gian của handler khỏi thời gian gọi dịch vụ. [Credential provider chain](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-node.html) · [Lambda destinations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html) · [OpenTelemetry và X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html)

### 2.1 Cognito: user pool, identity pool và luồng token

Hai thành phần giải hai bài toán khác nhau. **User pool** trả lời câu hỏi "người này là ai": thư mục người dùng, đăng ký, đăng nhập, MFA, federation với SAML/OIDC/social và phát hành JSON Web Token. **Identity pool** (federated identities) trả lời câu hỏi "người này được làm gì trực tiếp trên AWS": đổi một token hợp lệ (từ user pool, Google, SAML…) lấy **temporary AWS credentials** qua STS, gắn với IAM role authenticated hoặc unauthenticated.

| Token | Nội dung và mục đích | Ai dùng |
|---|---|---|
| ID token | Claim về danh tính: `sub`, `email`, `cognito:groups`, thuộc tính tùy biến. Dùng để ứng dụng biết người dùng là ai. | Frontend; API Gateway Cognito authorizer khi method **không** khai báo OAuth scope |
| Access token | Claim `scope`, `cognito:groups`, `client_id`. Dùng để ủy quyền gọi API và gọi API tự phục vụ của Cognito như GetUser, ChangePassword. | API Gateway authorizer có OAuth scope, backend kiểm tra scope |
| Refresh token | Không chứa claim dùng cho ủy quyền; dùng để lấy ID/access token mới khi chúng hết hạn mà không bắt người dùng đăng nhập lại. Có thể thu hồi. | Thư viện client (Amplify) gọi token endpoint hoặc InitiateAuth với REFRESH_TOKEN_AUTH |

Thời hạn token cấu hình theo app client; giá trị mặc định và khoảng cho phép xem tại [token expiration](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-with-identity-providers.html). Backend tự kiểm JWT phải xác minh chữ ký qua JWKS của user pool, `iss`, `exp`, `token_use` và `aud`/`client_id`.

Luồng "đăng nhập rồi upload thẳng S3" chuẩn: (1) client đăng nhập user pool, nhận ID token; (2) gửi ID token cho identity pool (GetId, GetCredentialsForIdentity); (3) nhận credentials của authenticated role; (4) SDK gọi S3 PutObject. Policy của role dùng biến `${cognito-identity.amazonaws.com:sub}` để giới hạn prefix theo từng người. Lambda triggers của user pool (pre sign-up, post confirmation, pre token generation, custom auth challenge…) dùng để chặn đăng ký, đồng bộ hồ sơ hoặc thêm claim. [User pool vs identity pool](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html)

### 2.2 API Gateway: stage variables, usage plan, caching, throttling

| Tính năng | Cách hoạt động | Điểm hay bị hỏi |
|---|---|---|
| Stage variables | Cặp key/value gắn với stage, tham chiếu bằng `${stageVariables.name}` trong integration URI, mapping template, Lambda ARN. Ví dụ stage `dev` trỏ alias `dev`, stage `prod` trỏ alias `prod` của cùng function. | Phải cấp resource-based permission `lambda:InvokeFunction` cho **từng** alias được tham chiếu; thiếu thì API trả 500 do không gọi được Lambda. |
| Usage plan + API key | Gắn API key vào usage plan để đặt throttle rate, burst và quota theo ngày/tuần/tháng cho từng khách hàng. Áp dụng cho REST API. | API key **không** phải cơ chế xác thực; vẫn cần IAM, Cognito hoặc Lambda authorizer. Vượt quota hoặc throttle đều trả 429. |
| Caching | Bật cache theo stage cho REST API, TTL mặc định có thể override theo method; cache key có thể gồm header/query string. Client gửi `Cache-Control: max-age=0` để bỏ qua cache khi có quyền `execute-api:InvalidateCache`. | HTTP API không có cache tích hợp; cần CloudFront phía trước. Chi phí cache tính theo giờ và dung lượng chọn. [API caching](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html) |
| Throttling | Token bucket theo thứ tự: giới hạn per-client trong usage plan, per-method, per-stage, giới hạn account theo Region. | 429 TooManyRequests là phía API Gateway; 502 thường do Lambda proxy trả sai định dạng; 504 do integration timeout. [Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html) |
| Canary release trên stage | Chuyển một tỷ lệ request của stage sang deployment mới, có stage variables override riêng cho canary. | Khác CodeDeploy canary của Lambda alias: canary ở đây là tầng API deployment. |
| Lambda authorizer | TOKEN (một header) hoặc REQUEST (header, query, context, stage variables); trả IAM policy và có thể cache kết quả theo TTL. | Policy cache theo token có thể áp sai cho method khác nếu policy trả về chỉ cho phép đúng một method ARN. |

### 2.3 Mã lỗi SDK và retry/backoff

| Mã lỗi | Ý nghĩa | Có retry không | Cách xử lý đúng |
|---|---|---|---|
| `ThrottlingException`, `TooManyRequestsException` (Lambda), `RequestLimitExceeded` (EC2) | Vượt tốc độ gọi API | Có, với exponential backoff + jitter | Giảm tốc độ, gom batch, cache kết quả control-plane, xin tăng quota nếu tải hợp lệ |
| `ProvisionedThroughputExceededException` (DynamoDB, Kinesis) | Vượt capacity của bảng/partition hoặc shard | Có, SDK tự retry | Kiểm tra hot partition key, bật auto scaling hoặc on-demand, thêm shard, phân tán key |
| `AccessDenied` / `AccessDeniedException` | IAM, resource policy, SCP, KMS key policy hoặc permission boundary từ chối | **Không** | Xác định principal thực tế (`aws sts get-caller-identity`), đọc thông điệp lỗi chi tiết, kiểm tra từng lớp policy |
| `ValidationException`, 400 nói chung | Đầu vào sai | Không | Sửa request |
| `ConditionalCheckFailedException` | Điều kiện ghi DynamoDB sai | Không | Logic nghiệp vụ: trùng request, xung đột phiên bản |
| 5xx `InternalServerError`, `ServiceUnavailable` | Lỗi tạm thời phía dịch vụ | Có | Backoff, đảm bảo thao tác idempotent |
| `UnprocessedItems` trong BatchWriteItem | Một phần batch bị throttle, API vẫn trả 200 | Ứng dụng tự retry phần còn lại | Vòng lặp backoff trên UnprocessedItems/UnprocessedKeys |

SDK hiện đại có retry mode **standard** (mặc định) và **adaptive** (thêm client-side rate limiting), cấu hình qua `AWS_RETRY_MODE`, `AWS_MAX_ATTEMPTS` hoặc config của client. Công thức tư duy: chờ = random(0, min(cap, base × 2^attempt)) – đây là **full jitter**, tránh nhiều client retry đồng loạt. [Retry behavior](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)

### 2.4 Step Functions Standard vs Express

| Tiêu chí | Standard | Express |
|---|---|---|
| Thời gian chạy tối đa | Dài, tới một năm | Ngắn, tối đa 5 phút |
| Ngữ nghĩa thực thi | Exactly-once cho mỗi bước của workflow | Async: at-least-once; Sync: at-most-once |
| Lịch sử | Xem trong console/API sau khi chạy | Bật CloudWatch Logs để xem |
| Mẫu tích hợp | Hỗ trợ `.sync` (chờ job) và `.waitForTaskToken` (callback, duyệt thủ công) | Không hỗ trợ `.sync` và `.waitForTaskToken` |
| Giá | Theo số state transition | Theo số execution, thời lượng và bộ nhớ |
| Dùng khi | Quy trình nghiệp vụ dài, cần audit, chờ con người | Xử lý sự kiện tần suất cao, ngắn, IoT, streaming, backend API đồng bộ |

Xử lý lỗi trong state: `Retry` (ErrorEquals, IntervalSeconds, BackoffRate, MaxAttempts, JitterStrategy) rồi `Catch` chuyển sang state bù trừ – nền của **saga pattern**. Distributed Map xử lý hàng triệu object S3 song song. [Standard vs Express](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html)

### 2.5 Powertools for AWS Lambda

| Utility | Giải quyết gì | Ghi chú cấu hình |
|---|---|---|
| Logger | Log JSON có cấu trúc, tự chèn context Lambda (request ID, cold start), correlation ID từ event | Đặt `POWERTOOLS_SERVICE_NAME`, mức log qua biến môi trường; tránh log dữ liệu nhạy cảm |
| Tracer | Bọc X-Ray: tạo subsegment cho handler và method, thêm annotation/metadata, ghi lỗi | Cần bật active tracing và quyền ghi trace |
| Metrics | Ghi custom metric theo Embedded Metric Format, không gọi PutMetricData đồng bộ | Flush ở cuối invocation; chú ý cardinality của dimension |
| Idempotency | Lưu trạng thái theo khóa băm từ event (JMESPath) vào DynamoDB; lần gọi trùng trả lại kết quả đã lưu, lần gọi song song đang chạy bị từ chối | Cấu hình thời hạn bản ghi, payload validation để phát hiện cùng khóa khác nội dung, đăng ký Lambda context để xử lý timeout |
| Batch processing | Trả partial batch failure cho SQS, Kinesis, DynamoDB Streams | Bật `ReportBatchItemFailures` trên event source mapping |
| Parameters | Đọc SSM Parameter Store, Secrets Manager, AppConfig có cache | Giảm số lần gọi API và độ trễ |

Powertools có cho Python, TypeScript, Java và .NET. Idempotency của Powertools chính là bản đóng gói của lab ở mục 3: conditional write + lưu kết quả. [Powertools idempotency (Python)](https://docs.powertools.aws.dev/lambda/python/latest/utilities/idempotency/)

### 2.6 CodeArtifact

**Domain** gom các repository của tổ chức, dùng chung một KMS key và lưu mỗi asset một lần. **Repository** chứa package npm, PyPI, Maven, NuGet, generic… Một repository có thể có **upstream repository** và tối đa một **external connection** tới kho công khai như npmjs hoặc PyPI. Developer đăng nhập bằng `aws codeartifact login --tool npm --domain <d> --repository <r>`; lệnh lấy authorization token có thời hạn và ghi vào cấu hình của công cụ. Trong CodeBuild, chạy lệnh login ở phase install hoặc pre_build. **Package origin controls** chặn việc một package nội bộ bị thay thế bằng package cùng tên từ kho công khai (dependency confusion). Môi trường không có internet dùng VPC endpoint của CodeArtifact cùng S3 gateway endpoint. [CodeArtifact concepts](https://docs.aws.amazon.com/codeartifact/latest/ug/codeartifact-concepts.html)

### 2.7 Công cụ phát triển có AI: Amazon Q Developer và Kiro

| Công cụ | Năng lực chính | Cách dùng an toàn trong bài thi |
|---|---|---|
| Amazon Q Developer | Gợi ý code inline và chat trong IDE, agent sinh tính năng nhiều file, sinh unit test, review code tìm lỗi bảo mật/chất lượng, sinh tài liệu, chuyển đổi code (ví dụ nâng phiên bản Java), hỗ trợ giải thích lỗi trong AWS Console và CLI. Có reference tracking khi gợi ý giống code nguồn mở. | Coi output là bản nháp: review diff, chạy test, kiểm tra IAM action và giấy phép. Bản Pro bổ sung quản trị tập trung và customization trên codebase riêng. |
| Kiro | IDE agentic theo hướng **spec-driven**: từ prompt sinh requirements, design, danh sách task; agent hooks chạy tác vụ khi có sự kiện như lưu file; steering files lưu quy ước dự án; hỗ trợ MCP server. | Phù hợp khi đề nhấn mạnh truy vết từ yêu cầu tới code và test. Spec phải nêu ràng buộc phi chức năng: idempotency, least privilege, xử lý lỗi. |

Nguyên tắc chung: không đưa secret hay dữ liệu khách hàng thật vào prompt, dùng quyền tối thiểu cho credentials mà agent sử dụng, yêu cầu test cho mọi thay đổi do AI sinh và đặt quality gate trong pipeline. [Amazon Q Developer](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html) · [Kiro](https://kiro.dev/docs/)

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

### 3.1 Lab SAM: build, chạy cục bộ, deploy và sync

**Cảnh báo chi phí:** lab tạo Lambda, API Gateway, S3 bucket do SAM quản lý và CloudWatch Logs. Ở tải lab, chi phí rất nhỏ nhưng không bằng 0; log group và S3 bucket artifact không tự xóa nếu bỏ quên. `sam local` cần Docker trên máy.

```mermaid
flowchart LR
    T[template.yaml SAM] --> B[sam build]
    B --> L[sam local invoke và start-api]
    B --> D["sam deploy --guided"]
    D --> CF[CloudFormation stack]
    CF --> AG[API Gateway]
    AG --> FN[Lambda alias live]
    S["sam sync --watch"] -.->|cập nhật code nhanh, chỉ cho dev| FN
```

Template tối thiểu có các điểm đề hay hỏi: `Transform`, `Globals`, `AutoPublishAlias` và `DeploymentPreference` (SAM tạo CodeDeploy application để chuyển traffic canary/linear).

```yaml
AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31
Globals:
  Function:
    Runtime: python3.12
    Timeout: 10
    Tracing: Active
Resources:
  OrdersFunction:
    Type: AWS::Serverless::Function
    Properties:
      Handler: app.handler
      CodeUri: src/
      AutoPublishAlias: live
      DeploymentPreference:
        Type: Canary10Percent5Minutes
      Events:
        Api:
          Type: HttpApi
          Properties:
            Path: /orders
            Method: post
```

```bash
sam init --name lab-sam-orders --runtime python3.12 \
  --app-template hello-world --dependency-manager pip --no-interactive
cd lab-sam-orders
sam build
sam local generate-event apigateway http-api-proxy > events/http.json
sam local invoke HelloWorldFunction --event events/event.json
sam local start-api            # gọi thử http://127.0.0.1:3000/hello
sam deploy --guided            # lưu lựa chọn vào samconfig.toml
sam sync --stack-name lab-sam-orders --watch   # chỉ dùng cho môi trường dev
sam logs --stack-name lab-sam-orders --tail
```

1. `sam build` tạo thư mục `.aws-sam/build` đã cài dependency. `sam local invoke` chạy handler trong container mô phỏng runtime Lambda.
2. `sam deploy --guided` đóng gói, upload artifact lên S3 và tạo CloudFormation change set.
3. `sam sync` cập nhật code qua API dịch vụ, bỏ qua vòng CloudFormation đầy đủ để rút ngắn vòng phản hồi; vì vậy stack có thể lệch template, **không** dùng cho production. [sam sync](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-sync.html)

**Dọn dẹp:** `sam delete --stack-name lab-sam-orders` (xóa stack và artifact SAM đã upload), kiểm tra lại log group `/aws/lambda/...` và xóa nếu còn.

### 3.2 Lab CDK: đọc diff trước khi deploy

```bash
mkdir lab-cdk && cd lab-cdk
cdk init app --language typescript
cdk bootstrap                  # một lần cho mỗi account/Region: tạo stack CDKToolkit
cdk synth                      # sinh CloudFormation template vào cdk.out
cdk diff                       # so với stack đang chạy, hiện thay đổi IAM và security group
cdk deploy
cdk destroy
```

Ý nghĩa: **construct** là khối xây dựng; L1 (lớp `Cfn*`) ánh xạ 1-1 với resource CloudFormation, L2 có default hợp lý và hàm cấp quyền như `table.grantReadWriteData(fn)`, L3 là pattern ghép nhiều resource. `cdk diff` là cách review an toàn trước deploy, giống change set. Bootstrap tạo bucket, ECR repository và các role mà `cdk deploy` dùng; thiếu bootstrap là nguyên nhân phổ biến của lỗi deploy lần đầu. **Cảnh báo:** `cdk destroy` không xóa resource có RemovalPolicy RETAIN (mặc định của nhiều resource chứa dữ liệu như bảng DynamoDB, S3 bucket); xóa thủ công để tránh phát sinh phí. [CDK concepts](https://docs.aws.amazon.com/cdk/v2/guide/core-concepts.html)

## 4. Tích hợp và kiểm thử theo lớp

| Ranh giới | Cách kiểm thử |
|---|---|
| API Gateway → Lambda | Test cả payload chuẩn, thiếu mã yêu cầu, token không hợp lệ. So request ID ở access log với log của Lambda. |
| IAM → DynamoDB | Chỉ cấp PutItem/GetItem trên ARN bảng cần dùng. Đối chiếu danh tính và Region trước khi sửa policy khi thấy AccessDenied. |
| SAM/CDK → CloudFormation | SAM mô tả function, event, alias và hỗ trợ chạy handler cục bộ. CDK tổng hợp constructs thành template. Kiểm tra output template và policy, sau đó xác nhận tích hợp trong tài khoản lab. |
| Công cụ AI → pull request | Dùng Amazon Q Developer hoặc Kiro với spec quy định lookup khi retry. Yêu cầu sinh test cho hai payload trùng và khác số tiền, review diff, chạy test và xác minh IAM action trong tài liệu. Dùng dữ liệu giả khi đưa ngữ cảnh vào công cụ. |

### 4.1 AppSync: resolvers và subscriptions

| Thành phần | Cách hoạt động |
|---|---|
| Schema | Query, Mutation, Subscription; type do client chọn trường cần lấy |
| Data source | DynamoDB, Lambda, HTTP endpoint, OpenSearch, Aurora qua RDS Data API, EventBridge, hoặc None cho logic cục bộ |
| Unit resolver | Một data source, code request/response viết bằng APPSYNC_JS (JavaScript) hoặc VTL |
| Pipeline resolver | Chuỗi function chạy tuần tự, ví dụ kiểm quyền rồi ghi dữ liệu |
| Subscription | Client giữ kết nối WebSocket; thông báo được phát khi **mutation đi qua AppSync** có khai báo `@aws_subscribe`; enhanced filtering lọc phía server |
| Auth mode | API key, IAM, Cognito user pool, OIDC, Lambda; có thể kết hợp nhiều mode |
| Caching | Cache toàn API hoặc theo resolver để giảm tải data source |

Bẫy kinh điển: dữ liệu ghi thẳng vào DynamoDB (bằng Lambda khác hay console) không kích hoạt subscription; muốn thông báo thì cho nguồn ghi gọi một mutation của AppSync (ví dụ từ DynamoDB Streams qua Lambda). Với N+1 khi resolver lồng nhau gọi Lambda, dùng batch invoke. Nhu cầu pub/sub theo channel không cần GraphQL có thể dùng AppSync Events. [AppSync resolvers](https://docs.aws.amazon.com/appsync/latest/devguide/resolver-components.html)

### 4.2 Amplify Gen 2

Amplify Gen 2 định nghĩa backend bằng TypeScript trong thư mục `amplify/`: `defineAuth` (Cognito), `defineData` (AppSync + DynamoDB với authorization rule như owner/group), `defineStorage` (S3), `defineFunction` (Lambda). Bên dưới là CDK, nên có thể mở rộng bằng construct tùy ý. Mỗi developer có **cloud sandbox** riêng qua `npx ampx sandbox`; mỗi Git branch kết nối Amplify Hosting có thể triển khai một môi trường fullstack riêng. Client đọc cấu hình từ `amplify_outputs.json`. [Amplify Gen 2](https://docs.amplify.aws/react/how-amplify-works/)

### 4.3 X-Ray và ADOT trong ứng dụng serverless

| Lớp | Bật tracing thế nào |
|---|---|
| API Gateway REST | Bật X-Ray tracing ở stage |
| Lambda | Active tracing; execution role cần quyền ghi trace (managed policy AWSXRayDaemonWriteAccess); trace context ở biến `_X_AMZN_TRACE_ID` |
| SDK trong function | Instrument client bằng OpenTelemetry/ADOT layer hoặc Powertools Tracer để thấy subsegment DynamoDB, S3 |
| Step Functions, SNS, SQS | Truyền trace header để nối các đoạn trong trace map |
| EC2/ECS/EKS | Chạy ADOT collector hoặc CloudWatch agent làm điểm nhận span |

**Annotation** được index và dùng trong filter expression (ví dụ `annotation.customer_tier = "gold"`); **metadata** không index, chứa object lớn để debug. AWS khuyến nghị dùng OpenTelemetry cho instrumentation mới; xem chi tiết ở [Observability chuyên sâu](Observability_XRay_OpenTelemetry_AppSignals.md).

## 5. Chọn giao diện cho ứng dụng

| Nhu cầu | Lựa chọn | Dấu hiệu cần đổi thiết kế |
|---|---|---|
| Website gọi endpoint HTTP tạo đơn | API Gateway + Lambda | Khi có nhiều client muốn lấy các trường lồng nhau theo nhu cầu, đánh giá GraphQL. |
| Client cần GraphQL, resolver truy cập nhiều nguồn và subscription | AWS AppSync | Với một phép đọc DynamoDB đơn giản, cân nhắc resolver trực tiếp để giảm một lần gọi Lambda. |
| Đội frontend cần hosting và tích hợp auth/data vào web hoặc mobile | AWS Amplify | Quyền truy cập backend và hợp đồng API vẫn cần thiết kế, dù trợ lý sinh code hoặc thư viện client đã tạo sẵn các lời gọi. |
| Đơn cần xử lý lâu sau khi API phản hồi | SQS và worker có xử lý lặp an toàn | Trả mã tiếp nhận và cung cấp trạng thái cho client. Đồng bộ hóa thanh toán cần chính sách phục hồi riêng. |

### 5.1 Ma trận quyết định theo đề bài

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Người dùng mobile upload file thẳng lên S3 bằng quyền tạm thời | Cognito user pool + identity pool | Chỉ user pool chỉ cho JWT, S3 không nhận JWT làm credentials; IAM user cho từng khách là sai mô hình và khó xoay vòng |
| API cần xác thực người dùng đã đăng nhập, ít code | Cognito authorizer của API Gateway | Lambda authorizer cần viết, duy trì code kiểm JWT; API key không xác thực danh tính |
| Giới hạn số request theo gói dịch vụ của khách | Usage plan + API key | WAF rate-based rule chặn theo IP, không theo gói hợp đồng |
| Giảm độ trễ và tải backend cho GET lặp lại trên REST API | API Gateway stage cache | DAX chỉ tăng tốc DynamoDB; ElastiCache cần code tự quản lý cache |
| Dev và prod dùng cùng API definition, gọi alias Lambda khác nhau | Stage variables | Tạo hai API riêng gây lệch cấu hình |
| Lambda xử lý trùng sự kiện SQS gây ghi hai lần | Powertools Idempotency hoặc conditional write | Tăng visibility timeout chỉ giảm xác suất trùng, không loại bỏ at-least-once |
| Workflow chờ phê duyệt nhiều ngày | Step Functions Standard + `.waitForTaskToken` | Express tối đa 5 phút và không hỗ trợ callback token |
| Xử lý sự kiện tần suất rất cao, mỗi luồng vài giây | Step Functions Express | Standard tính tiền theo transition, đắt ở tải lớn |
| Test Lambda + API trên laptop trước khi deploy | `sam local invoke` / `sam local start-api` | Deploy lên account dev cho mỗi lần sửa chậm và tốn chi phí |
| Vòng phản hồi nhanh khi sửa code trên môi trường dev cloud | `sam sync --watch` hoặc `cdk watch` | Dùng cho production làm stack lệch template |
| Định nghĩa hạ tầng bằng ngôn ngữ lập trình, tái sử dụng pattern | CDK | SAM là mở rộng YAML; CloudFormation thuần dài dòng |
| Frontend React cần auth + data real-time nhanh | Amplify Gen 2 (AppSync + Cognito) | Tự ráp API Gateway WebSocket + DynamoDB Streams nhiều code hơn |
| Cache package npm nội bộ và proxy npmjs cho CodeBuild | CodeArtifact với external connection | S3 bucket tự dựng không hiểu giao thức package manager |
| Sinh unit test, nâng phiên bản Java cho codebase cũ | Amazon Q Developer | CodeGuru Reviewer chỉ review, không sinh code |

### 5.2 Bẫy thi

1. **"Client nhận HTTP 429 từ API Gateway"** → vượt throttle hoặc quota usage plan; xử lý bằng retry có backoff phía client, tăng limit hoặc usage plan. **Distractor:** tăng memory Lambda – sai vì 429 phát sinh trước khi tới Lambda (nếu Lambda bị throttle, API Gateway thường trả 500/502 kèm lỗi integration).
2. **"API Gateway trả 504 sau khoảng 29 giây"** → integration timeout; chuyển sang xử lý bất đồng bộ (SQS/Step Functions) và trả mã tiếp nhận. **Distractor:** tăng timeout Lambda lên 15 phút – API Gateway vẫn cắt theo giới hạn integration timeout của nó. [Quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)
3. **"Lambda proxy trả 502 Malformed Lambda proxy response"** → handler phải trả object có `statusCode` và `body` dạng chuỗi. **Distractor:** cấp thêm quyền IAM – không liên quan định dạng.
4. **"Cần temporary AWS credentials cho người dùng đã đăng nhập"** → identity pool. **Distractor:** user pool – chỉ cấp JWT, không cấp AWS credentials.
5. **"Cognito authorizer có OAuth scope nhưng request bị 401"** → client đang gửi ID token, phải gửi access token. **Distractor:** tạo lại user pool.
6. **"ProvisionedThroughputExceededException dù tổng RCU còn dư"** → hot partition; chọn partition key có cardinality cao hoặc write sharding. **Distractor:** chỉ tăng RCU toàn bảng – không xử lý được partition nóng.
7. **"BatchWriteItem trả 200 nhưng thiếu dữ liệu"** → đọc `UnprocessedItems` và retry với backoff. **Distractor:** chuyển sang strongly consistent read – không liên quan.
8. **"AccessDeniedException khi gọi KMS Decrypt từ Lambda dù role có kms:Decrypt"** → key policy chưa cho phép principal hoặc grant. **Distractor:** retry với backoff – lỗi ủy quyền không tự hết.
9. **"Subscription AppSync không nhận thông báo khi Lambda batch ghi vào DynamoDB"** → ghi phải đi qua mutation của AppSync. **Distractor:** bật DynamoDB Streams là đủ – stream không tự đẩy tới subscriber của AppSync.
10. **"Muốn publish phiên bản mới Lambda với 10% traffic trong 5 phút, tự rollback khi lỗi"** → SAM `AutoPublishAlias` + `DeploymentPreference Canary10Percent5Minutes` + alarm. **Distractor:** API Gateway canary stage – không gắn với alarm-based rollback của CodeDeploy cho Lambda alias.
11. **"Thay đổi code Lambda không có hiệu lực ở stage prod"** → integration trỏ `$LATEST` hoặc alias chưa cập nhật; dùng alias + stage variables. **Distractor:** xóa cache trình duyệt.
12. **"Không cho package công khai cùng tên thay thế package nội bộ"** → CodeArtifact package origin controls. **Distractor:** chỉ dùng private subnet cho CodeBuild – package vẫn có thể đi qua upstream.
13. **"Cần tìm request chậm theo customerId"** → thêm X-Ray **annotation** và filter expression. **Distractor:** metadata – không index nên không filter được.
14. **"Code do AI sinh chạy được nhưng phải đảm bảo không lộ secret"** → review, quét bảo mật, test và lưu secret ở Secrets Manager. **Distractor:** tin output vì do công cụ của AWS sinh ra.

## 6. FinOps theo mỗi đơn thành công

Theo dõi Lambda duration, memory, số request, số lượt ghi/đọc DynamoDB và lượng log. So chi phí trên số **đơn duy nhất hoàn thành** dưới cùng tải. Nếu một khách retry nhiều lần, request tăng trong khi số đơn giữ nguyên. Điều chỉnh timeout và chiến lược retry trước khi mua thêm năng lực. Provisioned concurrency phù hợp khi phép đo cold start và SLO chứng minh nhu cầu.

### 6.1 Đòn bẩy chi phí theo thành phần

| Thành phần | Đòn bẩy | Lưu ý |
|---|---|---|
| Lambda | Dùng Lambda Power Tuning để tìm memory tối ưu (memory tăng thì CPU tăng, duration có thể giảm); kiến trúc arm64 (Graviton) thường rẻ hơn theo GB-giây | Đo trước khi đổi; một số thư viện native cần build lại cho arm64 |
| API Gateway | HTTP API rẻ và đơn giản hơn REST API khi không cần usage plan, cache, request validation, WAF tích hợp | Đổi loại API là thay đổi kiến trúc, cần kiểm tra tính năng đang dùng |
| API cache | Chỉ bật cho endpoint có tỷ lệ hit cao; cache tính phí theo giờ dù không có request | Tắt cache ở stage dev |
| Step Functions | Express cho luồng ngắn tần suất cao; Standard cho luồng dài | Tính cả số transition do Retry tạo ra |
| CloudWatch Logs | Đặt retention cho log group, log level INFO ở prod, sampling debug log | Log của Powertools có thể bật sample rate cho debug |
| X-Ray | Sampling rule hợp lý, không trace 100% ở tải lớn | Xem [Observability](Observability_XRay_OpenTelemetry_AppSignals.md) |
| CodeArtifact | Tính theo dung lượng lưu và request; dọn package version cũ | Xóa version đang được build dùng sẽ làm hỏng build |
| AI tools | Gói Free có giới hạn sử dụng; gói Pro tính theo người dùng | Đánh giá theo năng suất đo được, không theo số dòng code sinh ra |

Retry không kiểm soát là nguồn lãng phí âm thầm: mỗi tầng retry 3 lần qua 3 tầng có thể tạo tới 27 lần gọi cho một request gốc. Đặt retry ở một tầng chính và dùng timeout budget.

## 7. Tìm lỗi theo bằng chứng

| Triệu chứng | Bằng chứng cần thu | Cách xử lý |
|---|---|---|
| Lệnh CLI thành công nhưng handler bị từ chối | Principal, ARN bảng, Region của execution role | So quyền của hai danh tính, điều chỉnh action/resource đúng thao tác. |
| Có hai lần thu tiền dù bảng có một item | Mã idempotency đã gửi tới nhà cung cấp thanh toán, thứ tự ghi và gọi bên ngoài | Dùng khóa xuyên suốt, lưu kết quả và đối soát giao dịch chưa rõ kết quả. |
| SQS giao lại cả batch dù một record lỗi | Log theo message ID và event source mapping | Bật ReportBatchItemFailures, trả mã của từng message thất bại và kiểm thử retry. |
| Triển khai xong nhưng client vẫn thấy hành vi cũ | ARN tích hợp, qualifier, version mà alias trỏ tới | Kiểm tra đích gọi và cấu hình alias, sau đó chạy smoke test qua API thực tế. |

### 7.1 Bảng triệu chứng bổ sung

| Triệu chứng | Nguyên nhân thường gặp | Cách xác minh và sửa |
|---|---|---|
| 429 không đều, tập trung một khách hàng | Usage plan của API key đó đạt rate hoặc quota | Xem usage của API key, nâng plan hoặc hướng dẫn client backoff |
| 500 sau khi thêm stage variable trỏ alias | Thiếu resource-based permission cho alias | `aws lambda get-policy --qualifier <alias>`, thêm permission `add-permission` |
| 403 "Missing Authentication Token" | Gọi sai path/method hoặc chưa deploy API tới stage | Kiểm tra resource path, tạo deployment mới |
| Cognito trả "NotAuthorizedException: Invalid Refresh Token" | Refresh token hết hạn hoặc bị thu hồi, sai app client | Bắt người dùng đăng nhập lại; kiểm tra thời hạn refresh token và app client ID |
| Upload S3 qua identity pool bị AccessDenied | Policy của authenticated role chưa cho prefix, hoặc dùng unauthenticated role | Kiểm tra role mapping và biến `cognito-identity.amazonaws.com:sub` |
| Lambda timeout khi gọi DynamoDB trong VPC | Không có route tới endpoint DynamoDB | Thêm VPC gateway endpoint cho DynamoDB hoặc NAT |
| Idempotency báo "already in progress" khi client retry | Lần gọi đầu chưa xong hoặc bị timeout mà bản ghi INPROGRESS chưa hết hạn | Đăng ký Lambda context cho Powertools để tính hạn theo thời gian còn lại; client retry sau backoff |
| `sam local invoke` lỗi không kết nối Docker | Docker chưa chạy hoặc user không có quyền | Khởi động Docker, kiểm tra `docker ps` |
| `cdk deploy` báo thiếu bootstrap/asset bucket | Account/Region chưa bootstrap | `cdk bootstrap aws://ACCOUNT/REGION` |
| `npm install` trong CodeBuild báo 401 với CodeArtifact | Token hết hạn hoặc login chạy sai phase | Chạy `aws codeartifact login` ở đầu build, role cần `codeartifact:GetAuthorizationToken` và `sts:GetServiceBearerToken` |
| Express workflow lỗi nhưng không thấy lịch sử | Express không lưu history như Standard | Bật logging tới CloudWatch Logs với level ERROR hoặc ALL |
| Trace X-Ray thiếu đoạn gọi DynamoDB | SDK client chưa được instrument | Bọc client bằng Powertools Tracer/OpenTelemetry instrumentation |

## 8. Cơ chế SDK và công cụ phát triển từ DVA

**Nguồn:** DVA · Sections 12, 21–28, 30; các lecture “AWS CLI Profiles”, “AWS Signature v4 Signing”, “SAM - Multiple Environments”, “CDK - Constructs” và chuỗi Step Functions/API Gateway.

### 8.1 Profiles, MFA và SigV4

Profile chọn nguồn credentials/Region, không phải ranh giới quyền: môi trường có thể override cấu hình profile tùy credential provider chain của CLI/SDK. Trước thao tác, kiểm tra identity và Region thực sự bằng lệnh chỉ đọc:

```bash
aws configure list --profile dev
aws sts get-caller-identity --profile dev --region ap-southeast-1
```

MFA cho IAM user CLI thường đi qua `GetSessionToken`; role profile có thể dùng `mfa_serial` với AssumeRole. Ưu tiên federation/Identity Center cho người dùng, không lưu khóa dài hạn trong source. SigV4 ký canonical request, string-to-sign và credential scope (date/Region/service); temporary credentials còn cần session token. Clock skew, proxy sửa header/body hoặc ký sai Region có thể gây signature mismatch. Presigned URL là bearer capability trong thời gian hiệu lực và còn chịu thời hạn credentials đã ký.

Retry **exponential backoff + jitter** cho lỗi tạm thời/throttling trong retry budget, xét SDK đã retry để tránh nhân số lần gọi. Validation/AccessDenied cần sửa request/quyền; retry không giải quyết. Retry một API ghi phải xét idempotency token/conditional write vì timeout không chứng minh lần ghi đầu thất bại. Service quota increase xử lý trần được phép tăng, không sửa hot partition hoặc lỗi downstream.

### 8.2 SAM và CDK: kiểm chứng đúng lớp

`sam local invoke` chạy event mẫu trong container; `sam local start-api` giả lập route local, không tái tạo đầy đủ IAM, authorizer, service quota hay networking production. SAM Policy Templates sinh policy dựa tài nguyên được khai báo, vẫn phải đọc output transform để tránh cấp quá rộng. DynamoDB event cần phân biệt event API với stream record; SAM + CodeDeploy gắn `AutoPublishAlias`/`DeploymentPreference` để chuyển traffic giữa versions, kèm alarm và hook.

```bash
sam build
sam local invoke OrderFunction --event events/order.json
sam local start-api
sam deploy --config-env dev --no-execute-changeset
```

Lệnh cuối **tạo change set trên AWS và có thể upload artifact**, dù chưa execute; chỉ dùng trong account lab đã chuẩn bị. `samconfig.toml` tách stack/Region/parameter của dev và prod; không đặt secret plaintext vào file. Kiểm tra change set trước khi execute, promote cùng artifact đã test.

CDK **L1** bám CloudFormation resource, **L2** thêm abstraction/default, **L3** ghép pattern nhiều resource. `cdk bootstrap` tạo tài nguyên phục vụ deploy theo environment account/Region và trust; không cần chạy lại cho mọi lần synth. `synth` tạo template, `diff` cho thấy thay đổi, `deploy` tác động stack. Assertions kiểm tra invariant như encryption/IAM/resource count; snapshot test đơn thuần dễ chấp nhận lại lỗi khi refresh snapshot. Local test không chứng minh service integration đã đúng.

KMS Encryption SDK dùng envelope encryption và có lựa chọn data key caching; giới hạn age/messages/bytes, bảo vệ plaintext cache và hiểu độ trễ thu hồi quyền. Xem [KMS](../KMS_Security_Encryption.md) thay vì tự viết lại cơ chế cache.

### 8.3 Liên kết các chuyên đề serverless

- [Lambda](../Lambda_Serverless_Architecture.md): version/alias, ESM, Destinations và DLQ.
- [API Gateway/Cognito/Step Functions](../APIGateway_Cognito_StepFunctions.md): VTL/OpenAPI, canary stage, callback token, Activity và Retry/Catch.
- AppSync resolver phân biệt unit với pipeline; GraphQL schema không tự giới hạn item tenant nào được đọc. Authorization ở field/resolver/data source và subscription phải theo cùng mô hình danh tính; IAM role gọi data source không được thay cho kiểm tra user.

## 9. Tự kiểm tra

- [ ] Giải thích vì sao timeout của client chưa đủ để kết luận một lần ghi thất bại.
- [ ] Chỉ ra lúc nào conditional write đủ và lúc nào cần transaction hoặc idempotency phía đích.
- [ ] Đề xuất một test giúp phát hiện code do AI sinh đã bỏ mất điều kiện chống ghi đè.
- [ ] Từ một trace chậm, xác định đang chờ SDK, handler hay dịch vụ phụ thuộc.

- [ ] Vẽ luồng token từ đăng nhập user pool đến lúc SDK có credentials gọi S3 qua identity pool.
- [ ] Phân biệt ID token, access token, refresh token và nói token nào gửi tới Cognito authorizer khi method có OAuth scope.
- [ ] Giải thích 429, 502, 504 của API Gateway và nơi cần sửa cho từng mã.
- [ ] Cấu hình stage variables trỏ alias Lambda và liệt kê quyền cần thêm.
- [ ] Chọn retry mode, giải thích full jitter và xử lý UnprocessedItems.
- [ ] Chọn Standard hay Express cho ba workflow: duyệt hợp đồng, xử lý clickstream, API đồng bộ dưới 5 giây.
- [ ] Viết template SAM có AutoPublishAlias, DeploymentPreference và chạy sam local invoke.
- [ ] Giải thích vì sao sam sync không dùng cho production và cdk diff dùng để làm gì.
- [ ] Cấu hình Powertools Idempotency và nói rõ điều gì xảy ra khi cùng khóa nhưng khác payload.
- [ ] Thiết lập CodeArtifact có upstream tới kho công khai và chặn dependency confusion.
- [ ] Giải thích vì sao subscription AppSync không nhận dữ liệu ghi thẳng vào DynamoDB.
- [ ] Đặt annotation X-Ray để lọc trace theo khách hàng.
- [ ] Mô tả quy trình review code do Amazon Q Developer hoặc Kiro sinh ra trước khi merge.

Đọc tiếp [Lambda](../Lambda_Serverless_Architecture.md), [AppSync và tích hợp API](../Other_Services_Deployment_Management.md), [phân phối phiên bản](DevOps_Deployment_Strategies_Advanced.md) và [cách truy vấn DynamoDB](../DynamoDB_NoSQL_Databases.md). Xem thêm [API Gateway, Cognito và Step Functions](../APIGateway_Cognito_StepFunctions.md), [CI/CD](../CI_CD_Developer_Tools.md) và [Observability chuyên sâu](Observability_XRay_OpenTelemetry_AppSignals.md).
