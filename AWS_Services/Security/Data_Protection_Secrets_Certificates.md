# Bảo vệ dữ liệu từ lúc xác thực đến khi hết hạn lưu giữ

**Mục tiêu ôn thi.** SCS-C03 Domain 5 và SOA-C03 task 4.2 yêu cầu nhận diện tài sản cần bảo vệ và thao tác phải kiểm soát. Với ứng dụng thanh toán, mật khẩu database cần được xoay vòng, client phải xác minh đúng máy chủ, dữ liệu nhạy cảm cần được bảo vệ trong khi xử lý và bản ghi kiểm toán phải có thời hạn lưu giữ xác định. [Đề cương SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html) · [Domain 5 Data Protection](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain5.html) · [SOA-C03 về bảo vệ dữ liệu](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain4.html)

## 1. Ánh xạ tài sản tới cơ chế

| Tài sản hoặc yêu cầu | Dịch vụ/cơ chế | Đơn vị cần quản lý |
|---|---|---|
| Credential kết nối RDS cần đổi định kỳ | AWS Secrets Manager | Secret version, staging label, quyền của ứng dụng và kết nối tới DB |
| Tham số cấu hình theo môi trường, có thể chứa giá trị mã hóa | SSM Parameter Store | Tên đường dẫn, kiểu String/SecureString, version, khóa KMS |
| TLS cho tên miền công khai ở dịch vụ AWS tích hợp | AWS Certificate Manager (ACM) | Domain/SAN, Region, validation và association |
| Danh tính máy nội bộ với trust root riêng | AWS Private CA | Root/subordinate CA, thiết bị tin cậy, cấp phát và thu hồi |
| Ứng dụng dùng khóa trong HSM do khách hàng quản lý | AWS CloudHSM | Cluster, người quản trị HSM, người dùng mật mã, quy trình backup |
| Xử lý plaintext trong môi trường tính toán cô lập | AWS Nitro Enclaves + KMS attestation | Enclave image, phép đo tin cậy, chính sách khóa |
| Chứng cứ cần chống sửa hoặc xóa | S3 Object Lock / khóa vault | Object version hay recovery point và thời hạn lưu |

### 1.1 Bản đồ theo domain SCS-C03

| Task trong exam guide | Nội dung trong file |
|---|---|
| 5.1 Data in transit: ELB security policy, enforce TLS, PrivateLink/VPC endpoints, inter-node encryption, Nitro encryption | TLS policy ELB, RDS force SSL, `aws:SecureTransport`, data perimeter |
| 5.2 Data at rest: chọn CloudHSM hay KMS, client-side hay server-side; Object Lock, Glacier Vault Lock; retention; backup chống ransomware | S3 SSE-S3/SSE-KMS/DSSE-KMS/SSE-C, bucket keys, Object Lock, Vault Lock, Backup Vault Lock |
| 5.3 Credentials, secrets, key material: rotation, imported key material, external key store, masking, KMS keys và Private CA đa Region | Secrets Manager, Parameter Store, XKS, custom key store, Private CA, CloudWatch Logs data protection |

Chuỗi câu hỏi trong đề thường đi theo thứ tự: dữ liệu nằm ở đâu → ai được giải mã → khóa do ai kiểm soát vật lý → làm sao chứng minh dữ liệu không bị sửa/xóa → làm sao ép mã hóa khi truyền. [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain5.html) · [Chuyên đề KMS trong repo](../KMS_Security_Encryption.md)

## 2. Vòng đời secret, certificate và bản lưu

**Rotation.** Secrets Manager hỗ trợ managed rotation cho những tích hợp thích hợp và rotation qua Lambda. Với luồng Lambda, hiểu bốn bước tạo bản mới, cập nhật hệ thống đích, kiểm tra credential rồi mới chuyển nhãn hiện hành. Ứng dụng cần lấy lại secret khi cache hết hạn hoặc xác thực thất bại theo chính sách retry có giới hạn. Parameter Store SecureString dùng KMS để bảo mật giá trị, thích hợp với cấu hình có phân cấp. Thông báo hết hạn của parameter policy vẫn cần quy trình đổi giá trị ở đích. [Secrets Manager rotation](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) · [Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)

**TLS và PKI.** Client kiểm tra thời hạn, tên trong subject alternative name (SAN) và chuỗi tin cậy. ACM quản lý gia hạn cho chứng chỉ do ACM cấp khi đủ điều kiện. Với chứng chỉ import, chủ sở hữu theo dõi và thay chứng chỉ trước khi hết hạn. Chứng chỉ cho CloudFront viewer phải có trong us-east-1; với ALB, chọn chứng chỉ trong Region của load balancer. Khi dùng Private CA, phân phối đúng trust chain cho client nội bộ. [Điều kiện gia hạn của ACM](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html) · [AWS Private CA](https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html)

**Mã hóa khi đang xử lý.** Enclave không có bộ nhớ lâu dài hoặc kết nối mạng ngoài trực tiếp. Ứng dụng mẹ trung chuyển yêu cầu qua vsock. Attestation document chứa các phép đo để KMS đối chiếu với điều kiện policy. Với yêu cầu có recipient hợp lệ, dữ liệu trả về được mã hóa cho khóa công khai của enclave và được giải trong enclave. Khi đổi image, phải xét lại phép đo theo quy trình phát hành. CloudHSM giải quyết yêu cầu quản lý khóa và thực hiện phép toán trong HSM chuyên dụng; mã ứng dụng vẫn chạy bên ngoài HSM. [Nitro Enclaves và KMS](https://docs.aws.amazon.com/enclaves/latest/user/kms.html) · [CloudHSM](https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html)

**WORM và bảo toàn phiên bản.** Object Lock yêu cầu S3 Versioning. Governance cho phép bypass với quyền và yêu cầu tương ứng; Compliance bảo vệ phiên bản đến hết thời hạn, kể cả trước người dùng root. Legal hold có hiệu lực đến khi người có quyền gỡ, độc lập với retention. Một key vẫn có thể có version mới hoặc delete marker. Với AWS Backup Vault Lock, xác định recovery point và backup lifecycle; Compliance có giai đoạn chờ trước khi cấu hình khóa trở thành bất biến. Khi đọc tài liệu cũ, Amazon Glacier Vault Lock là policy của Glacier vault truyền thống; object lưu trong S3 Glacier storage class vẫn chịu cơ chế S3. [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) · [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html) · [Glacier Vault Lock](https://docs.aws.amazon.com/amazonglacier/latest/dev/vault-lock.html)

### 2.1 Secrets Manager chi tiết

**Bốn bước Lambda rotation** và staging label:

| Bước | Việc làm | Label |
|---|---|---|
| `createSecret` | Sinh credential mới, lưu thành version mới | Version mới mang `AWSPENDING` |
| `setSecret` | Đặt credential mới vào database hoặc dịch vụ đích | Không đổi |
| `testSecret` | Đăng nhập thử bằng version `AWSPENDING` | Không đổi |
| `finishSecret` | Chuyển `AWSCURRENT` sang version mới | Version cũ nhận `AWSPREVIOUS` |

**Chiến lược rotation.**
- **Single user**: đổi mật khẩu của chính user. Đơn giản, nhưng có khoảng thời gian ngắn mà client đang giữ mật khẩu cũ bị từ chối.
- **Alternating users** (multi-user): secret riêng của superuser được dùng để tạo/clone user thứ hai; mỗi lần rotation đổi mật khẩu user đang không được dùng rồi chuyển `AWSCURRENT`. Client cũ vẫn đăng nhập được bằng user kia, giảm gián đoạn.
- **Managed rotation**: với RDS, Aurora, Redshift khi bật tính năng quản lý master user password, dịch vụ tự xoay, không cần viết Lambda.
- Lambda rotation chạy trong VPC cần đường tới database và tới endpoint Secrets Manager, qua interface VPC endpoint hoặc NAT. [Rotation strategies](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotation-strategy.html) · [Managed rotation](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html)

**Cross-account access** cần ba lớp cùng cho phép:
1. **Resource policy** trên secret cho phép principal của account B gọi `secretsmanager:GetSecretValue`.
2. Secret được mã hóa bằng **customer managed KMS key**, vì không thể sửa key policy của AWS managed key `aws/secretsmanager`. Key policy cho phép account B `kms:Decrypt`, có thể ràng buộc `kms:ViaService`.
3. **IAM policy** trong account B cấp cho role hai quyền trên.

Dùng `validate-resource-policy` và tùy chọn chặn policy public khi gắn resource policy. [Cross-account](https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples_cross.html)

**Replication**: replicate secret sang Region khác để ứng dụng DR đọc tại chỗ; replica đồng bộ từ primary, rotation cấu hình ở primary. Mỗi replica dùng KMS key của Region đó. Phía client, dùng caching library hoặc **AWS Parameters and Secrets Lambda Extension** để giảm số lần gọi API. [Replication](https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html)

### 2.2 Parameter Store SecureString

| Tiêu chí | Secrets Manager | Parameter Store SecureString |
|---|---|---|
| Rotation tích hợp | Có: managed hoặc Lambda | Không có rotation tích hợp |
| Cross-account bằng resource policy | Có | Chia sẻ advanced parameter qua AWS RAM theo khả năng hiện hành |
| Replication đa Region | Có | Không tích hợp |
| Parameter policies như Expiration, notification | Không áp dụng | Chỉ ở tier Advanced |
| Chi phí | Phí theo secret và API call | Standard không phí lưu trữ riêng; Advanced có phí |
| Mã hóa | KMS | KMS, chọn AWS managed key hoặc customer managed key |

Parameter Store có thể tham chiếu secret qua đường dẫn `/aws/reference/secretsmanager/<tên>` để ứng dụng dùng một API. [Parameter tiers](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html) · [Reference secrets](https://docs.aws.amazon.com/systems-manager/latest/userguide/integration-ps-secretsmanager.html)

### 2.3 ACM và AWS Private CA

- **ACM public certificate**: không tính phí khi dùng với dịch vụ tích hợp như ELB, CloudFront, API Gateway. **DNS validation** bằng bản ghi CNAME giúp gia hạn tự động miễn là bản ghi còn và certificate đang được dùng; **email validation** cần người duyệt khi gia hạn. ACM là dịch vụ regional; CloudFront dùng certificate ở us-east-1.
- **Imported certificate**: ACM không tự gia hạn. ACM phát sự kiện EventBridge khi gần hết hạn và AWS Config có managed rule kiểm tra hạn certificate. Cần quy trình re-import.
- Certificate ACM public thông thường không tải private key xuống để cài lên EC2; ACM có tùy chọn exportable public certificate có phí, và ACM for Nitro Enclaves cho web server trên EC2. Kiểm tra docs hiện hành trước khi thiết kế.
- **AWS Private CA**: dựng hierarchy root và subordinate, hoặc subordinate ký bởi root bên ngoài. Hai chế độ: **general-purpose** cho certificate thời hạn dài và **short-lived certificate** cho certificate thời hạn ngắn với giá thấp hơn. Thu hồi qua CRL ghi ra S3 hoặc OCSP. Chia sẻ CA cho account khác bằng **AWS RAM**. Tích hợp ACM để cấp private certificate cho ELB, làm trust anchor cho IAM Roles Anywhere, và issuer cho cert-manager trên EKS. [Private CA modes](https://docs.aws.amazon.com/privateca/latest/userguide/short-lived-certificates.html) · [Sharing](https://docs.aws.amazon.com/privateca/latest/userguide/pca-ram.html) · [Imported certs](https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html) · [DNS validation](https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html)

### 2.4 KMS, CloudHSM, custom key store, XKS, Payment Cryptography

| Lựa chọn | Ai kiểm soát key material | Khi đề bài nói |
|---|---|---|
| KMS key do AWS sinh | KMS, trong HSM đã thẩm định FIPS do AWS vận hành | "Mã hóa với audit CloudTrail, tích hợp dịch vụ AWS, ít vận hành" |
| KMS key với **imported key material** (BYOK) | Bạn sinh key ngoài AWS, nhập vào KMS; có thể đặt ngày hết hạn và xóa key material ngay | "Phải sinh khóa từ nguồn entropy của công ty", "cần xóa key material tức thì" |
| KMS **custom key store** CloudHSM | Key sinh và nằm trong CloudHSM cluster của bạn, dùng qua API KMS | "Khóa phải nằm trong HSM single-tenant do công ty kiểm soát nhưng vẫn tích hợp S3/EBS" |
| KMS **external key store** (XKS) | Key nằm trong HSM bên ngoài AWS, KMS gọi qua XKS proxy | "Khóa không bao giờ rời on-premises", chấp nhận tự chịu độ trễ và tính sẵn sàng |
| AWS CloudHSM trực tiếp | Bạn quản lý user HSM; dùng PKCS#11, JCE, OpenSSL, KSP/CNG | "Oracle TDE, SSL offload, ứng dụng cần API HSM chuẩn" |
| AWS Payment Cryptography | Dịch vụ quản lý cho thao tác mật mã thanh toán như PIN, card verification | "Xử lý thanh toán thẻ, tuân thủ PCI PIN, không muốn vận hành payment HSM" |

Điểm hay bị hỏi:
- Imported key material và AWS generated: imported phụ thuộc bạn giữ bản gốc; nếu xóa hoặc hết hạn, dữ liệu không giải mã được cho tới khi nhập lại **đúng** key material. Khả năng rotation với imported key material đã được mở rộng; xem trang rotation hiện hành.
- Custom key store CloudHSM cần cluster có HSM ở nhiều AZ để đảm bảo sẵn sàng; nếu cluster mất kết nối, thao tác KMS với key đó thất bại.
- XKS: nếu proxy hoặc HSM ngoài không phản hồi, mọi dịch vụ dùng key đều không giải mã được. Đó là đánh đổi của "hold your own key".
- Multi-Region keys dùng cùng key material ở nhiều Region, giúp giải mã dữ liệu replicate mà không gọi chéo Region. [XKS](https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html) · [CloudHSM key store](https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html) · [Imported key material](https://docs.aws.amazon.com/kms/latest/developerguide/importing-keys.html) · [Payment Cryptography](https://docs.aws.amazon.com/payment-cryptography/latest/userguide/what-is.html)

Với Nitro Enclaves, key policy dùng condition key như `kms:RecipientAttestation:ImageSha384` hoặc PCR để chỉ enclave đúng image được giải mã. [Condition keys cho attestation](https://docs.aws.amazon.com/kms/latest/developerguide/conditions-nitro-enclaves.html)

### 2.5 Mã hóa S3 và kiểm soát toàn vẹn

| Kiểu | Đặc điểm | Dùng khi |
|---|---|---|
| SSE-S3 | Mặc định cho object mới; S3 quản lý khóa | Không cần kiểm soát key riêng |
| SSE-KMS | Khóa KMS, có CloudTrail cho mỗi thao tác KMS, phân quyền giải mã qua key policy | Cần tách quyền đọc dữ liệu khỏi quyền S3, audit việc dùng khóa |
| DSSE-KMS | Hai lớp mã hóa phía server bằng KMS | Quy định yêu cầu mã hóa hai lớp |
| SSE-C | Khách gửi khóa trong mỗi request qua HTTPS, S3 không lưu khóa | Khóa phải do khách tự quản lý ngoài AWS; mất khóa là mất dữ liệu. AWS đã điều chỉnh mặc định cho SSE-C ở bucket mới, kiểm tra docs |
| Client-side encryption | Mã hóa trước khi gửi, ví dụ AWS Encryption SDK | AWS không bao giờ thấy plaintext |

**S3 Bucket Keys** tạo khóa cấp bucket ngắn hạn từ KMS key, giảm số request KMS và chi phí; CloudTrail sẽ ghi sự kiện KMS theo bucket thay vì theo object. Ép mã hóa bằng default encryption của bucket, bucket policy deny khi `s3:x-amz-server-side-encryption` khác giá trị yêu cầu, và deny khi `aws:SecureTransport` là false. [S3 encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/serv-side-encryption.html) · [Bucket Keys](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html)

**Object Lock bổ sung.** Có thể đặt default retention cho bucket. Governance bypass cần quyền `s3:BypassGovernanceRetention` và header bypass trong request. Legal hold cần quyền `s3:PutObjectLegalHold`. **Glacier Vault Lock**: initiate vault lock policy, có 24 giờ ở trạng thái in-progress để kiểm thử hoặc hủy, sau khi complete thì policy bất biến. **AWS Backup Vault Lock** compliance mode có thời gian chờ trước khi bất biến; **logically air-gapped vault** của AWS Backup tăng cách ly chống ransomware và có thể chia sẻ để khôi phục từ account khác. [Logically air-gapped vault](https://docs.aws.amazon.com/aws-backup/latest/devguide/logicallyairgappedvault.html)

### 2.6 Mã hóa khi truyền và data perimeter

- **ELB**: chọn security policy TLS, ưu tiên policy hỗ trợ TLS 1.3 và forward secrecy; ALB hỗ trợ **mutual TLS** với trust store chứa CA của client; NLB có TLS listener để kết thúc TLS. [ALB security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html) · [ALB mTLS](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/mutual-authentication.html)
- **RDS force SSL**: PostgreSQL đặt `rds.force_ssl = 1`, MySQL/MariaDB đặt `require_secure_transport = ON`, SQL Server đặt `rds.force_ssl = 1` trong parameter group; client tải CA bundle của RDS để xác minh. [RDS SSL/TLS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html)
- **Inter-node**: EMR security configuration bật in-transit encryption; các instance Nitro được hỗ trợ tự mã hóa lưu lượng giữa nhau trong điều kiện được mô tả ở docs. [EC2 in-transit encryption](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/data-protection.html)
- **Masking**: CloudWatch Logs data protection policy phát hiện và che dữ liệu nhạy cảm trong log; SNS message data protection kiểm tra và che dữ liệu trong message. [CloudWatch Logs masking](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html)
- **Data perimeter** gồm ba vành: **identity** (chỉ principal trong tổ chức, `aws:PrincipalOrgID` trong resource policy hoặc RCP), **resource** (chỉ tài nguyên trong tổ chức, `aws:ResourceOrgID` trong SCP/endpoint policy), **network** (chỉ từ mạng mong đợi, `aws:SourceVpc`, `aws:SourceIp`, ngoại lệ `aws:ViaAWSService`). Resource control policies (RCP) trong Organizations áp guardrail lên tài nguyên ở quy mô tổ chức. [RCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html)
- Macie dùng để tìm dữ liệu nhạy cảm cần áp các control trên; xem [Phát hiện và ứng phó](Security_Detection_Response_Services.md).

## 3. Tình huống thanh toán và bài thực hành certificate

```mermaid
flowchart LR
  C[Client với trust store] -->|TLS| B[ALB với certificate ACM]
  B --> A[Ứng dụng thanh toán]
  A -->|Đọc secret theo role| SM[Secrets Manager]
  A --> DB[(Database)]
  A --> E[Nitro Enclave xử lý dữ liệu]
  E -. attestation qua parent .-> K[KMS]
  A --> S[Chứng cứ trên S3 Object Lock]
```

**Tình huống.** Sau khi bổ sung endpoint báo cáo, client vẫn mở được `pay.shop.test` nhưng từ chối `report.shop.test`. Cả hai cùng trỏ về một ALB. Trước khi xét DNS, kiểm tra chính xác SAN của certificate đang được trình bày.

**Thực hành độc lập.** Dùng Bash có OpenSSL 3, ví dụ CloudShell. Đoạn sau tạo chứng chỉ tự ký cho tên miền giả trong thư mục tạm. Khóa riêng chỉ phục vụ bài tập trên máy.

```bash
lab=$(mktemp -d)
openssl req -x509 -newkey rsa:2048 -noenc -days 1 \
  -subj '/CN=pay.shop.test' -addext 'subjectAltName=DNS:pay.shop.test' \
  -keyout "$lab/key.pem" -out "$lab/cert.pem"
openssl x509 -in "$lab/cert.pem" -noout -dates -ext subjectAltName
openssl verify -CAfile "$lab/cert.pem" -verify_hostname pay.shop.test "$lab/cert.pem"
openssl verify -CAfile "$lab/cert.pem" -verify_hostname report.shop.test "$lab/cert.pem"
```

**Kết quả.** Lệnh verify đầu tiên trả OK vì ta đã chỉ định trust anchor của lab và SAN khớp. Lệnh cuối trả lỗi hostname mismatch. Cấp lại chứng chỉ lab bằng cách thêm `,DNS:report.shop.test` vào giá trị subjectAltName rồi verify lại cả hai: cả hai phải OK. Trong ACM, nếu đổi certificate trên listener, kiểm tra lại domain, chain, Region và tình trạng cấp phát. Dọn hai tệp đã tạo bằng `rm -- "$lab/key.pem" "$lab/cert.pem"` và `rmdir -- "$lab"`.

### 3.1 Kiến trúc truy cập secret cross-account

```mermaid
flowchart LR
  subgraph AccB["Account B - ứng dụng"]
    R[IAM role của ứng dụng]
  end
  subgraph AccA["Account A - quản lý secret"]
    S[Secret có resource policy]
    K[Customer managed KMS key]
    ROT[Lambda rotation]
    DB[(RDS)]
  end
  R -->|GetSecretValue| S
  R -->|"kms:Decrypt qua Secrets Manager"| K
  S --- K
  ROT --> S
  ROT --> DB
  S -.->|replica| S2[Secret replica Region DR]
```

### 3.2 Lab CLI: secret với customer managed key và bucket ép SSE-KMS

**Cảnh báo chi phí.** KMS key tính phí theo tháng chia theo thời gian tồn tại và theo request; Secrets Manager tính phí theo secret và API call, có thể có thời gian dùng thử; S3 tính dung lượng và request. Lab nhỏ nhưng phải dọn. KMS key chỉ xóa được sau thời gian chờ tối thiểu do KMS quy định.

```bash
export AWS_REGION=ap-southeast-1
ACC=$(aws sts get-caller-identity --query Account --output text)
KEY=$(aws kms create-key --description lab-data-protection --query KeyMetadata.KeyId --output text)
aws kms create-alias --alias-name alias/lab-data-protection --target-key-id "$KEY"
# 1. Secret mã hóa bằng customer managed key
aws secretsmanager create-secret --name lab/app/db --kms-key-id "$KEY" \
  --secret-string '{"username":"app","password":"Initial-Passw0rd"}'
aws secretsmanager put-secret-value --secret-id lab/app/db \
  --secret-string '{"username":"app","password":"Second-Passw0rd"}'
aws secretsmanager list-secret-version-ids --secret-id lab/app/db \
  --query 'Versions[].{id:VersionId,labels:VersionStages}'
# 2. Kiểm tra resource policy trước khi gắn
cat > sp.json <<EOF
{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"AWS":"arn:aws:iam::$ACC:root"},
 "Action":"secretsmanager:GetSecretValue","Resource":"*"}]}
EOF
aws secretsmanager validate-resource-policy --resource-policy file://sp.json
aws secretsmanager put-resource-policy --secret-id lab/app/db --resource-policy file://sp.json --block-public-policy
```

Nghiệm thu bước 1: version mới mang `AWSCURRENT`, version cũ mang `AWSPREVIOUS`. Đây chính là label mà `finishSecret` chuyển trong rotation.

```bash
# 3. Bucket mặc định SSE-KMS với Bucket Key và deny non-TLS
B=lab-dp-$ACC-$RANDOM
aws s3api create-bucket --bucket "$B" --create-bucket-configuration LocationConstraint="$AWS_REGION"
aws s3api put-bucket-encryption --bucket "$B" --server-side-encryption-configuration \
 '{"Rules":[{"ApplyServerSideEncryptionByDefault":{"SSEAlgorithm":"aws:kms","KMSMasterKeyID":"'"$KEY"'"},"BucketKeyEnabled":true}]}'
cat > bp.json <<EOF
{"Version":"2012-10-17","Statement":[{"Sid":"DenyInsecureTransport","Effect":"Deny","Principal":"*","Action":"s3:*",
 "Resource":["arn:aws:s3:::$B","arn:aws:s3:::$B/*"],"Condition":{"Bool":{"aws:SecureTransport":"false"}}}]}
EOF
aws s3api put-bucket-policy --bucket "$B" --policy file://bp.json
echo evidence > e.txt && aws s3api put-object --bucket "$B" --key e.txt --body e.txt
aws s3api head-object --bucket "$B" --key e.txt --query '{sse:ServerSideEncryption,key:SSEKMSKeyId,bucketKey:BucketKeyEnabled}'
```

Nghiệm thu bước 3: `sse` là `aws:kms`, `bucketKey` là true dù lệnh put-object không gửi header mã hóa. Câu hỏi suy ngẫm: nếu một role có `s3:GetObject` nhưng không có `kms:Decrypt` trên key, GetObject trả gì?

**Dọn tài nguyên.**

```bash
aws s3 rm "s3://$B" --recursive && aws s3api delete-bucket --bucket "$B"
aws secretsmanager delete-secret --secret-id lab/app/db --force-delete-without-recovery
aws kms delete-alias --alias-name alias/lab-data-protection
aws kms schedule-key-deletion --key-id "$KEY" --pending-window-in-days 7
rm -f sp.json bp.json e.txt
```

## 4. Tích hợp và ranh giới quyền

| Tích hợp | Chủ thể cần quyền | Kiểm tra sau thay đổi |
|---|---|---|
| App → Secrets Manager → KMS | Workload role đọc secret cụ thể; được phép giải mã nếu dùng customer managed key | Xác thực được từ ứng dụng, log chỉ chứa metadata |
| Rotation → database | Cơ chế xoay vòng có quyền đổi và kiểm tra credential tại đích | Kết nối mới thành công trước khi đóng bản hiện hành cũ |
| Private CA → client nội bộ | CA cấp chứng chỉ, quản trị thiết bị phân phối trust root | Client mới và client đã cập nhật đều kiểm tra được chain |
| Object Lock → kho kiểm toán | Quyền ghi bằng chứng, đọc version và quản trị retention được tách theo vai trò | Ghi nhận version ID, retention mode, retain-until hoặc legal hold |

### 4.1 Tích hợp bổ sung

| Tích hợp | Cơ chế | Lưu ý |
|---|---|---|
| RDS/Aurora → Secrets Manager | Dịch vụ quản lý master user password và rotation | Ứng dụng đọc secret do RDS tạo, không tự đổi mật khẩu |
| Lambda/ECS → Secrets Manager | ECS task definition tham chiếu secret; Lambda dùng extension | Task execution role cần quyền đọc secret và giải mã |
| ACM → EventBridge | Sự kiện certificate sắp hết hạn | Kích hoạt quy trình re-import cho certificate import |
| Private CA → IAM Roles Anywhere | CA làm trust anchor cho workload ngoài AWS lấy credential tạm thời | Thay access key dài hạn trên server on-premises |
| KMS → CloudTrail | Ghi mọi thao tác Encrypt/Decrypt/GenerateDataKey | Dùng để chứng minh ai đã dùng khóa |
| AWS Backup → KMS | Backup vault dùng key riêng; copy cross-account cần quyền key ở đích | Air-gapped vault tăng cách ly |
| Security Hub CSPM → S3/KMS/ACM | Control kiểm tra mã hóa mặc định, rotation, certificate hết hạn | Bằng chứng tuân thủ cho kiểm toán |
| AWS Config → conformance pack | Rule như bắt buộc SSL cho S3, mã hóa RDS | Kết hợp remediation SSM Automation |

## 5. Ma trận quyết định

| Khi yêu cầu là… | Lựa chọn và lý do |
|---|---|
| Đổi password database tự động và đồng bộ giá trị ở DB | Secrets Manager với cơ chế rotation phù hợp loại DB |
| Lấy URL cấu hình theo môi trường | Parameter Store String. Nếu giá trị phải bảo mật, xét SecureString và IAM/KMS |
| Thiết bị trong nhà máy chỉ tin PKI nội bộ | Private CA với trust root đã phân phối; HTTPS vẫn cần hostname khớp SAN |
| Phải dùng giao diện PKCS#11 và quản lý người dùng mật mã | Đánh giá CloudHSM, bố trí khả năng sẵn sàng và bảo quản thông tin quản trị |
| Cần người vận hành instance không đọc được plaintext khi xử lý | Enclave và ràng buộc KMS theo attestation, kiểm tra dữ liệu xuất khỏi enclave |
| WORM cho từng file hóa đơn; WORM cho bản backup EFS | Phương án đầu xét S3 Object Lock theo version, phương án sau xét AWS Backup Vault Lock theo recovery point |

### 5.1 Ma trận quyết định mở rộng

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Rotation không gián đoạn cho ứng dụng nhiều kết nối | Secrets Manager alternating users | Single user có khoảng thời gian client giữ mật khẩu cũ bị từ chối |
| Account B đọc secret của account A | Resource policy + customer managed key + IAM ở B | AWS managed key không sửa được key policy |
| Ứng dụng DR ở Region khác cần secret | Secrets Manager replication | Parameter Store không replication tích hợp |
| Cấu hình không bí mật, nhiều tham số phân cấp, chi phí thấp | Parameter Store Standard | Secrets Manager tốn phí cho dữ liệu không cần rotation |
| Certificate public tự gia hạn cho ALB | ACM với DNS validation | Email validation cần người duyệt; import không tự gia hạn |
| PKI nội bộ cho microservice, certificate sống ngắn | Private CA short-lived mode | General-purpose mode tốn hơn khi certificate ngắn hạn số lượng lớn |
| Khóa phải trong HSM single-tenant nhưng dùng mã hóa S3/EBS | KMS custom key store CloudHSM | CloudHSM trực tiếp không tích hợp sẵn SSE của dịch vụ AWS |
| Khóa không được rời trung tâm dữ liệu của công ty | KMS XKS | Imported key material vẫn nằm trong KMS |
| Tự sinh khóa, cần khả năng xóa ngay key material | Imported key material | Key AWS sinh chỉ xóa qua lịch chờ |
| Thao tác PIN, CVV cho xử lý thẻ | Payment Cryptography | KMS không có API mật mã thanh toán chuyên dụng |
| Giảm chi phí KMS cho bucket hàng tỷ object | S3 Bucket Keys | Đổi sang SSE-S3 làm mất phân quyền theo key |
| Hai lớp mã hóa theo quy định | DSSE-KMS | SSE-KMS chỉ một lớp |
| WORM cho bằng chứng, kể cả root không xóa được | Object Lock compliance mode | Governance cho phép bypass với quyền đặc biệt |
| Ngăn backup bị xóa khi account bị chiếm | Backup Vault Lock compliance + vault ở account khác | Chỉ IAM policy: admin bị chiếm có thể sửa |
| Bắt buộc TLS tới PostgreSQL trên RDS | `rds.force_ssl = 1` | Security group không ép TLS |
| Xác thực client bằng certificate tại ALB | ALB mutual TLS với trust store | WAF không xác thực certificate client |

### 5.2 Bẫy thi

| # | Tình huống và từ khóa | Đáp án đúng | Distractor và lý do sai |
|---|---|---|---|
| 1 | "Account khác nhận AccessDenied khi GetSecretValue dù resource policy đã cho phép" | Secret dùng `aws/secretsmanager`; đổi sang customer managed key và cấp `kms:Decrypt` | "Thêm quyền IAM": key policy AWS managed không cho account khác |
| 2 | "Rotation thất bại ở bước setSecret, Lambda timeout" | Lambda trong VPC thiếu đường tới endpoint Secrets Manager hoặc database | "Tăng memory Lambda": vấn đề là mạng |
| 3 | "Certificate import sắp hết hạn, ACM không gia hạn" | Re-import thủ công, cảnh báo bằng EventBridge/Config | "Bật managed renewal": chỉ cho certificate do ACM cấp |
| 4 | "Dùng certificate ACM cho CloudFront không thấy trong danh sách" | Yêu cầu certificate ở us-east-1 | "Copy certificate sang Region": ACM không có chức năng copy |
| 5 | "Yêu cầu FIPS 140 Level 3 và kiểm soát độc quyền HSM" | CloudHSM hoặc custom key store CloudHSM | "KMS multi-Region key": không cho single-tenant |
| 6 | "Nhiều object bị KMS throttling khi ghi" | Bật S3 Bucket Keys | "Đổi sang SSE-C": chuyển gánh nặng quản lý khóa cho khách |
| 7 | "Admin vẫn xóa được object có retention" | Bucket đang dùng governance mode, admin có `s3:BypassGovernanceRetention`; cần compliance | "Bật MFA Delete": không thay thế WORM |
| 8 | "Vault lock policy cần sửa sau khi complete" | Không sửa được; tạo vault mới với policy mới | "Gọi abort-vault-lock": chỉ dùng trong 24 giờ in-progress |
| 9 | "Chặn mọi upload không dùng HTTPS" | Bucket policy deny khi `aws:SecureTransport` false | "Default encryption": đó là at rest, không phải in transit |
| 10 | "Không muốn dữ liệu nhạy cảm xuất hiện trong log ứng dụng" | CloudWatch Logs data protection policy | "Mã hóa log group bằng KMS": người có quyền đọc vẫn thấy plaintext |
| 11 | "Ngăn nhân viên copy dữ liệu sang bucket cá nhân bên ngoài tổ chức" | Endpoint policy hoặc SCP với `aws:ResourceOrgID` | "Bucket policy của bucket công ty": không kiểm soát bucket đích của người khác |
| 12 | "Workload on-premises cần credential AWS không dùng access key dài hạn" | IAM Roles Anywhere với Private CA làm trust anchor | "Lưu access key trong Secrets Manager": vẫn là key dài hạn |

## 6. FinOps và thời hạn lưu giữ

Ước lượng số secret, số API calls và số Region sao chép. Cache phía client có thể giảm số lần đọc; đo cả thời gian thấy credential mới. Với Private CA, dự toán thời gian CA hoạt động cùng số chứng chỉ phát hành. CloudHSM phát sinh phí theo HSM-hours và kiến trúc HA có thể cần nhiều HSM. Mỗi version WORM tiếp tục chiếm dung lượng trong thời gian retention; dự báo theo tốc độ thêm version và khả năng khôi phục backup. [Secrets Manager pricing](https://aws.amazon.com/secrets-manager/pricing/) · [AWS Private CA pricing](https://aws.amazon.com/private-ca/pricing/) · [CloudHSM pricing](https://aws.amazon.com/cloudhsm/pricing/)

### 6.1 Đòn bẩy tối ưu

- **Secrets Manager vs Parameter Store**: chỉ đưa vào Secrets Manager dữ liệu cần rotation, replication hoặc cross-account; cấu hình thường dùng Parameter Store Standard.
- **Cache**: caching library hoặc Lambda extension giảm API call; cân bằng TTL cache với thời gian chuyển credential khi rotation.
- **KMS**: S3 Bucket Keys giảm request KMS; tái sử dụng data key trong client-side encryption theo hướng dẫn của AWS Encryption SDK để giảm gọi KMS mà vẫn giới hạn phạm vi rủi ro.
- **Private CA**: short-lived mode cho certificate ngắn hạn số lượng lớn; xóa CA lab ngay sau khi dùng vì phí tính theo thời gian CA tồn tại.
- **CloudHSM**: phí theo giờ của mỗi HSM; HA cần nhiều HSM. Không chọn CloudHSM chỉ vì "bảo mật hơn" khi yêu cầu không đòi single-tenant.
- **Retention**: Object Lock và Vault Lock giữ dữ liệu không xóa được; đặt retention đúng quy định thay vì "để dài cho chắc", vì không rút ngắn được trong compliance mode.
- [KMS pricing](https://aws.amazon.com/kms/pricing/) · [Payment Cryptography pricing](https://aws.amazon.com/payment-cryptography/pricing/) · [S3 pricing](https://aws.amazon.com/s3/pricing/)

## 7. Điều tra lỗi theo triệu chứng

| Triệu chứng | Bằng chứng phân biệt nguyên nhân | Hành động kế tiếp |
|---|---|---|
| DB từ chối ứng dụng sau rotation | Thời điểm chuyển nhãn, phiên bản mà client cache, trạng thái kiểm thử ở DB | Làm mới cache theo thiết kế và đối chiếu bằng kết nối mới |
| ACM còn hạn nhưng browser từ chối | Hostname, SAN, issuer và chain được trình bày thực tế | Đối chiếu listener/SNI và trust store |
| KMS không phục vụ yêu cầu từ enclave sau deploy | Phép đo trong attestation so với policy của phiên bản được phê duyệt | Xác minh image vừa phát hành trước khi cập nhật policy |
| S3 key biến mất dù có retention | Liệt kê phiên bản và delete marker; xem retention của đúng version | Đọc phiên bản theo version ID để xác minh chứng cứ |
| Vault từ chối job backup mới | Lifecycle của job so với min/max retention trong lock | Chọn lifecycle phù hợp quy định và kiểm tra bằng một recovery point được duyệt |

### 7.1 Thêm triệu chứng

| Triệu chứng | Nguyên nhân hay gặp | Hành động |
|---|---|---|
| GetObject trả AccessDenied dù có `s3:GetObject` | Thiếu `kms:Decrypt` trên key SSE-KMS hoặc key policy không cho | Kiểm tra key policy, grant và CloudTrail sự kiện KMS |
| Secret ở account B đọc được nhưng giải mã lỗi | Key policy thiếu account B hoặc điều kiện `kms:ViaService` sai Region | Sửa key policy |
| Rotation treo, có version `AWSPENDING` tồn tại | Lần rotation trước thất bại giữa chừng | Đọc log Lambda, sửa lỗi rồi rotate lại |
| ACM certificate kẹt Pending validation | CNAME chưa tạo hoặc sai hosted zone, CAA record chặn Amazon | Tạo đúng CNAME, thêm CAA cho phép |
| Client từ chối kết nối RDS sau bật force SSL | Client không dùng TLS hoặc thiếu CA bundle | Cập nhật chuỗi kết nối, CA bundle |
| KMS key trong custom key store không dùng được | CloudHSM cluster mất kết nối hoặc thiếu HSM | Kiểm tra trạng thái key store và cluster |
| KMS XKS lỗi giải mã hàng loạt | XKS proxy hoặc HSM ngoài không phản hồi | Theo dõi metric độ trễ XKS, phương án dự phòng proxy |
| Copy backup cross-account bị từ chối | Vault đích thiếu access policy hoặc key ở đích không cho | Sửa vault access policy và key policy |

## 8. Chữ ký artifact, mã hóa và vòng đời dữ liệu

**Nguồn:** SCS · Section 07 · Lectures 169–186, 190, 196, 209, 213–216, 220; Section 09 · Lectures 259, 266.

### 8.1 AWS Signer và ranh giới tin cậy khi phát hành

AWS Signer tạo chữ ký để consumer kiểm tra **nguồn phát hành và tính toàn vẹn**. Quyền publish artifact, quyền dùng signing profile và quyền thay trust policy nên được tách. Chữ ký hợp lệ không khẳng định code không có lỗ hổng.

- Lambda code signing configuration kiểm tra deployment ZIP/layer theo signing profile version và policy Warn/Enforce; validation xảy ra khi deploy. Code unsigned đang chạy không tự bị dừng khi thêm configuration. Cơ chế Lambda này không áp cho function đóng gói container image. [Lambda code signing](https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html)
- Container dùng signing workflow của ECR/Signer, với Notation là đường ký/verify thủ công trong lecture; consumer/admission phải thực thi trust policy. Gắn release với **image digest**, không chỉ mutable tag. ECR hiện còn hỗ trợ managed signing; không giả định mọi consumer tự chặn image unsigned chỉ vì đã lưu signature. [ECR signing](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing.html)

### 8.2 CloudHSM, Nitro Enclaves và dữ liệu EBS

CloudHSM trực tiếp cung cấp PKCS#11/JCE/CNG cho ứng dụng và yêu cầu quản lý HSM users, HA và backup. KMS custom key store dùng CloudHSM phía sau cho loại KMS key được hỗ trợ; ứng dụng vẫn gọi KMS, chịu key policy/grant và quota KMS. CloudTrail ghi KMS API không thay toàn bộ HSM audit log của những lời gọi trực tiếp. Không mặc định mọi engine RDS/TDE đều tích hợp trực tiếp CloudHSM theo cùng một cách.

Nitro Enclaves tách vùng xử lý khỏi parent instance, không có persistent storage hay network ngoài trực tiếp. Parent làm proxy; KMS attestation condition ràng buộc đo lường image/enclave được phép nhận plaintext. Enclave không tự sửa quyền rộng của parent hoặc lỗi logic ứng dụng. [Nitro Enclaves/KMS](https://docs.aws.amazon.com/enclaves/latest/user/kms.html)

**EBS Data Volume Wiping:** AWS bảo đảm storage được làm sạch trước khi cấp phát lại. Không cần tự zero-fill volume chỉ để chống tenant sau đọc dữ liệu. Tuy nhiên **xóa volume không xóa snapshot, AMI hay bản copy/backup**; thực thi retention trên từng artifact. Không dùng lệnh wipe để thay quản lý vòng đời bản sao và KMS key.

### 8.3 SSE-KMS multipart, secrets và TLS

Upload multipart SSE-KMS cần quyền S3 thích hợp cùng `kms:GenerateDataKey` và `kms:Decrypt`, được cho phép qua key policy/IAM tương ứng. Khi PUT nhỏ thành công nhưng multipart thất bại, tìm KMS AccessDenied ở bước upload/complete. Không sao chép mô tả “mỗi part luôn có một data key riêng rồi re-encrypt toàn bộ” thành cam kết triển khai nội bộ của S3. Giữ **50 TB/object** theo [bản cập nhật](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md); multipart không phải cách vượt giới hạn object. [Quyền multipart](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)

Secrets Manager rotation theo staging labels (`AWSPENDING`, `AWSCURRENT`, `AWSPREVIOUS`) phải cập nhật cả secret lẫn hệ thống đích và kiểm thử đăng nhập trước khi promote. Rotation Lambda cần đường tới secret và database; resource policy cho secret cross-account vẫn cần customer managed KMS key và quyền decrypt ở hai phía. Replication không tự tạo cơ chế failover database.

ACM certificate phải ở Region của dịch vụ sử dụng, riêng viewer certificate CloudFront ở `us-east-1`. Renewal của ACM không tự triển khai mọi bản certificate đã export/import lên host ngoài tích hợp. Không giữ khẳng định cũ “ACM public certificate không thể export”: loại exportable public certificate đã có, khác certificate non-exportable. NLB **TLS listener** terminate TLS; target group TLS mã hóa chặng sau nhưng NLB không xác minh certificate target theo cách trình duyệt làm. Nếu cần TLS end-to-end do target terminate, xem TCP pass-through và điều kiện mTLS của ứng dụng. [NLB TLS](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html)

Chi tiết key policy, grant và caching được đặt tại [KMS chuyên sâu](../KMS_Security_Encryption.md).

## 9. Checklist tự đánh giá

- [ ] Mô tả bốn bước của rotation qua Lambda và hai nguyên nhân client giữ credential cũ.
- [ ] Đọc kết quả verify và phân biệt hostname mismatch, expiry và trust-chain failure.
- [ ] Nêu yêu cầu nào dẫn tới CloudHSM, yêu cầu nào dẫn tới enclave và attestation.
- [ ] Chọn Object Lock hoặc Vault Lock cho hai tình huống retention và nêu đúng đối tượng được khóa. [Chuyên đề KMS](../KMS_Security_Encryption.md) · [S3 và CloudFront](../S3_and_CloudFront_Storage.md) · [Disaster Recovery](../Disaster_Recovery_Migration.md)

- [ ] Viết thứ tự bốn bước rotation và trạng thái các label sau mỗi bước.
- [ ] Giải thích ba lớp quyền cho cross-account secret và vì sao cần customer managed key.
- [ ] So sánh Secrets Manager và Parameter Store SecureString theo rotation, replication, chi phí.
- [ ] Phân biệt DNS và email validation; ACM issued và imported; general-purpose và short-lived Private CA.
- [ ] Chọn giữa KMS, imported key material, custom key store CloudHSM, XKS, CloudHSM trực tiếp, Payment Cryptography cho sáu yêu cầu khác nhau.
- [ ] Giải thích SSE-S3, SSE-KMS, DSSE-KMS, SSE-C, client-side và tác dụng của Bucket Keys.
- [ ] Nêu khác biệt Object Lock governance/compliance, legal hold, Glacier Vault Lock, Backup Vault Lock.
- [ ] Viết bucket policy ép TLS và cấu hình force SSL cho RDS PostgreSQL và MySQL.
- [ ] Mô tả ba vành của data perimeter và condition key tương ứng.
- [ ] Hoàn thành lab secret và bucket SSE-KMS, đã xóa secret, bucket và lên lịch xóa key.

Liên kết thêm: [IAM](../IAM_Identity_and_Access_Management.md) · [RDS và Aurora](../RDS_Aurora_Databases.md) · [Governance đa account](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) · [Bảo mật mạng](Network_Security_WAF_Shield_Firewall.md)
