# Liên kết danh tính và kiểm soát truy cập nâng cao trên AWS

**Mục tiêu ôn thi.** File này phục vụ **SCS-C03** Domain 4 *Identity and Access Management* (thiết kế xác thực, thiết kế và xử lý sự cố phân quyền) và phần quản trị nhiều tài khoản của **SAP-C03** Domain 1 *Design solutions for organizational complexity* (chiến lược danh tính tập trung, phân quyền xuyên tài khoản). Nội dung cơ bản về user, role, cấu trúc policy JSON nằm ở [IAM_Identity_and_Access_Management.md](../IAM_Identity_and_Access_Management.md); ở đây chỉ đào sâu những gì đề Specialty/Professional hay xoáy vào. [Exam guide SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03.html) · [Exam guide SAP-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03.html)

## 1. Bài toán: một tập đoàn, ba nguồn danh tính và một yêu cầu "không ai ra khỏi tổ chức"

Một công ty bảo hiểm có 120 AWS account trong AWS Organizations. Nhân viên đăng nhập bằng Microsoft Entra ID, đội vận hành mạng nội bộ vẫn dùng Active Directory on-premises cho các ứng dụng Windows, khách hàng cuối đăng nhập app di động qua Amazon Cognito. Một máy chủ batch trong data center cần ghi file lên S3 mà không được lưu access key dài hạn. Một nhà cung cấp SaaS giám sát chi phí xin quyền đọc vào mọi account. Kiểm toán yêu cầu ba điều:

1. Không danh tính nào ngoài tổ chức đọc được dữ liệu S3/KMS của công ty, kể cả khi một developer lỡ viết bucket policy "Principal": "*".
2. Không ai trong tổ chức copy dữ liệu sang bucket của tổ chức khác.
3. Mỗi thao tác nhạy cảm truy vết được về đúng con người, kể cả khi đã đi qua hai lần AssumeRole.

Không một dịch vụ đơn lẻ nào giải được bài này. Cần ghép: **IAM Identity Center** (nhân viên) + **Directory Service** (ứng dụng Windows) + **Cognito** (khách hàng) + **IAM Roles Anywhere** (máy on-prem) + **role có ExternalId** (bên thứ ba) + **SCP/RCP/VPC endpoint policy** (data perimeter) + **source identity** (truy vết) + **IAM Access Analyzer** (kiểm chứng liên tục). Khi đọc đề SCS/SAP, hãy hỏi theo thứ tự: *ai* là principal, *danh tính đến từ đâu*, *quyền được cấp ở lớp nào*, *lớp nào có thể chặn*, *ai chứng minh được điều đó cho kiểm toán*.

| Câu hỏi thiết kế | Lớp trả lời |
|---|---|
| Người dùng là ai? | IdP: Identity Center, Entra ID/Okta qua SAML, AD, Cognito user pool |
| Đổi danh tính thành credentials AWS ra sao? | STS: AssumeRoleWithSAML, AssumeRoleWithWebIdentity, Identity Center, Roles Anywhere |
| Được phép làm gì? | Identity-based policy, resource-based policy, permission set |
| Ai chặn được, kể cả admin account? | SCP (theo principal), RCP (theo resource), permission boundary, session policy |
| Quyền ở tầng ứng dụng (ai xem hồ sơ nào)? | Amazon Verified Permissions với Cedar |
| Chứng minh không có truy cập ngoài ý muốn? | IAM Access Analyzer, CloudTrail, AWS Config |

## 2. Khái niệm cốt lõi

### 2.1. Policy evaluation logic đầy đủ

Trong cùng một account, AWS đánh giá request theo nguyên tắc: **mặc định từ chối → explicit deny ở bất kỳ policy nào thắng tất cả → mọi lớp "giới hạn" phải cho phép → ít nhất một lớp "cấp quyền" phải cho phép**. Thứ tự logic:

1. **Explicit deny** trong bất kỳ policy nào (SCP, RCP, resource-based, identity-based, boundary, session) → Deny ngay.
2. **SCP** (nếu account là member của Organizations): phải có Allow ở mọi cấp từ root, OU đến account cho action đó. SCP chỉ giới hạn principal *trong* member account, không áp lên management account và service-linked role.
3. **RCP** (Resource Control Policy): giới hạn quyền tối đa trên *resource* của member account, bất kể principal đến từ đâu (kể cả principal bên ngoài tổ chức). Chỉ hỗ trợ một tập dịch vụ (ban đầu gồm S3, STS, KMS, SQS, Secrets Manager và được mở rộng dần); xem danh sách mới nhất trong [tài liệu RCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html).
4. **Resource-based policy**: nếu cho phép principal cùng account, request có thể được phép ngay cả khi identity policy im lặng (trừ các ngoại lệ bên dưới).
5. **Identity-based policy**: phải Allow nếu resource policy không cấp.
6. **Permission boundary**: nếu có, phải Allow.
7. **Session policy**: nếu session được tạo kèm session policy, phải Allow.

Những ngoại lệ đề hay bẫy:

- **KMS key policy** và **role trust policy** là resource policy "bắt buộc": identity policy Allow kms:Decrypt là vô nghĩa nếu key policy không cho phép account (qua statement root) hoặc principal đó.
- Khi resource policy cấp quyền trực tiếp cho **ARN của IAM user hoặc role session**, implicit deny trong permission boundary hoặc session policy không chặn quyền đó; khi resource policy chỉ ghi **ARN của role**, boundary vẫn áp dụng. Chi tiết xem [Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html).
- SCP/RCP **không cấp quyền**, chỉ đặt trần. Explicit deny trong SCP thắng cả root user của member account.

**Cross-account**: request từ account A đến resource ở account B cần **cả hai phía** đồng ý: identity policy (và SCP, boundary, session policy) ở A phải Allow, **và** resource policy ở B phải Allow principal A (hoặc A assume role trong B, khi đó trust policy của role B là "cửa"). RCP của tổ chức sở hữu B áp lên resource; SCP của tổ chức sở hữu A áp lên principal.

```mermaid
flowchart TD
    R["Request tới API"] --> D{"Có explicit Deny ở policy nào không"}
    D -->|Có| X["DENY"]
    D -->|Không| S{"SCP của account principal cho phép"}
    S -->|Không| X
    S -->|Có| RC{"RCP của account resource cho phép"}
    RC -->|Không| X
    RC -->|Có| RB{"Resource policy cùng account cấp quyền"}
    RB -->|Có| OK["ALLOW với các ngoại lệ boundary và session"]
    RB -->|Không| ID{"Identity policy cho phép"}
    ID -->|Không| X
    ID -->|Có| PB{"Permission boundary cho phép nếu có"}
    PB -->|Không| X
    PB -->|Có| SP{"Session policy cho phép nếu có"}
    SP -->|Không| X
    SP -->|Có| OK
```

### 2.2. IAM Identity Center ở quy mô tổ chức

- **Identity source**: Identity Center directory, Active Directory (AWS Managed Microsoft AD hoặc AD Connector), hoặc **external IdP** (Entra ID, Okta, Ping…). Với external IdP: **SAML 2.0** để xác thực, **SCIM** để tự động đồng bộ user/group sang identity store. Thiếu SCIM thì user phải được tạo thủ công trước khi đăng nhập được.
- **Permission set**: mẫu quyền (AWS managed policy, customer managed policy theo *tên*, inline policy, permission boundary, session duration). Khi gán permission set cho group trên account, Identity Center tạo IAM role tên dạng AWSReservedSSO_<tên>_<hash> trong account đó. Không sửa trực tiếp role này; sửa permission set rồi provision lại.
- **Customer managed policy reference**: permission set chỉ tham chiếu theo tên, policy cùng tên phải tồn tại sẵn trong từng account đích, nếu không provisioning thất bại.
- **ABAC với attributes for access control**: map thuộc tính của user (department, costCenter…) từ identity store hoặc từ assertion SAML thành session tag. Policy dùng aws:PrincipalTag/department so sánh với aws:ResourceTag/department. Một permission set phục vụ nhiều phòng ban thay vì nhân bản theo phòng ban.
- **Delegated administrator**: có thể ủy quyền quản trị Identity Center cho một member account, nhưng permission set gán vào **management account** vẫn chỉ quản lý được từ management account.
- **Organization instance vs account instance**: organization instance dùng cho truy cập nhiều account; account instance chỉ phục vụ ứng dụng AWS managed trong một account, không cấp quyền vào account.
- **Trusted identity propagation**: danh tính người dùng thật được truyền tới dịch vụ hạ nguồn (ví dụ Amazon Q Business, Redshift, Athena, Lake Formation, S3 Access Grants) để phân quyền dữ liệu theo người dùng, không chỉ theo role ứng dụng. [Trusted identity propagation](https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation.html)

### 2.3. STS và các con đường lấy credentials tạm thời

| API | Ai gọi | Điểm thi |
|---|---|---|
| AssumeRole | Principal AWS (user, role, service) | Trust policy của role đích phải tin principal. Hỗ trợ ExternalId, MFA, session tags, source identity, session policy |
| AssumeRoleWithSAML | Ứng dụng sau khi nhận SAML assertion từ IdP | Cần SAML identity provider trong IAM; condition SAML:aud, SAML:sub… |
| AssumeRoleWithWebIdentity | Ứng dụng có token OIDC (GitHub Actions, EKS IRSA, IdP OIDC) | Cần OIDC provider trong IAM; condition theo claim như token.actions.githubusercontent.com:sub. Với app mobile, AWS khuyến nghị Cognito identity pool thay vì gọi trực tiếp |
| GetSessionToken | IAM user | Chủ yếu để lấy session có MFA cho CLI |
| GetFederationToken | IAM user (broker tự viết) | Mô hình custom identity broker cũ; không gọi được hầu hết IAM API |
| AssumeRoot | Management account hoặc delegated admin | Phiên root ngắn hạn, giới hạn tác vụ, khi bật centralized root access cho member account |

- **MaxSessionDuration** của role cấu hình từ 1 đến 12 giờ. **Role chaining** (dùng credentials của role để assume role khác) giới hạn phiên tối đa 1 giờ, đề hay hỏi "tại sao đặt 8 giờ mà phiên vẫn hết hạn sau 1 giờ".
- Với role session thông thường, "Revoke active sessions" gắn policy Deny theo `aws:TokenIssueTime` để vô hiệu quyền của các phiên cũ. Xóa/đổi trust policy chặn lần assume tiếp theo, **không tự hủy phiên đã phát hành**.

### 2.4. Session tags và source identity

- **Session tags**: cặp key/value truyền khi AssumeRole, AssumeRoleWithSAML (attribute https://aws.amazon.com/SAML/Attributes/PrincipalTag:...), AssumeRoleWithWebIdentity. Trust policy phải cho phép **sts:TagSession**. Policy đọc chúng qua aws:PrincipalTag/<key>. Tag có thể đánh dấu **transitive** để giữ qua role chaining. Dùng aws:RequestTag và aws:TagKeys trong trust policy để giới hạn tag nào được phép gửi.
- **Source identity**: một chuỗi (thường là username) đặt khi assume role lần đầu, cần quyền **sts:SetSourceIdentity** trong trust policy. Giá trị **không đổi được** trong suốt chuỗi role chaining và xuất hiện trong CloudTrail của mọi account đi qua. Dùng condition sts:SourceIdentity hoặc aws:SourceIdentity để yêu cầu nó. Đây là câu trả lời cho "truy vết hành động về người dùng gốc sau nhiều lần assume role".

### 2.5. Confused deputy

Hai dạng thường gặp:

- **Bên thứ ba cross-account** (SaaS giám sát, đối tác): role trong account của bạn tin account của bên thứ ba, kèm **sts:ExternalId** duy nhất do bên thứ ba sinh cho từng khách hàng. Không có ExternalId, khách hàng khác của SaaS có thể khai ARN role của bạn và SaaS vô tình truy cập thay họ.
- **Dịch vụ AWS** (service principal như sns.amazonaws.com, s3.amazonaws.com, bedrock.amazonaws.com): trong resource policy hoặc trust policy dùng **aws:SourceArn** (resource cụ thể gọi tới) và/hoặc **aws:SourceAccount** (account sở hữu resource đó). Ở quy mô tổ chức có thêm **aws:SourceOrgID** và **aws:SourceOrgPaths**. [Cross-service confused deputy](https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html)

### 2.6. Condition keys cần thuộc lòng

| Key | Dùng ở đâu | Ý nghĩa và cạm bẫy |
|---|---|---|
| aws:PrincipalOrgID / aws:PrincipalOrgPaths | Resource policy, RCP, VPC endpoint policy | Principal thuộc tổ chức/OU. Thay cho việc liệt kê hàng trăm account ID |
| aws:ResourceOrgID / aws:ResourceOrgPaths | SCP, identity policy, VPC endpoint policy | Resource thuộc tổ chức. Chặn copy dữ liệu ra bucket ngoài tổ chức |
| aws:SourceVpce / aws:SourceVpc | Resource policy | Request đi qua VPC endpoint cụ thể. Chỉ có giá trị khi request qua endpoint; gọi qua Internet thì key vắng mặt |
| aws:SourceIp | Identity/resource policy | Chỉ là IP public. Request qua VPC endpoint hoặc do dịch vụ AWS gọi thay sẽ không khớp |
| aws:SecureTransport | Resource policy | Deny khi giá trị false để bắt buộc TLS |
| aws:MultiFactorAuthPresent | Identity/trust policy | Long-term access key không có key này. Dùng BoolIfExists với Deny khi false sẽ chặn cả CLI dùng access key; đó có thể là ý đồ hoặc là lỗi |
| aws:MultiFactorAuthAge | Identity policy | Giới hạn thời gian kể từ lần xác thực MFA |
| aws:RequestedRegion | SCP | Giới hạn Region; phải loại trừ dịch vụ global (IAM, Organizations, CloudFront, Route 53, Support…) bằng NotAction |
| aws:PrincipalIsAWSService / aws:ViaAWSService / aws:CalledVia | Data perimeter | Miễn trừ cho dịch vụ AWS gọi thay người dùng (ví dụ CloudFormation, Athena gọi S3) |
| aws:PrincipalTag / aws:ResourceTag / aws:RequestTag / aws:TagKeys | ABAC | So khớp thuộc tính principal với resource, ép gắn tag khi tạo |
| aws:TokenIssueTime | Thu hồi phiên | Deny các phiên phát hành trước một mốc thời gian |

### 2.7. IAM Access Analyzer

- **External access analyzer**: zone of trust là account hoặc tổ chức; tìm resource (S3, KMS, IAM role, Lambda, SQS, Secrets Manager, snapshot…) chia sẻ ra ngoài zone. Dùng automated reasoning trên policy, không cần chờ có truy cập thật. Miễn phí.
- **Internal access analyzer**: tìm principal *trong* tổ chức truy cập được resource quan trọng mà bạn chỉ định (tính năng bổ sung gần đây, có phí; xem [pricing](https://aws.amazon.com/iam/access-analyzer/pricing/)).
- **Unused access analyzer**: tìm role không dùng, access key/password không dùng, quyền dịch vụ/action không dùng; có phí theo số principal được giám sát. Có gợi ý policy thu hẹp.
- **Custom policy checks**: CheckNoNewAccess (policy mới có mở rộng so với bản cũ không), CheckAccessNotGranted (policy có cấp action/resource nhạy cảm không), CheckNoPublicAccess (resource policy có công khai không). Tích hợp CI/CD để chặn pull request; tính phí theo lượt check.
- **Policy validation** (ValidatePolicy): lỗi cú pháp, cảnh báo bảo mật, gợi ý; miễn phí.
- **Policy generation**: sinh policy từ hoạt động CloudTrail của role trong khoảng thời gian chọn; là điểm khởi đầu least privilege, phải review.
- **Archive rule**: tự lưu trữ finding được chấp nhận (ví dụ bucket chia sẻ có chủ đích với đối tác).

### 2.8. IAM Roles Anywhere

Workload ngoài AWS (server on-prem, máy ở cloud khác) dùng **chứng chỉ X.509** để đổi lấy credentials tạm thời. Thành phần: **trust anchor** (AWS Private CA hoặc certificate bundle của CA ngoài), **profile** (role được phép, session policy, thời lượng), **role** có trust policy tin rolesanywhere.amazonaws.com, thường thêm condition theo thuộc tính chứng chỉ (aws:PrincipalTag/x509Subject/CN). Phía client chạy credential helper qua credential_process của AWS CLI/SDK. Có thể import CRL để thu hồi chứng chỉ. Đây là đáp án cho "máy on-prem cần gọi AWS API mà không lưu access key". [IAM Roles Anywhere](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html)

### 2.9. Amazon Verified Permissions

Dịch vụ authorization cho **ứng dụng của bạn** (không phải cho AWS API). Policy viết bằng **Cedar**, lưu trong **policy store** kèm **schema** mô tả entity/action. Có static policy và **template-linked policy** (mẫu permit cho từng cặp principal/resource, như chia sẻ tài liệu). Ứng dụng gọi IsAuthorized hoặc IsAuthorizedWithToken (dùng **identity source** là Cognito user pool hoặc OIDC IdP), có batch API. Có thể dùng làm Lambda authorizer cho API Gateway. Cedar đánh giá: forbid thắng permit, mặc định deny, giống tinh thần IAM. [Verified Permissions](https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html)

### 2.10. Amazon Cognito nâng cao

- **User pool** = xác thực, phát **ID token, access token, refresh token** (JWT). **Identity pool** = đổi token (từ user pool, SAML, OIDC, social) lấy **AWS credentials** qua STS.
- **User pool groups**: mỗi group có thể gắn IAM role và **precedence**; claim cognito:groups và cognito:preferred_role nằm trong token.
- **Lambda triggers**: Pre sign-up (chặn domain email, auto-confirm), Post confirmation (ghi hồ sơ), Pre authentication / Post authentication, **Pre token generation** (thêm/bớt claim, phiên bản sự kiện mới hỗ trợ tùy biến access token và scope), Custom message, **Define/Create/Verify auth challenge** (luồng custom auth, ví dụ OTP), **User migration** (di trú user từ hệ thống cũ khi họ đăng nhập), Custom email/SMS sender.
- **Identity pool role mapping**: role mặc định cho authenticated/unauthenticated; **rules-based mapping** (claim → role) hoặc **token-based** (dùng cognito:preferred_role từ group). **Attributes for access control** map claim thành principal tag cho ABAC, ví dụ mỗi user chỉ truy cập prefix S3 của tenant mình.
- **Threat protection** (trước đây gọi advanced security features), thuộc feature plan **Plus**: phát hiện credentials bị lộ, adaptive authentication theo mức rủi ro (yêu cầu MFA hoặc chặn), chế độ audit-only rồi mới full-function. [Threat protection](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-threat-protection.html)
- Bảo vệ thêm: gắn **AWS WAF** web ACL vào user pool, bật MFA (TOTP, SMS, email tùy plan), passkey/WebAuthn ở plan phù hợp.

### 2.11. AWS Directory Service

| Lựa chọn | Bản chất | Khi chọn |
|---|---|---|
| AWS Managed Microsoft AD | Domain controller thật do AWS vận hành, 2 DC ở 2 AZ | Cần AD đầy đủ trên AWS, trust với AD on-prem, ứng dụng Windows/SQL Server/FSx for Windows, RDS SQL Server Windows auth |
| AD Connector | Proxy chuyển request xác thực về AD on-prem, không lưu dữ liệu thư mục | Dùng user AD có sẵn cho WorkSpaces, Identity Center, Console mà không đồng bộ thư mục lên cloud; on-prem phải luôn reachable |
| Simple AD | Thư mục tương thích Samba | Nhu cầu nhỏ, không cần trust, không cần tính năng AD nâng cao |

**Trust**: Managed AD có thể tạo **forest trust** hoặc **external trust**, one-way hoặc two-way, với AD on-prem. Yêu cầu kết nối mạng (VPN/Direct Connect), DNS conditional forwarder hai chiều và mở port AD trên security group/firewall. Hướng trust: domain chứa *tài nguyên* tin domain chứa *người dùng*. Người dùng on-prem truy cập tài nguyên trên AWS cần AWS Managed AD tin on-prem (one-way outgoing từ phía AWS). [Trust relationships](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html)

### 2.12. Data perimeter

Mục tiêu: chỉ **trusted identities** truy cập **trusted resources** từ **expected networks**. Ba công cụ, mỗi công cụ ở một vị trí:

| Mục tiêu | Ở principal (SCP) | Ở resource (RCP, resource policy) | Ở mạng (VPC endpoint policy) |
|---|---|---|---|
| Chỉ danh tính tin cậy | — | Deny nếu aws:PrincipalOrgID khác tổ chức, trừ aws:PrincipalIsAWSService | Chỉ cho principal thuộc tổ chức đi qua endpoint |
| Chỉ resource tin cậy | Deny nếu aws:ResourceOrgID khác tổ chức (cẩn thận resource AWS-owned như bucket repo, public dataset) | — | Chỉ cho resource thuộc tổ chức |
| Chỉ mạng mong đợi | Deny nếu không qua aws:SourceVpc/aws:SourceIp mong đợi, trừ aws:ViaAWSService | Deny nếu không qua aws:SourceVpce/aws:SourceVpc của công ty | Endpoint là cửa duy nhất ra dịch vụ |

AWS công bố bộ ví dụ chính thức tại [data perimeter policy examples](https://github.com/aws-samples/data-perimeter-policy-examples) và hướng dẫn [Building a data perimeter](https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/building-a-data-perimeter-on-aws.html).

## 3. Kiến trúc tham chiếu và lab thực hành

### 3.1. Kiến trúc danh tính hợp nhất

```mermaid
flowchart LR
    E["Entra ID - SAML và SCIM"] --> IC["IAM Identity Center"]
    AD["AD on-prem"] -->|Forest trust| MAD["AWS Managed Microsoft AD"]
    IC -->|Permission set| R1["Role AWSReservedSSO trong 120 account"]
    MAD --> W["FSx for Windows và RDS SQL Server"]
    M["Server on-prem có cert X509"] -->|Roles Anywhere| R2["Role batch-upload"]
    SaaS["SaaS bên thứ ba"] -->|AssumeRole kèm ExternalId| R3["Role read-only"]
    App["App di động"] --> UP["Cognito user pool"]
    UP --> IP["Cognito identity pool"]
    IP --> R4["Role theo tenant ABAC"]
    R1 --> S3[("S3 và KMS")]
    R2 --> S3
    R4 --> S3
    SCP["SCP và RCP data perimeter"] -.-> S3
    AA["IAM Access Analyzer"] -.-> S3
```

### 3.2. Lab: ExternalId, session tags, source identity và ABAC

**Mục tiêu**: tạo role chỉ assume được khi có ExternalId, bắt buộc source identity, dùng session tag project để đọc đúng object S3 có cùng tag. Chạy trong CloudShell của account lab (không phải prod). Principal chạy lab cần quyền iam:CreateRole, iam:PutRolePolicy, s3:CreateBucket, sts:AssumeRole.

**Cảnh báo chi phí**: IAM và STS không tính phí. S3 tính phí lưu trữ/request (không đáng kể với vài object nhỏ). Lệnh check-no-public-access của Access Analyzer là **custom policy check có tính phí theo lượt**; chạy một hai lần, đừng đưa vào vòng lặp.

```bash
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
CALLER_ARN=$(aws sts get-caller-identity --query Arn --output text)
BUCKET=lab-abac-$ACCOUNT_ID
aws s3api create-bucket --bucket $BUCKET --region us-east-1
echo blue > blue.txt; echo red > red.txt
aws s3api put-object --bucket $BUCKET --key blue.txt --body blue.txt --tagging project=blue
aws s3api put-object --bucket $BUCKET --key red.txt --body red.txt --tagging project=red

cat > trust.json <<EOF
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {"AWS": "arn:aws:iam::$ACCOUNT_ID:root"},
    "Action": ["sts:AssumeRole", "sts:TagSession", "sts:SetSourceIdentity"],
    "Condition": {
      "StringEquals": {"sts:ExternalId": "lab-ext-7f3a"},
      "StringLike": {"sts:SourceIdentity": "*"},
      "ForAllValues:StringEquals": {"aws:TagKeys": ["project"]}
    }
  }]
}
EOF
aws iam create-role --role-name lab-abac-role \
  --assume-role-policy-document file://trust.json --max-session-duration 3600

cat > abac.json <<EOF
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::$BUCKET/*",
    "Condition": {"StringEquals": {"s3:ExistingObjectTag/project": "\${aws:PrincipalTag/project}"}}
  }]
}
EOF
aws accessanalyzer validate-policy --policy-type IDENTITY_POLICY \
  --policy-document file://abac.json --query 'findings[].findingDetails'
aws iam put-role-policy --role-name lab-abac-role --policy-name abac-s3 --policy-document file://abac.json
```

Lưu ý: trust policy dùng principal account root nghĩa là "mọi principal của account này có quyền sts:AssumeRole trong identity policy". Trong thực tế với bên thứ ba, thay bằng account ID của họ.

Đợi vài giây cho IAM nhất quán, rồi thử ba lần assume:

```bash
ROLE_ARN=arn:aws:iam::$ACCOUNT_ID:role/lab-abac-role
# 1. Thiếu ExternalId -> AccessDenied
aws sts assume-role --role-arn $ROLE_ARN --role-session-name t1 --source-identity alice
# 2. Đủ điều kiện, tag project=blue
CREDS=$(aws sts assume-role --role-arn $ROLE_ARN --role-session-name alice-blue \
  --external-id lab-ext-7f3a --source-identity alice --tags Key=project,Value=blue \
  --query Credentials --output json)
export AWS_ACCESS_KEY_ID=$(echo $CREDS | jq -r .AccessKeyId)
export AWS_SECRET_ACCESS_KEY=$(echo $CREDS | jq -r .SecretAccessKey)
export AWS_SESSION_TOKEN=$(echo $CREDS | jq -r .SessionToken)
aws s3api get-object --bucket $BUCKET --key blue.txt out-blue.txt   # thành công
aws s3api get-object --bucket $BUCKET --key red.txt out-red.txt     # AccessDenied
unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
```

**Nghiệm thu**: lần 1 bị từ chối vì thiếu ExternalId; lần 2 đọc được blue.txt, bị từ chối red.txt. Sau vài phút, tìm sự kiện AssumeRole trong CloudTrail Event history, thấy trường sourceIdentity là alice.

Mô phỏng thay vì gọi thật (hữu ích khi debug):

```bash
aws iam simulate-custom-policy --policy-input-list file://abac.json \
  --action-names s3:GetObject --resource-arns arn:aws:s3:::$BUCKET/red.txt \
  --context-entries "ContextKeyName=aws:PrincipalTag/project,ContextKeyValues=blue,ContextKeyType=string" \
                    "ContextKeyName=s3:ExistingObjectTag/project,ContextKeyValues=red,ContextKeyType=string" \
  --query 'EvaluationResults[].EvalDecision'
```

Kiểm tra một bucket policy có công khai không (custom policy check, **có phí**):

```bash
cat > bp.json <<EOF
{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":"*","Action":"s3:GetObject",
 "Resource":"arn:aws:s3:::$BUCKET/*","Condition":{"StringEquals":{"aws:PrincipalOrgID":"o-exampleorgid"}}}]}
EOF
aws accessanalyzer check-no-public-access --policy-document file://bp.json \
  --resource-type AWS::S3::Bucket --query result
```

Kết quả mong đợi PASS vì condition aws:PrincipalOrgID giới hạn principal về một tổ chức. Bỏ condition rồi chạy lại để thấy FAIL.

**Dọn tài nguyên**:

```bash
aws iam delete-role-policy --role-name lab-abac-role --policy-name abac-s3
aws iam delete-role --role-name lab-abac-role
aws s3 rm s3://$BUCKET --recursive
aws s3api delete-bucket --bucket $BUCKET
rm -f trust.json abac.json bp.json blue.txt red.txt out-*.txt
```

### 3.3. Mẫu policy data perimeter (đọc hiểu, không triển khai trong lab)

RCP chặn principal ngoài tổ chức truy cập S3, vẫn cho phép dịch vụ AWS:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "EnforceOrgIdentities",
    "Effect": "Deny",
    "Principal": "*",
    "Action": "s3:*",
    "Resource": "*",
    "Condition": {
      "StringNotEqualsIfExists": {"aws:PrincipalOrgID": "o-exampleorgid"},
      "BoolIfExists": {"aws:PrincipalIsAWSService": "false"}
    }
  }]
}
```

SCP chặn principal trong tổ chức ghi vào bucket ngoài tổ chức:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "EnforceOrgResources",
    "Effect": "Deny",
    "Action": ["s3:PutObject", "s3:GetObject"],
    "Resource": "*",
    "Condition": {"StringNotEqualsIfExists": {"aws:ResourceOrgID": "o-exampleorgid"}}
  }]
}
```

Trước khi áp dụng diện rộng: chạy thử trên OU sandbox, rà CloudTrail tìm truy cập hợp lệ tới resource ngoài tổ chức (bucket của đối tác, repo AWS-owned), bổ sung ngoại lệ. Các policy mẫu đầy đủ có ngoại lệ chuẩn nằm trong repo aws-samples nêu ở mục 2.12.

## 4. Tích hợp với dịch vụ khác

| Dịch vụ | Cách tích hợp với danh tính/quyền | Ghi chú thi |
|---|---|---|
| AWS Organizations, Control Tower | SCP, RCP, delegated admin cho Identity Center/Access Analyzer | Xem [Multi_Account_Governance_ControlTower.md](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) |
| AWS KMS | Key policy + grants + condition kms:ViaService, kms:CallerAccount, kms:EncryptionContext | Key policy là bắt buộc; xem [KMS_Security_Encryption.md](../KMS_Security_Encryption.md) |
| Amazon S3 | Bucket policy, Access Points, S3 Access Grants gắn với Identity Center | Block Public Access chặn cả policy Principal "*" không có điều kiện hạn chế |
| VPC endpoints | Endpoint policy là lớp thứ ba của data perimeter | Xem [VPC_Networking.md](../VPC_Networking.md) |
| API Gateway | IAM auth (SigV4), Cognito authorizer, Lambda authorizer gọi Verified Permissions | Xem [APIGateway_Cognito_StepFunctions.md](../APIGateway_Cognito_StepFunctions.md) |
| EKS | IRSA (OIDC + AssumeRoleWithWebIdentity), EKS Pod Identity, access entries | Pod Identity không cần OIDC provider riêng cho mỗi cluster |
| CloudTrail | Ghi AssumeRole*, sourceIdentity, session context, AssumeRoot | Xem [CloudWatch_CloudTrail_Observability.md](../CloudWatch_CloudTrail_Observability.md) |
| Security Hub, GuardDuty | Finding của Access Analyzer gửi vào Security Hub; GuardDuty phát hiện credential exfiltration | Xem [Security_Detection_Response_Services.md](Security_Detection_Response_Services.md) |
| Secrets Manager | Resource policy, RCP; kết hợp IAM DB auth thay password | Xem [Data_Protection_Secrets_Certificates.md](Data_Protection_Secrets_Certificates.md) |
| AWS Config | Rule kiểm tra IAM policy, MFA root, access key rotation | Bằng chứng tuân thủ liên tục |

## 5. Ma trận quyết định và bẫy thi

### 5.1. Yêu cầu đề bài → chọn gì → vì sao không chọn phương án kia

| Yêu cầu | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Nhân viên dùng Okta đăng nhập 100 account, tự đồng bộ user | Identity Center + SAML + SCIM | IAM SAML provider trong từng account phải cấu hình 100 lần, không có SCIM |
| Một permission set cho mọi phòng ban, mỗi phòng chỉ thấy resource của mình | ABAC với attributes for access control | Tạo permission set theo phòng ban bùng nổ số lượng, khó bảo trì |
| Không principal ngoài tổ chức nào truy cập S3, kể cả khi bucket policy viết sai | RCP deny theo aws:PrincipalOrgID | SCP không áp lên principal bên ngoài tổ chức |
| Không ai trong tổ chức ghi dữ liệu sang bucket ngoài tổ chức | SCP hoặc VPC endpoint policy theo aws:ResourceOrgID | RCP chỉ bảo vệ resource của mình, không chặn ghi vào resource của người khác |
| Server on-prem gọi S3 không dùng access key dài hạn | IAM Roles Anywhere | Lưu access key IAM user vi phạm yêu cầu; Systems Manager hybrid activation chỉ phù hợp khi muốn quản lý node bằng SSM |
| SaaS bên thứ ba cần đọc tài nguyên | Role cross-account + ExternalId | Tạo IAM user và giao access key cho bên thứ ba khó xoay vòng, không chống confused deputy |
| Truy vết người thật qua nhiều lần assume role | Source identity | Session name có thể đặt tùy ý ở mỗi bước chaining |
| Phân quyền chi tiết trong ứng dụng: bác sĩ chỉ xem hồ sơ bệnh nhân của mình | Verified Permissions | IAM policy dành cho AWS API, không mô hình hóa được entity của ứng dụng |
| App mobile cần upload trực tiếp vào prefix S3 riêng mỗi user | Cognito identity pool + policy dùng biến cognito-identity.amazonaws.com:sub hoặc principal tag | Đặt access key trong app là lộ credentials |
| Chặn đăng nhập từ credentials bị lộ trên app khách hàng | Cognito threat protection (Plus) | Lambda pre-authentication tự viết không có nguồn dữ liệu credentials bị lộ |
| Người dùng AD on-prem dùng WorkSpaces, không muốn đồng bộ thư mục | AD Connector | Managed AD cần trust và vận hành thêm một thư mục |
| Ứng dụng SharePoint/SQL Server trên AWS cần AD đầy đủ, tin AD on-prem | AWS Managed Microsoft AD + trust | AD Connector không phải domain controller, không host được ứng dụng cần join domain độc lập |
| Chứng minh policy mới trong PR không mở rộng quyền | Access Analyzer CheckNoNewAccess trong pipeline | ValidatePolicy chỉ kiểm cú pháp và best practice, không so sánh hai phiên bản |
| Dọn role, key không dùng trong 90 ngày ở 100 account | Unused access analyzer cấp tổ chức | Credential report phải chạy từng account và không phân tích quyền action không dùng |
| Developer được tạo role cho Lambda nhưng không được leo thang quyền | Permission boundary + điều kiện iam:PermissionsBoundary khi CreateRole | SCP áp đều cả account, không phân biệt role do developer tạo |

### 5.2. Bẫy thi

- **Bẫy 1 — "Chặn mọi truy cập từ ngoài tổ chức vào S3 trên toàn bộ account" → RCP.** Distractor: SCP deny theo aws:PrincipalOrgID. Sai vì SCP chỉ giới hạn principal trong member account của chính tổ chức; principal bên ngoài không chịu SCP của bạn.
- **Bẫy 2 — "SCP đã Allow s3:\* nhưng user vẫn AccessDenied" → thiếu Allow ở identity policy.** Distractor: sửa SCP thành FullAWSAccess. Sai vì SCP không cấp quyền, chỉ đặt trần.
- **Bẫy 3 — "Role được set max session 12 giờ nhưng script chạy qua hai bước assume bị hết hạn sau 1 giờ" → role chaining giới hạn 1 giờ.** Distractor: tăng MaxSessionDuration hoặc DurationSeconds. Sai vì giới hạn chaining không cấu hình được; cần thiết kế lại (assume trực tiếp từ danh tính gốc, hoặc làm mới credentials).
- **Bẫy 4 — "SaaS yêu cầu ARN role và một giá trị do họ cung cấp" → ExternalId trong trust policy.** Distractor: điều kiện aws:SourceIp của SaaS. Sai vì IP không chống confused deputy và SaaS có thể đổi IP.
- **Bẫy 5 — "Bucket nhận log từ dịch vụ AWS, cần chống account khác lợi dụng dịch vụ ghi vào" → aws:SourceArn/aws:SourceAccount.** Distractor: sts:ExternalId. Sai vì ExternalId dành cho AssumeRole bởi bên thứ ba, service principal không truyền ExternalId.
- **Bẫy 6 — "Policy Deny khi aws:MultiFactorAuthPresent là false (BoolIfExists) làm mọi lệnh CLI bằng access key bị chặn, yêu cầu vẫn bắt MFA" → người dùng gọi sts get-session-token kèm mã MFA rồi dùng credentials tạm thời.** Distractor: đổi sang Bool. Sai vì với Bool, request bằng access key dài hạn không có key MFA nên điều kiện không khớp, Deny không áp dụng, tức là CLI chạy được mà không cần MFA.
- **Bẫy 7 — "Bucket policy giới hạn aws:SourceIp của văn phòng, nhưng EC2 trong VPC qua gateway endpoint bị từ chối" → dùng aws:SourceVpce/aws:SourceVpc.** Distractor: thêm Elastic IP của NAT vào danh sách. Sai vì traffic đi qua endpoint mang IP private, không khớp aws:SourceIp.
- **Bẫy 8 — "Người dùng on-prem truy cập tài nguyên trên AWS Managed AD, hướng trust nào" → domain AWS (tài nguyên) tin domain on-prem (người dùng), one-way.** Distractor: two-way trust luôn đúng. Sai vì vượt nhu cầu, mở rộng bề mặt tấn công; đề hỏi "least privilege" sẽ chọn one-way.
- **Bẫy 9 — "Ứng dụng web cần phân quyền theo thuộc tính tài liệu, có chia sẻ, policy thay đổi không cần deploy code" → Verified Permissions.** Distractor: Cognito groups. Sai vì group là vai trò thô, không đánh giá thuộc tính resource hay quan hệ.
- **Bẫy 10 — "Đã chỉnh trực tiếp role AWSReservedSSO\_ trong account, sau đó quyền bị trả lại như cũ" → sửa permission set và provision.** Distractor: dùng SCP chặn Identity Center sửa role. Sai vì Identity Center là nguồn sự thật của role đó.
- **Bẫy 11 — "Cần biết role nào có quyền nhưng 90 ngày không dùng" → unused access analyzer.** Distractor: external access analyzer. Sai vì external access chỉ tìm chia sẻ ra ngoài zone of trust.
- **Bẫy 12 — "Pipeline GitHub Actions deploy vào AWS không lưu secret" → OIDC provider + AssumeRoleWithWebIdentity, condition theo claim sub giới hạn repo/branch.** Distractor: IAM user lưu trong GitHub secrets. Sai vì là long-term credential; còn condition thiếu sub cho phép mọi repo GitHub assume role.
- **Bẫy 13 — "Identity pool, user admin phải nhận role khác user thường" → token-based role mapping từ group (cognito:preferred_role) hoặc rules-based.** Distractor: tạo hai identity pool. Sai vì phức tạp không cần thiết.
- **Bẫy 14 — "Đã ghi Deny ec2:RunInstances ngoài us-east-1 bằng aws:RequestedRegion, giờ IAM và Support không dùng được" → loại trừ dịch vụ global bằng NotAction.** Distractor: chuyển sang aws:SourceIp. Sai, không liên quan Region.

### 5.3. So sánh nhanh các lớp giới hạn

| Lớp | Gắn vào | Áp lên | Cấp quyền? | Ảnh hưởng management account? |
|---|---|---|---|---|
| SCP | Root/OU/account | Principal trong member account | Không | Không |
| RCP | Root/OU/account | Resource trong member account | Không | Không |
| Permission boundary | IAM user/role | Principal đó | Không | Có (nếu gắn) |
| Session policy | Phiên STS | Phiên đó | Không | Có |
| VPC endpoint policy | Endpoint | Request đi qua endpoint | Không | Có |
| Resource policy | Resource | Mọi principal được nêu | Có | Có |
| Identity policy | User/group/role | Principal đó | Có | Có |

## 6. FinOps

- **IAM, STS, Identity Center, Organizations, SCP/RCP**: không tính phí. Chi phí thật là *vận hành*: số giờ rà quyền, sự cố do quyền thừa.
- **IAM Access Analyzer**: external access analyzer miễn phí; unused access và internal access tính theo số principal/resource được giám sát mỗi tháng; custom policy checks tính theo lượt gọi. Giới hạn unused access analyzer vào account/OU quan trọng bằng exclusion nếu chi phí lớn. [Pricing](https://aws.amazon.com/iam/access-analyzer/pricing/)
- **Cognito**: tính theo monthly active users và feature plan (Lite, Essentials, Plus). Threat protection chỉ có ở Plus, chi phí trên MAU cao hơn; bật cho user pool có rủi ro thực (tài chính, thương mại điện tử), không bật đại trà cho app nội bộ thử nghiệm. [Cognito pricing](https://aws.amazon.com/cognito/pricing/)
- **Directory Service**: tính theo giờ domain controller (Managed AD Standard/Enterprise), giờ AD Connector (Small/Large), cộng phí chia sẻ thư mục giữa account. Nếu chỉ cần xác thực bằng AD có sẵn, AD Connector rẻ hơn và ít vận hành hơn Managed AD.
- **Verified Permissions**: tính theo số authorization request; dùng batch API và cache quyết định ngắn hạn ở ứng dụng (cân nhắc độ trễ thu hồi) để giảm lượt gọi.
- **Roles Anywhere**: không tính phí riêng; nếu dùng AWS Private CA làm trust anchor thì trả phí CA (theo tháng và theo chứng chỉ).
- **Tiết kiệm gián tiếp**: thay IAM user và access key bằng Identity Center/Roles Anywhere giảm rủi ro rò rỉ key dẫn tới tài nguyên bị đào coin, khoản chi phí sự cố thường lớn hơn mọi chi phí dịch vụ ở trên.

## 7. Troubleshooting theo triệu chứng

| Triệu chứng | Bằng chứng cần thu | Nguyên nhân thường gặp → xử lý |
|---|---|---|
| AccessDenied, thông báo có "with an explicit deny in a service control policy" | Thông báo lỗi chi tiết, OU của account | SCP deny → kiểm tra SCP ở mọi cấp từ root; dùng policy simulator không thấy SCP nên đọc trực tiếp |
| AccessDenied có "resource control policy" | Account sở hữu resource | RCP chặn principal ngoài tổ chức hoặc thiếu ngoại lệ cho service principal |
| AccessDenied khi gọi kms:Decrypt dù identity policy Allow | Key policy, grants, kms:ViaService | Key policy không cho phép account/principal; thêm statement hoặc grant |
| AssumeRole lỗi "not authorized to perform sts:AssumeRole" | Trust policy, identity policy của caller, ExternalId, MFA | Thiếu ExternalId, thiếu sts:TagSession khi gửi tags, thiếu sts:SetSourceIdentity khi gửi source identity |
| SAML login vào Console lỗi "Your request included an invalid SAML response" | SAML tracer trong trình duyệt, attribute Role và RoleSessionName | Sai định dạng ARN role,provider; đồng hồ lệch; chứng chỉ IdP hết hạn trong IAM provider |
| User mới ở Okta không thấy trong Identity Center | Log SCIM, SCIM token | Token SCIM hết hạn hoặc user chưa được gán vào app SCIM phía IdP |
| Permission set provision thất bại ở một số account | Trạng thái provisioning | Customer managed policy được tham chiếu không tồn tại ở account đó |
| ABAC không hoạt động: PrincipalTag rỗng | CloudTrail AssumeRoleWithSAML, requestParameters principalTags | Chưa bật attributes for access control hoặc IdP không gửi attribute |
| Roles Anywhere "AccessDeniedException: Untrusted signing certificate" | Chain chứng chỉ, trust anchor | Chứng chỉ không ký bởi CA trong trust anchor, hoặc bị CRL thu hồi, hoặc hết hạn |
| Cognito identity pool trả role unauthenticated cho user đã đăng nhập | Logins map trong GetId/GetCredentialsForIdentity | Không truyền ID token hoặc provider name sai định dạng cognito-idp.region.amazonaws.com/poolId |
| Pre token generation thêm claim nhưng API vẫn từ chối | Token nào được gửi tới API | Claim thêm vào ID token nhưng API kiểm access token, hoặc dùng phiên bản sự kiện trigger không hỗ trợ access token |
| Trust với AD on-prem không xác minh được | DNS, port, security group | Thiếu conditional forwarder hoặc chặn port AD trên firewall/NACL |
| Access Analyzer báo finding public nhưng bucket thực tế có Block Public Access | Cấu hình BPA account/bucket | Finding phản ánh policy; xác nhận BPA rồi archive, hoặc sửa policy cho sạch |

Mẹo chung: đọc kỹ thông báo AccessDenied (AWS đã bổ sung thông tin loại policy gây deny cho nhiều dịch vụ), dùng CloudTrail để xem principal thật (userIdentity.arn, sessionContext), rồi tái hiện bằng policy simulator cho phần identity/resource policy.

## 8. Chẩn đoán federation, khôi phục S3 và governance

**Nguồn:** SCS · Section 06 · Lectures 133, 139–149, 162–166; Sections 08–09 · Lectures 236–245, 262–271.

### 8.1 STS version và federation troubleshooting

**STS Version 1 vs Version 2 là định dạng session token**, không phải hai phiên bản API STS. Token v1 chỉ hợp Region enabled-by-default; token v2 hợp mọi Region, với điều kiện account đã bật Region cần dùng. Regional STS endpoints phát v2; global endpoint có cấu hình compatibility. Không lưu token vào field có chiều dài cố định. Global hostname không còn đồng nghĩa mọi request luôn được phục vụ tại `us-east-1`; AWS đã thay routing cho một số điều kiện, nên dùng Regional endpoint rõ ràng và xem CloudTrail để chẩn đoán. [STS endpoints và compatibility](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html)

SAML troubleshooting theo đường: **metadata IdP đã đăng ký → signing certificate/expiry → assertion issuer/audience/recipient và thời gian → role/principal ARN → trust policy → session permissions**. Phân biệt metadata XML hết hiệu lực với assertion hết hạn và certificate hết hạn; rollover certificate ở IdP cần cập nhật trust metadata phía AWS. Không log nguyên assertion vì chứa dữ liệu định danh và có thể dùng lại trong cửa sổ hiệu lực.

Identity Center permission-set provisioning không tự tạo customer managed policy theo tên ở mọi account. Với Cognito user pool groups, JWT group claim phục vụ phân quyền ứng dụng; IAM role gắn group chỉ trở thành AWS credentials qua identity pool và role mapping thích hợp. Nhiều group có precedence khác nhau có thể ảnh hưởng preferred role; kiểm tra claim thay vì chỉ nhìn membership.

IAM Roles Anywhere dùng chứng thư X.509 từ trust anchor, profile và role để nhận credentials tạm thời cho workload ngoài AWS. Trust anchor không thay policy quyền của role; vẫn phải kiểm soát chứng thư, revocation và permission session.

### 8.2 S3 Regain Access to Locked S3 Bucket

Lecture 149 đơn giản hóa thành “root bỏ qua Deny”. Cách hiểu đúng cho **general purpose bucket**: root của account sở hữu bucket có ngoại lệ với **`GetBucketPolicy`, `PutBucketPolicy`, `DeleteBucketPolicy`** ngay khi bucket policy Deny. Ngoại lệ đó không cho root đọc mọi object và không bỏ qua Organizations policy hay VPC endpoint policy. Xác định loại bucket, chủ sở hữu, SCP/RCP và đường endpoint trước khi dùng quy trình break-glass; lưu bản policy để sửa statement gây khóa thay vì xóa tùy tiện. [Ngoại lệ chính thức của S3](https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetBucketPolicy.html)

S3 authorization còn liên quan Object Ownership, Block Public Access, access-point policy và KMS. Với Bucket owner enforced, ACL bị tắt; không thêm canned ACL cũ như giải pháp mặc định. Cross-account GetObject cần cả quyền S3 lẫn KMS khi SSE-KMS được dùng.

### 8.3 Governance và bảo mật theo dịch vụ

| Chủ đề | Nội dung cần giữ từ transcript | Bẫy quyết định |
|---|---|---|
| AWS Acceptable Use Policy (AUP) | Quy tắc sử dụng dịch vụ, xử lý nội dung/hành vi bị cấm và abuse report | Không nhầm AUP với IAM policy hay giấy phép pentest; tra [AUP hiện hành](https://aws.amazon.com/aup/) |
| AWS Audit Manager **[Legacy / Maintenance]** | Framework → assessment scope → evidence collection → review/delegation → assessment report | Evidence không tự chứng nhận tuân thủ; giữ trạng thái không nhận khách mới theo bản cập nhật repo |
| CloudFormation Guard | Kiểm tra template theo policy-as-code trong pipeline | Không thay parser/cfn-lint, SCP hay kiểm tra drift tài nguyên đang chạy |
| WorkSpaces Security | IP access control group xét IP nguồn public mà dịch vụ nhìn thấy; certificate/device và directory là lớp khác | Qua NAT/VPN phải xét egress public IP; không nhầm với SG của desktop |
| Glue Security | Catalog policy/Lake Formation, job execution role, S3 data và KMS là các quyền riêng | Đọc metadata catalog không tự cho đọc object; secret connection và job bookmarks cần bảo vệ riêng |
| Redshift Security | Network/SG → database identity/role → schema/table/row/column; COPY/UNLOAD thêm S3 và IAM role/KMS | IAM permission gọi API không tự cấp SELECT mọi bảng; encryption at rest không giới hạn người đọc SQL hợp lệ |

Đối chiếu [bản cập nhật 2024–2026](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md) trước khi chọn dịch vụ legacy cho thiết kế mới.

## 9. Checklist tự kiểm tra

- [ ] Vẽ lại sơ đồ evaluation logic có SCP, RCP, resource policy, identity policy, boundary, session policy mà không nhìn tài liệu.
- [ ] Giải thích vì sao SCP không bảo vệ được bucket khỏi principal ngoài tổ chức, còn RCP thì được.
- [ ] Viết trust policy cho bên thứ ba có ExternalId và cho dịch vụ AWS có aws:SourceArn/aws:SourceAccount.
- [ ] Phân biệt session tags và source identity: cái nào đổi được, cái nào truyền qua role chaining, quyền STS nào cần.
- [ ] Biết giới hạn 1 giờ của role chaining và khoảng MaxSessionDuration của role.
- [ ] Cấu hình được Identity Center với external IdP: SAML cho đăng nhập, SCIM cho đồng bộ, attributes cho ABAC.
- [ ] Nói được khi nào chọn AWS Managed Microsoft AD, AD Connector, Simple AD và hướng trust đúng.
- [ ] Liệt kê bốn chức năng của Access Analyzer (external, unused, custom checks, policy generation) và cái nào có phí.
- [ ] Mô tả Roles Anywhere: trust anchor, profile, role, credential helper.
- [ ] Phân biệt Verified Permissions (quyền trong ứng dụng) với IAM (quyền AWS API) và Cognito groups.
- [ ] Liệt kê ít nhất 6 Lambda trigger của Cognito user pool và tình huống dùng.
- [ ] Viết bảng ba mục tiêu data perimeter × ba vị trí đặt policy.
- [ ] Hoàn thành lab mục 3.2 và đã dọn role, bucket.

Đọc tiếp: [IAM cơ bản](../IAM_Identity_and_Access_Management.md) · [Quản trị đa tài khoản](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) · [KMS](../KMS_Security_Encryption.md) · [Bảo mật mạng](Network_Security_WAF_Shield_Firewall.md) · [Bảo mật GenAI/ML](GenAI_ML_Security_Governance.md)
