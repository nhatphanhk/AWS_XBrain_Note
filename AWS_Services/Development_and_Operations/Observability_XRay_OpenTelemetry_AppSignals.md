# Observability chuyên sâu: CloudWatch, X-Ray, OpenTelemetry và Application Signals

**Mục tiêu ôn thi:** phục vụ **DVA-C03** (troubleshooting và tối ưu: instrumentation, X-Ray, log có cấu trúc, EMF), **SOA-C03** (domain giám sát, logging, phân tích, khắc phục và tối ưu hiệu năng: CloudWatch agent, alarm, dashboard, Logs Insights) và **DOP-C02** (Domain 4 *Monitoring and Logging*, Domain 5 *Incident and Event Response*: OAM cross-account, anomaly detection, composite alarm, SLO). Exam guide: [DVA-C03](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html) · [SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03.html) · [DOP-C02](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html).

## 1. Bài toán: "hệ thống chậm" nhưng không ai biết chậm ở đâu

Thứ Hai, 9 giờ sáng, đội hỗ trợ báo khách hàng ở Hà Nội không thanh toán được. Dashboard EC2 xanh, CPU 30%. Lambda không có lỗi. Sau 40 phút mới phát hiện một bảng DynamoDB bị throttle ở partition nóng, còn retry của SDK kéo latency p99 lên 8 giây. Bài toán observability là rút ngắn quãng đường từ **triệu chứng người dùng** tới **nguyên nhân** bằng ba loại tín hiệu:

| Tín hiệu | Trả lời câu hỏi | Dịch vụ AWS chính |
|---|---|---|
| Metrics | Có gì bất thường, bao nhiêu, xu hướng ra sao | CloudWatch metrics, Managed Prometheus |
| Logs | Chuyện gì đã xảy ra với request cụ thể | CloudWatch Logs, Logs Insights |
| Traces | Thời gian bị tiêu ở dịch vụ nào trong chuỗi gọi | X-Ray, ADOT/OpenTelemetry, Application Signals |
| Trải nghiệm người dùng | Người dùng thật/giả lập thấy gì | Synthetics, RUM, Internet Monitor |

Nguyên tắc: đo từ phía người dùng trước (SLO), rồi đi xuống service, rồi tới tài nguyên. Alarm trên triệu chứng (lỗi, latency) đáng tin hơn alarm trên nguyên nhân giả định (CPU).

### 1.1 Bản đồ dịch vụ theo câu hỏi đề thi

| Từ khóa đề bài | Dịch vụ |
|---|---|
| "Memory, disk usage của EC2" | CloudWatch agent |
| "Đếm số dòng ERROR trong log rồi cảnh báo" | Metric filter + alarm |
| "Stream log real-time sang OpenSearch/Kinesis/Lambda" | Subscription filter |
| "Truy vấn ad hoc log" | Logs Insights |
| "Che số thẻ tín dụng trong log" | Log data protection policy |
| "Giảm alarm noise" | Composite alarm |
| "Ngưỡng thay đổi theo giờ trong ngày" | Anomaly detection alarm |
| "Dashboard tập trung cho nhiều account" | CloudWatch cross-account observability (OAM) |
| "Tìm dịch vụ gây chậm trong microservices" | X-Ray trace map, Application Signals |
| "Kiểm tra endpoint mỗi 5 phút từ bên ngoài" | Synthetics canary |
| "Đo trải nghiệm trình duyệt người dùng thật" | CloudWatch RUM |
| "Top 10 IP gọi nhiều nhất" | Contributor Insights |
| "Prometheus/Grafana có sẵn" | Amazon Managed Service for Prometheus, Amazon Managed Grafana |

## 2. Khái niệm cốt lõi

### 2.1 CloudWatch metrics

| Khái niệm | Ý nghĩa | Điểm thi |
|---|---|---|
| Namespace | Vùng chứa metric, ví dụ `AWS/EC2`, `AWS/Lambda`, custom `Orders/App` | Namespace `AWS/` dành cho dịch vụ AWS |
| Dimension | Cặp name/value định danh metric, ví dụ `InstanceId`, `FunctionName` | Mỗi tổ hợp dimension là một metric riêng (tính phí riêng với custom metric) |
| Resolution | Standard 60 giây; **high-resolution** tới 1 giây qua `StorageResolution=1` | Alarm high-resolution có thể dùng period 10 hoặc 30 giây |
| Retention | Dữ liệu chi tiết được gộp dần sang độ phân giải thấp hơn theo thời gian, tổng lưu tới khoảng 15 tháng | [Metric retention](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html) |
| EC2 monitoring | Basic: 5 phút; detailed: 1 phút (có phí) | Memory, disk usage, process không có sẵn: cần CloudWatch agent |
| Statistic, percentile | Sum, Average, Min, Max, SampleCount, p50/p90/p99 | Latency nên alarm theo p99, không theo Average |
| Metric math | Biểu thức trên nhiều metric, ví dụ tỷ lệ lỗi = errors/invocations × 100 | Alarm được trên kết quả metric math |
| Metrics Insights | Truy vấn SQL trên metric, ví dụ top function theo lỗi | Dùng trong dashboard và alarm |

**Embedded Metric Format (EMF):** ứng dụng ghi một dòng log JSON có khối `_aws` mô tả metric; CloudWatch Logs tự trích xuất thành metric bất đồng bộ. Lợi ích: không gọi PutMetricData đồng bộ (không thêm latency, không lo throttle API), log và metric cùng nguồn. Powertools Metrics và Lambda Insights dùng EMF.

```json
{
  "_aws": {
    "Timestamp": 1764547200000,
    "CloudWatchMetrics": [{
      "Namespace": "Orders/App",
      "Dimensions": [["Service"]],
      "Metrics": [{ "Name": "CheckoutLatency", "Unit": "Milliseconds" }]
    }]
  },
  "Service": "checkout",
  "CheckoutLatency": 182,
  "orderId": "ord-123"
}
```

Trường `orderId` chỉ nằm trong log, không thành dimension – đúng cách giữ cardinality thấp. [EMF specification](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format_Specification.html)

### 2.2 CloudWatch Logs

| Tính năng | Cách hoạt động | Điểm thi |
|---|---|---|
| Log group, log stream, retention | Retention mặc định là không bao giờ hết hạn; đặt theo log group | Quên retention là nguyên nhân chi phí lưu trữ tăng |
| Mã hóa | KMS key gắn ở cấp log group | Key policy phải cho phép service principal của CloudWatch Logs trong Region |
| Logs Insights | Ngôn ngữ truy vấn riêng (`fields`, `filter`, `stats`, `parse`, `sort`, `limit`), có thêm OpenSearch PPL và SQL | Tính phí theo dữ liệu quét; thu hẹp time range và log group |
| Metric filter | Biến pattern trong log thành metric | Chỉ áp cho log **mới** sau khi tạo, không quét ngược |
| Subscription filter | Stream log gần real-time tới Kinesis Data Streams, Data Firehose, Lambda, OpenSearch Service | Số subscription filter mỗi log group có giới hạn; tập trung log nhiều account dùng destination cross-account hoặc account-level subscription policy |
| Export to S3 | `CreateExportTask` theo khoảng thời gian | Không real-time; muốn liên tục dùng subscription + Firehose |
| Live Tail | Xem log đang đổ về theo thời gian thực, lọc theo pattern | Debug khi deploy; tính phí theo phút phiên |
| Data protection policy | Phát hiện và **mask** dữ liệu nhạy cảm (PII, credentials, số thẻ) bằng data identifier; có thể audit phát hiện | Xem bản gốc cần quyền `logs:Unmask` |
| Log classes | **Standard**: đầy đủ tính năng. **Infrequent Access**: giá ingest thấp hơn, phù hợp log ít truy vấn, bị giới hạn một số tính năng | Log class chọn lúc tạo log group, không đổi được sau đó. [Log classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html) |
| Log anomaly detection, pattern analysis | Tự nhóm pattern log và báo pattern bất thường | Hỗ trợ điều tra khi chưa biết tìm gì |

Ví dụ truy vấn Logs Insights tìm request chậm nhất theo route:

```
fields @timestamp, route, latencyMs, @requestId
| filter level = "INFO" and latencyMs > 1000
| stats count() as slow, pct(latencyMs, 99) as p99 by route
| sort p99 desc
| limit 20
```

### 2.3 Alarms

| Thành phần | Ý nghĩa |
|---|---|
| Trạng thái | OK, ALARM, INSUFFICIENT_DATA |
| Period, evaluation periods, datapoints to alarm | "M trong N": ví dụ 3 trong 5 datapoint vượt ngưỡng mới báo, giảm báo động giả |
| Treat missing data | missing, notBreaching, breaching, ignore – quyết định hành vi khi không có dữ liệu (ví dụ metric lỗi chỉ phát khi có lỗi thì dùng notBreaching) |
| Actions | SNS, EC2 action (stop, terminate, reboot, recover), Auto Scaling policy, Systems Manager OpsItem/Incident, Lambda |
| Composite alarm | Biểu thức AND/OR/NOT trên nhiều alarm; chỉ composite gửi thông báo, alarm con để trạng thái. Hỗ trợ **actions suppressor** để tắt tiếng khi một alarm khác (ví dụ bảo trì) đang ALARM |
| Anomaly detection | Mô hình ML học mẫu theo giờ/ngày/tuần, tạo band; alarm khi ngoài band. Có thể loại khoảng thời gian bất thường khỏi huấn luyện |
| Metric math alarm | Alarm trên biểu thức, ví dụ tỷ lệ lỗi > 5% |

[Composite alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html) · [Anomaly detection](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html)

### 2.4 Dashboards và cross-account observability (OAM)

Dashboard CloudWatch có thể hiển thị metric từ nhiều Region và nhiều account. Cách hiện đại là **CloudWatch cross-account observability** dựa trên Observability Access Manager: tạo **sink** ở **monitoring account**, tạo **link** từ mỗi **source account** tới sink và chọn loại dữ liệu chia sẻ (metrics, log groups, traces, Application Signals, Internet Monitor…). Với AWS Organizations có thể dùng CloudFormation/StackSets hoặc policy của sink cho cả OU. Monitoring account truy vấn log, xem trace và tạo alarm trên metric của source account mà không cần assume role. [Cross-account observability](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html)

### 2.5 X-Ray

| Khái niệm | Ý nghĩa |
|---|---|
| Trace | Toàn bộ hành trình một request, định danh bằng trace ID truyền qua header `X-Amzn-Trace-Id` (hoặc W3C traceparent với OpenTelemetry) |
| Segment | Công việc do một dịch vụ/compute thực hiện cho request |
| Subsegment | Chi tiết bên trong segment: lời gọi AWS SDK, HTTP, SQL, đoạn code tự định nghĩa |
| Annotation | Key-value đơn giản, **được index**, dùng trong filter expression và group |
| Metadata | Key-value bất kỳ kể cả object, **không index**, chỉ để xem khi debug |
| Sampling rule | Reservoir (số request cố định mỗi giây) + fixed rate (tỷ lệ phần trăm phần còn lại); quy tắc mặc định lấy mẫu thận trọng, có thể tạo rule theo service, URL, method với priority |
| Trace map / service map | Đồ thị dịch vụ với latency, lỗi (4xx), fault (5xx), throttle |
| Groups, Insights | Nhóm trace theo filter expression; Insights phát hiện bất thường tỷ lệ lỗi |
| Transaction Search | Lưu toàn bộ span vào CloudWatch Logs để tìm kiếm, phân tích; kết hợp lấy mẫu trace chi tiết |

Đường gửi dữ liệu: SDK/OpenTelemetry trong ứng dụng → daemon/ADOT collector/CloudWatch agent → X-Ray API. Trong Lambda bật active tracing là đủ có segment của function. AWS khuyến nghị OpenTelemetry cho instrumentation mới thay vì X-Ray SDK. [Migrate to OpenTelemetry](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html)

### 2.6 ADOT và OpenTelemetry

**AWS Distro for OpenTelemetry (ADOT)** là bản phân phối do AWS hỗ trợ của OpenTelemetry: SDK/auto-instrumentation agent cho Java, Python, .NET, JavaScript…, và **collector** nhận OTLP rồi export tới X-Ray, CloudWatch (qua EMF), Amazon Managed Service for Prometheus. Triển khai: Lambda layer, sidecar trong ECS task, EKS add-on, service trên EC2. Ưu điểm: một lần instrument, đổi backend bằng cấu hình collector; chuẩn mở tránh lock-in. CloudWatch agent bản mới cũng nhận được OTLP. [ADOT](https://aws-otel.github.io/docs/introduction)

### 2.7 Application Signals và SLO

**CloudWatch Application Signals** tự động instrument ứng dụng (EKS, ECS, EC2, Lambda) bằng ADOT SDK, thu **golden signals** theo service và operation: volume, latency, error, fault; dựng service map và liên kết sang trace, log. **SLO** định nghĩa trên một **SLI** (latency hoặc availability, hoặc metric bất kỳ), mục tiêu attainment trong khoảng thời gian (rolling hoặc calendar), theo period hoặc theo request; hệ thống tính **error budget** và có thể tạo alarm khi SLO bị vi phạm hoặc burn rate cao. [Application Signals](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Monitoring-Sections.html)

### 2.8 Giám sát trải nghiệm và mạng

| Dịch vụ | Làm gì | Khi nào chọn |
|---|---|---|
| Synthetics canaries | Script Node.js/Python (Puppeteer, Playwright, Selenium) chạy theo lịch, kiểm tra API, luồng UI, broken link, so sánh ảnh chụp; lưu screenshot/HAR vào S3 | Phát hiện sự cố trước khi người dùng báo, kể cả lúc không có traffic; endpoint private thì chạy canary trong VPC |
| CloudWatch RUM | Snippet JavaScript trong web app gửi page load, Core Web Vitals, lỗi JS, lỗi HTTP, session của người dùng thật | Đo trải nghiệm thật theo trình duyệt, quốc gia; client gửi dữ liệu nhờ Cognito identity pool hoặc cơ chế auth của app monitor |
| Internet Monitor | Đo hiệu năng và khả dụng internet giữa ứng dụng trên AWS (VPC, CloudFront, NLB, WorkSpaces) và người dùng theo city-network | Xác định sự cố do ISP/khu vực, gợi ý Region hoặc CloudFront |
| Network Flow Monitor | Agent trên EC2/EKS đo hiệu năng TCP (retransmission, round-trip time, dữ liệu truyền) giữa workload và giữa workload với dịch vụ AWS | Xác định suy giảm do mạng AWS hay do ứng dụng |
| Network Synthetic Monitor | Probe từ AWS tới đích on-premises qua Direct Connect/VPN | Giám sát kết nối hybrid |

### 2.9 Insights theo loại workload

| Tính năng | Phạm vi | Cách bật |
|---|---|---|
| Container Insights | ECS, EKS, Kubernetes trên EC2: CPU, memory, network theo cluster/service/task/pod; phiên bản enhanced observability chi tiết hơn | ECS: cài đặt account/cluster; EKS: add-on CloudWatch Observability (agent + Fluent Bit) |
| Lambda Insights | Metric hệ thống mỗi invocation: memory dùng, CPU time, init duration | Thêm Lambda Insights extension layer + quyền managed policy tương ứng |
| Contributor Insights | Rule trên log JSON/CLF tìm top-N contributor (IP, user, key) | Tạo rule; DynamoDB có Contributor Insights riêng để tìm hot key |
| Database Insights | Giám sát hiệu năng RDS/Aurora | Bật trên DB instance/cluster |

### 2.10 Managed Prometheus, Managed Grafana, CloudWatch agent

**Amazon Managed Service for Prometheus (AMP)**: workspace tương thích Prometheus, nhận remote write, truy vấn bằng PromQL, có recording/alerting rules và alert manager; thu thập bằng ADOT, Prometheus agent hoặc **managed collector** cho EKS (agentless). **Amazon Managed Grafana (AMG)**: Grafana được quản lý, đăng nhập qua IAM Identity Center hoặc SAML, data source CloudWatch, AMP, X-Ray, OpenSearch, Athena, Redshift… Chọn cặp này khi đội đã dùng PromQL/Grafana hoặc chạy Kubernetes lớn.

**CloudWatch agent** cài trên EC2/on-premises (qua Systems Manager Distributor hoặc Run Command) thu metric hệ điều hành (memory, disk, swap, procstat), log file, StatsD/collectd, trace OTLP. Cấu hình JSON tạo bằng wizard, lưu ở SSM Parameter Store để fleet dùng chung. Quyền: policy `CloudWatchAgentServerPolicy` trên instance profile; server on-premises dùng credentials qua profile. [CloudWatch agent](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html)

## 3. Kiến trúc và lab thực hành

```mermaid
flowchart LR
    U[Người dùng] --> R[RUM và Synthetics]
    U --> AG[API Gateway]
    AG --> FN[Lambda với ADOT layer]
    FN --> DB[DynamoDB]
    FN -->|log JSON và EMF| CWL[CloudWatch Logs]
    CWL -->|metric filter| CWM[CloudWatch Metrics]
    CWL -->|subscription filter| FH[Data Firehose tới S3]
    FN -->|span| XR[X-Ray và Transaction Search]
    CWM --> AL[Alarm và composite alarm]
    AL --> SNS[SNS tới on-call]
    XR --> AS[Application Signals và SLO]
    subgraph MON[Monitoring account]
      DASH[Dashboard qua OAM]
    end
    CWM -.-> DASH
    XR -.-> DASH
```

### 3.1 Lab: log có cấu trúc → metric filter → alarm → Logs Insights

**Cảnh báo chi phí:** custom metric, alarm, dữ liệu log và truy vấn Logs Insights đều tính phí; ở quy mô lab rất nhỏ nhưng **custom metric không xóa được**, chỉ ngừng phát sinh phí khi không còn gửi dữ liệu. Dùng account sandbox, Region cố định. Quyền cần: `logs:*` và `cloudwatch:*` trên tài nguyên lab.

```bash
LG=/lab/obs/orders
aws logs create-log-group --log-group-name "$LG"
aws logs put-retention-policy --log-group-name "$LG" --retention-in-days 1
aws logs create-log-stream --log-group-name "$LG" --log-stream-name app-1

aws logs put-metric-filter --log-group-name "$LG" --filter-name lab-errors \
  --filter-pattern '{ $.level = "ERROR" }' \
  --metric-transformations metricName=LabErrors,metricNamespace=Lab/Obs,metricValue=1,defaultValue=0

aws cloudwatch put-metric-alarm --alarm-name lab-obs-errors \
  --namespace Lab/Obs --metric-name LabErrors --statistic Sum \
  --period 60 --evaluation-periods 1 --threshold 1 \
  --comparison-operator GreaterThanOrEqualToThreshold --treat-missing-data notBreaching

NOW=$(($(date +%s)*1000))
aws logs put-log-events --log-group-name "$LG" --log-stream-name app-1 --log-events \
  "timestamp=$NOW,message={\"level\":\"ERROR\",\"route\":\"/checkout\",\"latencyMs\":2300}" \
  "timestamp=$NOW,message={\"level\":\"INFO\",\"route\":\"/cart\",\"latencyMs\":120}"
```

1. Đợi vài phút, chạy `aws cloudwatch describe-alarms --alarm-names lab-obs-errors --query 'MetricAlarms[0].StateValue'`. **Đạt** khi thấy `ALARM`, sau đó trở về OK vì missing data được xem là notBreaching.
2. Truy vấn Logs Insights bằng CLI:

```bash
QID=$(aws logs start-query --log-group-name "$LG" \
  --start-time $(($(date +%s)-3600)) --end-time $(date +%s) \
  --query-string 'fields route, latencyMs | filter latencyMs > 1000 | sort latencyMs desc' \
  --query queryId --output text)
sleep 5; aws logs get-query-results --query-id "$QID"
```

3. Gửi high-resolution metric và xem trong console:

```bash
aws cloudwatch put-metric-data --namespace Lab/Obs --metric-name CheckoutLatency \
  --unit Milliseconds --value 180 --storage-resolution 1 --dimensions Service=checkout
```

4. Tùy chọn: mở **Live Tail** của log group trong console rồi chạy lại lệnh put-log-events để thấy log đổ về tức thì.

**Dọn dẹp:**

```bash
aws cloudwatch delete-alarms --alarm-names lab-obs-errors
aws logs delete-metric-filter --log-group-name "$LG" --filter-name lab-errors
aws logs delete-log-group --log-group-name "$LG"
```

### 3.2 Lab nhanh: X-Ray annotation cho Lambda

Bật active tracing cho function lab có sẵn rồi thêm annotation bằng Powertools Tracer (Python):

```bash
aws lambda update-function-configuration --function-name lab-fn --tracing-config Mode=Active
```

```python
from aws_lambda_powertools import Tracer
tracer = Tracer(service="checkout")

@tracer.capture_lambda_handler
def handler(event, context):
    tracer.put_annotation(key="customer_tier", value=event.get("tier", "standard"))
    tracer.put_metadata(key="raw_event", value=event)
    return {"statusCode": 200, "body": "ok"}
```

Trong console X-Ray/CloudWatch Traces lọc bằng `annotation.customer_tier = "gold"`. Execution role cần quyền ghi trace. **Dọn dẹp:** đặt lại `Mode=PassThrough` hoặc xóa function lab và log group của nó.

## 4. Tích hợp với dịch vụ khác

| Nguồn/đích | Tích hợp | Ghi chú |
|---|---|---|
| CloudWatch alarm → Auto Scaling | Step/simple scaling policy dựa trên alarm; target tracking tự tạo alarm | Không sửa alarm do target tracking tạo |
| Alarm → Systems Manager | Tạo OpsItem hoặc incident trong Incident Manager, chạy Automation runbook để tự khắc phục | Mẫu remediation tự động trong SOA/DOP |
| EventBridge | Sự kiện thay đổi trạng thái alarm, sự kiện AWS Health, CloudTrail API call → Lambda/SSM | Alarm state change là sự kiện, dùng để định tuyến phức tạp |
| CloudWatch Logs → Firehose → S3/OpenSearch | Lưu trữ dài hạn, phân tích bằng Athena, tìm kiếm full-text | Tập trung log nhiều account qua destination ở account log |
| CloudTrail → CloudWatch Logs | Metric filter cho API nhạy cảm (ConsoleLogin thất bại, xóa trail) | Xem [CloudWatch và CloudTrail](../CloudWatch_CloudTrail_Observability.md) |
| VPC Flow Logs → CloudWatch Logs | Contributor Insights tìm top talker; Logs Insights phân tích REJECT | Flow log cũng gửi được S3/Firehose |
| ECS/EKS → Container Insights, ADOT, AMP | Metric container, trace, Prometheus | Xem [ECS và Fargate](../ECS_Fargate_Containers.md) |
| Lambda → Lambda Insights, Powertools, ADOT layer | Metric hệ thống, log JSON, trace | Xem [Developer serverless](Developer_SDK_Serverless_Dev.md) |
| CodeDeploy/AppConfig ← alarm | Rollback tự động khi alarm ALARM | Xem [Deployment strategies](DevOps_Deployment_Strategies_Advanced.md) |
| DevOps Guru | Đọc metric CloudWatch, sự kiện deploy để sinh insight | Bổ sung, không thay alarm |
| CloudWatch Investigations | Trợ lý điều tra dùng AI, gợi ý giả thuyết từ metric, log, trace, sự kiện deploy | Kiểm tra phạm vi Region và tính năng tại [docs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations.html) |

## 5. Ma trận so sánh và quyết định

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Theo dõi memory/disk EC2 | CloudWatch agent | Detailed monitoring chỉ tăng tần suất metric hypervisor, không có memory |
| Metric độ trễ từ Lambda không thêm latency | EMF (Powertools Metrics) | PutMetricData đồng bộ thêm latency và có thể bị throttle |
| Cảnh báo khi log có "ERROR" | Metric filter + alarm | Logs Insights là truy vấn ad hoc, không chạy liên tục |
| Stream log sang OpenSearch gần real-time | Subscription filter | Export to S3 là batch, không real-time |
| Log audit giữ lâu, ít truy vấn, cần rẻ | Log class Infrequent Access hoặc Firehose → S3 | Standard tính giá ingest cao hơn cho dữ liệu ít đọc |
| Che PII trong log | Data protection policy | Tự viết Lambda lọc log trước khi ghi khó bao phủ mọi nguồn |
| Chỉ báo khi cả CPU cao **và** latency cao | Composite alarm | Hai alarm riêng gây hai thông báo, nhiều nhiễu |
| Traffic theo mùa, ngưỡng tĩnh báo sai | Anomaly detection | Ngưỡng tĩnh phải chỉnh tay liên tục |
| Một dashboard cho 50 account | OAM cross-account observability | Assume role từng account hoặc copy metric thủ công tốn công |
| Tìm service gây chậm trong chuỗi microservice | X-Ray/Application Signals | Log riêng lẻ không cho thấy quan hệ gọi |
| Lọc trace theo mã khách hàng | Annotation | Metadata không index |
| Đo SLO 99.9% availability và error budget | Application Signals SLO | Alarm đơn lẻ không tính error budget theo thời gian |
| Kiểm tra login flow mỗi 5 phút kể cả ban đêm | Synthetics canary | RUM chỉ có dữ liệu khi có người dùng thật |
| Biết người dùng mobile web ở quốc gia nào chậm | RUM | Synthetics chỉ chạy từ Region AWS |
| ISP ở một thành phố gặp sự cố | Internet Monitor | Synthetics chạy từ Region AWS, không đại diện ISP |
| Xác định độ trễ do mạng giữa EC2 với nhau | Network Flow Monitor | VPC Flow Logs không đo RTT/retransmission |
| Top khách hàng gây nhiều lỗi | Contributor Insights | Metric filter không xếp hạng theo khóa động |
| Kubernetes đã dùng PromQL và Grafana | AMP + AMG | Chuyển toàn bộ sang CloudWatch metrics đòi viết lại dashboard và rule |
| Instrument một lần, gửi nhiều backend | ADOT/OpenTelemetry | X-Ray SDK gắn với một backend |

### 5.1 Bẫy thi

1. **"Không thấy metric memory của EC2 trong CloudWatch"** → cài CloudWatch agent và cấp CloudWatchAgentServerPolicy. **Distractor:** bật detailed monitoring – chỉ đổi chu kỳ 5 phút thành 1 phút.
2. **"Metric filter tạo xong nhưng metric không có dữ liệu lịch sử"** → metric filter không xử lý log cũ; dùng Logs Insights cho quá khứ. **Distractor:** tạo lại metric filter.
3. **"Alarm INSUFFICIENT_DATA với metric lỗi chỉ phát khi có lỗi"** → treat missing data = notBreaching hoặc defaultValue=0 ở metric filter. **Distractor:** giảm period.
4. **"Cần lọc trace theo user ID"** → annotation. **Distractor:** metadata – không thể tìm kiếm.
5. **"Tập trung log nhiều account sang account log real-time"** → subscription filter tới destination cross-account (Kinesis/Firehose). **Distractor:** CreateExportTask – batch, không liên tục.
6. **"Tránh bão thông báo khi một sự cố gây 20 alarm"** → composite alarm với alarm con không có action. **Distractor:** tắt 19 alarm.
7. **"Monitoring account xem metric, log, trace của mọi account không cần assume role"** → OAM sink và link. **Distractor:** cross-account IAM role + chuyển tài khoản thủ công trên console.
8. **"Endpoint nội bộ không public cần kiểm tra định kỳ"** → Synthetics canary chạy trong VPC. **Distractor:** Route 53 health check – không gọi được endpoint private trực tiếp.
9. **"Đếm request theo route có độ trễ, không làm chậm Lambda"** → EMF. **Distractor:** PutMetricData trong handler.
10. **"Log chứa số thẻ, chỉ đội bảo mật xem bản gốc"** → data protection policy + quyền logs:Unmask. **Distractor:** mã hóa KMS log group – người có quyền đọc log vẫn thấy dữ liệu rõ.
11. **"Tracing quá đắt khi traffic tăng"** → sampling rule (reservoir + fixed rate) hoặc Transaction Search với tỷ lệ index phù hợp. **Distractor:** tắt tracing hoàn toàn.
12. **"Muốn đổi log group sang Infrequent Access để giảm chi phí"** → tạo log group mới với class IA và chuyển nguồn ghi; class không đổi được sau khi tạo. **Distractor:** sửa thuộc tính log group hiện có.

## 6. FinOps

| Hạng mục | Nguồn chi phí | Cách tối ưu |
|---|---|---|
| Custom metrics | Mỗi tổ hợp namespace + tên + dimension | Không dùng ID request/user làm dimension; gộp metric; dùng EMF với dimension ít |
| High-resolution | Metric và alarm high-resolution đắt hơn | Chỉ dùng khi cần phản ứng dưới 1 phút |
| Logs ingest | Theo GB đưa vào | Log level phù hợp, sampling debug, log class IA cho log ít đọc, lọc tại nguồn |
| Logs storage | Theo GB-tháng | Đặt retention mọi log group; archive sang S3 với lifecycle |
| Logs Insights | Theo GB quét | Thu hẹp time range, log group; dùng field index cho truy vấn thường xuyên |
| Alarms | Theo alarm, loại standard/high-resolution, anomaly detection, composite | Xóa alarm của tài nguyên đã xóa |
| X-Ray | Theo trace ghi/quét | Sampling rule; trace đủ cho phân tích |
| Synthetics | Theo lần chạy canary | Tần suất theo mức độ quan trọng; dọn artifact S3 |
| RUM | Theo số event | Sampling session |
| Container Insights, Lambda Insights, Application Signals | Tính theo metric/observation | Bật cho workload production quan trọng |
| AMP/AMG | Theo sample ingest, query, người dùng Grafana | Recording rule, giảm label cardinality |

Giá chi tiết thay đổi theo Region; luôn đối chiếu [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/). Đo **chi phí observability trên mỗi service** bằng tag và Cost Explorer, đặt mục tiêu tỷ lệ so với chi phí compute.

## 7. Troubleshooting theo triệu chứng

| Triệu chứng | Nguyên nhân thường gặp | Xác minh và sửa |
|---|---|---|
| CloudWatch agent chạy nhưng không có metric | Thiếu quyền IAM, sai Region, cấu hình chưa nạp | Log agent (`amazon-cloudwatch-agent.log`), `amazon-cloudwatch-agent-ctl -a status`, policy instance profile |
| Log từ Lambda không xuất hiện | Execution role thiếu quyền `logs:CreateLogStream`/`PutLogEvents` | Thêm AWSLambdaBasicExecutionRole |
| Metric filter không tăng | Pattern sai cú pháp với log JSON, log không phải JSON | Test pattern trong console với log mẫu |
| Alarm không kích hoạt dù đồ thị vượt ngưỡng | Statistic/period khác với đồ thị, datapoints to alarm cao, missing data | So cấu hình alarm với widget, xem alarm history |
| Alarm flapping | Period quá ngắn, ngưỡng sát baseline | Dùng M trong N, anomaly detection, composite |
| Trace bị đứt giữa các service | Header trace không được truyền, propagator khác nhau (X-Ray vs W3C) | Cấu hình propagator thống nhất trong OpenTelemetry |
| Không thấy trace nào | Sampling quá thấp, thiếu quyền xray:PutTraceSegments, collector không chạy | Kiểm tra sampling rule, IAM, log collector |
| Subscription filter tới Lambda bị lỗi | Lambda thiếu resource-based permission cho logs service, Lambda throttle | `lambda add-permission` cho principal logs, xem metric lỗi |
| Log group mã hóa KMS báo lỗi khi ghi | Key policy chưa cho phép CloudWatch Logs | Thêm statement cho service principal logs của Region |
| Dashboard monitoring account thiếu dữ liệu | Link OAM chưa chia sẻ loại dữ liệu đó | Kiểm tra link, resource types trong sink policy |
| Synthetics canary fail ngẫu nhiên | Timeout, selector UI thay đổi, endpoint private thiếu route | Xem screenshot/HAR trong S3, cấu hình VPC |
| RUM không có dữ liệu | Snippet chưa đúng app monitor, identity pool/role không cho gửi | Kiểm tra network tab trình duyệt và role |
| Chi phí CloudWatch tăng đột biến | Dimension cardinality cao, debug log bật ở prod, retention vô hạn | Cost Explorer theo usage type, rà soát metric mới |

## 8. Trace và điều phối sự kiện từ DVA/DOP

**Nguồn:** DVA · Section 20; DOP · Sections 06–07; SAP · Section 11.

X-Ray **segment** biểu diễn công việc của một service; **subsegment** chi tiết downstream call hoặc bước con. Trace context truyền qua boundary để nối đường đi; async queue cần propagation/link phù hợp, không chỉ trùng timestamp. **Annotations** được index để filter/group, **metadata** chứa chi tiết không index. Cả hai cần tránh PII/secret, đồng thời kiểm soát cardinality.

Sampling rules có ưu tiên và cơ chế chọn mẫu; không thấy trace không đồng nghĩa request không xảy ra. Logs/metrics cần giữ đủ bằng chứng cho request không sampled. X-Ray daemon nhận segment rồi gửi dịch vụ, cần IAM/network; Beanstalk/ECS/Lambda có cơ chế instrumentation/daemon khác nhau. **[Legacy / Maintenance] X-Ray SDK/Daemon** theo [bản cập nhật](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md): hướng mới ưu tiên ADOT/OpenTelemetry, còn dịch vụ X-Ray vẫn dùng được làm backend.

Synthetics chạy canary chủ động theo lịch, đo đường người dùng giả lập; CloudWatch RUM thu trải nghiệm browser thực, chịu ảnh hưởng sampling, consent/ad blocker và vị trí người dùng. Application Signals tạo service/dependency metrics và SLO khi có instrumentation phù hợp; không tự bảo đảm trace xuyên mọi hệ thống legacy. SLO phải định nghĩa SLI, cửa sổ đánh giá và budget; alarm hạ tầng CPU cao không tương đương vi phạm SLO người dùng.

**EventBridge content filtering** xét cấu trúc field, array và operator như prefix/numeric/exists theo khả năng hỗ trợ; `exists` kiểm tra leaf, không phải mọi parent object. Input transformer lấy JSONPath từ event rồi tạo target payload; transformer không phải filter, không làm request tự idempotent. Test với event thực và field thiếu/null trước khi rollout rule.

**SNS redrive policy** gắn vào subscription, lưu message khi SNS không giao được cho subscriber sau retry theo chính sách. Đó khác SQS consumer DLQ và khác Lambda async execution failure. Queue policy/KMS phải cho SNS gửi vào DLQ; metric delivery failure và alarm ở consumer cần được kiểm tra riêng.

## 9. Checklist tự kiểm tra

- [ ] Giải thích namespace, dimension và vì sao không nên dùng request ID làm dimension.
- [ ] Gửi một high-resolution metric và tạo alarm period 10 giây.
- [ ] Viết một dòng log EMF hợp lệ và giải thích lợi ích so với PutMetricData.
- [ ] Phân biệt metric filter, subscription filter, Logs Insights, Live Tail, export to S3.
- [ ] Cấu hình data protection policy và nêu quyền cần để xem bản gốc.
- [ ] So sánh log class Standard và Infrequent Access, nêu ràng buộc khi đổi class.
- [ ] Thiết kế composite alarm có actions suppressor cho khung bảo trì.
- [ ] Chọn anomaly detection hay ngưỡng tĩnh cho ba metric cụ thể.
- [ ] Mô tả sink, link của OAM và dữ liệu có thể chia sẻ.
- [ ] Phân biệt segment, subsegment, annotation, metadata; viết sampling rule cho endpoint quan trọng.
- [ ] Giải thích vai trò ADOT collector và cách gửi trace tới X-Ray, metric tới AMP.
- [ ] Định nghĩa một SLO latency trong Application Signals và giải thích error budget.
- [ ] Chọn đúng giữa Synthetics, RUM, Internet Monitor, Network Flow Monitor cho bốn tình huống.
- [ ] Bật Container Insights, Lambda Insights và nêu dữ liệu mỗi loại cung cấp.
- [ ] Tạo Contributor Insights rule tìm top IP từ log.
- [ ] Cài CloudWatch agent bằng Systems Manager với cấu hình lưu trong Parameter Store.
- [ ] Hoàn thành lab mục 3 và xác nhận đã xóa alarm, metric filter, log group.

Đọc tiếp: [CloudWatch và CloudTrail](../CloudWatch_CloudTrail_Observability.md) · [Vận hành và tự động hóa](CloudOps_Operations_Automation.md) · [Developer serverless](Developer_SDK_Serverless_Dev.md) · [Deployment strategies](DevOps_Deployment_Strategies_Advanced.md) · [Lambda](../Lambda_Serverless_Architecture.md)
