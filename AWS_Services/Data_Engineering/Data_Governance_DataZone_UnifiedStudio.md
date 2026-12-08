# Quản trị dữ liệu: DataZone, SageMaker Unified Studio, Lake Formation và chia sẻ dữ liệu an toàn

**Mục tiêu ôn thi:** File phục vụ **AWS Certified Data Engineer – Associate (DEA-C01)**, trọng tâm **Domain 4 – Data Security and Governance** (xác thực/ủy quyền, mã hóa và che dữ liệu, chuẩn bị log cho audit, quyền riêng tư và governance) và **Domain 3 – Data Operations and Support** (giám sát pipeline, bảo đảm chất lượng dữ liệu); đồng thời hỗ trợ **MLA-C02 Domain 1** (data integrity, PII trước khi train). Đối chiếu task trong [exam guide DEA-C01](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/) và [exam guide MLA-C02](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/). Kiến thức nền về Glue ETL, Data Catalog, Athena, Iceberg và cú pháp DQDL/data filter cơ bản nằm ở [Glue_LakeFormation_Athena_Iceberg.md](Glue_LakeFormation_Athena_Iceberg.md); file này không lặp lại mà tập trung vào governance, chia sẻ và audit.

## 1. Bài toán: data lake lớn dần, không ai biết ai được xem gì

Một tập đoàn bán lẻ có data lake trên S3 với hàng trăm bảng Iceberg, ba tài khoản (sales, marketing, data science) và một đối tác quảng cáo. Các yêu cầu đến cùng lúc:

- Analyst marketing chỉ được xem đơn hàng của khu vực mình, không thấy email và số điện thoại.
- Data scientist muốn tự tìm dataset, gửi yêu cầu truy cập và được chủ dữ liệu duyệt mà không cần ticket cho đội platform.
- Kiểm toán hỏi: "Ai đã đọc bảng khách hàng tuần trước?" và "Dataset báo cáo doanh thu lấy từ nguồn nào?".
- Đối tác quảng cáo muốn đo trùng lặp khách hàng giữa hai bên mà **không bên nào thấy dữ liệu thô của bên kia**.
- Hai hệ thống CRM lưu cùng một khách hàng với tên và địa chỉ viết khác nhau.
- Bucket mới được tạo liên tục; cần biết bucket nào chứa PII.

Mỗi yêu cầu ứng với một dịch vụ cụ thể. Đề thi kiểm tra bạn có ghép đúng không:

| Yêu cầu | Dịch vụ chính |
|---|---|
| Quyền chi tiết hàng/cột/ô trên data lake, theo tag | **Lake Formation** (LF-TBAC, data filters) |
| Catalog nghiệp vụ, tự phục vụ publish/subscribe, lineage | **Amazon DataZone / SageMaker Unified Studio (SageMaker Catalog)** |
| Truy vấn hợp nhất S3 + Redshift qua Iceberg | **SageMaker Lakehouse** (kiến trúc lakehouse của SageMaker) |
| Kiểm tra chất lượng dữ liệu bằng luật | **Glue Data Quality (DQDL)** |
| Tìm PII trong S3 | **Amazon Macie** |
| Phân tích chung với đối tác không lộ dữ liệu thô | **AWS Clean Rooms** |
| Khớp bản ghi cùng một thực thể | **AWS Entity Resolution** |
| Nạp dữ liệu từ SaaS / từ stream sự kiện | **Amazon AppFlow / EventBridge Pipes** |
| Mua/bán dataset bên thứ ba | **AWS Data Exchange** |
| Ai truy cập dữ liệu gì | **CloudTrail** (+ CloudTrail Lake) |

## 2. Khái niệm cốt lõi

### 2.1. Amazon DataZone và SageMaker Unified Studio

**Amazon SageMaker Unified Studio** (thế hệ SageMaker mới) là môi trường chung cho dữ liệu, analytics và AI; phần catalog và governance của nó (**Amazon SageMaker Catalog**) được xây trên **Amazon DataZone**. Khái niệm dùng chung:

| Khái niệm | Ý nghĩa |
|---|---|
| **Domain** | Ranh giới tổ chức chứa catalog, project, người dùng; có thể liên kết nhiều tài khoản AWS. **Domain units** phân cấp theo phòng ban, kèm authorization policy (ai được tạo project, publish...) |
| **Project** | Nhóm người dùng, dữ liệu và công cụ cho một mục tiêu; là đơn vị sở hữu (producer) và tiêu thụ (consumer) dữ liệu |
| **Environment / project profile / blueprint** | Mẫu hạ tầng (Glue database, Athena workgroup, Redshift, compute) được cấp tự động cho project |
| **Business data catalog** | Asset có metadata kỹ thuật (từ Glue/Redshift) và metadata nghiệp vụ: **business glossary**, **metadata forms**, mô tả do AI gợi ý, điểm chất lượng dữ liệu từ Glue Data Quality |
| **Publish** | Producer đưa asset từ inventory của project vào catalog để người khác tìm thấy |
| **Subscribe** | Consumer gửi subscription request kèm lý do; producer duyệt. Với Glue table do Lake Formation quản lý và bảng Redshift, quyền được **cấp tự động** (managed fulfillment); với nguồn khác có thể xử lý grant qua sự kiện/hàm tùy chỉnh |
| **Data lineage** | Ghi lại nguồn và biến đổi của dataset; API tương thích **OpenLineage**, thu tự động từ một số nguồn như Glue và Redshift |

Ý nghĩa thi: khi đề nhắc **"tự phục vụ khám phá dữ liệu, quy trình duyệt truy cập, glossary nghiệp vụ, giữa nhiều tài khoản/phòng ban"** → DataZone/SageMaker Catalog, không phải chỉ Glue Data Catalog. [DataZone](https://docs.aws.amazon.com/datazone/latest/userguide/what-is-datazone.html) · [SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html)

### 2.2. SageMaker Lakehouse

Kiến trúc lakehouse của SageMaker hợp nhất dữ liệu trong S3 data lake (gồm **S3 Tables**), Redshift managed storage và nguồn federated thành các catalog trong **Glue Data Catalog**, truy cập qua **Apache Iceberg REST API** từ Athena, EMR, Glue, Redshift hoặc engine tương thích Iceberg bên ngoài. Quyền chi tiết vẫn do **Lake Formation** thực thi, nên một chính sách áp dụng cho mọi engine. Khi đề nói "một bản dữ liệu, nhiều engine, quyền nhất quán, không copy dữ liệu từ Redshift sang S3" → nghĩ tới Lakehouse + Lake Formation. [SageMaker Lakehouse](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/lakehouse.html)

### 2.3. Lake Formation nâng cao

Phần cú pháp data filter cơ bản xem file Glue. Ở đây là các mô hình vận hành:

| Tính năng | Cách hoạt động | Khi nào dùng |
|---|---|---|
| **Named resource grants** | Cấp quyền trực tiếp trên database/table/column | Ít bảng, ít principal |
| **LF-TBAC (LF-tags)** | Định nghĩa tag key/value (ví dụ `domain=sales`, `sensitivity=pii`), gắn tag cho database/table/column; cấp quyền bằng **biểu thức tag** | Hàng trăm bảng, quyền theo thuộc tính; bảng mới gắn tag là tự có quyền, không cần grant lại |
| **Data filters** | Row filter, column include/exclude, hoặc kết hợp thành cell-level | Mỗi nhóm thấy tập hàng/cột khác nhau trên cùng bảng |
| **Cross-account sharing** | Chia sẻ qua AWS RAM (named resource hoặc LF-tag); tài khoản nhận tạo **resource link** để truy vấn; có thể chia sẻ tới tài khoản, OU, organization | Data mesh: tài khoản producer giữ dữ liệu, consumer truy vấn tại chỗ |
| **Hybrid access mode** | Đăng ký S3 location ở chế độ hybrid: principal đã **opt-in** dùng quyền Lake Formation, principal khác vẫn dùng IAM/S3 policy như cũ | Chuyển dần từ IAM sang Lake Formation mà không làm gãy job hiện có |
| **Credential vending** | Engine tích hợp (Athena, EMR, Glue, Redshift Spectrum) gọi `GetDataAccess` để nhận credential tạm cho S3 | Người dùng không cần quyền S3 trực tiếp trên bucket |
| **Trusted identity propagation** | Danh tính IAM Identity Center truyền qua engine tới Lake Formation | Audit và cấp quyền theo người dùng thật, không chỉ theo role |

Lưu ý: muốn Lake Formation thực sự kiểm soát, phải bỏ quyền mặc định "Use only IAM access control" (`IAMAllowedPrincipals`) cho database/table mới, nếu không IAM vẫn quyết định. [LF-TBAC](https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html) · [Hybrid access mode](https://docs.aws.amazon.com/lake-formation/latest/dg/hybrid-access-mode.html) · [Cross-account](https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html)

### 2.4. Glue Data Catalog và Glue Data Quality ở góc độ vận hành

- Data Catalog là metastore cho Athena/EMR/Redshift Spectrum/Lakehouse; crawler hoặc ETL cập nhật schema. Bật **catalog encryption** bằng KMS và resource policy cho catalog khi chia sẻ.
- **Glue Data Quality** chạy theo hai cách: trên **bảng trong Data Catalog** (đánh giá dữ liệu đang có, theo lịch) và **trong ETL job** (chặn dữ liệu xấu trước khi ghi). Kết quả xuất metric CloudWatch, sự kiện EventBridge để cảnh báo hoặc dừng pipeline, và điểm chất lượng hiển thị trong DataZone/SageMaker Catalog. Có **anomaly detection** học từ lịch sử thống kê. Cú pháp DQDL chi tiết ở file Glue. [Glue Data Quality](https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html)

### 2.5. Amazon Macie cho PII trong data lake

- Chỉ quét **Amazon S3**. Tự động kiểm kê bucket: bucket public, không mã hóa, chia sẻ ra ngoài tài khoản (**policy findings**).
- **Automated sensitive data discovery**: lấy mẫu đại diện liên tục trên toàn bộ bucket để ước tính độ nhạy cảm, chi phí thấp hơn quét toàn bộ.
- **Sensitive data discovery job**: one-time hoặc định kỳ, phạm vi bucket/prefix chỉ định, cho kết quả chi tiết (**sensitive data findings**).
- **Managed data identifiers** (tên, số thẻ, thông tin xác thực...), **custom data identifiers** (regex + keyword + khoảng cách), **allow lists** để loại false positive.
- Findings gửi tới **EventBridge** và **Security Hub**; quản lý nhiều tài khoản qua **delegated administrator** trong Organizations. Macie phát hiện, không tự mask; dùng EventBridge → Lambda/Step Functions hoặc Glue/DataBrew để xử lý. [Macie](https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html)

### 2.6. AWS Clean Rooms

| Khái niệm | Ý nghĩa |
|---|---|
| **Collaboration** | Không gian chung giữa các thành viên; quy định ai được chạy truy vấn, ai nhận kết quả, ai trả phí compute |
| **Configured table** | Bảng (từ Glue Data Catalog trên S3, hoặc nguồn được hỗ trợ khác như Snowflake, Athena) được cấu hình cột nào được dùng và analysis rule nào áp dụng |
| **Aggregation analysis rule** | Chỉ cho truy vấn tổng hợp (COUNT, SUM...) với **ngưỡng tối thiểu** số hàng phân biệt, cột join được quy định |
| **List analysis rule** | Cho trả danh sách hàng giao nhau (ví dụ danh sách khách trùng để kích hoạt chiến dịch), không cho tổng hợp tùy ý |
| **Custom analysis rule** | Chỉ cho chạy truy vấn/template đã được duyệt; có thể bật **differential privacy** để thêm nhiễu thống kê, giới hạn mức "privacy budget" truy vấn |
| **Clean Rooms ML** | Lookalike modeling (tìm tập người dùng giống tập seed) và custom model chạy trên dữ liệu chung mà không lộ dữ liệu thô |
| **Cryptographic Computing (C3R)** | Mã hóa phía client trước khi đưa dữ liệu vào collaboration |

Dữ liệu thô không bị chia sẻ cho thành viên khác; kết quả trả về đã bị giới hạn bởi analysis rule. [Clean Rooms](https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html)

### 2.7. AWS Entity Resolution

Khớp bản ghi liên quan đến cùng một thực thể (khách hàng, doanh nghiệp) từ nhiều nguồn mà không có khóa chung. **Schema mapping** khai báo trường (tên, email, địa chỉ, số điện thoại); **matching workflow** dùng **rule-based** (luật khớp chính xác/chuẩn hóa), **ML-based** (độ tương đồng có điểm tin cậy) hoặc **data service provider** (ví dụ dữ liệu từ nhà cung cấp bên thứ ba); **ID mapping workflow** dịch ID giữa hai hệ thống. Kết quả ghi về S3 với match ID. Hợp với customer 360 trước khi đưa vào analytics hoặc Clean Rooms. [Entity Resolution](https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html)

### 2.8. Nạp dữ liệu: EventBridge Pipes và Amazon AppFlow

| Dịch vụ | Mô hình | Ví dụ |
|---|---|---|
| **EventBridge Pipes** | Point-to-point: source (SQS, Kinesis Data Streams, DynamoDB Streams, MSK/Kafka, Amazon MQ) → **filter** → **enrichment** (Lambda, Step Functions Express, API Gateway, API destination) → target (Firehose, Step Functions, Kinesis, SQS, SageMaker Pipelines...) | DynamoDB Streams → lọc đơn hoàn tất → enrich → Firehose ghi S3; không cần viết Lambda chỉ để chuyển tiếp |
| **Amazon AppFlow** | Flow từ SaaS (Salesforce, ServiceNow, Zendesk, SAP OData, Google Analytics...) tới S3, Redshift, Snowflake hoặc ngược lại; chạy on-demand, theo lịch hoặc theo sự kiện; mapping, filter, validation, masking trường | Kéo dữ liệu Salesforce mỗi giờ vào S3 Parquet có phân vùng; có thể dùng PrivateLink với nguồn hỗ trợ |

[EventBridge Pipes](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes.html) · [AppFlow](https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html)

### 2.9. Audit, retention và Data Exchange

- **CloudTrail**: Lake Formation ghi sự kiện cấp quyền (`GrantPermissions`, `RevokePermissions`) và mỗi lần engine lấy credential (`GetDataAccess`) kèm principal và bảng; Athena ghi `StartQueryExecution`. Bật **S3 data events** khi cần biết từng object bị đọc. **CloudTrail Lake** cho phép truy vấn SQL lịch sử sự kiện với thời gian lưu dài. Xem [CloudWatch_CloudTrail_Observability.md](../CloudWatch_CloudTrail_Observability.md).
- **Retention và lifecycle**: S3 Lifecycle chuyển lớp lưu trữ và hết hạn object; **S3 Object Lock** (governance/compliance) cho dữ liệu cần WORM; với Iceberg phải chạy **expire snapshots** và xóa orphan file, vì xóa hàng chỉ tạo snapshot mới, dữ liệu cũ vẫn nằm trong snapshot trước. Quyền "được lãng quên" cần xóa cả ở snapshot cũ, bản sao, Feature Store offline và backup.
- **AWS Data Exchange**: tìm, subscribe dataset bên thứ ba dạng file S3, API, **Redshift datashare**, **S3 data access** (truy cập trực tiếp bucket của provider) hoặc **Lake Formation data permissions**; auto-export revision mới vào S3. Nhà cung cấp có thể tạo **data grant** cho người nhận cụ thể. [Data Exchange](https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html)

## 3. Kiến trúc và lab thực hành

```mermaid
flowchart LR
    SF[Salesforce qua AppFlow] --> RAW[S3 raw zone]
    DDB[DynamoDB Streams qua EventBridge Pipes] --> RAW
    RAW --> MAC[Macie quét PII]
    RAW --> ETL[Glue ETL và Data Quality]
    ETL --> CUR[S3 curated Iceberg]
    CUR --> CAT[Glue Data Catalog]
    CAT --> LF[Lake Formation LF-tags và data filters]
    LF --> DZ[DataZone hoặc SageMaker Catalog publish và subscribe]
    DZ --> ATH[Athena, Redshift, EMR của consumer]
    CUR --> CR[Clean Rooms với đối tác]
    LF --> CT[CloudTrail GetDataAccess audit]
```

### Lab: LF-tags, data cell filter và Glue Data Quality bằng AWS CLI

**Điều kiện và cảnh báo:**
- Làm trong **tài khoản sandbox**. Principal chạy lab phải là **Data lake administrator** của Lake Formation. Lab đăng ký S3 location ở **hybrid access mode** để không làm gãy quyền IAM của các workload khác.
- Chi phí: S3 và Lake Formation permissions không đáng kể; **Glue Data Quality** tính theo DPU-giờ cho lần đánh giá. Xem [bảng giá Glue](https://aws.amazon.com/glue/pricing/).
- Cần một IAM role cho Glue Data Quality (trust `glue.amazonaws.com`, quyền đọc bucket lab) và một role analyst để nhận quyền.

Bước 1 – Dữ liệu và bảng:

```bash
acct=$(aws sts get-caller-identity --query Account --output text)
region=$(aws configure get region)
bucket=lab-gov-$acct-$region
glue_role=arn:aws:iam::$acct:role/LabGlueDQRole       # thay bằng role của bạn
analyst=arn:aws:iam::$acct:role/LabAnalystRole         # thay bằng role của bạn
aws s3 mb s3://$bucket
printf 'o1,APAC,120.5,a@example.com\no2,EU,80,b@example.com\no3,APAC,-5,\n' > orders.csv
aws s3 cp orders.csv s3://$bucket/orders/

aws glue create-database --database-input Name=lab_gov
aws glue create-table --database-name lab_gov --table-input '{
  "Name":"orders","TableType":"EXTERNAL_TABLE",
  "StorageDescriptor":{"Columns":[{"Name":"order_id","Type":"string"},{"Name":"region","Type":"string"},
    {"Name":"amount","Type":"double"},{"Name":"email","Type":"string"}],
    "Location":"s3://'"$bucket"'/orders/",
    "InputFormat":"org.apache.hadoop.mapred.TextInputFormat",
    "OutputFormat":"org.apache.hadoop.hive.ql.io.HiveIgnoreKeyTextOutputFormat",
    "SerdeInfo":{"SerializationLibrary":"org.apache.hadoop.hive.serde2.lazy.LazySimpleSerDe","Parameters":{"field.delim":","}}}}'
aws lakeformation register-resource --resource-arn arn:aws:s3:::$bucket/orders \
  --use-service-linked-role --hybrid-access-enabled
```

Bước 2 – LF-tag và quyền theo tag:

```bash
aws lakeformation create-lf-tag --tag-key domain --tag-values sales marketing
aws lakeformation add-lf-tags-to-resource \
  --resource '{"Table":{"DatabaseName":"lab_gov","Name":"orders"}}' \
  --lf-tags '[{"TagKey":"domain","TagValues":["sales"]}]'
aws lakeformation grant-permissions --principal DataLakePrincipalIdentifier=$analyst \
  --permissions DESCRIBE --resource '{"LFTagPolicy":{"ResourceType":"TABLE",
  "Expression":[{"TagKey":"domain","TagValues":["sales"]}]}}'
```

Bước 3 – Data cell filter: chỉ APAC, ẩn email, rồi cấp SELECT qua filter:

```bash
aws lakeformation create-data-cells-filter --table-data '{
  "TableCatalogId":"'"$acct"'","DatabaseName":"lab_gov","TableName":"orders","Name":"apac_no_pii",
  "RowFilter":{"FilterExpression":"region = '\''APAC'\''"},
  "ColumnNames":["order_id","region","amount"]}'
aws lakeformation grant-permissions --principal DataLakePrincipalIdentifier=$analyst \
  --permissions SELECT --resource '{"DataCellsFilter":{"TableCatalogId":"'"$acct"'",
  "DatabaseName":"lab_gov","TableName":"orders","Name":"apac_no_pii"}}'
# Hybrid mode: analyst phải opt-in để Lake Formation áp dụng
aws lakeformation create-lake-formation-opt-in --principal DataLakePrincipalIdentifier=$analyst \
  --resource '{"Table":{"DatabaseName":"lab_gov","Name":"orders"}}'
```

Bước 4 – Glue Data Quality trên bảng catalog:

```bash
aws glue create-data-quality-ruleset --name lab_orders_rules \
  --target-table TableName=orders,DatabaseName=lab_gov \
  --ruleset 'Rules = [ IsComplete "order_id", IsUnique "order_id", ColumnValues "amount" > 0, Completeness "email" > 0.9 ]'
run=$(aws glue start-data-quality-ruleset-evaluation-run --role $glue_role \
  --data-source '{"GlueTable":{"DatabaseName":"lab_gov","TableName":"orders"}}' \
  --ruleset-names lab_orders_rules --query RunId --output text)
aws glue get-data-quality-ruleset-evaluation-run --run-id $run --query '{s:Status,r:ResultIds}'
# Khi Status=SUCCEEDED:
aws glue get-data-quality-result --result-id <ResultId> \
  --query 'RuleResults[].{rule:Name,result:Result}'
```

**Nghiệm thu.**
1. Assume role analyst, chạy Athena `SELECT * FROM lab_gov.orders`: chỉ thấy dòng APAC, không có cột `email` (Athena workgroup cần output location S3 riêng cho analyst).
2. Kết quả DQ: `ColumnValues "amount" > 0` và `Completeness "email"` thất bại do dòng `o3`. Giải thích vì sao nên gửi kết quả qua EventBridge để cảnh báo thay vì xóa dòng tự động.
3. Mở CloudTrail Event history, lọc event source `lakeformation.amazonaws.com`, tìm `GetDataAccess` của role analyst.

**Dọn dẹp (theo thứ tự):**

```bash
aws lakeformation delete-lake-formation-opt-in --principal DataLakePrincipalIdentifier=$analyst \
  --resource '{"Table":{"DatabaseName":"lab_gov","Name":"orders"}}'
aws lakeformation delete-data-cells-filter --table-catalog-id $acct --database-name lab_gov \
  --table-name orders --name apac_no_pii
aws lakeformation remove-lf-tags-from-resource \
  --resource '{"Table":{"DatabaseName":"lab_gov","Name":"orders"}}' \
  --lf-tags '[{"TagKey":"domain","TagValues":["sales"]}]'
aws lakeformation delete-lf-tag --tag-key domain
aws lakeformation deregister-resource --resource-arn arn:aws:s3:::$bucket/orders
aws glue delete-data-quality-ruleset --name lab_orders_rules
aws glue delete-table --database-name lab_gov --name orders
aws glue delete-database --name lab_gov
aws s3 rm s3://$bucket --recursive && aws s3 rb s3://$bucket
```

Nếu bước nào báo quyền còn tồn tại, liệt kê bằng `aws lakeformation list-permissions --principal DataLakePrincipalIdentifier=$analyst` rồi `revoke-permissions` trước khi xóa.

## 4. Tích hợp với dịch vụ khác

| Dịch vụ | Tích hợp | Ghi chú |
|---|---|---|
| **Athena / Redshift Spectrum / EMR / Glue** | Thực thi quyền Lake Formation qua credential vending | EMR cần cấu hình runtime role/integration với Lake Formation |
| **Amazon Redshift** | Datashare có thể được quản lý bởi Lake Formation; DataZone cấp quyền tự động cho bảng Redshift | [Redshift_Data_Warehouse_DeepDive.md](Redshift_Data_Warehouse_DeepDive.md) |
| **QuickSight** | Truy vấn qua Athena với quyền Lake Formation của người dùng/role | [OpenSearch_QuickSight_BI_Analytics.md](OpenSearch_QuickSight_BI_Analytics.md) |
| **IAM Identity Center** | Đăng nhập Unified Studio/DataZone, trusted identity propagation | [IAM_Identity_and_Access_Management.md](../IAM_Identity_and_Access_Management.md) |
| **AWS Organizations / RAM** | Chia sẻ catalog, delegated admin cho Macie | [Multi_Account_Governance_ControlTower.md](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) |
| **KMS** | Mã hóa S3, catalog, kết quả Athena; key policy phải cho phép principal tài khoản consumer | [KMS_Security_Encryption.md](../KMS_Security_Encryption.md) |
| **Security Hub / EventBridge** | Nhận findings Macie, sự kiện Glue DQ, trạng thái subscription DataZone | [Security_Detection_Response_Services.md](../Security/Security_Detection_Response_Services.md) |
| **SageMaker AI** | Data scientist dùng dữ liệu đã được duyệt qua Unified Studio; Feature Store offline cũng là bảng catalog | [ML_Data_Prep_Feature_Engineering_Training.md](../AI_ML/ML_Data_Prep_Feature_Engineering_Training.md) |
| **Step Functions / MWAA** | Điều phối pipeline có bước DQ gate | [EMR_Spark_MWAA_Orchestration.md](EMR_Spark_MWAA_Orchestration.md) |

## 5. Ma trận quyết định

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Hàng trăm bảng, quyền theo mức độ nhạy cảm, bảng mới tự kế thừa quyền | **LF-tags (TBAC)** | Named grant phải cấp lại cho từng bảng; IAM policy không hiểu cột/hàng |
| Mỗi khu vực chỉ thấy hàng của mình trên cùng bảng | **Lake Formation row filter** | Tạo view/bảng riêng mỗi khu vực tốn công đồng bộ |
| Ẩn cột PII với một nhóm người dùng | **Column-level (data filter hoặc grant cột)** | S3 bucket policy chỉ ở mức object |
| Chia sẻ bảng sang tài khoản khác không copy dữ liệu | **Lake Formation cross-account qua RAM + resource link** | S3 replication tạo bản sao, quyền khó đồng bộ |
| Chuyển dần sang Lake Formation, không làm gãy job IAM cũ | **Hybrid access mode** | Thu hồi IAMAllowedPrincipals ngay sẽ gây AccessDenied hàng loạt |
| Catalog nghiệp vụ, glossary, yêu cầu truy cập có duyệt | **DataZone / SageMaker Catalog** | Glue Data Catalog chỉ là metadata kỹ thuật, không có quy trình subscribe |
| Biết dataset đến từ đâu, qua biến đổi nào | **Lineage trong DataZone/SageMaker Catalog** (OpenLineage) | CloudTrail ghi API call, không mô tả luồng dữ liệu |
| Luật chất lượng dữ liệu tự động trong pipeline Glue | **Glue Data Quality (DQDL)** | DataBrew profile phù hợp khám phá trực quan, không phải gate trong ETL |
| Tìm PII trên hàng nghìn bucket S3 với chi phí hợp lý | **Macie automated sensitive data discovery** | Job quét toàn bộ mọi bucket tốn kém; Comprehend dành cho văn bản truyền vào API |
| Hai công ty đo trùng lặp khách hàng, không lộ dữ liệu thô | **Clean Rooms** (aggregation/list rule) | Chia sẻ qua Lake Formation hay Data Exchange làm lộ dữ liệu thô |
| Hạn chế suy luận ngược từ kết quả truy vấn tổng hợp | **Clean Rooms differential privacy** | Aggregation threshold một mình vẫn có thể bị tấn công bằng nhiều truy vấn chênh lệch |
| Hợp nhất hồ sơ khách hàng trùng từ nhiều nguồn | **Entity Resolution** | Glue FindMatches cũng khớp bản ghi nhưng là transform ML trong ETL; Entity Resolution là dịch vụ chuyên dụng có rule/ML/provider và ID mapping |
| Nạp dữ liệu SaaS theo lịch, không code | **AppFlow** | Lambda tự viết phải lo phân trang, token, retry |
| Chuyển sự kiện từ stream sang đích có lọc và làm giàu, không viết glue code | **EventBridge Pipes** | Lambda trung gian thêm code và chi phí vận hành |
| Mua dữ liệu thời tiết bên thứ ba cập nhật định kỳ | **Data Exchange** (auto-export) | Tự crawl website nhà cung cấp không có cam kết giấy phép |

### 5.1. Bẫy thi

1. **"Đã cấp quyền SELECT trong Lake Formation nhưng người dùng vẫn đọc được toàn bộ cột"** → bảng vẫn còn quyền **IAMAllowedPrincipals** (chế độ chỉ dùng IAM). Distractor: *Thêm Deny trong bucket policy* sai vì chặn cả engine dùng credential vending.
2. **"Quyền chi tiết cho hàng trăm bảng, mở rộng theo phân loại dữ liệu"** → **LF-TBAC**. Distractor: *Tạo IAM policy cho từng bảng* sai vì không hỗ trợ cột/hàng và không mở rộng được.
3. **"Analyst tài khoản B không thấy bảng được chia sẻ trong Athena"** → phải tạo **resource link** trong tài khoản B và chấp nhận RAM invitation (nếu không cùng organization). Distractor: *Chạy crawler ở tài khoản B* sai vì tạo bảng trùng, không dùng quyền chia sẻ.
4. **"Self-service data marketplace nội bộ, producer duyệt yêu cầu truy cập"** → **DataZone / SageMaker Unified Studio**. Distractor: *Glue Data Catalog + resource policy* thiếu quy trình publish/subscribe và glossary.
5. **"Kiểm tra dữ liệu không null, giá trị dương trước khi ghi vào zone curated, dừng job khi vi phạm"** → **Glue Data Quality trong ETL job**. Distractor: *Macie* sai vì Macie tìm dữ liệu nhạy cảm, không kiểm tra quy tắc nghiệp vụ.
6. **"Phát hiện bucket S3 chứa số thẻ tín dụng"** → **Macie**. Distractor: *GuardDuty* phát hiện mối đe dọa, không phân loại nội dung; *Inspector* quét lỗ hổng phần mềm.
7. **"Hai tổ chức hợp tác phân tích, không bên nào được xem dữ liệu hàng của bên kia"** → **Clean Rooms**. Distractor: *Data Exchange* là bán/cấp dữ liệu, bên nhận thấy toàn bộ dataset.
8. **"Hồ sơ khách hàng trùng nhau với cách viết tên/địa chỉ khác nhau, cần ID thống nhất"** → **Entity Resolution**. Distractor: *Athena JOIN theo email* thất bại khi email thiếu hoặc khác nhau.
9. **"Ai đã đọc bảng khách hàng"** → **CloudTrail** (sự kiện Lake Formation `GetDataAccess`, Athena query) và **CloudTrail Lake** nếu cần truy vấn dài hạn. Distractor: *CloudWatch metrics* không có danh tính người truy cập.
10. **"Xóa dữ liệu một khách theo yêu cầu GDPR trên bảng Iceberg"** → `DELETE` rồi **expire snapshots** và xóa orphan file. Distractor: *Chỉ chạy DELETE* sai vì dữ liệu cũ vẫn nằm trong snapshot trước.
11. **"Lưu log tài chính không ai được sửa/xóa trong 7 năm"** → **S3 Object Lock compliance mode**. Distractor: *Lifecycle chuyển sang Glacier* chỉ đổi lớp lưu trữ, không chống xóa.
12. **"Kéo dữ liệu Salesforce vào S3 mỗi giờ, che trường số điện thoại"** → **AppFlow** với masking. Distractor: *Kinesis Data Streams* cần producer tự viết và không có connector SaaS.
13. **"Kết quả aggregation vẫn có nguy cơ suy ngược cá nhân qua nhiều truy vấn"** → **Clean Rooms differential privacy**. Distractor: *Tăng ngưỡng aggregation* giảm rủi ro nhưng không có bảo đảm toán học.
14. **"Muốn một bản dữ liệu Iceberg dùng chung cho Athena, Redshift và Spark ngoài AWS với cùng quyền"** → **SageMaker Lakehouse + Iceberg REST catalog + Lake Formation**. Distractor: *Copy dữ liệu sang Redshift và S3* sinh hai bản, hai chính sách quyền.

## 6. FinOps

- **Lake Formation**: không tính phí riêng cho quản lý quyền; chi phí nằm ở engine truy vấn và S3. Data filter phức tạp có thể làm chậm truy vấn, tăng thời gian chạy engine.
- **DataZone/SageMaker Catalog**: tính theo người dùng/metadata/request theo bảng giá hiện hành; dọn domain và project thử nghiệm. Môi trường tạo từ blueprint (Redshift, compute notebook) mới là phần tốn nhiều nhất. [Giá DataZone](https://aws.amazon.com/datazone/pricing/)
- **Glue Data Quality**: tính DPU-giờ; chạy DQ trên phân vùng mới thay vì toàn bảng, chọn tần suất theo mức rủi ro; dùng anomaly detection thay vì nhiều luật thủ công trùng lặp.
- **Macie**: chi phí theo số bucket được kiểm kê và lượng dữ liệu được quét; ưu tiên **automated discovery** (lấy mẫu), giới hạn job theo prefix, loại trừ định dạng không chứa PII.
- **Clean Rooms**: cấu hình **payer** chịu chi phí truy vấn trong collaboration; Clean Rooms ML tính riêng cho training/inference.
- **AppFlow**: tính theo số flow run và lượng dữ liệu; dùng incremental pull thay vì full mỗi lần.
- **Retention**: lifecycle sang lớp rẻ hơn, hết hạn dữ liệu tạm, expire Iceberg snapshot để không trả tiền lưu file chết. CloudTrail Lake tính theo dữ liệu ingest và quét; chọn retention phù hợp.

## 7. Troubleshooting theo triệu chứng

| Triệu chứng | Nguyên nhân có thể | Cách xử lý |
|---|---|---|
| `AccessDeniedException: Insufficient Lake Formation permission(s)` | Thiếu grant trên database/table/cột, hoặc thiếu DESCRIBE trên database | `list-permissions` theo principal, cấp DESCRIBE + SELECT phù hợp |
| Người dùng thấy cột đáng lẽ bị ẩn | IAMAllowedPrincipals còn trên bảng, hoặc principal chưa opt-in ở hybrid mode | Thu hồi IAMAllowedPrincipals hoặc tạo opt-in cho principal |
| Athena báo lỗi S3 dù đã có quyền LF | S3 location chưa được register với Lake Formation; role đăng ký thiếu quyền S3/KMS | `register-resource`, kiểm tra quyền của role đăng ký và key policy KMS |
| Tài khoản consumer không thấy bảng chia sẻ | RAM invitation chưa chấp nhận, thiếu resource link, phiên bản cross-account settings không tương thích | Chấp nhận share, tạo resource link, kiểm tra cài đặt cross-account version |
| Subscription DataZone đã duyệt nhưng consumer không truy vấn được | Asset không do Lake Formation quản lý nên không fulfill tự động; environment consumer thiếu quyền | Kiểm tra trạng thái grant của subscription, chuyển bảng sang quản lý bởi LF |
| Lineage trống | Nguồn không phát sự kiện lineage tự động | Bật thu lineage cho Glue/Redshift hoặc gửi sự kiện OpenLineage qua API |
| Glue DQ báo lỗi hàng loạt sau khi đổi nguồn | Schema thay đổi, luật ngưỡng quá chặt | Xem kết quả theo luật, cập nhật ruleset, dùng anomaly detection để học baseline mới |
| Macie có quá nhiều false positive | Dữ liệu test giống PII | Thêm **allow list**, tinh chỉnh custom data identifier |
| Clean Rooms query bị từ chối | Vi phạm analysis rule: thiếu aggregation, cột join không cho phép, dưới ngưỡng | Viết lại truy vấn theo rule hoặc đề nghị đối tác cập nhật rule |
| AppFlow flow thất bại sau một thời gian | Token OAuth của connector hết hạn, thay đổi quyền ở SaaS | Làm mới connection, kiểm tra quyền API phía SaaS |
| Dung lượng S3 của bảng Iceberg tăng mãi | Không expire snapshot, không xóa orphan file | Lên lịch maintenance hoặc bật tối ưu tự động của Glue cho bảng Iceberg |

## 8. Data residency và vòng đời quyền từ DEA

**Nguồn:** DEA · Sections 10, 12–13 · Lectures 209–211, 269; Section 08 · Lake Formation. Đối chiếu metadata/catalog với quyền dữ liệu, không chỉ với trang tìm kiếm.

### 8.1 Preventing Backups or Replication to Disallowed AWS Regions

Lecture 211 minh họa Allow một số snapshot actions trong Region được phép. **Allow có điều kiện không phải hàng rào cấm** nếu policy khác vẫn Allow. Với yêu cầu bắt buộc, thiết kế explicit Deny/SCP có phạm vi và ngoại lệ đúng, kiểm tra action/condition key hỗ trợ theo từng dịch vụ. `aws:RequestedRegion` kiểm tra endpoint, không đảm bảo mọi replica/destination đều ở đó; kiểm tra thêm destination resource/config, backup policy/vault và quyền copy/replicate theo dịch vụ.

Không sao chép statement `Allow NotAction` rộng trong ví dụ lecture vào baseline production. Lập inventory S3 replication, RDS/Aurora/Redshift snapshot copy, Backup copy actions, logs/exports và KMS keys ở đích; kiểm tra CloudTrail/Config cho thay đổi cấu hình và thử **negative case** tới Region cấm trong môi trường kiểm thử được duyệt. Chặn sau khi đã copy không thu hồi dữ liệu đã xuất. [RequestedRegion caveat](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-requestedregion)

### 8.2 DataZone/Unified Studio, lineage và entitlement

Publish data product gồm owner, glossary, schema/version, chất lượng và điều kiện sử dụng. Subscription approval là quyết định quản trị, việc thực thi quyền nằm ở integration như Lake Formation/IAM; phải kiểm tra fulfillment/revocation ở nguồn. Data catalog có metadata không đồng nghĩa mọi subscriber đọc raw data. Nếu người dùng tải SPICE/export/local copy trước khi revoke, quyền ở nguồn thay đổi không tự xóa bản copy đó.

SageMaker ML Lineage Tracking (DEA 269) nối artifact, processing/training và model deployment để tìm nguồn model. Data lineage của catalog, ML lineage và CloudTrail audit bổ sung nhau: một cái mô tả chuyển hóa, một cái mô tả lifecycle ML, một cái ghi API principal/activity. Chứng minh độ phủ lineage bằng pipeline run thực, kể cả bước custom ngoài managed integration.

Masking/tokenization/hash phải giữ utility theo mục tiêu và đánh giá khả năng tái định danh; salt trước hash không tự biến email/số điện thoại thành dữ liệu anonymous. Tách quyền xem mapping/key, retention raw/curated/backup và quy trình xóa khỏi mô hình/rag index. Xem [bảo mật GenAI/ML](../Security/GenAI_ML_Security_Governance.md) cho log/embedding và [Data fundamentals](Data_Engineering_Fundamentals.md) cho hai nghĩa key salting.

## 9. Checklist tự kiểm tra

- [ ] Giải thích domain, domain unit, project, publish, subscribe và lineage trong DataZone/SageMaker Unified Studio.
- [ ] Phân biệt Glue Data Catalog với business data catalog của DataZone.
- [ ] Mô tả SageMaker Lakehouse và vai trò của Iceberg REST catalog.
- [ ] Viết biểu thức LF-tag để cấp SELECT cho mọi bảng `domain=sales`.
- [ ] Tạo data cell filter kết hợp row filter và column exclusion.
- [ ] Nêu các bước chia sẻ cross-account qua RAM và resource link.
- [ ] Giải thích hybrid access mode và opt-in.
- [ ] Giải thích vì sao IAMAllowedPrincipals làm Lake Formation "không có tác dụng".
- [ ] Chọn cách chạy Glue Data Quality trong ETL hay trên bảng catalog, và cách cảnh báo qua EventBridge.
- [ ] Phân biệt automated sensitive data discovery và sensitive data discovery job của Macie.
- [ ] Chọn analysis rule aggregation, list, custom và khi nào bật differential privacy trong Clean Rooms.
- [ ] Nêu ba kỹ thuật matching của Entity Resolution.
- [ ] Chọn AppFlow hay EventBridge Pipes cho một luồng nạp dữ liệu.
- [ ] Truy vết ai đã truy cập bảng bằng CloudTrail `GetDataAccess`.
- [ ] Thiết kế retention cho Iceberg (snapshot expiration) và dữ liệu cần WORM (Object Lock).
- [ ] Nêu các kiểu data set của Data Exchange.

Đọc tiếp [Glue, Lake Formation, Athena và Iceberg](Glue_LakeFormation_Athena_Iceberg.md), [nền tảng data engineering](Data_Engineering_Fundamentals.md), [bảo vệ dữ liệu và secrets](../Security/Data_Protection_Secrets_Certificates.md), [chuẩn bị dữ liệu cho ML](../AI_ML/ML_Data_Prep_Feature_Engineering_Training.md).
