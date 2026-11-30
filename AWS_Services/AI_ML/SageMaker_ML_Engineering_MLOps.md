# SageMaker AI từ dữ liệu huấn luyện đến mô hình đang phục vụ

## 1. Xác định tiêu chí nghiệp vụ trước khi train

Cửa hàng dự đoán đơn dễ bị giao trễ để nhân viên gọi xác nhận. False negative (FN) làm mất cơ hội can thiệp. False positive (FP) làm tăng số cuộc gọi và tải của đội vận hành. Chia tập test theo thời điểm, thống nhất chi phí FN/FP và quy định chính sách phê duyệt trước khi so model. Ghi thêm latency và số dự đoán/giây mà hệ thống thật cần. Bài phục vụ các phần chuẩn bị dữ liệu, phát triển model, triển khai và vận hành trong [exam guide MLA-C02](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/).

## 2. Chuỗi dữ liệu, training và đánh giá

**Khi thực hành bằng tài khoản mới (11/2026).** Từ ngày 30/07/2026, AWS dừng mở Ground Truth, Clarify và Model Monitor cho khách hàng mới. Khi học một hệ thống đã dùng các tính năng này, hãy xác định đầu vào, baseline và bằng chứng đầu ra theo bảng dưới. Với bài tập cửa hàng, có thể lấy nhãn từ biên nhận giao hàng và tự tính sai số theo từng vùng mà không cần bật các tính năng trên. [Thông báo về các tính năng SageMaker AI](https://aws.amazon.com/sagemaker/ai/features/)

| Giai đoạn | Quyết định kỹ thuật | Bằng chứng cần giữ |
|---|---|---|
| Thu thập và gán nhãn | Ground Truth hỗ trợ quy trình gán nhãn bằng con người. Định nghĩa thống nhất thế nào là giao trễ, kiểm tra mẫu bất đồng giữa người gán nhãn. Với nhãn phát sinh tự nhiên, lấy thời điểm giao thật từ nghiệp vụ. | Dữ liệu nguồn, phiên bản hướng dẫn gán nhãn, tỷ lệ đồng thuận và thời điểm nhãn xuất hiện. |
| Feature engineering | Dùng Processing job để làm sạch và biến đổi. Chỉ fit imputation/scaler trên train. Khi tạo feature cho đơn hôm qua, join thuộc tính đã biết trước thời điểm dự đoán. | Mã transform, schema, timestamp, manifest hoặc phiên bản dữ liệu và cách tách train/validation/test. |
| Feature Store | Offline store phục vụ lịch sử cho training và phân tích. Online store phục vụ lookup độ trễ thấp theo record identifier. Quản lý event time để dựng feature tại đúng thời điểm và theo dõi độ mới của bản ghi online. | ID, event time, feature definition và kiểm tra parity giữa training và serving. [Feature Store](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html) |
| Training và HPO | Training job xuất model artifact về S3. Hyperparameter tuning thử nhiều cấu hình dựa trên objective metric của validation. Giữ test độc lập cho đánh giá cuối. Distributed data parallel chia mini-batch và đồng bộ gradient. Model parallel chia mô hình nếu một thiết bị thiếu bộ nhớ. | URI/digest của image, cấu hình job, hyperparameters, seed, artifact và kết quả trên từng tập. |
| Đánh giá | So với baseline nghiệp vụ, dựng confusion matrix, đo precision/recall theo từng vùng bán hàng. Với nhãn hiếm, xem precision-recall khi thay đổi threshold. Clarify hỗ trợ phân tích bias và attribution; các chênh lệch cần kiểm tra phân bố mẫu, chất lượng nhãn và tác động thật. | Báo cáo metrics/slice, ngưỡng chọn, điều kiện đưa model vào registry và người duyệt. |

Với tác vụ dùng foundation model, chốt bộ ví dụ đánh giá cố định và tiêu chí chất lượng đầu ra. Nếu lỗi do thiếu dữ kiện mới, đánh giá retrieval trước khi quyết định fine-tune. Khi so nhiều mô hình, ghi cả chất lượng, latency, chi phí mỗi yêu cầu cùng phiên bản prompt và dữ liệu. [RAG và nền tảng dữ liệu](../Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md)

## 3. Pipeline và lab chọn ngưỡng triển khai

```mermaid
flowchart LR
    S[S3 và offline features] --> P[Processing và validation]
    P --> T[Training và tuning]
    T --> E[Evaluation trên tập giữ riêng]
    E --> G{Đạt điều kiện?}
    G -->|Có| R[Model Registry]
    G -->|Chưa| D[Xem lại dữ liệu và lỗi]
    R --> A[Phê duyệt và triển khai]
    A --> M[Giám sát dữ liệu và dự đoán]
    M --> P
```

**Bài tập.** Trong bước evaluation của SageMaker Pipelines, container có thể xuất báo cáo JSON để ConditionStep đọc. Thử phần tính metric ở máy cá nhân trước. Mở PowerShell, chạy khối bên dưới trong bộ nhớ. Giả sử bỏ lỡ một đơn trễ tốn 5 đơn vị, gọi nhầm tốn 1. Hai ngưỡng được xem xét trên một tập validation nhỏ có nhãn `1` là trễ.

```powershell
$deliveries = @(
  @{Label=1; Score=0.91}, @{Label=0; Score=0.81},
  @{Label=1; Score=0.42}, @{Label=0; Score=0.35},
  @{Label=0; Score=0.12}, @{Label=0; Score=0.07}
)
foreach ($threshold in 0.40, 0.80) {
  $tp = 0
  $fp = 0
  $fn = 0
  foreach ($delivery in $deliveries) {
    $call = $delivery.Score -ge $threshold
    if ($call -and $delivery.Label -eq 1) { $tp++ }
    if ($call -and $delivery.Label -eq 0) { $fp++ }
    if (!$call -and $delivery.Label -eq 1) { $fn++ }
  }
  [pscustomobject]@{
    Threshold=$threshold; TruePositive=$tp; FalsePositive=$fp
    FalseNegative=$fn; Calls=($tp + $fp); Cost=(5 * $fn + $fp)
  }
}
```

| Threshold | TP | FP | FN | Cuộc gọi | Chi phí sai số |
|---|---:|---:|---:|---:|---:|
| 0,40 | 2 | 1 | 0 | 3 | 1 |
| 0,80 | 1 | 1 | 1 | 2 | 6 |

**Nghiệm thu.** Chọn 0,40 khi chỉ tối thiểu hóa chi phí sai số trong hai ứng viên. Nếu ca trực chỉ thực hiện được hai cuộc gọi, giải thích vì sao 0,80 khả thi trong hai ngưỡng đã thử. Ghi quyết định vào một báo cáo cùng giới hạn là tập validation chỉ có sáu đơn. Tập test tách riêng sẽ cho ước lượng cuối trước khi triển khai. **Dọn dẹp:** đóng phiên PowerShell. Lab không tạo tài nguyên AWS.

## 4. Từ thí nghiệm đến version có thể phát hành

| Công cụ | Artifact hoặc quyết định chính | Cách kết hợp |
|---|---|---|
| Managed MLflow | Experiment, run, params, metrics, artifact và so sánh các lần thử | Dùng cùng định nghĩa metric cho các run. Lưu data reference, code revision và image digest để tái tạo. [MLflow trên SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html) |
| SageMaker Pipelines | DAG gồm Processing, Training, Evaluation, Condition và RegisterModel | Chỉ register khi báo cáo vượt gate nghiệp vụ. Theo dõi step nào bị lỗi và input của lần chạy đó. |
| Model Registry | Model package group, version, model artifacts, metadata và approval status | Người duyệt kiểm tra bằng chứng và đổi trạng thái. Pipeline phát hành đã cấu hình mới thực hiện deploy version được duyệt. [Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html) |
| Model Monitor và CloudWatch | Baseline, báo cáo theo lịch và metric/cảnh báo | Data capture ghi input/output phù hợp vào S3. So schema/phân bố với baseline để phát hiện data drift. Để đo model quality thực tế, thu nhãn đến muộn và ghép với prediction ID. [Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) |

## 5. Chọn cách inference

| Yêu cầu đầu vào | Lựa chọn để đánh giá | Điểm đánh đổi |
|---|---|---|
| Checkout đòi phản hồi đồng bộ với P95 chặt, tải liên tục | Real-time endpoint, load test production variant và autoscaling | Cần duy trì capacity và quan sát thời gian scale-out. |
| Traffic thưa, chấp nhận cold start | Serverless inference nếu model và tính năng cần thiết được hỗ trợ | Đo cold start, memory và concurrency trên payload thật trước khi chốt SLO. |
| Request xử lý lâu, client chấp nhận lấy kết quả sau | Asynchronous inference với input/output ở S3 | Cần theo dõi backlog, thời gian chờ và thông báo hoàn tất. |
| Dự đoán cả danh sách khách hằng đêm | Batch Transform job | Hoàn thành trong cửa sổ batch, không duy trì endpoint giữa hai lần chạy. |

Shadow test cho phép quan sát latency/lỗi của candidate trên traffic mẫu mà người dùng vẫn nhận kết quả của model đang phục vụ. A/B test phục vụ kết quả của các variant thật và cần thiết kế phép đo tác động. [Các phương án inference của SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

## 6. FinOps suốt vòng đời ML

Đặt số trial và thời lượng tối đa khi tuning. Đo xem thời gian train giảm đủ bù chi phí thêm instance và đồng bộ gradient hay chưa. Managed Spot Training phù hợp với job có khả năng checkpoint và tiếp tục sau gián đoạn. Tách chi phí training khỏi chi phí serving. Với real-time endpoint, theo dõi utilisation, số request hoàn thành, latency và thời gian capacity nhàn rỗi. Khi kết thúc thí nghiệm có cloud resources, xóa endpoint thử và kiểm tra storage của artifact, dữ liệu capture và dịch vụ MLflow còn chạy.

## 7. Tìm nguyên nhân theo triệu chứng

| Quan sát | Câu hỏi phân biệt nguyên nhân | Hành động |
|---|---|---|
| Offline gần hoàn hảo, production sai rõ rệt | Một feature có chứa thông tin chỉ có sau khi giao hàng? Phép chia tập có trộn dữ liệu tương lai? | Tạo lại point-in-time dataset, chia theo thời gian và chạy baseline. |
| Phân bố input đổi nhưng chưa có nhãn mới | Thay đổi ở mọi khách hay do tăng tỷ trọng của một vùng? | So theo slice, kiểm tra schema và nguồn dữ liệu. Chờ ground truth để xác định biến động chất lượng. |
| Endpoint phản hồi chậm dưới tải | ModelLatency cao hay OverheadLatency cao? Có hàng đợi, lỗi container, thiếu CPU/GPU/memory? | So metric theo variant với log container, load test có kiểm soát rồi điều chỉnh model/instance/scaling. |
| Model được duyệt nhưng vẫn thấy dự đoán kiểu cũ | EndpointConfig tham chiếu version nào, deployment pipeline có chạy sau sự kiện approval? | Đối chiếu tên endpoint, variant, version artifact và log của bước deploy. |

## 8. Tự kiểm tra

- [ ] Giải thích vì sao một feature hợp lệ trong báo cáo cuối tháng có thể gây leakage khi dùng dự đoán lúc đặt hàng.
- [ ] Lập điều kiện phê duyệt có cả chất lượng, số lượt gọi phù hợp ca trực và latency.
- [ ] Chọn inference cho một báo cáo chạy qua đêm và một API đồng bộ, nêu bằng chứng cần thu.
- [ ] Khi có drift, phân biệt lỗi schema, thay đổi population và suy giảm chất lượng có nhãn.

Ôn tiếp [nền tảng ML và responsible AI](../AI_ML_Fundamentals_Responsible_AI.md), [dịch vụ AI/ML](../AI_Machine_Learning_Services.md) và [nền tảng dữ liệu](../Data_Engineering/Data_Engineering_Fundamentals.md).
