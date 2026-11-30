# Bảo vệ dữ liệu từ lúc xác thực đến khi hết hạn lưu giữ

**Mục tiêu.** SCS-C03 Domain 5 và SOA-C03 task 4.2 yêu cầu nhận diện tài sản cần bảo vệ và thao tác phải kiểm soát. Với ứng dụng thanh toán, mật khẩu database cần được xoay vòng, client phải xác minh đúng máy chủ, dữ liệu nhạy cảm cần được bảo vệ trong khi xử lý và bản ghi kiểm toán phải có thời hạn lưu giữ xác định. [Đề cương SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03.html) · [SOA-C03 về bảo vệ dữ liệu](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain4.html)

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

## 2. Vòng đời secret, certificate và bản lưu

**Rotation.** Secrets Manager hỗ trợ managed rotation cho những tích hợp thích hợp và rotation qua Lambda. Với luồng Lambda, hiểu bốn bước tạo bản mới, cập nhật hệ thống đích, kiểm tra credential rồi mới chuyển nhãn hiện hành. Ứng dụng cần lấy lại secret khi cache hết hạn hoặc xác thực thất bại theo chính sách retry có giới hạn. Parameter Store SecureString dùng KMS để bảo mật giá trị, thích hợp với cấu hình có phân cấp. Thông báo hết hạn của parameter policy vẫn cần quy trình đổi giá trị ở đích. [Secrets Manager rotation](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) · [Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)

**TLS và PKI.** Client kiểm tra thời hạn, tên trong subject alternative name (SAN) và chuỗi tin cậy. ACM quản lý gia hạn cho chứng chỉ do ACM cấp khi đủ điều kiện. Với chứng chỉ import, chủ sở hữu theo dõi và thay chứng chỉ trước khi hết hạn. Chứng chỉ cho CloudFront viewer phải có trong us-east-1; với ALB, chọn chứng chỉ trong Region của load balancer. Khi dùng Private CA, phân phối đúng trust chain cho client nội bộ. [Điều kiện gia hạn của ACM](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html) · [AWS Private CA](https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html)

**Mã hóa khi đang xử lý.** Enclave không có bộ nhớ lâu dài hoặc kết nối mạng ngoài trực tiếp. Ứng dụng mẹ trung chuyển yêu cầu qua vsock. Attestation document chứa các phép đo để KMS đối chiếu với điều kiện policy. Với yêu cầu có recipient hợp lệ, dữ liệu trả về được mã hóa cho khóa công khai của enclave và được giải trong enclave. Khi đổi image, phải xét lại phép đo theo quy trình phát hành. CloudHSM giải quyết yêu cầu quản lý khóa và thực hiện phép toán trong HSM chuyên dụng; mã ứng dụng vẫn chạy bên ngoài HSM. [Nitro Enclaves và KMS](https://docs.aws.amazon.com/enclaves/latest/user/kms.html) · [CloudHSM](https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html)

**WORM và bảo toàn phiên bản.** Object Lock yêu cầu S3 Versioning. Governance cho phép bypass với quyền và yêu cầu tương ứng; Compliance bảo vệ phiên bản đến hết thời hạn, kể cả trước người dùng root. Legal hold có hiệu lực đến khi người có quyền gỡ, độc lập với retention. Một key vẫn có thể có version mới hoặc delete marker. Với AWS Backup Vault Lock, xác định recovery point và backup lifecycle; Compliance có giai đoạn chờ trước khi cấu hình khóa trở thành bất biến. Khi đọc tài liệu cũ, Amazon Glacier Vault Lock là policy của Glacier vault truyền thống; object lưu trong S3 Glacier storage class vẫn chịu cơ chế S3. [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) · [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html) · [Glacier Vault Lock](https://docs.aws.amazon.com/amazonglacier/latest/dev/vault-lock.html)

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

## 4. Tích hợp và ranh giới quyền

| Tích hợp | Chủ thể cần quyền | Kiểm tra sau thay đổi |
|---|---|---|
| App → Secrets Manager → KMS | Workload role đọc secret cụ thể; được phép giải mã nếu dùng customer managed key | Xác thực được từ ứng dụng, log chỉ chứa metadata |
| Rotation → database | Cơ chế xoay vòng có quyền đổi và kiểm tra credential tại đích | Kết nối mới thành công trước khi đóng bản hiện hành cũ |
| Private CA → client nội bộ | CA cấp chứng chỉ, quản trị thiết bị phân phối trust root | Client mới và client đã cập nhật đều kiểm tra được chain |
| Object Lock → kho kiểm toán | Quyền ghi bằng chứng, đọc version và quản trị retention được tách theo vai trò | Ghi nhận version ID, retention mode, retain-until hoặc legal hold |

## 5. Ma trận quyết định

| Khi yêu cầu là… | Lựa chọn và lý do |
|---|---|
| Đổi password database tự động và đồng bộ giá trị ở DB | Secrets Manager với cơ chế rotation phù hợp loại DB |
| Lấy URL cấu hình theo môi trường | Parameter Store String. Nếu giá trị phải bảo mật, xét SecureString và IAM/KMS |
| Thiết bị trong nhà máy chỉ tin PKI nội bộ | Private CA với trust root đã phân phối; HTTPS vẫn cần hostname khớp SAN |
| Phải dùng giao diện PKCS#11 và quản lý người dùng mật mã | Đánh giá CloudHSM, bố trí khả năng sẵn sàng và bảo quản thông tin quản trị |
| Cần người vận hành instance không đọc được plaintext khi xử lý | Enclave và ràng buộc KMS theo attestation, kiểm tra dữ liệu xuất khỏi enclave |
| WORM cho từng file hóa đơn; WORM cho bản backup EFS | Phương án đầu xét S3 Object Lock theo version, phương án sau xét AWS Backup Vault Lock theo recovery point |

## 6. FinOps và thời hạn lưu giữ

Ước lượng số secret, số API calls và số Region sao chép. Cache phía client có thể giảm số lần đọc; đo cả thời gian thấy credential mới. Với Private CA, dự toán thời gian CA hoạt động cùng số chứng chỉ phát hành. CloudHSM phát sinh phí theo HSM-hours và kiến trúc HA có thể cần nhiều HSM. Mỗi version WORM tiếp tục chiếm dung lượng trong thời gian retention; dự báo theo tốc độ thêm version và khả năng khôi phục backup. [Secrets Manager pricing](https://aws.amazon.com/secrets-manager/pricing/) · [AWS Private CA pricing](https://aws.amazon.com/private-ca/pricing/) · [CloudHSM pricing](https://aws.amazon.com/cloudhsm/pricing/)

## 7. Điều tra lỗi theo triệu chứng

| Triệu chứng | Bằng chứng phân biệt nguyên nhân | Hành động kế tiếp |
|---|---|---|
| DB từ chối ứng dụng sau rotation | Thời điểm chuyển nhãn, phiên bản mà client cache, trạng thái kiểm thử ở DB | Làm mới cache theo thiết kế và đối chiếu bằng kết nối mới |
| ACM còn hạn nhưng browser từ chối | Hostname, SAN, issuer và chain được trình bày thực tế | Đối chiếu listener/SNI và trust store |
| KMS không phục vụ yêu cầu từ enclave sau deploy | Phép đo trong attestation so với policy của phiên bản được phê duyệt | Xác minh image vừa phát hành trước khi cập nhật policy |
| S3 key biến mất dù có retention | Liệt kê phiên bản và delete marker; xem retention của đúng version | Đọc phiên bản theo version ID để xác minh chứng cứ |
| Vault từ chối job backup mới | Lifecycle của job so với min/max retention trong lock | Chọn lifecycle phù hợp quy định và kiểm tra bằng một recovery point được duyệt |

## 8. Checklist tự đánh giá

- [ ] Mô tả bốn bước của rotation qua Lambda và hai nguyên nhân client giữ credential cũ.
- [ ] Đọc kết quả verify và phân biệt hostname mismatch, expiry và trust-chain failure.
- [ ] Nêu yêu cầu nào dẫn tới CloudHSM, yêu cầu nào dẫn tới enclave và attestation.
- [ ] Chọn Object Lock hoặc Vault Lock cho hai tình huống retention và nêu đúng đối tượng được khóa. [Chuyên đề KMS](../KMS_Security_Encryption.md) · [S3 và CloudFront](../S3_and_CloudFront_Storage.md) · [Disaster Recovery](../Disaster_Recovery_Migration.md)
