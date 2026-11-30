# Chuẩn bị dữ liệu, feature engineering và phát triển model trên SageMaker AI

**Mục tiêu ôn thi:** File phục vụ **AWS Certified Machine Learning Engineer – Associate (MLA-C02)**, trọng tâm **Domain 1 – Data Preparation for Machine Learning** (nạp và lưu dữ liệu, biến đổi và feature engineering, bảo đảm tính toàn vẹn dữ liệu, xử lý bias trước training) và **Domain 2 – ML Model Development** (chọn phương pháp mô hình, train và tinh chỉnh, đánh giá hiệu năng). Đối chiếu task trong [exam guide MLA-C02](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/). Phần triển khai, MLOps và giám sát nằm ở [SageMaker_ML_Engineering_MLOps.md](SageMaker_ML_Engineering_MLOps.md).

## 1. Bài toán: dữ liệu bẩn quyết định trần chất lượng của model

Một công ty thẻ tín dụng muốn phát hiện giao dịch gian lận. Dữ liệu gồm 2 năm giao dịch trên S3 dạng CSV, bảng khách hàng ở Aurora, tỷ lệ gian lận dưới 1%. Đội data science báo accuracy 99,4% ngay lần đầu, nhưng model gần như không bắt được giao dịch gian lận nào. Ba lỗi kinh điển đã xảy ra cùng lúc: dùng accuracy cho dữ liệu mất cân bằng, chia train/test ngẫu nhiên khiến giao dịch tương lai lọt vào train, và một cột `chargeback_flag` chỉ xuất hiện sau khi giao dịch bị khiếu nại (target leakage).

Đề MLA thường mô tả đúng chuỗi này rồi hỏi bước sửa nào là quan trọng nhất. Thứ tự tư duy nên là:

1. **Hiểu dữ liệu**: nguồn, định dạng, khối lượng, thời điểm mỗi trường được biết.
2. **Bảo đảm toàn vẹn**: kiểm tra schema, thiếu giá trị, trùng lặp, outlier, PII, bias trong dữ liệu.
3. **Biến đổi**: imputation, scaling, encoding, cân bằng lớp, tạo feature theo đúng thời điểm.
4. **Chọn thuật toán và metric** phù hợp kiểu bài toán và chi phí sai số.
5. **Train, tuning, đánh giá** trên tập test độc lập, đọc dấu hiệu overfitting/underfitting.

Khi nào **không** cần custom model: nếu bài toán là OCR, dịch, phân tích cảm xúc chuẩn, hãy cân nhắc AI services (Textract, Translate, Comprehend) hoặc foundation model qua Bedrock trước. Xem [AI_Machine_Learning_Services.md](../AI_Machine_Learning_Services.md).

## 2. Khái niệm cốt lõi

### 2.1. Định dạng dữ liệu và nguồn lưu trữ

| Định dạng | Đặc điểm | Dùng khi |
|---|---|---|
| **CSV** | Dễ đọc, không lưu kiểu dữ liệu. Với built-in algorithms dạng tabular, file train thường **không có header** và **label ở cột đầu tiên** | XGBoost, Linear Learner, K-Means trên dữ liệu nhỏ/vừa |
| **Parquet** | Dạng cột, nén, giữ schema, đọc chọn cột | Lưu data lake, truy vấn bằng Athena/Glue/Spark, nguồn cho Data Wrangler; XGBoost hỗ trợ đầu vào Parquet |
| **RecordIO-protobuf** | Định dạng nhị phân của SageMaker, đóng gói tensor (dense/sparse) | Nhiều built-in algorithm cho hiệu năng tốt nhất; bắt buộc với Factorization Machines; hợp với **Pipe mode** |
| **JSON Lines** | Mỗi dòng một bản ghi | DeepAR, Object2Vec, dữ liệu fine-tune foundation model |
| **Augmented manifest** | JSON Lines tham chiếu đối tượng S3 + nhãn | Output của Ground Truth, train trực tiếp ở Pipe mode |
| **Ảnh RecordIO / .lst** | Gói ảnh và nhãn | Image Classification, Object Detection bản MXNet |

[Định dạng dữ liệu cho built-in algorithms](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-algo-common-data-formats.html)

| Nguồn | Ưu điểm | Lưu ý |
|---|---|---|
| **Amazon S3** | Mặc định, rẻ, bền, dùng với File/FastFile/Pipe | Nhiều file nhỏ làm chậm; gộp file hoặc dùng FastFile |
| **Amazon EFS** | Chia sẻ giữa notebook và training, không cần copy | Job phải chạy trong VPC; throughput phụ thuộc chế độ EFS |
| **FSx for Lustre** | Throughput rất cao, liên kết với bucket S3, hợp train nhiều epoch trên dữ liệu lớn | Job chạy trong VPC cùng AZ của file system; trả tiền theo dung lượng file system |

Chi tiết input mode xem [SageMaker_ML_Engineering_MLOps.md](SageMaker_ML_Engineering_MLOps.md) mục 2.1.

### 2.2. Công cụ chuẩn bị dữ liệu

| Công cụ | Người dùng điển hình | Điểm mạnh |
|---|---|---|
| **SageMaker Canvas – Data Wrangler** | Data scientist/analyst, giao diện trực quan | Nối S3, Athena, Redshift, Snowflake...; nhiều transform dựng sẵn, **Data Quality and Insights report** (phát hiện thiếu giá trị, outlier, target leakage, mất cân bằng lớp), quick model, xuất flow sang Processing job, Pipelines hoặc Feature Store. Data Wrangler hiện được tích hợp vào Canvas; Canvas cho phép chuẩn bị dữ liệu bằng ngôn ngữ tự nhiên. [Data Wrangler trong Canvas](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html) |
| **AWS Glue DataBrew** | Analyst, kỹ sư dữ liệu không viết code | Recipe tái sử dụng, profile job, xử lý PII. Xem [Glue_LakeFormation_Athena_Iceberg.md](../Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) |
| **SageMaker Processing** | ML engineer viết code | Chạy scikit-learn/Spark/container tùy chỉnh trên hạ tầng tạm thời; dùng trong Pipelines |
| **AWS Glue ETL / EMR** | Kỹ sư dữ liệu, khối lượng lớn | Spark phân tán, tích hợp Data Catalog. Xem [EMR_Spark_MWAA_Orchestration.md](../Data_Engineering/EMR_Spark_MWAA_Orchestration.md) |

### 2.3. SageMaker Feature Store

- **Feature group** gồm định nghĩa feature, **record identifier** và **event time**.
- **Online store**: lưu bản ghi mới nhất theo ID, đọc độ trễ thấp bằng `GetRecord`/`BatchGetRecord` khi inference. Có thể đặt TTL để bản ghi hết hạn.
- **Offline store**: lưu lịch sử dạng append trên S3, đăng ký bảng trong Glue Data Catalog (có thể chọn định dạng Iceberg), truy vấn bằng Athena để dựng dataset training **point-in-time correct**: với mỗi sự kiện, chỉ lấy giá trị feature có event time không muộn hơn thời điểm sự kiện.
- Ingest bằng `PutRecord` (streaming) hoặc batch từ Data Wrangler/Processing/Spark. Có thể chỉ bật online, chỉ offline, hoặc cả hai.
- Giá trị chính: tái sử dụng feature giữa các team và đảm bảo **parity training–serving** (cùng logic tạo feature). [Feature Store](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)

### 2.4. Gán nhãn: Ground Truth và Ground Truth Plus

| Tính năng | Mô tả |
|---|---|
| **Ground Truth** | Bạn tạo labeling job với task type dựng sẵn (bounding box, classification, segmentation, NER...) hoặc template tùy chỉnh; chọn workforce **private** (nhân viên nội bộ), **vendor** (AWS Marketplace) hoặc **Amazon Mechanical Turk** (công khai, không dùng cho dữ liệu nhạy cảm) |
| Automated data labeling | Dùng active learning: model tự gán nhãn mẫu có độ tin cậy cao, gửi mẫu khó cho người; chỉ có cho một số task type |
| Annotation consolidation | Gộp nhãn nhiều người gán để tăng chất lượng |
| **Ground Truth Plus** | Dịch vụ turnkey: AWS cung cấp đội gán nhãn chuyên gia và quản lý quy trình; bạn chỉ cung cấp dữ liệu và yêu cầu |
| **Amazon A2I** | Human review **lúc inference** khi độ tin cậy thấp, khác với gán nhãn dữ liệu train |

Ghi chú khả dụng 2026 về Ground Truth và Clarify cho khách hàng mới: xem mục 2 của [SageMaker_ML_Engineering_MLOps.md](SageMaker_ML_Engineering_MLOps.md). Đề thi vẫn có thể hỏi chức năng. [Ground Truth](https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html)

### 2.5. Kỹ thuật làm sạch và biến đổi

| Vấn đề | Kỹ thuật | Chú ý |
|---|---|---|
| **Thiếu giá trị** | Xóa dòng/cột (khi ít và ngẫu nhiên), imputation mean/median (median bền với outlier), mode cho categorical, imputation bằng model (kNN, hồi quy), thêm cột cờ "is_missing" | XGBoost xử lý missing tự nhiên; fit imputer **chỉ trên train** |
| **Outlier** | Phát hiện bằng IQR, z-score, Random Cut Forest; xử lý bằng clip/winsorize, log transform, hoặc giữ lại nếu là tín hiệu (gian lận) | Đừng xóa outlier khi chính outlier là thứ cần dự đoán |
| **Scaling** | Standardization (z-score), min-max normalization, robust scaling, log cho phân phối lệch | Cần cho linear, k-means, kNN, PCA, neural network; model cây không nhạy với scale |
| **Encoding** | **One-hot** cho nominal ít giá trị; **label/ordinal** cho thứ bậc (S < M < L); **target encoding** cho cardinality cao; hashing; embedding | Label encoding cho nominal khiến model tuyến tính hiểu sai thứ tự; target encoding phải tính trong từng fold để tránh leakage |
| **Feature tạo mới** | Binning, tách ngày giờ (giờ, thứ, ngày lễ), tỷ lệ, tổng theo cửa sổ thời gian, TF-IDF/embedding cho text | Feature tổng hợp theo thời gian phải chỉ dùng dữ liệu trước thời điểm dự đoán |
| **Giảm chiều** | PCA, chọn feature theo importance/tương quan | PCA làm mất khả năng diễn giải từng feature |
| **Mất cân bằng lớp** | Random oversampling, undersampling, **SMOTE** (tạo mẫu tổng hợp lớp thiểu số), **class weights**/`scale_pos_weight` của XGBoost, chỉnh threshold | **Chỉ resample tập train**, không resample validation/test. Data Wrangler có transform cân bằng dữ liệu gồm SMOTE |
| **Trùng lặp và nhất quán** | Dedupe, chuẩn hóa đơn vị, kiểu dữ liệu, múi giờ | Bản ghi trùng giữa train và test làm metric ảo |

### 2.6. Data leakage và chia tập

- **Target leakage**: feature chứa thông tin chỉ có sau khi biết kết quả (`chargeback_flag`, "ngày hủy hợp đồng" khi dự đoán churn).
- **Train–test contamination**: fit scaler/encoder/imputer trên toàn bộ dữ liệu trước khi chia; resample trước khi chia.
- **Leakage theo thời gian**: chia ngẫu nhiên dữ liệu chuỗi thời gian; cần **time-based split**.
- **Leakage theo thực thể**: cùng khách hàng xuất hiện ở cả train và test; dùng **group split**.
- Tỷ lệ chia phổ biến như 70/15/15 hoặc 80/10/10 là quy ước, không phải luật. Dùng **stratified split** để giữ tỷ lệ lớp; dùng **k-fold cross-validation** khi dữ liệu ít. Tập test chỉ dùng một lần cho đánh giá cuối.

### 2.7. Bias trước training với SageMaker Clarify

Clarify processing job tính **pre-training bias metrics** theo facet (ví dụ giới tính, độ tuổi): **Class Imbalance (CI)** – một nhóm có quá ít mẫu; **Difference in Proportions of Labels (DPL)** – tỷ lệ nhãn dương khác nhau giữa các nhóm; ngoài ra có KL, JS, Lp-norm, TVD, KS, CDD. Sau training có post-training metrics (DPPL, Disparate Impact...) và giải thích SHAP. Cách xử lý: thu thêm dữ liệu cho nhóm thiếu, resample/reweight, xem lại quy trình gán nhãn. [Clarify bias metrics](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html) · Khái niệm Responsible AI ở [AI_ML_Fundamentals_Responsible_AI.md](../AI_ML_Fundamentals_Responsible_AI.md).

## 3. Kiến trúc và lab thực hành

```mermaid
flowchart LR
    S3[S3 raw CSV và Parquet] --> DW[Canvas Data Wrangler hoặc Processing]
    RDS[Aurora qua Glue hoặc Athena] --> DW
    DW --> DQ{Data quality đạt?}
    DQ -->|Không| FIX[Sửa nguồn, imputation, dedupe]
    FIX --> DW
    DQ -->|Có| FS[Feature Store offline và online]
    FS --> SPLIT[Point-in-time dataset, chia theo thời gian]
    SPLIT --> TR[Training job XGBoost Spot]
    TR --> HPO[Automatic Model Tuning]
    HPO --> EV[Đánh giá trên test: PR-AUC, recall, F1]
    EV --> REG[Model Registry]
```

### Lab: train XGBoost built-in trên dữ liệu mất cân bằng bằng AWS CLI

**Cảnh báo chi phí:** lab tạo một training job ngắn trên `ml.m5.large` dùng Managed Spot và lưu vài file nhỏ trên S3. Chi phí thấp nhưng không bằng 0; xem [bảng giá SageMaker AI](https://aws.amazon.com/sagemaker/ai/pricing/). Không tạo endpoint. Cần một **SageMaker execution role** có quyền đọc/ghi bucket lab.

Bước 1 – Tạo dữ liệu tổng hợp tỷ lệ dương khoảng 5%, label ở cột đầu, không header (CloudShell):

```bash
region=$(aws configure get region)
acct=$(aws sts get-caller-identity --query Account --output text)
bucket=lab-mla-prep-$acct-$region
role_arn=arn:aws:iam::$acct:role/LabSageMakerExecutionRole   # thay bằng role của bạn
aws s3 mb s3://$bucket

python3 - <<'EOF'
import random
random.seed(7)
def row():
    amt = random.lognormvariate(3, 1)
    night = random.random() < 0.2
    foreign = random.random() < 0.1
    p = 0.01 + 0.15 * night * foreign + (0.05 if amt > 200 else 0)
    y = 1 if random.random() < p else 0
    return f"{y},{amt:.2f},{int(night)},{int(foreign)}"
for name, n in (("train.csv", 8000), ("validation.csv", 2000)):
    open(name, "w").write("\n".join(row() for _ in range(n)) + "\n")
EOF
awk -F, '{s+=$1} END {print "positive rate:", s/NR}' train.csv
aws s3 cp train.csv s3://$bucket/train/
aws s3 cp validation.csv s3://$bucket/validation/
```

Bước 2 – Lấy image URI của XGBoost cho Region (registry khác nhau theo Region, không tự đoán):

```bash
pip install --quiet --user sagemaker
image=$(python3 -c "import sagemaker; print(sagemaker.image_uris.retrieve('xgboost', '$region', '1.7-1'))")
echo $image
```

Bước 3 – Tạo training job với Spot, `scale_pos_weight` ≈ số âm/số dương và metric AUC:

```bash
job=lab-xgb-$(date +%s)
aws sagemaker create-training-job --training-job-name $job --role-arn $role_arn \
  --algorithm-specification TrainingImage=$image,TrainingInputMode=File \
  --hyper-parameters '{"objective":"binary:logistic","num_round":"100","eval_metric":"auc","scale_pos_weight":"19","max_depth":"4","eta":"0.2"}' \
  --input-data-config "[{\"ChannelName\":\"train\",\"ContentType\":\"text/csv\",\"DataSource\":{\"S3DataSource\":{\"S3DataType\":\"S3Prefix\",\"S3Uri\":\"s3://$bucket/train/\",\"S3DataDistributionType\":\"FullyReplicated\"}}},{\"ChannelName\":\"validation\",\"ContentType\":\"text/csv\",\"DataSource\":{\"S3DataSource\":{\"S3DataType\":\"S3Prefix\",\"S3Uri\":\"s3://$bucket/validation/\",\"S3DataDistributionType\":\"FullyReplicated\"}}}]" \
  --output-data-config S3OutputPath=s3://$bucket/output/ \
  --resource-config InstanceType=ml.m5.large,InstanceCount=1,VolumeSizeInGB=5 \
  --enable-managed-spot-training \
  --stopping-condition MaxRuntimeInSeconds=900,MaxWaitTimeInSeconds=1800

aws sagemaker wait training-job-completed-or-stopped --training-job-name $job
aws sagemaker describe-training-job --training-job-name $job \
  --query '{status:TrainingJobStatus,metrics:FinalMetricDataList,billable:BillableTimeInSeconds,train:TrainingTimeInSeconds}'
```

**Nghiệm thu.**
1. `FinalMetricDataList` có `validation:auc`. So `BillableTimeInSeconds` với `TrainingTimeInSeconds` để thấy hiệu quả Spot.
2. Chạy lại với `scale_pos_weight=1` và so AUC. AUC có thể thay đổi ít vì AUC không phụ thuộc threshold; khác biệt rõ hơn sẽ thấy ở recall tại threshold 0,5. Giải thích vì sao đề thi hay ghép "imbalanced" với "PR-AUC/recall/F1" thay vì accuracy.
3. Thử thêm một cột rò rỉ (ví dụ cột bằng đúng label) vào train và validation: AUC gần 1,0 là dấu hiệu leakage, không phải model tốt.

**Dọn dẹp:**

```bash
aws s3 rm s3://$bucket --recursive
aws s3 rb s3://$bucket
rm -f train.csv validation.csv
```

Training job đã hoàn tất không phát sinh phí compute và không xóa được, chỉ còn lại metadata; CloudWatch Logs `/aws/sagemaker/TrainingJobs` có thể xóa nếu muốn.

## 4. Tích hợp với dịch vụ khác

| Dịch vụ | Vai trò trong chuẩn bị dữ liệu và training | Ghi chú |
|---|---|---|
| **AWS Glue Data Catalog / Athena** | Khám phá, truy vấn dữ liệu, nguồn cho Data Wrangler; bảng offline store của Feature Store | Xem [Glue_LakeFormation_Athena_Iceberg.md](../Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md) |
| **Lake Formation** | Kiểm soát quyền cột/hàng khi data scientist truy cập data lake | Xem [Data_Governance_DataZone_UnifiedStudio.md](../Data_Engineering/Data_Governance_DataZone_UnifiedStudio.md) |
| **Amazon EMR / Glue Spark** | Feature engineering khối lượng lớn, có thể chạy từ Studio | [EMR_Spark_MWAA_Orchestration.md](../Data_Engineering/EMR_Spark_MWAA_Orchestration.md) |
| **Kinesis / MSK** | Tính feature streaming, ghi vào online store | [RealTime_Streaming_Kinesis_MSK_Flink.md](../Data_Engineering/RealTime_Streaming_Kinesis_MSK_Flink.md) |
| **Amazon Macie / Comprehend** | Phát hiện PII trong S3 (Macie) hoặc trong văn bản (Comprehend) trước khi đưa vào train | Kết hợp với DataBrew/Glue để mask |
| **AWS KMS** | Mã hóa S3, volume training, Feature Store | [KMS_Security_Encryption.md](../KMS_Security_Encryption.md) |
| **Bedrock / JumpStart** | Fine-tune foundation model, sinh dữ liệu tổng hợp, embedding | [GenAI_RAG_VectorStores_SageMaker_Data.md](../Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md) |
| **MLflow trên SageMaker** | Ghi lại phiên bản dữ liệu, tham số, metric của từng run | [SageMaker_ML_Engineering_MLOps.md](SageMaker_ML_Engineering_MLOps.md) |

## 5. Ma trận quyết định

### 5.1. Built-in algorithms: khi dùng cái nào

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Dữ liệu bảng, phân loại/hồi quy, cần độ chính xác cao, có missing value | **XGBoost** (hoặc LightGBM, CatBoost, AutoGluon-Tabular) | Linear Learner yếu hơn khi quan hệ phi tuyến; neural net cần nhiều dữ liệu và tuning hơn |
| Phân loại nhị phân/đa lớp hoặc hồi quy tuyến tính, cần baseline nhanh, diễn giải được | **Linear Learner** (có tự tối ưu threshold theo precision/recall/F1, `positive_example_weight_mult` cho mất cân bằng) | XGBoost mạnh hơn nhưng khó diễn giải trọng số hơn |
| Phân cụm khách hàng không có nhãn | **K-Means** (cần scaling; chọn k bằng elbow) | PCA chỉ giảm chiều, không tạo cụm |
| Quá nhiều feature tương quan, cần giảm chiều | **PCA** (mode regular hoặc randomized cho dữ liệu lớn) | K-Means không giảm chiều |
| Phát hiện bất thường không có nhãn (giao dịch, IoT, traffic) | **Random Cut Forest** (anomaly score); **IP Insights** cho cặp người dùng–IP bất thường | XGBoost cần nhãn gian lận |
| Dự báo chuỗi thời gian cho nhiều sản phẩm liên quan, cần dự báo xác suất (quantile), sản phẩm mới ít lịch sử | **DeepAR** | ARIMA từng chuỗi riêng lẻ không học chéo giữa chuỗi; Linear Learner không mô hình hóa chuỗi |
| Word embedding hoặc phân loại văn bản nhanh | **BlazingText** (Word2Vec: skip-gram, CBOW; chế độ text classification) | Seq2Seq dành cho dịch/tóm tắt, nặng hơn |
| Embedding cho cặp đối tượng (người dùng–sản phẩm, câu–câu) | **Object2Vec** | BlazingText chỉ embedding từ |
| Gợi ý/click prediction trên dữ liệu thưa chiều cao | **Factorization Machines** (chỉ binary classification và regression, RecordIO-protobuf float32) | Không dùng FM cho multi-class; CSV không được hỗ trợ |
| Gán nhãn cả ảnh | **Image Classification** (hỗ trợ transfer learning từ model pretrained) | Object Detection trả bounding box, thừa yêu cầu |
| Xác định vị trí và loại nhiều đối tượng trong ảnh | **Object Detection** | Semantic Segmentation gán nhãn từng pixel, chi phí gán nhãn cao hơn |
| Chủ đề của tập tài liệu không nhãn | **LDA** hoặc **NTM** | BlazingText classification cần nhãn |
| Dịch máy, tóm tắt kiểu sequence | **Seq2Seq**, hoặc foundation model qua JumpStart/Bedrock | – |

[Danh sách built-in algorithms](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html)

### 5.2. Chọn metric

| Bài toán | Metric | Khi nào |
|---|---|---|
| Phân loại cân bằng | Accuracy | Chỉ khi các lớp cân bằng và chi phí sai số tương đương |
| Bỏ sót rất đắt (gian lận, ung thư) | **Recall** (sensitivity) | Muốn giảm FN |
| Báo động nhầm rất đắt (spam chặn email quan trọng) | **Precision** | Muốn giảm FP |
| Cân bằng precision và recall | **F1** | Mất cân bằng lớp, cần một số duy nhất |
| So model độc lập threshold | **AUC-ROC**; với lớp dương rất hiếm, **PR-AUC** phản ánh tốt hơn | Chọn model trước, chọn threshold sau |
| Hồi quy | **RMSE** (phạt nặng sai số lớn), **MAE** (bền với outlier), R², MAPE | RMSE khi sai lớn đặc biệt có hại |
| Language model | **Perplexity** (càng thấp càng tốt) | Đánh giá khả năng dự đoán token |
| Dịch máy | **BLEU** (precision n-gram so với bản tham chiếu) | Bản dịch |
| Tóm tắt | **ROUGE** (recall n-gram, ROUGE-L theo chuỗi con dài nhất) | Tóm tắt văn bản |

### 5.3. Overfitting và underfitting

| Dấu hiệu | Chẩn đoán | Cách xử lý |
|---|---|---|
| Train tốt, validation kém | **Overfitting** (variance cao) | Thêm dữ liệu, data augmentation, regularization **L1** (đưa trọng số về 0, chọn feature) / **L2** (thu nhỏ trọng số), dropout, early stopping, giảm `max_depth`, tăng `min_child_weight`, `subsample`/`colsample_bytree`, giảm số feature |
| Cả train và validation đều kém | **Underfitting** (bias cao) | Model phức tạp hơn, thêm feature, giảm regularization, train lâu hơn |
| Validation tốt, production kém | Leakage hoặc data drift | Kiểm tra feature theo thời điểm, chia theo thời gian, theo dõi drift |

Với XGBoost: `alpha` là L1, `lambda` là L2, `eta` là learning rate, `num_round` kết hợp early stopping trên validation.

### 5.4. Foundation model: JumpStart, fine-tuning hay Bedrock

| Yêu cầu | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Deploy nhanh model open-weight lên hạ tầng mình kiểm soát (VPC, instance type) | **SageMaker JumpStart** (có private hub để giới hạn model được dùng) | Bedrock là serverless API, không chọn instance |
| Không muốn quản lý hạ tầng, gọi API nhiều FM | **Amazon Bedrock** | JumpStart cần quản lý endpoint |
| Model cần giọng văn/định dạng riêng, có dữ liệu cặp prompt–response | **Fine-tuning** (instruction tuning; PEFT như LoRA giảm chi phí so với full fine-tuning) | RAG không đổi hành vi model |
| Model cần kiến thức thay đổi hằng ngày | **RAG** | Fine-tuning phải train lại liên tục |
| Thuật ngữ chuyên ngành, nhiều văn bản không nhãn | **Domain adaptation / continued pre-training** | Instruction fine-tuning cần dữ liệu có nhãn |

[JumpStart](https://docs.aws.amazon.com/sagemaker/latest/dg/studio-jumpstart.html) · [Fine-tune FM](https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-fine-tune.html)

### 5.5. Bẫy thi

1. **"Accuracy 99% nhưng gần như không phát hiện gian lận"** → dữ liệu mất cân bằng; dùng **recall/F1/PR-AUC**, class weights hoặc SMOTE trên train. Distractor: *Thu thêm dữ liệu lớp đa số* sai vì làm mất cân bằng nặng hơn.
2. **"Model đạt AUC gần 1,0 trên validation nhưng production kém"** → **data leakage**. Distractor: *Tăng regularization* sai vì vấn đề nằm ở dữ liệu, không ở độ phức tạp model.
3. **"Áp dụng SMOTE trước khi chia train/test"** → **sai**; chỉ oversample tập train. Distractor: *SMOTE cả tập để giữ tỷ lệ đồng nhất* làm mẫu tổng hợp rò rỉ sang test.
4. **"Cột thành phố có 20.000 giá trị, dùng cho Linear Learner"** → **target encoding** (trong fold) hoặc embedding/hashing. Distractor: *One-hot* sai vì bùng nổ số chiều; *Label encoding* sai vì tạo thứ tự giả.
5. **"Dữ liệu gợi ý sản phẩm thưa, click prediction"** → **Factorization Machines** với RecordIO-protobuf. Distractor: *K-Means* sai vì không dự đoán nhãn.
6. **"Phát hiện bất thường, không có nhãn"** → **Random Cut Forest**. Distractor: *XGBoost* sai vì cần nhãn.
7. **"Dự báo nhu cầu cho hàng nghìn SKU, có SKU mới"** → **DeepAR**. Distractor: *Linear Learner regression* sai vì không học cấu trúc chuỗi thời gian và chia sẻ giữa các chuỗi.
8. **"Train loss giảm, validation loss tăng sau epoch 20"** → **overfitting**; early stopping, regularization, thêm dữ liệu. Distractor: *Tăng số epoch* làm tệ hơn.
9. **"Cần feature giống hệt nhau lúc training và lúc inference độ trễ thấp"** → **Feature Store online + offline**. Distractor: *Lưu feature ở S3 rồi đọc lúc inference* sai vì độ trễ cao và dễ lệch logic.
10. **"Gán nhãn hàng triệu ảnh, giảm chi phí con người"** → **Ground Truth automated data labeling** (active learning). Distractor: *Mechanical Turk cho ảnh y tế nhạy cảm* sai vì dữ liệu nhạy cảm cần private/vendor workforce.
11. **"Không có đội gán nhãn, muốn AWS lo toàn bộ quy trình với chuyên gia"** → **Ground Truth Plus**. Distractor: *Ground Truth với private workforce* vẫn bắt bạn tự quản lý người gán nhãn.
12. **"Phát hiện nhóm nhân khẩu học có quá ít mẫu trước khi train"** → **Clarify pre-training bias (Class Imbalance)**. Distractor: *Model Monitor* sai vì giám sát sau khi deploy.
13. **"Feature có thang đo khác nhau, dùng K-Means"** → **standardization/normalization** trước. Distractor: *Không cần scale vì thuật toán không giám sát* sai vì khoảng cách bị feature lớn chi phối.
14. **"Đánh giá chất lượng tóm tắt so với bản tham chiếu"** → **ROUGE**. Distractor: *BLEU* hướng tới dịch máy; *Perplexity* không so với bản tham chiếu.

## 6. FinOps cho chuẩn bị dữ liệu và training

- **Chọn đúng công cụ theo khối lượng**: DataBrew/Data Wrangler cho thao tác trực quan, nhưng flow lớn nên xuất sang Processing/Glue chạy theo job thay vì giữ ứng dụng tương tác chạy lâu. Tắt Canvas/Studio app khi không dùng vì có phí theo thời gian phiên.
- **Định dạng cột và nén**: Parquet giảm dung lượng S3 và chi phí quét Athena.
- **Lấy mẫu trước khi khám phá**: dùng sample để phân tích, chỉ chạy toàn bộ khi flow đã ổn định.
- **Feature Store**: online store tính theo lượng ghi/đọc và lưu trữ; chỉ bật online cho feature thực sự cần inference độ trễ thấp; dùng TTL để dọn bản ghi cũ.
- **Gán nhãn**: automated data labeling và chọn task chỉ cho mẫu khó; Ground Truth tính phí theo số đối tượng gán nhãn và workforce.
- **Training**: Managed Spot + checkpoint, chọn instance CPU cho thuật toán không lợi từ GPU (ví dụ XGBoost dữ liệu nhỏ, Linear Learner), early stopping, Hyperband.
- **Fine-tuning FM**: PEFT/LoRA và instance vừa đủ; so chi phí với Bedrock customization hoặc RAG.
- Không ghi nhớ giá; dùng [bảng giá SageMaker AI](https://aws.amazon.com/sagemaker/ai/pricing/) và AWS Pricing Calculator.

## 7. Troubleshooting theo triệu chứng

| Triệu chứng | Nguyên nhân có thể | Hành động |
|---|---|---|
| Built-in XGBoost báo lỗi parse CSV | File có header, label không ở cột đầu, có giá trị không phải số | Bỏ header, đưa label lên đầu, encode categorical trước |
| Factorization Machines lỗi định dạng | Dùng CSV hoặc kiểu không phải float32 | Chuyển sang RecordIO-protobuf float32 |
| Training chậm, GPU sử dụng thấp | Bottleneck I/O, nhiều file nhỏ | Gộp file, FastFile/Pipe, FSx for Lustre, tăng số worker data loader |
| Metric validation tốt bất thường | Leakage, trùng bản ghi, scaler fit trên toàn bộ dữ liệu | Kiểm tra thời điểm của feature, dedupe, dựng pipeline transform fit trên train |
| Model tốt tổng thể nhưng kém ở một nhóm khách | Class imbalance theo facet, nhãn kém chất lượng ở nhóm đó | Clarify pre-training metrics, đánh giá theo slice, thu thêm dữ liệu |
| Feature online khác offline | Hai đường code tạo feature khác nhau, event time sai | Dùng chung transform, ghi Feature Store từ một pipeline, kiểm tra event time |
| Labeling job có nhãn không nhất quán | Hướng dẫn mơ hồ, mỗi đối tượng chỉ một người gán | Viết lại instruction có ví dụ, tăng số worker mỗi đối tượng, kiểm tra consolidation |
| K-Means cho cụm vô nghĩa | Không scale, k sai, feature categorical mã hóa thứ tự | Standardize, thử nhiều k, one-hot |
| Fine-tune FM bị out-of-memory | Model quá lớn cho instance | PEFT/LoRA, quantization, instance lớn hơn, model parallel |
| DeepAR dự báo kém cho chuỗi ngắn | Thiếu context length, ít chuỗi liên quan | Thêm chuỗi liên quan, categorical features, dynamic features (giá, khuyến mãi) |

## 8. Checklist tự kiểm tra

- [ ] Nêu yêu cầu định dạng CSV của built-in algorithms và thuật toán nào bắt buộc RecordIO-protobuf.
- [ ] Chọn giữa S3, EFS và FSx for Lustre cho một job train nhiều epoch trên dữ liệu lớn.
- [ ] Phân biệt Data Wrangler trong Canvas, Glue DataBrew và SageMaker Processing.
- [ ] Giải thích online store, offline store, record identifier, event time và point-in-time join.
- [ ] Phân biệt Ground Truth, Ground Truth Plus, A2I; chọn workforce phù hợp dữ liệu nhạy cảm.
- [ ] Chọn kỹ thuật imputation và xử lý outlier phù hợp cho một cột cụ thể.
- [ ] Biết thuật toán nào cần scaling và thuật toán nào không.
- [ ] Chọn one-hot, label hay target encoding theo cardinality và thứ bậc.
- [ ] Áp dụng SMOTE, resampling, class weights đúng chỗ (chỉ trên train).
- [ ] Nhận diện bốn kiểu data leakage và cách chia tập tương ứng.
- [ ] Ghép mỗi built-in algorithm với một kịch bản đề bài.
- [ ] Chọn metric cho phân loại mất cân bằng, hồi quy, language model, dịch và tóm tắt.
- [ ] Đọc đường cong train/validation để kết luận overfitting hay underfitting và nêu cách sửa.
- [ ] Phân biệt L1 và L2 regularization.
- [ ] Chọn giữa JumpStart, Bedrock, fine-tuning, RAG và continued pre-training.
- [ ] Giải thích CI và DPL trong Clarify pre-training bias.

Ôn tiếp [MLOps và triển khai](SageMaker_ML_Engineering_MLOps.md), [nền tảng ML và responsible AI](../AI_ML_Fundamentals_Responsible_AI.md), [RAG và dữ liệu cho GenAI](../Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md), [quản trị dữ liệu](../Data_Engineering/Data_Governance_DataZone_UnifiedStudio.md).
