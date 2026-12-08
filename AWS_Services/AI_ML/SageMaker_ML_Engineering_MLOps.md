# SageMaker AI từ dữ liệu huấn luyện đến mô hình đang phục vụ

**Mục tiêu ôn thi:** File phục vụ **AWS Certified Machine Learning Engineer – Associate (MLA-C02)**, trọng tâm **Domain 3 – Deployment and Orchestration of ML Workflows** (chọn hạ tầng inference, tạo/scale hạ tầng, CI/CD cho ML) và **Domain 4 – ML Solution Monitoring, Maintenance, and Security** (giám sát model và hạ tầng, chi phí, bảo mật tài nguyên ML). Phần training job và tuning hỗ trợ thêm Domain 2. Đối chiếu danh sách task trong [exam guide MLA-C02](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/). Phần chuẩn bị dữ liệu và thuật toán nằm ở [ML_Data_Prep_Feature_Engineering_Training.md](ML_Data_Prep_Feature_Engineering_Training.md).

## 1. Xác định tiêu chí nghiệp vụ trước khi train

Cửa hàng dự đoán đơn dễ bị giao trễ để nhân viên gọi xác nhận. False negative (FN) làm mất cơ hội can thiệp. False positive (FP) làm tăng số cuộc gọi và tải của đội vận hành. Chia tập test theo thời điểm, thống nhất chi phí FN/FP và quy định chính sách phê duyệt trước khi so model. Ghi thêm latency và số dự đoán/giây mà hệ thống thật cần. Bài phục vụ các phần chuẩn bị dữ liệu, phát triển model, triển khai và vận hành trong [exam guide MLA-C02](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/).

### Bản đồ quyết định của một ML engineer

| Câu hỏi đề bài | Nhóm tính năng cần nghĩ tới | Mục trong file |
|---|---|---|
| Train nhanh hơn, rẻ hơn, chịu được gián đoạn | Input mode, Managed Spot Training + checkpoint, distributed training, warm pools | 2 |
| Tìm hyperparameter tốt với ngân sách giới hạn | Automatic Model Tuning: Bayesian, Hyperband, early stopping, warm start | 2 |
| Tái tạo được thí nghiệm, ai duyệt model nào | MLflow/Experiments, Model Registry, approval status | 2, 4 |
| Tự động hóa train → đánh giá → đăng ký → deploy | SageMaker Pipelines, EventBridge, CodePipeline, SageMaker Projects | 3, 4 |
| Phục vụ dự đoán đúng SLO với chi phí hợp lý | Real-time, serverless, async, batch, MME/MCE, inference components, autoscaling | 5, 6 |
| Đổi model mà không làm hỏng production | Shadow test, blue/green canary/linear, auto-rollback bằng CloudWatch alarm | 5 |
| Phát hiện model xuống cấp | Model Monitor: data quality, model quality, bias drift, feature attribution drift | 4, 7 |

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

### 2.1. Training job chuyên sâu

Một training job gồm: container image (built-in, framework hoặc BYOC), input channels, instance type/count, output path S3, hyperparameters, execution role và tùy chọn VPC/KMS. Container đọc dữ liệu tại `/opt/ml/input/data/<channel>` và ghi model vào `/opt/ml/model`; SageMaker nén thư mục này thành `model.tar.gz` trên S3. [Cách SageMaker chạy training](https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-training.html)

| Input mode | Cơ chế | Khi nào chọn |
|---|---|---|
| **File** (mặc định) | Tải toàn bộ channel từ S3 xuống storage của instance trước khi train bắt đầu | Dataset vừa với volume, thuật toán đọc file nhiều lần, cần đơn giản |
| **FastFile** | Mount S3 dưới dạng hệ thống file POSIX, stream dữ liệu khi được đọc; job bắt đầu gần như ngay | Dataset lớn, đọc tuần tự, muốn giữ code đọc file như cũ mà không chờ tải hết |
| **Pipe** | Stream dữ liệu từ S3 qua named pipe (FIFO) vào container | Thuật toán/framework hỗ trợ Pipe, dữ liệu dạng RecordIO-protobuf hoặc TFRecord; đề cũ hay gắn với "giảm thời gian khởi động, giảm dung lượng EBS" |
| **FSx for Lustre / EFS** làm data source | Mount file system có sẵn trong VPC | Train lặp nhiều epoch trên dữ liệu rất lớn, cần throughput cao và tái sử dụng giữa nhiều job; FSx for Lustre có thể liên kết với bucket S3 |

[Chọn nguồn dữ liệu và input mode](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html)

**Managed Spot Training + checkpoint.** Bật `EnableManagedSpotTraining`, đặt `MaxWaitTimeInSeconds` lớn hơn hoặc bằng `MaxRuntimeInSeconds` (thời gian chờ có Spot + thời gian chạy). Khai báo `CheckpointConfig.S3Uri`; script lưu checkpoint vào thư mục local (mặc định `/opt/ml/checkpoints`), SageMaker đồng bộ lên S3 và khôi phục về khi job tiếp tục sau gián đoạn. Script phải tự đọc checkpoint mới nhất khi khởi động, nếu không job sẽ train lại từ đầu. Billable time chỉ tính thời gian chạy thật; xem chỉ số tiết kiệm trong `describe-training-job`. [Managed Spot Training](https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html) · [Checkpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/model-checkpoints.html)

**Distributed training.**

| Vấn đề | Kỹ thuật | Ghi chú |
|---|---|---|
| **Data parallel** | **SMDDP** dùng **AllReduce** (đồng bộ gradient) và **AllGather** (đẩy giao tiếp sang CPU); hỗ trợ PyTorch DDP/`torchrun`, `mpirun`, DeepSpeed, Horovod | Luôn tận dụng tối đa **1 instance nhiều GPU** (vd `ml.p4d.24xlarge`) trước khi scale multi-node để giảm overhead mạng |
| **Model parallel** | **SMP v2** (PyTorch FSDP): **Optimizer State Sharding**, **Activation Checkpointing** (xóa & tính lại ở backward pass — đổi compute lấy VRAM), **Activation Offloading** (GPU↔CPU) | Dùng cho model > 1B tham số không vừa 1 GPU |
| **EFA & MiCS (1+ nghìn tỷ tham số)** | **Elastic Fabric Adapter (EFA)** (`FI_PROVIDER=efa`, `aws-ofi-nccl`) + **MiCS** (sharded data parallelism + EFA 400 Gbps trên UltraClusters + FSx for Lustre) | **Cluster Health Checks** tự kiểm tra GPU/NCCL trên `ml.p*` và tự thay node lỗi; **Training Compiler** đã ngừng phát triển (xung đột SM distributed libs) |

Tăng số instance chỉ có lợi khi thời gian giao tiếp gradient không lấn át thời gian tính toán; đo throughput mẫu/giây khi scale. [Distributed training](https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html)

**Warm pools.** Đặt `KeepAlivePeriodInSeconds` trong `ResourceConfig` để giữ lại hạ tầng sau khi job xong; job kế tiếp có cấu hình tương thích (instance type, count, role, VPC, image...) tái sử dụng cluster đó và bỏ qua thời gian khởi tạo. Phù hợp vòng lặp thử nghiệm nhanh. Warm pool **vẫn tính tiền** trong thời gian giữ, và cần service quota warm pool riêng. [Warm pools](https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html)

### 2.2. Automatic Model Tuning (AMT)

| Chiến lược | Cách hoạt động | Khi nào chọn |
|---|---|---|
| **Bayesian** (mặc định) | Xem kết quả các job trước để chọn cấu hình tiếp theo | Ngân sách số job có hạn, muốn hiệu quả trên số lần thử |
| **Random** | Chọn ngẫu nhiên, các job độc lập | Muốn chạy song song tối đa mà không giảm chất lượng tìm kiếm |
| **Grid** | Duyệt toàn bộ tổ hợp, chỉ dùng tham số categorical | Không gian nhỏ, cần phủ đủ mọi tổ hợp |
| **Hyperband** | Cấp tài nguyên theo vòng, dừng sớm cấu hình kém dựa trên metric trung gian | Job dài theo epoch, muốn giảm thời gian tuning; có cơ chế dừng sớm nội tại |

- `TrainingJobEarlyStoppingType=Auto` cho phép AMT dừng job có metric trung gian kém hơn các job trước (thuật toán phải phát metric theo epoch). Không dùng cùng Hyperband vì Hyperband đã tự dừng sớm.
- **Warm start**: tái sử dụng kết quả của tuning job cũ (`IDENTICAL_DATA_AND_ALGORITHM` hoặc `TRANSFER_LEARNING`) khi chỉ đổi dải tham số hoặc dữ liệu.
- Chọn **scaling type** Logarithmic cho tham số trải nhiều bậc độ lớn như learning rate.
- Objective metric đọc từ log bằng regex (với container tùy chỉnh) hoặc metric định nghĩa sẵn (built-in). Đặt `MaxNumberOfTrainingJobs`, `MaxParallelTrainingJobs` và có thể giới hạn thời gian tổng. [AMT](https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html)

### 2.3. Experiments và MLflow trên SageMaker

SageMaker Experiments (bản trong Studio Classic) ghi run, parameter, metric; **SageMaker Debugger** hiện ở **chế độ maintenance**. Hướng hiện tại là **Amazon SageMaker AI with MLflow** (tracking server/app quản lý lưu run, metrics, lineage, đồng bộ Model Registry) kết hợp **TensorBoard** (đồ thị loss, histogram trọng số, embedding projections) và **CloudWatch** (GPU/CPU/disk metrics). Nhớ tắt MLflow server khi không dùng. Ghi tối thiểu: data version/manifest, code commit, image digest, hyperparameters, seed, metric validation và artifact URI.

**Chẩn đoán hội tụ khi train (Convergence Diagnostics)**:
* **Plateau quá sớm**: learning rate quá thấp, vanishing gradient, hoặc underfitting.
* **Dao động / phân kỳ**: learning rate quá cao hoặc batch size quá nhỏ.
* **`NaN` / `Inf` (Exploding gradient)**: dữ liệu đầu vào **chưa chuẩn hóa (normalization)**.
* **GPU/CPU utilization thấp**: nghẽn I/O đĩa/mạng — tăng batch size hoặc chuyển sang FastFile / FSx for Lustre.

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

### 3.1. SageMaker Pipelines: step, điều kiện và caching

| Step | Dùng để | Bẫy hay gặp |
|---|---|---|
| `ProcessingStep` | Làm sạch, feature engineering, evaluation script | Ghi rõ output dạng `PropertyFile` nếu ConditionStep cần đọc JSON |
| `TrainingStep` / `TuningStep` | Train hoặc tuning; tuning trả về top model | Lấy artifact của best training job qua property |
| `ModelStep` | Tạo model hoặc đăng ký vào Model Registry (thay cho CreateModelStep/RegisterModel cũ) | Đặt `approval_status` mặc định `PendingManualApproval` |
| `ConditionStep` | Rẽ nhánh theo metric, ví dụ recall ≥ ngưỡng | Chỉ so sánh với giá trị đọc được từ property/parameter |
| `FailStep` | Dừng pipeline với trạng thái thất bại và thông điệp rõ | Giúp alert thay vì pipeline "Succeeded" mà không đăng ký model |
| `TransformStep` | Batch Transform trong pipeline | Dùng cho batch scoring định kỳ |
| `LambdaStep` / `CallbackStep` | Gọi Lambda ngắn, hoặc chờ hệ thống ngoài gửi token qua SQS | Callback cho phê duyệt hoặc job ngoài SageMaker |
| `QualityCheckStep` / `ClarifyCheckStep` | Tính baseline và kiểm tra drift/bias so với baseline đã đăng ký | Liên quan tới Model Monitor và Clarify |
| `EMRStep`, `NotebookJobStep` | Chạy step trên EMR hoặc notebook | Pipeline vẫn là DAG, phụ thuộc theo data dependency |

**Caching**: bật `CacheConfig(enable_caching=True, expire_after="P30D")`; khi các thuộc tính đầu vào của step không đổi, pipeline dùng lại kết quả lần chạy thành công trước. Nếu step đọc S3 URI cố định mà nội dung file đã đổi, cache vẫn có thể bị dùng lại vì tham số không đổi; hãy đưa phiên bản dữ liệu vào URI hoặc parameter. **Pipeline parameters** (`ParameterString`, `ParameterFloat`...) cho phép chạy lại cùng định nghĩa với dữ liệu/ngưỡng khác. Có thể kích hoạt pipeline bằng EventBridge Scheduler/rule hoặc API `StartPipelineExecution`. [Pipelines steps](https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps.html) · [Caching](https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-caching.html)

### 3.2. Lab 2: phê duyệt model kích hoạt sự kiện triển khai

```mermaid
flowchart LR
    P[Pipeline đăng ký version] --> R[Model Registry PendingManualApproval]
    R -->|Người duyệt đổi Approved| E[EventBridge rule]
    E --> C[CodePipeline hoặc Lambda deploy]
    C --> S[Endpoint staging]
    S -->|Smoke test đạt| PR[Endpoint production blue/green]
```

Lab chỉ tạo **model package group** và **EventBridge rule** để kiểm tra event pattern; hai tài nguyên này không có phí duy trì đáng kể, nhưng vẫn phải xóa. Dùng CloudShell, role có quyền `sagemaker:*ModelPackageGroup*` và `events:*Rule`.

```bash
group=lab-late-delivery
aws sagemaker create-model-package-group --model-package-group-name "$group" \
  --model-package-group-description "Lab MLA approval flow"

aws events put-rule --name lab-model-approved --state DISABLED --event-pattern '{
  "source": ["aws.sagemaker"],
  "detail-type": ["SageMaker Model Package State Change"],
  "detail": {"ModelPackageGroupName": ["lab-late-delivery"],
             "ModelApprovalStatus": ["Approved"]}}'

# Kiểm tra pattern với một event mẫu, không cần tạo model thật
aws events test-event-pattern --event-pattern "$(aws events describe-rule \
  --name lab-model-approved --query EventPattern --output text)" --event '{
  "id":"1","account":"111122223333","source":"aws.sagemaker","time":"2026-11-01T00:00:00Z",
  "region":"us-east-1","resources":[],"detail-type":"SageMaker Model Package State Change",
  "detail":{"ModelPackageGroupName":"lab-late-delivery","ModelApprovalStatus":"Approved"}}'
```

1. Kết quả mong đợi: `"Result": true`. Đổi `ModelApprovalStatus` trong event mẫu thành `Rejected` và chạy lại: kết quả `false`.
2. Trong hệ thống thật, version được tạo bởi `ModelStep`; người duyệt chạy `aws sagemaker update-model-package --model-package-arn <arn> --model-approval-status Approved --approval-description "..."`. Rule (ở trạng thái ENABLED) chuyển event tới CodePipeline/Lambda để deploy.

**Dọn dẹp:**

```bash
aws events delete-rule --name lab-model-approved
aws sagemaker delete-model-package-group --model-package-group-name "$group"
```

**Cảnh báo chi phí:** nếu mở rộng lab bằng cách tạo endpoint thật, endpoint real-time tính tiền theo giờ instance cho đến khi bị xóa `delete-endpoint`; xóa thêm endpoint config, model và dữ liệu data capture trên S3.

## 4. Từ thí nghiệm đến version có thể phát hành

| Công cụ | Artifact hoặc quyết định chính | Cách kết hợp |
|---|---|---|
| Managed MLflow | Experiment, run, params, metrics, artifact và so sánh các lần thử | Dùng cùng định nghĩa metric cho các run. Lưu data reference, code revision và image digest để tái tạo. [MLflow trên SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html) |
| SageMaker Pipelines | DAG gồm Processing, Training, Evaluation, Condition và RegisterModel | Chỉ register khi báo cáo vượt gate nghiệp vụ. Theo dõi step nào bị lỗi và input của lần chạy đó. |
| Model Registry | Model package group, version, model artifacts, metadata và approval status | Người duyệt kiểm tra bằng chứng và đổi trạng thái. Pipeline phát hành đã cấu hình mới thực hiện deploy version được duyệt. [Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html) |
| Model Monitor và CloudWatch | Baseline, báo cáo theo lịch và metric/cảnh báo | Data capture ghi input/output phù hợp vào S3. So schema/phân bố với baseline để phát hiện data drift. Để đo model quality thực tế, thu nhãn đến muộn và ghép với prediction ID. [Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) |

### 4.1. CI/CD cho ML với CodePipeline và EventBridge

| Thành phần | Vai trò trong MLOps | Gợi ý cấu hình |
|---|---|---|
| **SageMaker Projects** | Template (dựa trên Service Catalog/CloudFormation) tạo sẵn repo, pipeline build và pipeline deploy | Phân tách "model build" (chạy SageMaker Pipeline) và "model deploy" (CloudFormation tạo endpoint staging → prod) |
| **CodePipeline + CodeBuild** | Build container, chạy unit test, gọi `StartPipelineExecution`, triển khai stack endpoint | Thêm manual approval action trước stage production |
| **EventBridge** | Nhận event "Model Package State Change", "Training Job State Change", "Endpoint State Change", trạng thái pipeline execution | Route tới CodePipeline, Lambda, SNS; dùng EventBridge Scheduler để retrain định kỳ |
| **Model Monitor → CloudWatch** | Kết quả vi phạm phát metric/alarm | Alarm kích hoạt retrain pipeline hoặc thông báo on-call |
| **ECR** | Lưu image BYOC/inference | Bật image scanning, pin image bằng digest |
| **CloudFormation/CDK** | Hạ tầng endpoint, autoscaling, alarm dạng code | Endpoint config là bất biến, đổi model bằng cách tạo config mới rồi `UpdateEndpoint` |
| **CI/CD cho GenAI & RAG** | Quản lý version **Prompt Management**, **AgentCore versions/aliases**, **KB configs**; tự động hóa cập nhật RAG (`StartIngestionJob`) và **GenAI Regression Testing** | Chỉ coi RAG refresh thành công sau khi **ingest xong VÀ vượt qua kiểm thử chất lượng retrieval**; chạy **held-out golden dataset** chấm bằng **LLM-as-a-judge (model họ khác)** để chặn deploy nếu tụt ngưỡng; **tách biệt mã test khỏi tầm truy cập của AI** |

### 4.2. Bảo mật tài nguyên ML (Domain 4)

- **IAM execution role** của job/endpoint chỉ được đọc đúng prefix S3 và key KMS cần thiết; người dùng Studio dùng role riêng theo user profile/space. Dùng condition key như `sagemaker:VpcSubnets`, `sagemaker:VolumeKmsKey` để bắt buộc cấu hình an toàn khi tạo job.
- **VPC mode & Internet mặc định**: Notebook instance và container **mặc định bật truy cập Internet**! Để bảo mật chặt, tắt direct internet access, bật **Network Isolation** (`EnableNetworkIsolation`) và gắn **S3 Gateway Endpoint + PrivateLink Interface Endpoints** (SageMaker/ECR/CloudWatch) để container vẫn tải được dữ liệu/image mà không ra Internet.
- **Cấu trúc Container BYO (`/opt/ml/`)**: SageMaker gắn `input/` (config, hyperparams, data channels), `code/` (script chạy qua biến môi trường **`SAGEMAKER_PROGRAM`**), `output/` (lỗi), `model/` (artifact). Container inference BYO chuẩn gồm `nginx.conf` $\rightarrow$ `wsgi.py` + Gunicorn $\rightarrow$ Flask `predictor.py` mở cổng `/ping` và `/invocations`.
- **Resiliency đa AZ**: SageMaker chỉ phân bổ endpoint qua nhiều AZ nếu `instance_count >= 2` **và** cấu hình VPC có **$\ge 2$ subnets ở các AZ khác nhau**.
- **Inter-container traffic encryption** cho distributed training, đổi lại có thể chậm hơn.
- **KMS** cho volume, output S3, data capture; endpoint invocation từ client đi qua HTTPS. CloudTrail ghi lời gọi API control plane như `CreateEndpoint`, `UpdateModelPackage`.
- **SageMaker Role Manager** và **Model Cards** hỗ trợ tạo role theo persona và ghi tài liệu model. [Security trong SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/security.html)

### 4.3. Model Monitor: bốn loại giám sát

| Loại | So với cái gì | Đầu vào bắt buộc |
|---|---|---|
| **Data quality** | Thống kê và constraint của baseline từ training data | Data capture từ endpoint hoặc batch transform; baseline job |
| **Model quality** | Metric như accuracy, recall, RMSE trên dự đoán đã có nhãn | Data capture + **ground truth** do bạn upload, ghép theo inference ID |
| **Bias drift** | Chỉ số bias post-training (Clarify) so với baseline | Data capture, cấu hình facet; thường cần ground truth |
| **Feature attribution drift** | Thứ hạng đóng góp SHAP của feature so với baseline | Data capture, cấu hình Clarify SHAP baseline |

Kết quả gồm báo cáo trên S3 và metric CloudWatch; dùng alarm để cảnh báo hoặc kích hoạt retrain. Ghi chú về giới hạn khách hàng mới ở mục 2 vẫn áp dụng: nếu tài khoản không dùng được Model Monitor/Clarify, cần tự xây job Processing tính thống kê và metric tương đương. [Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) · [Clarify](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html)

## 5. Chọn cách inference

| Yêu cầu đầu vào | Lựa chọn để đánh giá | Điểm đánh đổi |
|---|---|---|
| Checkout đòi phản hồi đồng bộ với P95 chặt, tải liên tục | Real-time endpoint, load test production variant và autoscaling | Cần duy trì capacity và quan sát thời gian scale-out. |
| Traffic thưa, chấp nhận cold start | Serverless inference nếu model và tính năng cần thiết được hỗ trợ | Đo cold start, memory và concurrency trên payload thật trước khi chốt SLO. |
| Request xử lý lâu, client chấp nhận lấy kết quả sau | Asynchronous inference với input/output ở S3 | Cần theo dõi backlog, thời gian chờ và thông báo hoàn tất. |
| Dự đoán cả danh sách khách hằng đêm | Batch Transform job | Hoàn thành trong cửa sổ batch, không duy trì endpoint giữa hai lần chạy. |

Shadow test cho phép quan sát latency/lỗi của candidate trên traffic mẫu mà người dùng vẫn nhận kết quả của model đang phục vụ. A/B test phục vụ kết quả của các variant thật và cần thiết kế phép đo tác động. [Các phương án inference của SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

### 5.1. Nhiều model trên một endpoint

| Yêu cầu | Lựa chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Hàng nghìn model cùng framework (mỗi khách hàng một model), mỗi model ít được gọi | **Multi-model endpoint (MME)**: model nằm ở S3, nạp động khi request chỉ định `TargetModel` | Mỗi model một endpoint sẽ trả tiền cho rất nhiều instance nhàn rỗi; MME đánh đổi bằng cold start lần đầu nạp model |
| Vài model khác framework, gọi riêng từng model hoặc nối thành chuỗi tiền xử lý → model | **Multi-container endpoint**: gọi trực tiếp bằng `TargetContainerHostname` hoặc serial inference pipeline | MME yêu cầu cùng container phục vụ; MCE không nạp động hàng nghìn model |
| Nhiều model, mỗi model cần phân bổ CPU/GPU/memory và scale riêng trên cùng endpoint | **Inference components** | Production variant chỉ scale theo instance của cả variant; inference component có thể scale số bản sao từng model, có hỗ trợ scale về 0 bản sao |
| Chuỗi tiền xử lý $\rightarrow$ model $\rightarrow$ hậu xử lý tuần tự (2–15 containers) | **Inference Pipelines** (hỗ trợ SparkML serialized sang **MLeap** và scikit-learn; dùng được cho cả Real-time và Batch Transform) | Không cần gọi qua lại nhiều endpoint riêng lẻ |
| Mô hình lớn, cần stream token & model servers | Real-time endpoint với **DJL Serving** (AWS Deep Java Library), **TorchServe**, **Triton Inference Server** hoặc inference component (`InvokeEndpointWithResponseStream`) | Batch hoặc async không trả từng phần kết quả cho người dùng |

[Multi-model endpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html) · [Multi-container endpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-endpoints.html) · [Inference components](https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html)

### 5.2. Autoscaling endpoint

Endpoint scale qua **Application Auto Scaling** với scalable dimension `sagemaker:variant:DesiredInstanceCount` (hoặc số bản sao của inference component).

```bash
ep=lab-endpoint   # endpoint đã có sẵn, chỉ minh họa cú pháp
aws application-autoscaling register-scalable-target --service-namespace sagemaker \
  --resource-id endpoint/$ep/variant/AllTraffic \
  --scalable-dimension sagemaker:variant:DesiredInstanceCount --min-capacity 1 --max-capacity 4
aws application-autoscaling put-scaling-policy --policy-name lab-invocations \
  --service-namespace sagemaker --resource-id endpoint/$ep/variant/AllTraffic \
  --scalable-dimension sagemaker:variant:DesiredInstanceCount --policy-type TargetTrackingScaling \
  --target-tracking-scaling-policy-configuration '{"TargetValue":100,
  "PredefinedMetricSpecification":{"PredefinedMetricType":"SageMakerVariantInvocationsPerInstance"},
  "ScaleInCooldown":300,"ScaleOutCooldown":60}'
```

- **Target tracking** trên `SageMakerVariantInvocationsPerInstance` là lựa chọn mặc định; giá trị target lấy từ load test (Inference Recommender) chứ không đoán.
- **Step scaling** khi cần phản ứng mạnh theo mức vượt; **scheduled scaling** khi biết trước giờ cao điểm.
- Async endpoint có thể đặt min capacity bằng 0 và scale theo backlog (`ApproximateBacklogSizePerInstance`).
- Scale-out cần thời gian khởi tạo instance và tải model; cooldown scale-in dài hơn tránh dao động. [Autoscaling](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html)

### 5.3. Thay model an toàn: guardrails, shadow, Inference Recommender, Neo

| Kỹ thuật | Hành vi | Khi nào chọn |
|---|---|---|
| **Blue/green all-at-once** | Tạo fleet mới, chuyển toàn bộ traffic, giữ fleet cũ trong baking period để rollback | Thay đổi rủi ro thấp, cần rollback nhanh |
| **Blue/green canary** | Chuyển một phần nhỏ traffic, chờ, rồi chuyển phần còn lại | Muốn thử trên ít người dùng thật trước |
| **Blue/green linear** | Chuyển theo nhiều bước bằng nhau | Muốn tăng dần và quan sát ở từng nấc |
| **Rolling** | Thay dần theo batch instance, không cần gấp đôi capacity | Model lớn trên GPU đắt, không đủ capacity để chạy song song hai fleet |
| **Auto-rollback** | CloudWatch alarm (latency, lỗi 5xx, metric tùy chỉnh) vào ALARM trong baking period thì quay lại fleet cũ | Đi kèm mọi kiểu guardrail |
| **Shadow test** | Bản sao request tới shadow variant, người dùng chỉ nhận kết quả production | Kiểm chứng latency/lỗi/hành vi trước khi phục vụ thật |
| **Production variants A/B** | Chia traffic theo trọng số, cả hai đều trả kết quả thật | Đo tác động nghiệp vụ giữa hai model |
| **Inference Recommender** | **Instance Recommendations** (~45 phút benchmark tự động qua nhiều instance type) & **Endpoint Recommendations** (~2 giờ load test theo SLO latency/throughput riêng; yêu cầu model đã ở **Model Registry**) | Chọn instance type và cấu hình autoscaling trước khi go-live |
| **SageMaker Neo & Compression** | Biên dịch model (TensorFlow, PyTorch, ONNX, XGBoost) cho ARM/Intel/NVIDIA/Inferentia; kết hợp nén model (**Quantization** 32→16/8-bit, **Pruning**, **Distillation**) | Thiết bị edge (kèm **AWS IoT Greengrass**) hoặc tối ưu latency/bộ nhớ trên cloud |

Cấu hình guardrail nằm trong `DeploymentConfig` của `UpdateEndpoint`: `BlueGreenUpdatePolicy.TrafficRoutingConfiguration.Type` = `ALL_AT_ONCE | CANARY | LINEAR`, `TerminationWaitInSeconds` (baking) và `AutoRollbackConfiguration.Alarms`. [Deployment guardrails](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html) · [Shadow tests](https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html) · [Inference Recommender](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-recommender.html) · [Neo](https://docs.aws.amazon.com/sagemaker/latest/dg/neo.html)

### 5.4. Bẫy thi

1. **"Payload lớn, xử lý vài chục phút, client không chờ đồng bộ, muốn scale về 0 khi không có request"** → **Asynchronous inference**. Distractor: *Serverless inference* sai vì giới hạn thời gian xử lý và kích thước payload nhỏ hơn, không có GPU; *Batch Transform* sai vì không phải request theo từng sự kiện.
2. **"Chấm điểm toàn bộ 50 triệu bản ghi mỗi đêm, không cần endpoint thường trực"** → **Batch Transform**. Distractor: *Real-time endpoint + Lambda lặp gọi* sai vì trả tiền instance chạy liên tục và tự quản lý retry.
3. **"Traffic thưa, khó đoán, chấp nhận cold start, không cần GPU"** → **Serverless inference**. Distractor: *Real-time với min 1 instance* sai vì trả tiền thời gian nhàn rỗi.
4. **"SaaS có một model riêng cho mỗi khách, hàng nghìn model, cùng framework"** → **Multi-model endpoint**. Distractor: *Multi-container endpoint* sai vì dành cho số ít container khác nhau, không nạp động hàng nghìn model.
5. **"Kiểm tra model mới với traffic production mà người dùng không bị ảnh hưởng"** → **Shadow testing**. Distractor: *A/B production variants* sai vì người dùng nhận kết quả của model mới.
6. **"Triển khai dần 10% traffic, tự động rollback khi latency tăng"** → **Deployment guardrails blue/green canary + CloudWatch alarm auto-rollback**. Distractor: *Tạo endpoint mới rồi đổi DNS thủ công* sai vì không có baking period và rollback tự động.
7. **"Training job dài bị gián đoạn khi dùng Spot, mỗi lần chạy lại từ đầu"** → **Bật checkpoint lên S3 và code tự load checkpoint**. Distractor: *Tăng MaxWaitTimeInSeconds* sai vì chỉ chờ lâu hơn, vẫn mất tiến độ.
8. **"Giảm thời gian khởi động training với dataset hàng TB trên S3 mà không sửa code đọc file"** → **FastFile mode** (hoặc FSx for Lustre nếu cần đọc lại nhiều epoch tốc độ cao). Distractor: *File mode với EBS lớn hơn* sai vì vẫn phải tải hết dữ liệu trước khi train.
9. **"Tuning tốn kém, muốn dừng sớm các cấu hình kém"** → **Hyperband** hoặc **early stopping Auto với Bayesian**. Distractor: *Grid search* sai vì duyệt toàn bộ tổ hợp và chỉ hỗ trợ tham số categorical.
10. **"Phát hiện input production lệch phân bố so với training, chưa có nhãn"** → **Model Monitor data quality** (data capture + baseline). Distractor: *Model quality monitor* sai vì cần ground truth.
11. **"Chỉ deploy khi model được duyệt trong registry"** → **Model Registry approval status + EventBridge rule kích hoạt CodePipeline**. Distractor: *Lambda định kỳ poll S3 tìm model.tar.gz mới* sai vì bỏ qua quy trình duyệt và metadata.
12. **"Pipeline chạy lại tốn thời gian ở step xử lý dữ liệu không thay đổi"** → **Step caching** của SageMaker Pipelines. Distractor: *Warm pools* sai vì chỉ giữ hạ tầng training, không bỏ qua việc tính toán.
13. **"Container không được truy cập internet hay gọi ra ngoài trong khi train trên dữ liệu nhạy cảm"** → **Network isolation + VPC mode với VPC endpoints**. Distractor: *Chỉ bật KMS cho volume và output* sai vì mã hóa bảo vệ dữ liệu lưu trữ, không hạn chế đường mạng của container.

## 6. FinOps suốt vòng đời ML

Đặt số trial và thời lượng tối đa khi tuning. Đo xem thời gian train giảm đủ bù chi phí thêm instance và đồng bộ gradient hay chưa. Managed Spot Training phù hợp với job có khả năng checkpoint và tiếp tục sau gián đoạn. Tách chi phí training khỏi chi phí serving. Với real-time endpoint, theo dõi utilisation, số request hoàn thành, latency và thời gian capacity nhàn rỗi. Khi kết thúc thí nghiệm có cloud resources, xóa endpoint thử và kiểm tra storage của artifact, dữ liệu capture và dịch vụ MLflow còn chạy.

### 6.1. Đòn bẩy chi phí theo giai đoạn

| Giai đoạn | Đòn bẩy | Lưu ý |
|---|---|---|
| Training | **Managed Spot Training** + checkpoint | Chỉ hợp với job chịu gián đoạn; đặt MaxWait đủ dài |
| Training | Warm pools cho vòng lặp thử nghiệm | Tính tiền trong thời gian keep-alive; đặt ngắn nhất có thể |
| Training | FastFile/FSx for Lustre giảm thời gian chờ dữ liệu | Thời gian GPU chờ I/O vẫn bị tính tiền |
| Tuning | Hyperband/early stopping, giới hạn số job, warm start | Tránh Grid trên không gian lớn |
| Inference | Chọn đúng kiểu: batch/async/serverless thay vì real-time luôn bật | Async và inference components có thể scale về 0 |
| Inference | MME/inference components gom nhiều model lên ít instance | Đo cold start khi nạp model |
| Inference | Inference Recommender chọn instance; Graviton/Inferentia cho model phù hợp; Neo biên dịch | Kiểm chứng độ chính xác sau khi biên dịch |
| Cam kết | **Machine Learning Savings Plans (SageMaker AI Savings Plans)** 1 hoặc 3 năm cho mức chi theo giờ | Áp dụng cho các loại usage SageMaker AI đủ điều kiện như notebook, training, processing, real-time/batch inference; không áp dụng cho Spot. [Savings Plans cho SageMaker AI](https://aws.amazon.com/savingsplans/ml-pricing/) |
| Quản trị | Tag cost allocation theo project/team, lifecycle S3 cho data capture và artifact cũ, tắt Studio app/space nhàn rỗi | Dùng Cost Explorer lọc theo usage type SageMaker |

Không ghi nhớ giá theo giờ; xem [bảng giá SageMaker AI](https://aws.amazon.com/sagemaker/ai/pricing/) cho Region đang dùng.

## 7. Tìm nguyên nhân theo triệu chứng

| Quan sát | Câu hỏi phân biệt nguyên nhân | Hành động |
|---|---|---|
| Offline gần hoàn hảo, production sai rõ rệt | Một feature có chứa thông tin chỉ có sau khi giao hàng? Phép chia tập có trộn dữ liệu tương lai? | Tạo lại point-in-time dataset, chia theo thời gian và chạy baseline. |
| Phân bố input đổi nhưng chưa có nhãn mới | Thay đổi ở mọi khách hay do tăng tỷ trọng của một vùng? | So theo slice, kiểm tra schema và nguồn dữ liệu. Chờ ground truth để xác định biến động chất lượng. |
| Endpoint phản hồi chậm dưới tải | ModelLatency cao hay OverheadLatency cao? Có hàng đợi, lỗi container, thiếu CPU/GPU/memory? | So metric theo variant với log container, load test có kiểm soát rồi điều chỉnh model/instance/scaling. |
| Model được duyệt nhưng vẫn thấy dự đoán kiểu cũ | EndpointConfig tham chiếu version nào, deployment pipeline có chạy sau sự kiện approval? | Đối chiếu tên endpoint, variant, version artifact và log của bước deploy. |

### 7.1. Lỗi thường gặp trong training, pipeline và endpoint

| Triệu chứng | Nguyên nhân hay gặp | Cách xử lý |
|---|---|---|
| Training job `Failed` với `AccessDenied` khi đọc S3 | Execution role thiếu quyền prefix hoặc key KMS; bucket policy chặn; job trong VPC không có S3 gateway endpoint | Xem `FailureReason`, CloudTrail, bổ sung quyền/endpoint |
| Job Spot chạy mãi trạng thái chờ rồi hết hạn | Không có Spot capacity trong MaxWait | Tăng MaxWait, đổi instance type/Region, hoặc chạy On-Demand cho job gấp |
| Job Spot tiếp tục nhưng loss quay lại như epoch đầu | Script không load checkpoint từ `/opt/ml/checkpoints` | Sửa logic resume, kiểm tra checkpoint trên S3 |
| `ResourceLimitExceeded` khi tạo job/endpoint | Service quota cho instance type đó bằng 0 hoặc đã dùng hết | Yêu cầu tăng quota trong Service Quotas |
| Pipeline không chạy lại step dù dữ liệu đã đổi | Cache hit vì tham số đầu vào giống hệt | Đưa version dữ liệu vào URI/parameter hoặc tắt cache cho step |
| Endpoint `Failed` khi tạo | Container không phản hồi `/ping` trong thời gian cho phép, model artifact sai cấu trúc, thiếu memory | Đọc log `/aws/sagemaker/Endpoints/<name>`, test container local |
| Lỗi 4xx/5xx tăng sau canary, traffic không quay lại | Không gắn alarm vào AutoRollbackConfiguration hoặc alarm thiếu dữ liệu | Gắn alarm đúng metric theo variant, chọn cách xử lý missing data |
| MME có latency đuôi cao | Model bị unload vì bộ nhớ không đủ, nạp lại từ S3 | Tăng instance size, giảm số model nóng trên mỗi instance, theo dõi `ModelCacheHit` và `ModelLoadingWaitTime` |
| Model Monitor model quality không có kết quả | Chưa upload ground truth hoặc không khớp inference ID | Kiểm tra prefix ground truth và trường ID trong data capture |
| Autoscaling không scale-out dù CPU cao | Policy theo InvocationsPerInstance mà target quá cao, hoặc max capacity đã đạt | Đặt target từ load test, xem lịch sử activity của Application Auto Scaling |

## 8. Tự kiểm tra

- [ ] Giải thích vì sao một feature hợp lệ trong báo cáo cuối tháng có thể gây leakage khi dùng dự đoán lúc đặt hàng.
- [ ] Lập điều kiện phê duyệt có cả chất lượng, số lượt gọi phù hợp ca trực và latency.
- [ ] Chọn inference cho một báo cáo chạy qua đêm và một API đồng bộ, nêu bằng chứng cần thu.
- [ ] Khi có drift, phân biệt lỗi schema, thay đổi population và suy giảm chất lượng có nhãn.
- [ ] Chọn input mode File/FastFile/Pipe hoặc FSx for Lustre cho ba bộ dữ liệu có kích thước và kiểu đọc khác nhau.
- [ ] Cấu hình Managed Spot Training có checkpoint và giải thích quan hệ MaxRuntime/MaxWait.
- [ ] Phân biệt data parallel, model parallel và khi nào HyperPod hợp lý.
- [ ] So sánh Bayesian, Random, Grid, Hyperband; nêu lúc dùng early stopping và warm start.
- [ ] Mô tả ba trạng thái approval của Model Registry và event dùng để kích hoạt deploy.
- [ ] Liệt kê các step chính của SageMaker Pipelines và cách caching quyết định dùng lại kết quả.
- [ ] Chọn giữa MME, multi-container endpoint và inference components cho một kịch bản nhiều model.
- [ ] Viết lệnh đăng ký autoscaling target tracking cho một variant.
- [ ] Phân biệt shadow test, A/B variant, canary, linear, rolling và điều kiện auto-rollback.
- [ ] Nêu đầu vào cần thiết của bốn loại Model Monitor.
- [ ] Liệt kê các biện pháp bảo mật: VPC mode, network isolation, KMS, inter-container encryption, IAM condition keys.
- [ ] Nêu các đòn bẩy chi phí: Spot, Savings Plans, scale về 0, gom model, chọn instance bằng Inference Recommender.

Ôn tiếp [chuẩn bị dữ liệu và thuật toán](ML_Data_Prep_Feature_Engineering_Training.md), [CI/CD](../CI_CD_Developer_Tools.md), [quan sát với CloudWatch](../CloudWatch_CloudTrail_Observability.md), [nền tảng ML và responsible AI](../AI_ML_Fundamentals_Responsible_AI.md), [dịch vụ AI/ML](../AI_Machine_Learning_Services.md) và [nền tảng dữ liệu](../Data_Engineering/Data_Engineering_Fundamentals.md).
