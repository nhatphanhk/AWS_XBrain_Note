# Tài Liệu Học Tập Chuyên Sâu: AWS Identity and Access Management (IAM) & Quản Trị Định Danh Doanh Nghiệp

> **Tài liệu chuẩn hóa kiến trúc đám mây**: Hướng dẫn toàn diện theo tiêu chuẩn Senior AWS Solutions Architect & Cloud DevOps Engineer (cập nhật mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt (Bảo lưu toàn bộ thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Các dịch vụ liên quan**: AWS IAM, AWS STS, AWS Organizations, AWS IAM Identity Center (AWS SSO), AWS Directory Service, AWS Control Tower, AWS IAM Access Analyzer, AWS Artifact.

---

## 1. Tổng Quan Dịch Vụ (Service Overview)

### Dịch vụ gì?
**AWS Identity and Access Management (IAM)** là dịch vụ nền tảng cung cấp khả năng kiểm soát truy cập an toàn, chi tiết tới toàn bộ tài nguyên trên đám mây AWS. IAM cho phép bạn quản lý **Ai** (Authentication - Xác thực) có quyền làm **Điều gì** trên **Tài nguyên nào** (Authorization - Phân quyền) và dưới **Điều kiện nào** (Context & Conditions).

### Các vấn đề giải quyết
1. **Loại bỏ thông tin xác thực tĩnh (Eliminate Static Credentials)**: Ngăn chặn nguy cơ rò rỉ Access Keys bằng cơ chế cấp quyền tạm thời tự động xoay vòng qua **AWS Security Token Service (STS)**.
2. **Kiểm soát quyền hạn chi tiết (Fine-grained Least Privilege)**: Cho phép giới hạn quyền theo từng API action cụ thể, gắn chặt với điều kiện thời gian, địa chỉ IP nguồn, yêu cầu MFA và thẻ định danh (Attribute-Based Access Control - ABAC).
3. **Quản trị đa tài khoản tập trung (Multi-account Governance)**: Kết hợp với AWS Organizations, Service Control Policies (SCPs), và AWS IAM Identity Center để kiểm soát hàng trăm tài khoản AWS từ một IdP trung tâm (Okta, Microsoft Entra ID, Google Workspace).
4. **Phân quyền tự động hóa cho Cloud Workloads**: Cấp quyền cho EC2, ECS tasks, EKS pods (EKS Pod Identity / IRSA), Lambda functions mà không bao giờ lưu trữ mật khẩu hay khóa trên ổ cứng.

### Phạm vi và tính chất đặc thù
- **Dịch vụ toàn cầu (Global Service)**: IAM là một dịch vụ mang tính toàn cầu (Endpoint: `iam.amazonaws.com`). Các đối tượng (Users, Roles, Policies) được định nghĩa và tự động đồng bộ hóa trên toàn bộ các Region trên thế giới.
- **Tính nhất quán sau cùng (Eventual Consistency)**: Thay đổi đối với IAM Policy hoặc Role có thể mất vài giây để truyền bá hoàn toàn tới tất cả các Region và điểm cuối API toàn cầu.
- **Miễn phí cốt lõi**: Bản thân dịch vụ IAM, AWS STS và IAM Identity Center không thu phí sử dụng.

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts, Security & Day-2 Operations)

### 1. Phân loại thực thể định danh (Identities)

```mermaid
classDiagram
    class RootAccount {
        +Email & Password
        +Full Administrative Control
        +Hardware MFA Protected
    }
    class IAMUser {
        +Username
        +Console Password
        +Access Key ID & Secret Access Key
    }
    class IAMGroup {
        +GroupName
        +Collection of Users
    }
    class IAMRole {
        +RoleName
        +TrustPolicy (AssumeRole)
        +Temporary Credentials (STS)
    }
    class IAMPolicy {
        +JSON Document
        +Version 2012-10-17
        +Statement (Effect, Action, Resource, Condition)
    }

    RootAccount --> IAMUser : Khởi tạo ban đầu
    IAMGroup o-- IAMUser : Tập hợp User
    IAMPolicy --o IAMUser : Gán trực tiếp (Không khuyến nghị)
    IAMPolicy --o IAMGroup : Gán theo nhóm chức năng
    IAMPolicy --o IAMRole : Quyền thực thi (Permissions)
    IAMRole <.. IAMUser : sts:AssumeRole
```

- **Root Account (Tài khoản gốc)**: Tài khoản tạo lập khi đăng ký AWS. Sở hữu quyền hạn tối cao không thể bị thu hồi bởi IAM Policy. **Nguyên tắc vàng**: Khóa tài khoản Root bằng Hardware MFA (FIDO2 WebAuthn), xóa toàn bộ Access Keys, không dùng cho công việc thường nhật.
- **IAM User (Người dùng IAM)**: Đại diện cho một con người hoặc dịch vụ ngoại vi cũ. Chứa thông tin đăng nhập dài hạn (Console Password và tối đa 2 bộ Access Keys). *Khuyến nghị 2026: Hạn chế tối đa tạo IAM User cho nhân viên, thay thế bằng IAM Identity Center*.
- **IAM User Group (Nhóm người dùng)**: Tập hợp các IAM User có chung nhiệm vụ (`DevOps`, `SecOps`, `Billing`). Nhóm **không** phải là một Principal (không thể được gán vào Resource-based policy) và không thể lồng (nest) Group trong Group.
- **IAM Role (Vai trò IAM)**: Thực thể không sở hữu mật khẩu hay Access Key dài hạn. Role bao gồm 2 chính sách:
  - **Trust Policy (AssumeRolePolicyDocument)**: Quy định *Ai* được phép đảm nhận Role này (EC2, Lambda, tài khoản ngoài, OIDC provider).
  - **Permissions Policy**: Quy định *Role được làm gì* sau khi đã mượn vai trò.

### 2. Cấu trúc IAM Policy JSON chuẩn

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "EnforceTLSAndIPRestriction",
      "Effect": "Deny",
      "Action": "s3:*",
      "Resource": [
        "arn:aws:s3:::production-financial-records",
        "arn:aws:s3:::production-financial-records/*"
      ],
      "Condition": {
        "Bool": {
          "aws:SecureTransport": "false"
        }
      }
    },
    {
      "Sid": "AllowS3ReadWithMFA",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::production-financial-records",
        "arn:aws:s3:::production-financial-records/*"
      ],
      "Condition": {
        "Bool": {
          "aws:MultiFactorAuthPresent": "true"
        },
        "IpAddress": {
          "aws:SourceIp": "198.51.100.0/24"
        }
      }
    }
  ]
}
```

*Các phần tử cấu thành*:
- **Version**: Bắt buộc phải là `"2012-10-17"`.
- **Effect**: `"Allow"` hoặc `"Deny"`.
- **Action**: Danh sách API calls (ví dụ: `s3:GetObject`, `ec2:DescribeInstances`).
- **Resource**: ARN cụ thể của đối tượng chịu ảnh hưởng.
- **Condition**: Ràng buộc ngữ cảnh thực thi:
  - `aws:PrincipalTag/Department`: Phân quyền dựa trên thẻ thuộc tính (ABAC).
  - `aws:SecureTransport`: Bắt buộc mã hóa truyền thông qua HTTPS.
  - `aws:SourceIp` / `aws:SourceVpc`: Ràng buộc nguồn IP mạng hoặc ID của VPC.
  - `aws:RequestedRegion`: Giới hạn Region được phép thao tác.

### 3. Logic Đánh Giá Quyết Định Phân Quyền (Policy Evaluation Logic)

AWS áp dụng quy tắc 5 bước nghiêm ngặt theo mô hình "Từ chối ngầm định" (Default Deny):

```mermaid
flowchart TD
    Req([AWS API Request]) --> Step1{Có Explicit Deny nào không?\nBất kỳ Policy nào}
    Step1 -- Có --> DenyResult([BỊ TỪ CHỐI - DENIED])
    Step1 -- Không --> Step2{Được cho phép bởi\nOrganization SCP?}
    Step2 -- Không --> DenyResult
    Step2 -- Có --> Step3{Được cho phép bởi\nResource-Based Policy?}
    Step3 -- Có --> CheckCrossAccount{Yêu cầu Cross-Account?}
    CheckCrossAccount -- Đúng --> CheckIdentityPolicy{Identity Policy có Allow?}
    CheckIdentityPolicy -- Có --> CheckBoundaries{Vượt qua Permissions Boundary\n& Session Policy?}
    CheckIdentityPolicy -- Không --> DenyResult
    CheckCrossAccount -- Sai (Cùng Account) --> AllowResult([ĐƯỢC PHÉP - ALLOWED])
    Step3 -- Không --> CheckIdentityDirect{Được cho phép bởi\nIdentity Policy?}
    CheckIdentityDirect -- Không --> DenyResult
    CheckIdentityDirect -- Có --> CheckBoundaries
    CheckBoundaries -- Có --> AllowResult
    CheckBoundaries -- Không --> DenyResult
```

1. **Default Deny**: Mọi yêu cầu ban đầu đều bị từ chối ngầm định.
2. **Explicit Deny luôn chiến thắng**: Nếu có bất kỳ câu lệnh `"Effect": "Deny"` nào khớp với request, yêu cầu bị từ chối ngay lập tức bất chấp bao nhiêu câu lệnh `"Allow"`.
3. **Service Control Policies (SCPs)**: Trong AWS Organizations, SCP quy định ranh giới tối đa cho tài khoản con. Nếu SCP không cho phép, request bị chặn.
4. **Permissions Boundary & Session Policies**: Hoạt động như bộ lọc giao (Intersection Filter) – request phải đồng thời nằm trong phạm vi cho phép của Identity Policy VÀ Permissions Boundary.
5. **Cross-Account Requirement**: Nếu truy cập tài nguyên xuyên tài khoản (Cross-Account), BẮT BUỘC cả hai bên (Identity Policy ở Account A VÀ Trust/Resource-Policy ở Account B) đều phải có Explicit Allow.

### 4. RBAC vs. ABAC (Role-Based vs Attribute-Based Access Control)
- **RBAC**: Tạo Policy riêng cho từng Role/Nhóm chức năng. Nhược điểm: Bùng nổ số lượng policy (Policy Explosion) khi quy mô nhân sự và phòng ban mở rộng.
- **ABAC**: Sử dụng Tag (`aws:PrincipalTag/CostCenter` = `aws:ResourceTag/CostCenter`). Ưu điểm: Chỉ cần một Policy duy nhất cho toàn công ty; khi nhân viên đổi phòng ban hoặc tạo thêm dự án mới, chỉ cần cập nhật thẻ Tag mà không phải viết lại IAM Policy.

### 5. Phòng Chống Lỗ Hổng Confused Deputy bằng `sts:ExternalId`
Khi bạn cấp quyền cho một dịch vụ SaaS bên thứ 3 quản lý tài nguyên AWS của mình qua IAM Role:
- Kẻ xấu có thể đăng ký dịch vụ đó và lừa dịch vụ này sử dụng Role của bạn để truy cập trái phép dữ liệu của bạn (**Confused Deputy**).
- **Giải pháp**: Bắt buộc cấu hình `sts:ExternalId` trong Trust Policy Condition. Dịch vụ SaaS chỉ có thể AssumeRole thành công khi gửi kèm chuỗi External ID bí mật duy nhất chỉ có bạn và nhà cung cấp SaaS biết.

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

#### 1. Kiểm Soát Quyền Ủy Quyền Bằng Permissions Boundaries (Privilege Escalation Prevention)
- **Tình huống thi**: Doanh nghiệp cho phép các Senior Developers tự tạo IAM Role và IAM Policy cho ứng dụng của họ, nhưng phải đảm bảo các developer này không thể tự cấp cho mình hoặc tài nguyên của mình quyền AdministratorAccess để xóa database hoặc sửa đổi hạ tầng bảo mật.
- **Giải pháp tối ưu chuẩn AWS**:
  - Thiết lập **Permissions Boundary** (Ranh giới quyền hạn) gán cố định cho các IAM Entity do developer tạo ra.
  - **Nguyên lý hoạt động**: Quyền hạn thực tế của một Principal luôn là **giao điểm (Intersection)** giữa Policy được gắn và Permissions Boundary:
    $$\text{Quyền hạn thực tế} = \text{Identity-based Policy} \cap \text{Permissions Boundary}$$
  - Dù developer có cố tình gắn policy `AdministratorAccess` (`*.*`), quyền thực thi tối đa vẫn bị chặn lại ở ranh giới do Permissions Boundary quy định.

#### Bảng So Sánh Toàn Diện: Service Control Policies (SCPs) vs IAM Permission Boundaries

| Tiêu chí | Service Control Policies (SCPs) | IAM Permission Boundaries |
| :--- | :--- | :--- |
| **Cấp độ áp dụng** | **AWS Organizations**: Root, Organizational Unit (OU), hoặc Member Account | **Từng Identity cụ thể**: IAM User hoặc IAM Role bên trong một tài khoản |
| **Ai thiết lập?** | Quản trị viên của Management Account trong AWS Organizations | Quản trị viên IAM (hoặc CI/CD pipeline) của từng tài khoản đơn lẻ |
| **Ảnh hưởng Root User?** | **CÓ** (Áp dụng lên cả Root User và Administrator của Member Accounts) | **KHÔNG** (Không ảnh hưởng đến tài khoản Root hay các entity khác không gắn boundary) |
| **Ngoại lệ bất khả xâm phạm** | **Service-Linked Roles** và **Management Account** hoàn toàn miễn nhiễm | Không có ngoại lệ nếu đã được gắn vào User/Role |
| **Mục đích sử dụng chính** | Thiết lập hàng rào bảo vệ cấp tổ chức (**Organization-wide Guardrails**): cấm tắt CloudTrail, cấm tạo EC2 ngoài Region chỉ định, cấm xóa S3 bucket của an ninh | Ngăn chặn leo thang đặc quyền (**Privilege Escalation**): cho phép Developer tự tạo Role nhưng không thể cấp quyền Administrator cho Role đó |
| **Cơ chế hoạt động** | Giới hạn quyền tối đa (Maximum permissions filter). Không tự cấp quyền. | Giới hạn quyền tối đa (Maximum permissions filter). Quyền thực tế = $\text{Identity Policy} \cap \text{Permission Boundary}$ |

#### AWS Artifact (Cổng Báo Cáo Tuân Thủ & Thỏa Thuận Pháp Lý)
- **Bản chất:** Cổng thông tin tự phục vụ (Self-service portal) miễn phí cung cấp quyền truy cập theo yêu cầu vào các báo cáo bảo mật, chứng chỉ tuân thủ của AWS và quản lý các thỏa thuận pháp lý.
- **2 Thành phần cốt lõi:**
  1. **AWS Artifact Reports:** Tải xuống các báo cáo kiểm toán của bên thứ ba đối với hạ tầng AWS như **ISO 27001, SOC 1/2/3, PCI-DSS, FedRAMP**.
  2. **AWS Artifact Agreements:** Xem xét, chấp nhận và quản lý các thỏa thuận pháp lý trực tiếp với AWS cho từng tài khoản hoặc toàn bộ AWS Organizations — điển hình nhất là **BAA (Business Associate Addendum)** cho tuân thủ dữ liệu y tế **HIPAA**.
- **Bẫy thi SAA-C03:** AWS Artifact **KHÔNG** phải là kho lưu trữ gói phần mềm (như Maven/npm repository — đó là **AWS CodeArtifact**). Khi đề bài có từ khóa `download AWS compliance reports`, `auditor requests SOC/PCI-DSS certification`, hoặc `sign HIPAA BAA agreement` -> Chọn **AWS Artifact**.

#### Ngăn Chặn Backup / Replication Sang AWS Regions Không Được Phép *(DEA-C01)* & Resource Control Policies (RCPs)
* **Bài toán Data Residency / Tuân thủ địa lý**: Khi nhân bản dữ liệu hoặc chụp snapshot (RDS/Aurora/Redshift/S3), có thể vô tình sao chép PII sang Region ngoài phạm vi pháp lý cho phép.
* **3 Lớp phòng thủ chuẩn AWS**:
  1. **IAM Policy theo `aws:RequestedRegion`**: Giới hạn hành động backup/snapshot (ví dụ `rds:CreateDBSnapshot`, `rds:CopyDBSnapshot`) chỉ được thực hiện trong các Regions duyệt (`us-east-1`, `us-west-1`), trong khi cho phép các action khác bình thường bằng `NotAction` hoặc Statement `Deny` + `StringNotEquals` trên `aws:RequestedRegion`.
  2. **S3 Bucket Policy**: Chặn `s3:PutReplicationConfiguration` hoặc từ chối ghi/sao chép ngoài Region chỉ định.
  3. **AWS Organizations SCPs + CloudTrail/CloudWatch Alarms**: Thiết lập hàng rào cấp tổ chức chặn hoàn toàn tạo tài nguyên/backup ngoài Region được duyệt (trừ các dịch vụ toàn cầu như IAM, STS, CloudFront, Route 53) và cảnh báo tức thì qua CloudTrail.
* **Resource Control Policies – RCPs *(Ra mắt 11/2024)***: Chính sách cấp AWS Organizations đặt **trần quyền tối đa trên tài nguyên** (S3, KMS, STS, SQS, Secrets Manager) — giúp chặn principal bên ngoài Organization ngay cả khi Resource Policy của S3/KMS cấu hình nhầm thành công khai (bổ sung song hành cùng SCPs đặt trần quyền trên Principal).

#### 2. Phân Quyền Tinh Gọn Cấp Độ Pod Trong Amazon EKS Bằng IRSA
- **Tình huống thi**: Cụm Amazon EKS chạy nhiều microservices trên các EC2 worker nodes. Dịch vụ UI chỉ được đọc DynamoDB, dịch vụ Xử lý dữ liệu chỉ được ghi vào S3. Yêu cầu tuân thủ nguyên tắc đặc quyền tối thiểu (Least Privilege).
- **Giải pháp chuẩn**:
  - Không bao giờ gán quyền DynamoDB và S3 lên EC2 Instance Profile của Node (Anti-pattern vì toàn bộ Pods trên Node sẽ thừa hưởng chung quyền hạn).
  - Sử dụng **IAM Roles for Service Accounts (IRSA)**:
    - Tạo các Kubernetes Service Accounts riêng biệt cho từng Pod service.
    - Cấu hình OIDC Identity Provider giữa cụm EKS và AWS IAM.
    - Gán IAM Role với chính sách tối thiểu trực tiếp cho Service Account tương ứng qua annotation `eks.amazonaws.com/role-arn`.

#### 3. Quản Trị Đa Tài Khoản Doanh Nghiệp Với AWS Control Tower & Account Factory — (TD-Set2 Q16, TD-Set4 Q29, TD-Set8 Q22)
- **Tình huống thi**: Doanh nghiệp có nhiều nhóm phát triển cần các tài khoản AWS riêng biệt. Nhóm bảo mật yêu cầu tự động áp dụng bộ quy tắc kiểm soát chuẩn mực (baseline guardrails) và kiểm toán tập trung cho mọi tài khoản mới ngay tại thời điểm tạo, kèm theo Dashboard hiển thị liên tục trạng thái tuân thủ chính sách (`TD-Set2 Q16`, `TD-Set4 Q29`).
- **Giải pháp chuẩn**:
  - Kích hoạt **AWS Organizations** và thiết lập **AWS Control Tower Landing Zone**.
  - Bật **CloudTrail Organizational Trail** tại Management Account để tự động thu thập log kiểm toán toàn bộ các tài khoản thành viên.
  - Tạo tài khoản mới thông qua **Account Factory**: Tự động áp dụng các:
    - **Preventive Guardrails**: Sử dụng Service Control Policies (SCPs) để ngăn chặn hành động cấm (ví dụ: cấm tắt CloudTrail, cấm mở cổng SSH ra ngoài Internet, cấm tạo tài nguyên ngoài Region được duyệt).
    - **Detective Guardrails**: Sử dụng AWS Config Managed Rules để liên tục quét và gắn nhãn tài nguyên vi phạm trên Control Tower Dashboard.

#### 4. Ủy Quyền Tạm Thời Xuyên Tài Khoản (Cross-Account Role Delegation) — (TD-Set2 Q17)
- **Tình huống thi**: Cơ quan quản lý phát triển ứng dụng trên hai tài khoản AWS độc lập: Development và Production. Kỹ sư cấp dưới (Junior Developer) chỉ sở hữu tài khoản IAM trên Development Account. Để triển khai bản vá khẩn cấp lên Production, kỹ sư cần quyền hạn tạm thời trên Production mà quản trị viên không muốn tạo thêm IAM User tĩnh hay chia sẻ Access Keys lâu dài trên Production (`TD-Set2 Q17`).
- **Giải pháp chuẩn AWS**:
  - Tại **Production Account**: Tạo một IAM Role (ví dụ: `CrossAccountDeployRole`) với chính sách tin cậy (**Trust Policy**) chỉ định Principal là ARN của IAM User/Role từ Development Account (`arn:aws:iam::<Dev-Account-ID>:user/junior-dev`).
  - Tại **Development Account**: Gán quyền cho Junior Developer gọi API `sts:AssumeRole` trỏ tới ARN của `CrossAccountDeployRole`.
  - Khi cần triển khai, Developer thực hiện **Switch Role** trên AWS Console hoặc gọi AWS STS để nhận bộ thông tin xác thực tạm thời (**Temporary Security Credentials**: AccessKeyId, SecretAccessKey, SessionToken có thời hạn ngắn từ 15 phút đến 12 giờ) để thao tác an toàn trên Production.

#### 5. Tích Hợp Hệ Thống Danh Tính On-Premises Không Hỗ Trợ SAML (LDAP) — (TD-Set4 Q02)
- **Tình huống thi**: Doanh nghiệp cần tích hợp thư mục định danh Lightweight Directory Access Protocol (LDAP) từ trung tâm dữ liệu On-Premises với AWS IAM để nhân viên đăng nhập vào môi trường đám mây. Tuy nhiên, hệ thống máy chủ LDAP hiện tại của công ty là hệ thống cũ và **hoàn toàn không hỗ trợ giao thức SAML 2.0** (`TD-Set4 Q02`).
- **Giải pháp chuẩn AWS**:
  - Xây dựng một ứng dụng đại diện xác thực tùy biến tại On-Premises (**Custom Identity Broker Application**).
  - Luồng hoạt động:
    1. Người dùng gửi thông tin đăng nhập tới Identity Broker.
    2. Identity Broker xác thực username/password với máy chủ LDAP On-Premises.
    3. Sau khi xác thực thành công, Identity Broker gọi dịch vụ **AWS Security Token Service (AWS STS)** bằng lệnh `sts:AssumeRole` hoặc `sts:GetFederationToken`.
    4. STS phát hành bộ thông tin xác thực AWS tạm thời ngắn hạn và trả về cho Identity Broker.
    5. Identity Broker gửi credentials tạm thời về cho ứng dụng của người dùng để truy cập các dịch vụ AWS được phân quyền.

#### 6. Sao Chép Đối Tượng S3 Xuyên Suốt Các Tài Khoản Trong AWS Organizations — (TD-Set3 Q65)
- **Tình huống thi**: Trong tổ chức AWS Organizations, một tài khoản ứng dụng cần định kỳ sao chép nhiều S3 objects sang một S3 bucket lưu trữ trung tâm thuộc sở hữu của một tài khoản kiểm toán khác (`TD-Set3 Q65`).
- **Giải pháp chuẩn AWS**:
  - **Tại tài khoản nguồn**: IAM Policy gán cho người dùng/role cấp quyền đọc `s3:GetObject` trên bucket nguồn.
  - **Tại tài khoản đích**: Cấu hình **S3 Bucket Policy** cho phép tài khoản nguồn thực hiện các hành động `s3:PutObject` và `s3:PutObjectAcl`.
  - **Yếu tố sống còn**: Khi thực hiện lệnh sao chép qua AWS CLI/SDK, bắt buộc phải truyền cờ quyền sở hữu:
    `aws s3 cp s3://source-bucket/file.zip s3://target-bucket/ --acl bucket-owner-full-control`
    (Nếu thiếu cờ này, object tải lên sẽ thuộc quyền sở hữu của tài khoản nguồn, khiến tài khoản đích dù chứa file nhưng không có quyền đọc hay quản trị file đó).

#### 7. Giám Sát Và Thực Thi Tuân Thủ Password Policy Của IAM Users Bằng AWS Config — (TD-Set4 Q45)
- **Tình huống thi**: Chính sách bảo mật mới của doanh nghiệp bắt buộc tất cả nhân viên sử dụng tài khoản IAM User phải đặt mật khẩu có độ dài tối thiểu 12 ký tự. Đội ngũ an ninh phát hiện vẫn có nhân viên chưa tuân thủ và yêu cầu một giải pháp tự động liên tục đánh giá và phát hiện các IAM users vi phạm (`TD-Set4 Q45`).
- **Giải pháp chuẩn AWS**:
  - Kích hoạt **AWS Config** và triển khai Managed Rule **`iam-password-policy`**.
  - Thiết lập tham số rule: `MinimumPasswordLength = 12`.
  - AWS Config liên tục đánh giá tài nguyên IAM. Bất kỳ tài khoản nào vi phạm sẽ bị đánh dấu trạng thái **NON_COMPLIANT**, đồng thời gửi cảnh báo tới Amazon SNS hoặc kích hoạt EventBridge Lambda để tự động vô hiệu hóa mật khẩu không tuân thủ.

#### 8. Bảo Vệ Tài Nguyên Tránh Bị Xóa Sửa Bởi Developer Bằng Service Control Policies (SCP) — (TD-Set3 Q18, TD-Set6 Q45)
- **Tình huống thi**: Doanh nghiệp cấp cho mỗi lập trình viên một tài khoản AWS độc lập thuộc AWS Organizations. Nhóm an ninh đã thiết lập sẵn các bộ luật AWS Config Rules trong từng tài khoản để giám sát tuân thủ. Cần đảm bảo rằng các developer (dù có quyền Administrator trong tài khoản của họ) **tuyệt đối không thể vô hiệu hóa, sửa đổi hoặc xóa các AWS Config rules** này (`TD-Set3 Q18`, `TD-Set6 Q45`).
- **Giải pháp chuẩn AWS**:
  - Tạo một **Service Control Policy (SCP)** ở cấp độ AWS Organizations và gắn vào Organizational Unit (OU) chứa các tài khoản của developer.
  - Trong SCP, khai báo lệnh `Deny` đối với các hành động: `config:DeleteConfigRule`, `config:DeleteConfigurationRecorder`, `config:StopConfigurationRecorder`, `config:PutConfigRule`.
  - *Nguyên tắc cốt lõi của SCP*: SCP thiết lập rào cản tối đa (Guardrail) cho toàn bộ tài khoản. **Ngay cả tài khoản Root của tài khoản con (Member Account) hoặc tài khoản Administrator cũng bị SCP chặn đứng và không thể vượt qua**.

---

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

#### 🪤 Bẫy 1: Giới Hạn Truy Cập S3 Cho Thành Viên Organization Bằng `aws:PrincipalOrgID` — (TD-Set1 Q14, TD-Set3 Q39, CM-PT2 Q41, CM-PT5 Q56, U-PT1 Q43) vs `aws:SourceVpc` (CM-PT1 Q09)
- **Tình huống đề thi**: *"Doanh nghiệp có hàng chục tài khoản AWS thuộc cùng một AWS Organization. Họ muốn chia sẻ một S3 bucket trung tâm cho toàn bộ nhân viên nội bộ, nhưng phải ngăn chặn triệt để mọi truy cập từ bên ngoài tổ chức."*
- **Các phương án bẫy**:
  - ❌ *Liệt kê thủ công từng Account ID trong Bucket Policy*: Tốn công vận hành và dễ bỏ sót khi tổ chức tạo thêm tài khoản mới.
  - ❌ *Dùng Service Control Policy (SCP)*: SCP chỉ áp dụng từ trên xuống dưới cho các tài khoản thành viên trong Org; SCP **không thể** kiểm soát hành vi truy cập của người dùng bên ngoài vào bucket của bạn!
  - ❌ *Dùng `aws:SourceVpc` / `aws:sourceVpce`*: Điều kiện này (`CM-PT1 Q09`, `U-PT6 Q56`) dùng để giới hạn request bắt buộc phải đi từ một mạng VPC cụ thể hoặc VPC Endpoint cụ thể, không giải quyết được bài toán phân quyền theo danh tính tổ chức (AWS Organization).
- **Giải pháp ĐÚNG**: Sử dụng S3 Bucket Policy kết hợp Condition Key **`aws:PrincipalOrgID`** (`TD-Set1 Q14`, `TD-Set3 Q39`, `CM-PT2 Q41`, `CM-PT5 Q56`, `U-PT1 Q43`):
  ```json
  {
    "Sid": "EnforceOrgMembersOnly",
    "Effect": "Deny",
    "Principal": "*",
    "Action": "s3:*",
    "Resource": [
      "arn:aws:s3:::my-corp-bucket",
      "arn:aws:s3:::my-corp-bucket/*"
    ],
    "Condition": {
      "StringNotEquals": {
        "aws:PrincipalOrgID": "o-xxxxxxxxxx"
      }
    }
  }
  ```
  - Mọi request không xuất phát từ thành viên của Organization `o-xxxxxxxxxx` đều bị chặn tức thì (`Explicit Deny`).

#### 🪤 Bẫy 2: Giới Hạn Thao Tác API Theo Vùng Địa Lý Bằng `aws:RequestedRegion` — (U-PT2 Q23)
- **Tình huống đề thi**: *"Chính sách bảo mật công ty yêu cầu lập trình viên chỉ được phép tạo tài nguyên tại Region Singapore (`ap-southeast-1`), cấm hoàn toàn việc khởi tạo tài nguyên ở các Region khác."*
- **Phân biệt Condition Keys cốt lõi**:
  - `aws:RequestedRegion`: Đại diện cho **AWS Region đích** mà lời gọi API đang tác động tới.
  - `aws:SourceIp`: Đại diện cho địa chỉ IP công khai của máy trạm người gọi API.
- **Giải pháp ĐÚNG**:
  - Thiết lập SCP hoặc IAM Policy với `Effect: Deny`, `Condition: StringNotEquals: {"aws:RequestedRegion": ["ap-southeast-1"]}`.
  - Lưu ý loại trừ các Global Services (IAM, CloudFront, Route 53, WAF) khỏi luật Deny này để không làm tê liệt hệ thống quản trị.

#### 🪤 Bẫy 3: Phân Quyền Gọi Lambda Xuyên Tài Khoản Từ Amazon SNS — (CM-PT1 Q61)
- **Tình huống đề thi**: *"Amazon SNS Topic nằm ở Tài khoản A. Hàm AWS Lambda xử lý sự kiện nằm ở Tài khoản B. Cần cấu hình phân quyền như thế nào để tin nhắn gửi tới SNS kích hoạt được hàm Lambda?"*
- **Nguyên lý bắt buộc 2 chiều (Dual-Sided Policy)**:
  1. **Chiều Đăng Ký (Account A - SNS Topic)**: Cấu hình **SNS Topic Access Policy** cho phép Principal của Account B thực hiện action `sns:Subscribe`.
  2. **Chiều Thực Thi (Account B - Lambda Function)**: Cấu hình **Lambda Resource-based Policy** cho phép Principal `sns.amazonaws.com` thực hiện action `lambda:InvokeFunction` với điều kiện `aws:SourceArn` trỏ về ARN của Topic ở Account A.
- **Bẫy thi**: Đề thi thường đưa ra đáp án chỉ cấu hình 1 bên (chỉ cấu hình SNS hoặc chỉ cấu hình Lambda) -> Cả hai đều không đủ điều kiện vận hành.

#### 🪤 Bẫy 4: Quản Trị Danh Tính Đa Tài Khoản Với IAM Identity Center & Permission Sets — (U-PT6 Q43, U-PT1 Q03)
- **Tình huống đề thi**: *"Doanh nghiệp quản lý hàng chục tài khoản AWS và đang sử dụng Microsoft Active Directory tại On-Premises. Cần cung cấp quyền truy cập tập trung theo vai trò (Role-based) cho các lập trình viên với ít công sức quản trị nhất."*
- **Các phương án bẫy**:
  - ❌ *Tạo IAM Role thủ công trong từng tài khoản và yêu cầu user dùng AWS CLI AssumeRole*: Tốn công sức quản trị theo cấp số nhân ($M \text{ users} \times N \text{ accounts}$).
  - ❌ *Triển khai AWS Directory Service for Microsoft AD (AWS Managed AD)*: Tốn chi phí hạ tầng bản quyền hàng tháng không cần thiết khi đã có Active Directory tại On-Premises.
- **Giải pháp ĐÚNG**:
  - Sử dụng **AWS Directory Service AD Connector** làm proxy chuyển tiếp xác thực về On-Premises Active Directory.
  - Tích hợp AD Connector với **AWS IAM Identity Center (tiền thân là AWS SSO)**.
  - Định nghĩa các **Permission Sets** tập trung và gán trực tiếp cho các Nhóm trong Active Directory (AD Groups).

#### 🪤 Bẫy 5: Đánh Giá IAM Policy: Bẫy `aws:SourceIp` Khi Gọi Qua Mạng Đám Mây — (U-PT2 Q25)
- **Bẫy thi tinh vi**: Một policy có điều kiện Deny nếu `aws:SourceIp` không nằm trong dải IP công ty `198.51.100.0/24`. Khi một hàm Lambda hoặc máy chủ EC2 gọi vào S3:
  - Nếu EC2 nằm trong VPC và gọi qua **Gateway VPC Endpoint**, IP nguồn của request là **Private IP** trong VPC, không phải Public IP -> **Request sẽ bị DENY nhầm lẫn**!
  - `aws:SourceIp` chỉ hoạt động chuẩn xác khi người dùng thực hiện API call từ máy trạm On-Premises trực tiếp qua Internet công cộng.

#### 🪤 Bẫy 6: Phạm Vi Của Explicit Deny: Deny `ds:Delete*` Vẫn Cho Phép `ec2:Delete*` — (CM-PT6 Q57)
- **Tình huống đề thi**: *"Một kỹ sư điện toán đám mây được thêm vào một IAM Group có gắn 2 IAM policies:*
  - *Policy 1: `Allow` với các action: `iam:Get*`, `iam:List*`, `kms:List*`, `ec2:*`, `ds:*`, `logs:Get*`, `logs:Describe*` trên tài nguyên `Resource: "*"`;*
  - *Policy 2: `Deny` với action `ds:Delete*` trên tài nguyên `Resource: "*"`;*
  - *Hỏi kỹ sư này có thể thực hiện hành động nào sau đây? (A) Deleting logs from CloudWatch; (B) Deleting directories; (C) Deleting IAM users; (D) Deleting Amazon EC2 instances."* (`CM-PT6 Q57`)
- **Các phương án bẫy**:
  - ❌ *Nghĩ rằng lệnh Deny chặn mọi thao tác xóa trên toàn hệ thống*: Sai vì lệnh Deny chỉ áp dụng cho action `ds:Delete*` (Directory Service).
  - ❌ *Nhầm tưởng `ds:` là "Data Storage" (ổ đĩa EC2)*: `ds` là tiền tố riêng của dịch vụ **AWS Directory Service**.
  - ❌ *Chọn xóa logs hoặc xóa IAM users*: Sai vì các action `logs:Delete*` và `iam:DeleteUser` không hề có trong danh sách Allow của Policy 1 (bị `Implicit Deny`).
- **Giải pháp ĐÚNG**: **(D) Deleting Amazon EC2 instances** (`CM-PT6 Q57`)!
  - Policy 1 cấp quyền `ec2:*` (bao gồm `ec2:TerminateInstances` và `ec2:DeleteVolume`).
  - Policy 2 chỉ Explicit Deny đối với `ds:Delete*` (chỉ chặn xóa thư mục Directory Service). Lệnh Deny này **hoàn toàn KHÔNG ảnh hưởng đến các thao tác xóa của EC2**!
  - Nguyên tắc cốt lõi: Explicit Deny chỉ phủ quyết những action khớp chính xác với tiền tố dịch vụ và chuỗi hành động được chỉ định.

#### 🪤 Bẫy 7: Phạm Vi Áp Dụng Của SCP Lên Các Member Accounts Cụ Thể — (CM-PT5 Q40)
- **Tình huống đề thi**: *"Tổ chức AWS Organizations gồm 4 tài khoản nằm chung trong Root OU (1 Production account và 3 Nonproduction accounts). Doanh nghiệp muốn áp dụng một Service Control Policy (SCP) giới hạn các dịch vụ đắt đỏ chỉ cho 3 tài khoản Nonproduction mà tuyệt đối không ảnh hưởng đến Production account."*
- **Các phương án bẫy**:
  - ❌ *Gắn SCP lên Root OU*: SCP trên Root OU sẽ tự động áp dụng kế thừa cho TẤT CẢ tài khoản bên dưới, làm hạn chế nhầm cả tài khoản Production!
- **Giải pháp ĐÚNG**:
  - Tạo một Organizational Unit (OU) riêng biệt (ví dụ: `Nonproduction-OU`), di chuyển 3 tài khoản Nonproduction vào OU đó và gắn SCP lên cấp độ OU này.
  - Hoặc gắn trực tiếp SCP lên từng tài khoản Nonproduction độc lập.

#### 🪤 Bẫy 8: Chia Sẻ Golden AMI Đã Mã Hóa KMS Xuyên Tài Khoản — (CM-PT4 Q48)
- **Tình huống đề thi**: *"Tài khoản Shared Services xây dựng Golden AMI được mã hóa bằng khóa AWS KMS tùy chỉnh. Doanh nghiệp muốn chia sẻ AMI này cho các tài khoản Development trong AWS Organizations để khởi chạy máy ảo EC2."*
- **Quy tắc bắt buộc 2 bước**:
  1. Chia sẻ quyền khởi chạy AMI (**AMI Launch Permissions**) cho OU ARN hoặc Account IDs của Dev.
  2. Cập nhật **KMS Key Policy** của khóa mã hóa tại tài khoản Shared Services để cấp quyền `kms:DescribeKey`, `kms:ReEncrypt*`, `kms:CreateGrant` cho tài khoản Dev.
  - Nếu chỉ chia sẻ AMI mà quên cấp quyền trên KMS Key Policy, máy ảo EC2 tại tài khoản Dev sẽ lập tức bị lỗi `Client.InternalError` khi boot vì không thể giải mã được ổ đĩa EBS root!

#### 🪤 Bẫy 9: Bắt Buộc Ủy Quyền Tạo IAM Role Đi Kèm Permissions Boundary — (U-PT1 Q09)
- **Tình huống đề thi**: *"Quản trị viên an ninh muốn ủy quyền cho các kỹ sư phát triển phần mềm (Developers) tự do tạo các IAM Roles phục vụ hàm AWS Lambda và máy chủ EC2 của họ, nhưng TUYỆT ĐỐI KHÔNG để các kỹ sư này tự tạo ra các IAM Role có quyền quản trị tối cao (`AdministratorAccess`) để leo thang đặc quyền (Privilege Escalation)."*
- **Các phương án bẫy**:
  - ❌ *Sử dụng Service Control Policy (SCP)*: SCP chỉ áp dụng từ cấp tài khoản AWS Organizations, không thể kiểm soát điều kiện khi một câu lệnh API `iam:CreateRole` được gọi bên trong tài khoản!
  - ❌ *Không cho phép developer tạo IAM Role*: Gây nghẽn quy trình CI/CD, mỗi lần tạo microservice mới đều phải gửi ticket yêu cầu admin duyệt thủ công.
- **Giải pháp ĐÚNG**: Sử dụng **IAM Permissions Boundary kết hợp IAM Condition**.
  - Định nghĩa trước một Permissions Boundary (ví dụ: `DeveloperBoundaryPolicy`) quy định mức trần quyền hạn tối đa mà một role có thể có (ví dụ: chỉ được truy cập S3, DynamoDB, CloudWatch trong phạm vi project).
  - Gán IAM Policy cho Developer cho phép gọi lệnh `iam:CreateRole` VÀ `iam:PutRolePolicy`, nhưng **BẮT BUỘC phải có Condition**:
    `"StringEquals": { "iam:PermissionsBoundary": "arn:aws:iam::<Account>:policy/DeveloperBoundaryPolicy" }`.
  - Nếu Developer tạo một role mới mà không đính kèm Boundary này, hoặc cố tình đính kèm một boundary khác $\rightarrow$ Yêu cầu API sẽ bị từ chối ngay lập tức!

#### 🪤 Bẫy 10: Phân Biệt Giữa AWS Managed Microsoft AD và AD Connector — (U-PT3 Q34, U-PT3 Q54, U-PT6 Q22)
- **Tình huống đề thi**: *"Doanh nghiệp chạy các ứng dụng Windows Server và cụm cơ sở dữ liệu Microsoft SQL Server AlwaysOn trên EC2 trong VPC. Hệ thống yêu cầu xác thực Kerberos nội bộ tốc độ cao trong mạng đám mây và cần thiết lập quan hệ tin cậy hai chiều (Two-Way Forest Trust) với Active Directory tại On-Premises."*
- **Các phương án bẫy**:
  - ❌ *Sử dụng AWS Directory Service AD Connector*: AD Connector chỉ là một proxy chuyển tiếp xác thực qua VPN/Direct Connect về On-Premises. AD Connector KHÔNG LƯU BẤT KỲ DỮ LIỆU NÀO và **KHÔNG HỖ TRỢ tạo Trust Relationships (Forest Trust)**! Nếu đứt kết nối mạng về On-Premises, toàn bộ ứng dụng trong VPC sẽ bị tê liệt xác thực.
  - ❌ *Sử dụng Simple AD*: Simple AD chạy trên nền tảng Samba 4, không hỗ trợ quan hệ tin cậy (Trust) với Microsoft AD thực sự.
- **Giải pháp ĐÚNG**: Triển khai **AWS Directory Service for Microsoft AD (AWS Managed Microsoft AD)**.
  - Đây là cụm Active Directory thực sự chạy trên máy chủ Windows Server do AWS quản lý trên 2 Availability Zones.
  - Hỗ trợ đầy đủ các tính năng doanh nghiệp: **Two-Way Forest Trust**, Group Policy (GPO), schema extension, xác thực Kerberos nội bộ tốc độ cao không phụ thuộc vào đường truyền mạng về On-Premises.

#### 🪤 Bẫy 11: Tích Hợp LDAP Không Hỗ Trợ SAML 2.0: Phải Dùng Custom Identity Broker — (TD-Set4 Q02)
- **Tình huống đề thi**: *"Hệ thống LDAP nội bộ của doanh nghiệp không hỗ trợ SAML 2.0. Đề bài đề xuất cấu hình AWS IAM Identity Center hoặc IAM Role trực tiếp với LDAP."*
- **Lý do sai**:
  - AWS IAM Identity Center và IAM SAML Identity Provider bắt buộc hệ thống Identity Provider (IdP) bên ngoài phải hỗ trợ chuẩn **SAML 2.0** hoặc **OIDC (OpenID Connect)**.
  - Với máy chủ LDAP cũ thuần túy (không có lớp SAML như ADFS hay Okta), AWS không thể kết nối trực tiếp.
- **Giải pháp ĐÚNG**: Phát triển một **Custom Identity Broker Application** tại On-Premises để làm trung gian xác thực LDAP và gọi **AWS STS (`AssumeRole` hoặc `GetFederationToken`)** lấy temporary credentials.

#### 🪤 Bẫy 12: Sao Chép S3 Xuyên Tài Khoản Bị Lỗi Mất Quyền Đọc (Object Ownership Trap) — (TD-Set3 Q65)
- **Tình huống đề thi**: *"Tài khoản A sao chép các file nhạy cảm sang S3 bucket của Tài khoản B. Sau khi copy xong, quản trị viên Tài khoản B không thể đọc hoặc xóa được các file này dù đã cấu hình Bucket Policy cấp full quyền cho chính mình!"*
- **Nguyên nhân**:
  - Theo cơ chế AWS S3 truyền thống, **tài khoản tải file lên chính là chủ sở hữu đối tượng (Object Owner)**, chứ không phải tài khoản sở hữu bucket! File do Tài khoản A upload thì Tài khoản A sở hữu.
- **Giải pháp ĐÚNG**:
  - Khi copy, bắt buộc truyền cờ: `--acl bucket-owner-full-control` để trao quyền sở hữu vĩnh viễn cho Tài khoản B (`TD-Set3 Q65`).
  - Hoặc kích hoạt tính năng **S3 Object Ownership = Bucket Owner Enforced** trên bucket đích để tự động vô hiệu hóa toàn bộ ACLs và gán quyền sở hữu cho bucket owner.

#### 🪤 Bẫy 13: SCP Không Thể Cấp Quyền & Các Trường Hợp Ngoại Lệ Bất Khả Xâm Phạm Của SCP — (TD-Set6 Q45, U-PT3 Q24)
- **Tình huống đề thi**: *"Kỹ sư tạo một Service Control Policy (SCP) với `Effect: Allow, Action: ec2:*` và gắn vào tài khoản con. Kỹ sư kết luận rằng tất cả các IAM Users trong tài khoản con đó mặc nhiên có quyền tạo máy ảo EC2."*
- **Nguyên nhân sai lầm**:
  - **SCP không bao giờ trực tiếp cấp quyền cho bất kỳ ai**. SCP chỉ hoạt động như một bộ lọc biên (Guardrail / Permission Filter).
  - Để một IAM User trong Member Account có thể thực hiện lệnh `ec2:RunInstances`, cần cả hai điều kiện:
    1. **SCP ở cấp Organizations PHẢI CHO PHÉP (hoặc không chặn)** hành động đó.
    2. **IAM Policy bên trong tài khoản con BẮT BUỘC PHẢI CÓ LỆNH ALLOW** cấp quyền cho User/Role đó.
- **Cạm Bẫy Kỳ Thi: Các Đối Tượng MIỄN NHIỄM Hoàn Toàn Với SCP (U-PT3 Q24)**:
  - 🛡️ **AWS Service-Linked Roles**: SCP **KHÔNG BAO GIỜ** có hiệu lực lên các Service-Linked Roles (vai trò liên kết dịch vụ do AWS tự động tạo cho Auto Scaling, RDS, DynamoDB,...). Điều này nhằm đảm bảo các tính năng nền tảng của AWS không bị phá vỡ khi quản trị viên áp dụng SCP quá chặt.
  - 🛡️ **Tài Khoản Quản Trị (Management Account)**: SCP **KHÔNG THỂ áp dụng** lên tài khoản Management Account của tổ chức (kể cả Root User lẫn mọi IAM User/Role trong tài khoản này).
  - 🛡️ **Các Tác Vụ Root Tài Khoản Con**: Một số tác vụ cấp Root như đổi gói hỗ trợ AWS Support Plan, đóng tài khoản (Account Closure) cũng nằm ngoài phạm vi chặn của SCP.

#### 🪤 Bẫy 14: Bắt Buộc Gắn Tag Tuân Thủ Bằng AWS Organizations Tag Policies và SCP Deny — (U-PT4 Q28)
- **Tình huống đề thi**: *"Doanh nghiệp quản lý hàng chục tài khoản AWS thông qua AWS Organizations. Doanh nghiệp muốn bắt buộc tất cả máy chủ Amazon EC2 được tạo mới phải được gắn thẻ (tags) phân loại dữ liệu (ví dụ: `DataClassification` với giá trị hợp lệ `confidential` hoặc `public`), đồng thời nghiêm cấm người dùng xóa thẻ này sau khi máy chủ đã khởi tạo."*
- **Các phương án bẫy**:
  - ❌ *Chỉ dùng IAM Policy cục bộ hoặc script kiểm tra*: Không thể chuẩn hóa giá trị thẻ trên toàn bộ các tài khoản con, người dùng có quyền admin con có thể sửa policy hoặc quên gắn tag.
  - ❌ *Dùng AWS Config để tự động terminate instance không có tag*: Tốn thời gian phát hiện trễ, instance đã boot lên và tiêu tốn chi phí, có thể gây gián đoạn ngoài ý muốn thay vì chặn ngay từ cửa ngõ API.
- **Giải pháp ĐÚNG**: Kết hợp **AWS Organizations Tag Policies** và **Service Control Policies (SCPs)**:
  1. Dùng **Tag Policies** trong AWS Organizations để chuẩn hóa quy tắc đặt tên key (case-sensitive) và danh sách giá trị hợp lệ (`confidential`, `public`).
  2. Gắn một **SCP** lên cấp OU hoặc Member Account với hiệu lực `Deny` hành động `ec2:RunInstances` nếu request không chứa tag bắt buộc (dùng condition `aws:RequestTag/...`), đồng thời `Deny` hành động `ec2:DeleteTags` đối với thẻ phân loại đó.

#### 🪤 Bẫy 15: Kiểm Toán Tài Nguyên Chia Sẻ Công Khai Hoặc Ra Ngoài Tổ Chức Bằng IAM Access Analyzer — (U-PT4 Q08)
- **Tình huống đề thi**: *"Bộ phận an ninh thông tin muốn liên tục giám sát và tự động cảnh báo nếu có bất kỳ tài nguyên nào (S3 buckets, IAM roles, KMS keys, SQS queues, Lambda functions) bị cấu hình chia sẻ quyền truy cập cho thực thể bên ngoài tổ chức (External entity) hoặc vô tình mở công khai ra Internet."*
- **Các phương án bẫy**:
  - ❌ *Dùng AWS CloudTrail phân tích thủ công*: CloudTrail chỉ ghi log nhật ký API call đã diễn ra, không tự động phân tích ma trận logic phân quyền resource policy để tìm lỗ hổng cấp quyền bên ngoài.
  - ❌ *Dùng Amazon GuardDuty*: GuardDuty chuyên phát hiện hành vi xâm nhập, đào tiền ảo, kết nối IP độc hại, không chuyên về kiểm toán tĩnh logic chính sách truy cập tài nguyên.
  - ❌ *Dùng AWS Inspector*: Inspector quét lỗ hổng phần mềm CVE và lỗ hổng mạng trên EC2/ECR/Lambda code, không quét resource-based policy của S3, KMS hay SQS.
- **Giải pháp ĐÚNG**: Kích hoạt **AWS IAM Access Analyzer**.
  - Access Analyzer sử dụng chứng minh toán học (Automated Reasoning) để phân tích các Resource-based Policies (S3, KMS, SQS, Secrets Manager, Lambda, IAM Role Trust Policies) trong toàn bộ Organization.
  - Tự động tạo finding cảnh báo ngay lập tức nếu một tài nguyên cho phép truy cập từ một AWS account nằm ngoài "Zone of Trust" (vùng tin cậy) hoặc cho phép truy cập công khai (`*`).

#### 🪤 Bẫy 16: Chia Sẻ Tài Nguyên An Toàn Xuyên Tài Khoản Bằng AWS RAM (Resource Access Manager) — (TD-Set1 Q03, CM-PT3 Q55, U-PT2 Q53, U-PT3 Q21, U-PT6 Q07)
- **Tình huống đề thi**: *"Doanh nghiệp có mô hình Multi-Account trong AWS Organizations. Bộ phận mạng (Network Team) sở hữu VPC trung tâm chứa các Subnets, Transit Gateway và Route 53 Resolver Rules. Làm thế nào để các tài khoản Development và Production có thể triển khai EC2/Lambda trực tiếp vào các Subnet này mà không cần cấp quyền quản trị mạng cho họ và không cần tạo VPC Peering phức tạp?"*
- **Các phương án bẫy**:
  - ❌ *Tạo VPC độc lập trong từng tài khoản rồi thiết lập full-mesh VPC Peering*: Chi phí quản trị tăng theo cấp số nhân ($N(N-1)/2$), khó kiểm soát IP CIDR trùng lặp.
  - ❌ *Cấp quyền IAM quản trị VPC cho tài khoản con*: Vi phạm nghiêm trọng nguyên tắc phân tách trách nhiệm (Separation of Duties).
- **Giải pháp ĐÚNG**: Sử dụng **AWS Resource Access Manager (AWS RAM)** (`TD-Set1 Q03`, `CM-PT3 Q55`, `U-PT2 Q53`, `U-PT3 Q21`, `U-PT6 Q07`):
  - Kích hoạt tính năng chia sẻ tài nguyên trong AWS Organizations.
  - Tạo một Resource Share trên AWS RAM từ tài khoản Network, chia sẻ các **VPC Subnets** cho Organizational Units (OUs) mong muốn (**Shared VPC Pattern**).
  - Các tài khoản con có thể nhìn thấy và khởi tạo EC2 instances, NLB, Lambda ENI ngay trong subnet được chia sẻ, nhưng hoàn toàn KHÔNG THỂ sửa đổi Route Table, Network ACLs, hay Internet Gateway của VPC đó.

#### 🪤 Bẫy 17: Xác Thực Cơ Sở Dữ Liệu Không Cần Mật Khẩu Bằng RDS IAM Database Authentication — (TD-Set1 Q18, TD-Set5 Q52, TD-Set6 Q41, CM-PT3 Q36)
- **Tình huống đề thi**: *"Ứng dụng chạy trên EC2 hoặc AWS Lambda cần kết nối tới cơ sở dữ liệu Amazon RDS PostgreSQL hoặc MySQL. Ban kiểm toán bảo mật yêu cầu: Tuyệt đối không lưu trữ hardcode database username/password trong mã nguồn hoặc file cấu hình, đồng thời mọi kết nối phải được mã hóa bằng TLS/SSL."*
- **Các phương án bẫy**:
  - ❌ *Lưu thông tin mật khẩu tĩnh trong AWS Systems Manager Parameter Store*: Vẫn tiềm ẩn rủi ro lộ mật khẩu khi truy vấn API và phải duy trì mã giải mã trong ứng dụng.
  - ❌ *Sử dụng AWS Secrets Manager*: Mặc dù Secrets Manager hỗ trợ xoay vòng mật khẩu tự động, nhưng về bản chất vẫn là xác thực bằng database password truyền thống, vẫn đòi hỏi ứng dụng phải lấy password về để mở kết nối.
- **Giải pháp ĐÚNG**: Kích hoạt **RDS IAM Database Authentication** (`TD-Set1 Q18`, `TD-Set5 Q52`, `TD-Set6 Q41`, `CM-PT3 Q36`):
  - Cấu hình user trong database sử dụng plugin xác thực AWS IAM: `GRANT rds_iam TO dbuser;`.
  - Gán IAM Role cho EC2 instance hoặc Lambda function với quyền `rds-db:connect` trên database resource ARN: `arn:aws:rds-db:<region>:<account>:dbuser/<dbi-resource-id>/<dbuser>`.
  - Khi ứng dụng kết nối, AWS SDK tự động tạo một **Authentication Token** tạm thời có chữ ký SigV4, **có hiệu lực duy nhất trong 15 phút**, loại bỏ hoàn toàn việc phải quản trị mật khẩu tĩnh!

#### 🪤 Bẫy 18: Chiều Thiết Lập Trust Relationship Trong AWS Managed Microsoft AD (One-Way Trust) vs AD Connector — (CM-PT2 Q65, TD-Set5 Q02, CM-PT3 Q58, CM-PT6 Q63, U-PT2 Q04)
- **Tình huống đề thi**: *"Doanh nghiệp muốn cho phép nhân viên tại On-Premises Active Directory truy cập các ứng dụng Windows Server chạy trên AWS Managed Microsoft AD trên đám mây. Tuy nhiên, chính sách bảo mật nội bộ nghiêm cấm chiều ngược lại: người dùng từ đám mây AWS tuyệt đối không được phép truy cập bất kỳ tài nguyên nào tại mạng On-Premises."*
- **Các phương án bẫy**:
  - ❌ *Thiết lập Two-Way Forest Trust*: Vi phạm bảo mật vì mở quyền cho tài khoản trên AWS truy cập ngược lại On-Premises.
  - ❌ *Sử dụng AWS Directory Service AD Connector*: AD Connector không thể thiết lập quan hệ tin cậy Forest Trust, chỉ đóng vai trò proxy chuyển tiếp xác thực thuần túy (`TD-Set5 Q02`, `U-PT2 Q04`).
- **Giải pháp ĐÚNG**: Thiết lập **One-Way Forest Trust (Chiều: AWS Managed Microsoft AD tin tưởng On-Premises AD)** (`CM-PT2 Q65`):
  - **Trusting Domain (Resource Domain)**: AWS Managed Microsoft AD (nơi chứa tài nguyên ứng dụng đám mây).
  - **Trusted Domain (Account Domain)**: On-Premises Active Directory (nơi lưu trữ định danh người dùng).
  - **Quy tắc nhớ vàng**: Hướng của Trust (Tin cậy) **NGƯỢC CHIỀU** với hướng của Access (Truy cập). Khi AWS trust On-Prem, người dùng On-Prem có thể truy cập tài nguyên AWS, nhưng người dùng AWS không thể truy cập On-Prem!

#### 🪤 Bẫy 19: Giới Hạn Loại Máy Chủ EC2 Bằng SCP (`ec2:InstanceType`) & Ngoại Lệ Bất Khả Xâm Phạm Của Service-Linked Roles — (CM-PT3 Q18, CM-PT4 Q32, CM-PT5 Q40, U-PT3 Q24)
- **Tình huống đề thi**: *"Doanh nghiệp muốn kiểm soát ngân sách, yêu cầu các tài khoản Development trong AWS Organizations chỉ được phép khởi chạy các dòng máy ảo EC2 giá rẻ (`t3.micro`, `t3.small`), cấm tuyệt đối việc tạo các máy chủ đắt tiền (`m5`, `c5`, `p4d`), nhưng phải đảm bảo không làm gãy các tác vụ bảo trì tự động của AWS."*
- **Các phương án bẫy**:
  - ❌ *Chỉ dùng IAM Policy cục bộ trong từng tài khoản con*: Các quản trị viên của tài khoản con có quyền sửa đổi hoặc gỡ bỏ policy này.
  - ❌ *Tạo SCP Deny không có ngoại lệ*: Có thể vô tình chặn các tác vụ hệ thống tự động của AWS.
- **Giải pháp ĐÚNG**: Sử dụng **Service Control Policy (SCP)** với Condition Key **`ec2:InstanceType`** (`CM-PT3 Q18`, `CM-PT4 Q32`, `CM-PT5 Q40`):
  ```json
  {
    "Sid": "RestrictEC2InstanceTypes",
    "Effect": "Deny",
    "Action": "ec2:RunInstances",
    "Resource": "arn:aws:ec2:*:*:instance/*",
    "Condition": {
      "StringNotEquals": {
        "ec2:InstanceType": ["t3.micro", "t3.small"]
      }
    }
  }
  ```
  - **Ghi nhớ bất biến kỳ thi**: SCP **KHÔNG BAO GIỜ áp dụng** lên các **AWS Service-Linked Roles** (`U-PT3 Q24`). Dù bạn có viết SCP Deny chặt chẽ đến đâu, các tiến trình tự động của AWS (như Auto Scaling Service-Linked Role) vẫn hoạt động an toàn mà không bị gián đoạn.

#### 🪤 Bẫy 20: Phân Biệt ARN Cấp Bucket vs ARN Cấp Object Trong IAM & S3 Bucket Policy — (TD-Set1 Q61, U-PT1 Q27, U-PT2 Q30)
- **Tình huống đề thi**: *"Lập trình viên viết một IAM Policy cấp quyền đọc S3 cho ứng dụng backend:*
  ```json
  {
    "Effect": "Allow",
    "Action": ["s3:ListBucket", "s3:GetObject"],
    "Resource": "arn:aws:s3:::production-analytics/*"
  }
  ```
  *Ứng dụng vẫn có thể đọc được file khi biết đường dẫn chính xác, nhưng khi gọi hàm liệt kê danh sách files (`aws s3 ls`) thì liên tục bị trả về lỗi `403 Access Denied`. Tại sao?"*
- **Nguyên nhân cốt lõi**:
  - **ARN Cấp Bucket (`arn:aws:s3:::production-analytics`)**: Áp dụng cho các thao tác ở cấp độ thùng chứa, bao gồm `s3:ListBucket`, `s3:GetBucketLocation`, `s3:GetBucketPolicy`.
  - **ARN Cấp Object (`arn:aws:s3:::production-analytics/*`)**: Áp dụng cho các thao tác lên từng đối tượng file riêng lẻ bên trong, bao gồm `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject`.
- **Giải pháp ĐÚNG**: Tách rõ ràng 2 tài nguyên trong phần Resource (`TD-Set1 Q61`, `U-PT1 Q27`, `U-PT2 Q30`):
  ```json
  {
    "Version": "2012-10-17",
    "Statement": [
  {
    "Effect": "Allow",
    "Action": "s3:ListBucket",
    "Resource": "arn:aws:s3:::production-analytics"
  },
  {
    "Effect": "Allow",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::production-analytics/*"
  }
    ]
  }
  ```

#### 🪤 Bẫy 21: Tăng Cường Bảo Mật Root Account Với Multi-MFA (Tối Đa 8 Thiết Bị) & Cấu Hình Alternate Contacts — (CM-PT4 Q28, U-PT6 Q38)
- **Tình huống đề thi**: *"Doanh nghiệp muốn thắt chặt bảo mật cho tài khoản Root của tài khoản AWS chính, phòng ngừa trường hợp thiết bị MFA duy nhất bị hỏng/mất làm mất quyền truy cập tài khoản, đồng thời cần đảm bảo các cảnh báo bảo mật và hóa đơn tài chính của AWS được gửi thẳng tới các bộ phận liên quan mà không cần đăng nhập vào tài khoản Root."*
- **Các phương án bẫy**:
  - ❌ *Tạo thêm IAM User có quyền AdministratorAccess để dự phòng khi Root mất MFA*: Vẫn không giải quyết được rủi ro tê liệt tài khoản Root khi thực hiện các tác vụ độc quyền của Root (như thay đổi gói hỗ trợ, đóng tài khoản).
  - ❌ *Chia sẻ thông tin đăng nhập tài khoản Root cho đội ngũ Tài chính và An ninh*: Vi phạm nghiêm trọng tiêu chuẩn bảo mật đám mây AWS.
- **Giải pháp ĐÚNG**:
  1. Kích hoạt tính năng **Root Multi-MFA**: AWS cho phép đăng ký **tối đa 8 thiết bị MFA** (FIDO2 Hardware Security Keys hoặc Virtual Authenticator Apps) cho tài khoản Root (`CM-PT4 Q28`). Giúp phân tán thiết bị dự phòng cho nhiều lãnh đạo cấp cao mà không sợ rủi ro single-point-of-failure.
  2. Thiết lập **Alternate Contacts** (Security, Billing, Operations Contacts) trong phần AWS Account Settings (`U-PT6 Q38`). AWS sẽ tự động gửi email thông báo bảo mật khẩn cấp (như thông báo rò rỉ khóa, vi phạm chính sách) trực tiếp đến đội SecOps và hóa đơn thanh toán đến đội Kế toán mà họ không cần bất kỳ thông tin đăng nhập Root nào!

#### 🪤 Bẫy 22: Kết Nối SSH Tạm Thời Không Cần Key Pair Bằng EC2 Instance Connect — (U-PT4 Q41)
- **Tình huống đề thi**: *"Doanh nghiệp quản trị hàng trăm máy chủ Linux EC2 trên đám mây. Đội ngũ an ninh yêu cầu loại bỏ hoàn toàn các file khóa riêng tư SSH tĩnh (`.pem` keys) lưu trên máy tính cá nhân của kỹ sư, đồng thời ghi nhận đầy đủ nhật ký ai đã kết nối SSH vào máy chủ nào và có thể thu hồi quyền SSH tức thì qua IAM."*
- **Các phương án bẫy**:
  - ❌ *Tạo một SSH Key Pair dùng chung và phân phối file `.pem` cho toàn bộ lập trình viên*: Cực kỳ rủi ro vì không thể biết ai đã SSH, khi 1 người nghỉ việc phải xoay vòng khóa trên hàng trăm server.
  - ❌ *Dùng mật khẩu tĩnh Linux (Password-based SSH)*: Dễ bị tấn công Brute-force qua cổng 22.
- **Giải pháp ĐÚNG**: Sử dụng **EC2 Instance Connect** (`U-PT4 Q41`):
  - Lập trình viên sử dụng AWS CLI hoặc EC2 Console để kết nối.
  - Lệnh gọi API `ec2-instance-connect:SendSSHPublicKey` sẽ đẩy một khóa SSH Public Key tạm thời lên dịch vụ Instance Metadata (IMDS) của máy chủ EC2.
  - Khóa tạm thời này **chỉ có hiệu lực duy nhất trong vòng 60 giây**, tự động hết hạn và biến mất sau khi phiên kết nối được thiết lập!
  - Mọi thao tác đều được kiểm soát bằng IAM Policy và ghi vết đầy đủ vào **AWS CloudTrail**.

---

### 📊 III. Ma Trận Quyết Định Phân Quyền & Danh Tính Nhanh (Exam Decision Matrix)

| Tình huống / Yêu cầu trong đề thi | Giải pháp chuẩn AWS | Giải pháp bị loại & Lý do | Nguồn thực chứng |
|:---|:---|:---|:---|
| **Chuẩn hóa tag và cấm tạo EC2 nếu thiếu tag** | **Organizations Tag Policies + SCP Deny `RunInstances` & `DeleteTags`** | AWS Config (chỉ phát hiện trễ sau khi đã tạo xong) | `U-PT4 Q28` |
| **Kiểm toán tự động tài nguyên chia sẻ ra ngoài Organization** | **AWS IAM Access Analyzer (Zone of Trust)** | CloudTrail (chỉ ghi log, không phân tích toán học logic policy) | `U-PT4 Q08` |
| **Chặn developer tự cấp quyền Admin cho role mới** | **IAM Permissions Boundary** | SCP không phân biệt được role do ai tạo | Chuẩn AWS |
| **Bắt buộc đính kèm Boundary khi gọi CreateRole** | **Condition `iam:PermissionsBoundary`** | Tự review code thủ công (dễ sót lỗi) | Chuẩn AWS |
| **Cần AD thực sự trong VPC, hỗ trợ Forest Trust** | **AWS Managed Microsoft AD** | AD Connector (chỉ là proxy gateway, không hỗ trợ trust) | `TD-Set8 Q08` |
| **Xác thực On-Prem AD vào AWS không lưu credentials** | **AWS Directory Service AD Connector** | Managed AD (chi phí đắt gấp 8 lần không cần thiết) | `TD-Set5 Q02`, `U-PT2 Q04` |
| **Người dùng On-Prem truy cập AWS nhưng cấm chiều ngược lại** | **One-Way Forest Trust (AWS trusts On-Premises AD)** | Two-Way Trust (mở quyền cho AWS truy cập On-Prem vi phạm bảo mật) | `CM-PT2 Q65` |
| **Chia sẻ Subnets/Transit Gateway xuyên tài khoản Org** | **AWS Resource Access Manager (AWS RAM - Shared VPC)** | Tạo VPC độc lập và full-mesh VPC Peering (chi phí và phức tạp cao) | `TD-Set1 Q03`, `CM-PT3 Q55`, `U-PT2 Q53` |
| **Kết nối RDS không cần lưu mật khẩu tĩnh** | **RDS IAM Database Authentication (Token 15 phút)** | Lưu mật khẩu tĩnh trong mã nguồn hoặc biến môi trường | `TD-Set1 Q18`, `TD-Set5 Q52`, `CM-PT3 Q36` |
| **Giới hạn dòng máy ảo EC2 giá rẻ cho tài khoản Dev** | **SCP Deny `ec2:RunInstances` + Condition `ec2:InstanceType`** | IAM Policy cục bộ (admin con có thể chỉnh sửa gỡ bỏ) | `CM-PT3 Q18`, `CM-PT4 Q32` |
| **Ngoại lệ bất khả xâm phạm của SCP** | **Service-Linked Roles & Management Account miễn nhiễm** | Cho rằng SCP chặn được cả Service-Linked Roles | `U-PT3 Q24` |
| **Phân biệt ARN S3 Bucket vs ARN S3 Object** | **`arn:aws:s3:::bucket` cho List, `.../*` cho Get/Put/Delete** | Gán chung `/*` cho ListBucket (bị lỗi 403 AccessDenied) | `TD-Set1 Q61`, `U-PT1 Q27` |
| **Phòng ngừa mất MFA Root Account & nhận thông báo an ninh** | **Root Multi-MFA (tối đa 8 thiết bị) + Alternate Contacts** | Chia sẻ thông tin Root hoặc tạo thêm IAM User admin dự phòng | `CM-PT4 Q28`, `U-PT6 Q38` |
| **SSH tạm thời không cần quản lý private key tĩnh** | **EC2 Instance Connect (Public Key tạm thời 60 giây)** | Dùng chung 1 file private key `.pem` tĩnh trên máy tính cá nhân | `U-PT4 Q41` |
| **Hệ thống LDAP cũ không hỗ trợ SAML 2.0** | **Custom Identity Broker + AWS STS** | IAM Identity Center (bắt buộc chuẩn SAML 2.0) | `TD-Set4 Q02` |
| **Quản trị truy cập đa tài khoản tập trung cho nhân viên** | **IAM Identity Center + Permission Sets** | Tạo IAM User thủ công tại từng tài khoản con | `TD-Set2 Q12`, `TD-Set8 Q08` |
| **Tự động hóa Landing Zone & Guardrails cho multi-account** | **AWS Control Tower (Account Factory)** | Dựng tài khoản thủ công (khó kiểm soát baseline) | `TD-Set2 Q16`, `TD-Set4 Q29` |
| **Chỉ cho phép tài khoản trong Org truy cập S3** | **S3 Policy + `aws:PrincipalOrgID`** | Liệt kê từng Account ID không thể scale | `TD-Set1 Q14`, `CM-PT2 Q41` |
| **Giới hạn Region được phép tạo tài nguyên** | **SCP / Policy + `aws:RequestedRegion`** | `aws:SourceIp` chỉ kiểm tra IP người gọi | `U-PT2 Q23` |
| **Ngăn chặn Member Account vô hiệu hóa AWS Config/GuardDuty** | **Service Control Policy (SCP) Deny** | IAM Policy trong Member Account (Admin con có thể gỡ) | `TD-Set3 Q18`, `TD-Set6 Q45` |
| **Ủy quyền tạm thời deploy từ Dev sang Prod** | **`sts:AssumeRole` (Cross-Account Role)** | Cung cấp Access Key dài hạn của Production | `TD-Set2 Q17` |
| **Sao chép S3 xuyên tài khoản trao quyền sở hữu** | **Bucket Policy + `--acl bucket-owner-full-control`** | Copy không cờ ACL (tài khoản đích không đọc được file) | `TD-Set3 Q65` |
| **Đánh giá liên tục tuân thủ IAM Password Policy** | **AWS Config Managed Rule (`iam-password-policy`)** | Quét log CloudTrail thủ công | `TD-Set4 Q45` |
| **Phân quyền Pod EKS đọc S3/DynamoDB độc lập** | **IAM Roles for Service Accounts (IRSA)** | Gán quyền vào Node Instance Profile vi phạm Least Privilege | `TD-Set1 Q13` |
| **Phạm vi của Explicit Deny: Deny `ds:Delete*`** | **Vẫn được phép xóa EC2 (`ec2:TerminateInstances`)** | Nhầm lẫn `ds:` là "Data Storage" hoặc tưởng Deny áp dụng toàn cục | `CM-PT6 Q57` |
| **Áp dụng SCP chỉ cho các tài khoản Nonproduction** | **Tạo OU riêng cho Nonproduction và gắn SCP** | Gắn vào Root OU (làm ảnh hưởng cả Production) | `CM-PT5 Q40` |
| **Chia sẻ AMI mã hóa KMS cho tài khoản con khởi chạy** | **Share AMI Launch Permissions + KMS Key Policy** | Chỉ share AMI (EC2 boot lỗi vì không decrypt được disk) | `CM-PT4 Q48` |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### 1. Luồng Xác Thực Tạm Thời EC2 Instance Profile qua IMDSv2

```mermaid
sequenceDiagram
    autonumber
    actor App as Ứng dụng Backend (SDK)
    participant IMDS as Instance Metadata Service v2 (169.254.169.254)
    participant STS as AWS Security Token Service (STS)
    participant Dynamo as Amazon DynamoDB

    Note over App,IMDS: Bảo vệ chống SSRF bằng Token-based IMDSv2
    App->>IMDS: HTTP PUT /latest/api/token (X-aws-ec2-metadata-token-ttl-seconds: 21600)
    IMDS-->>App: Trả về Session Token bí mật
    App->>IMDS: HTTP GET /latest/meta-data/iam/security-credentials/AppRole (kèm Token)
    IMDS->>STS: sts:AssumeRole cho Instance Profile
    STS-->>IMDS: Cặp AccessKey, SecretKey & SessionToken (Hạn 6 giờ)
    IMDS-->>App: Cung cấp Credentials tạm thời
    App->>Dynamo: Gọi PutItem ký bằng SigV4 từ STS Token
    Dynamo-->>App: Ghi dữ liệu thành công (200 OK)
```

### 2. Luồng CI/CD An Toàn: GitHub Actions AssumeRole qua OIDC

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Kỹ sư DevOps (Git Push)
    participant GHA as GitHub Actions Runner
    participant OIDC as GitHub OIDC Token Provider
    participant STS as AWS STS (AssumeRoleWithWebIdentity)
    participant IAM as AWS IAM Role (DeployRole)
    participant ECR as Amazon ECR

    Dev->>GHA: Push mã nguồn lên nhánh 'main'
    GHA->>OIDC: Yêu cầu OIDC JWT Token (chứa claim: repo, ref, aud)
    OIDC-->>GHA: Trả về Signed JWT
    GHA->>STS: sts:AssumeRoleWithWebIdentity (JWT, RoleArn)
    STS->>IAM: Kiểm tra Trust Policy (Validate Sub: repo:org/repo:ref:refs/heads/main)
    IAM-->>STS: Hợp lệ
    STS-->>GHA: Cấp AccessKey, SecretKey, SessionToken (Hạn 1 giờ)
    GHA->>ECR: Push Docker Image an toàn mà KHÔNG cần lưu Secret Key trên GitHub!
```

---

## 4. Bảng Tích Hợp với Các Dịch Vụ AWS Khác (Integration Table)

| Related AWS Service | Purpose (Mục đích tích hợp) | Integration Method (Phương thức tích hợp) | Practical Example (Ví dụ thực tiễn) |
| :--- | :--- | :--- | :--- |
| **Amazon EC2** | Cấp quyền cho ứng dụng chạy trên máy ảo gọi AWS API | IAM Instance Profile gắn với IMDSv2 | Máy ảo tự động tải config từ S3 và gửi metrics về CloudWatch mà không lưu khóa tĩnh. |
| **AWS Lambda** | Cấp quyền thực thi và quyền truy cập tài nguyên serverless | Lambda Execution Role | Lambda chỉ được phép đọc SQS Queue và ghi kết quả vào Amazon Aurora PostgreSQL. |
| **Amazon ECS / EKS** | Phân quyền mức tác vụ độc lập cho từng microservice | ECS Task Role / EKS Pod Identity | Container thanh toán có quyền gọi Stripe API và RDS, container giao diện chỉ có quyền đọc S3. |
| **AWS CloudTrail** | Kiểm toán và truy vết toàn bộ hoạt động API calls | CloudTrail Management Events & Lake | Ghi nhận chi tiết ai đã gọi `iam:CreateAccessKey` hoặc ai đã `AssumeRole` lúc nửa đêm. |
| **AWS KMS** | Kiểm soát quyền mã hóa/giải mã khóa CMK | KMS Key Policy kết hợp IAM Policy | Chỉ cho phép IAM Role của dịch vụ Order Service thực hiện hành động `kms:Decrypt`. |
| **AWS Secrets Manager** | Bảo mật thông tin xác thực cơ sở dữ liệu | IAM Identity Policy & Resource Policy | Cấp quyền cho Lambda tự động xoay vòng mật khẩu RDS Master Credential định kỳ. |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

### So sánh các giải pháp quản lý định danh và truy cập trong AWS

| Tiêu chí | IAM Users & Groups | IAM Roles (STS / Instance Profiles) | AWS IAM Identity Center (SSO) | Amazon Cognito | AWS Directory Service |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Bản chất định danh** | Định danh tĩnh dài hạn trong 1 tài khoản AWS cụ thể. | Định danh tạm thời, cấp quyền thông qua AssumeRole. | Cổng Single Sign-On tập trung cho nhân sự doanh nghiệp. | Quản lý định danh cho **khách hàng/người dùng cuối** của ứng dụng. | Dịch vụ Microsoft Active Directory được quản lý trên AWS. |
| **Tuổi thọ Credentials** | Dài hạn (Vô hạn cho đến khi xoay vòng hoặc xóa thủ công). | Ngắn hạn (Từ 15 phút đến tối đa 12 giờ). | Ngắn hạn (Dựa trên phiên SSO, tự động làm mới qua CLI v2). | Ngắn hạn (JWT Tokens: ID Token, Access Token, Refresh Token). | Tùy biến theo chính sách Kerberos / NTLM của Active Directory. |
| **Đối tượng sử dụng** | Các ứng dụng legacy bên ngoài không hỗ trợ AWS STS. | Workloads trên AWS (EC2, ECS, Lambda), CI/CD (GitHub Actions). | Kỹ sư, Lập trình viên, Quản trị viên, Kiểm toán viên nội bộ. | Người dùng ứng dụng di động/web (Mobile & Web App End-users). | Máy ảo Windows Server gia nhập Domain, WorkSpaces, FSx for Windows. |
| **Khả năng mở rộng đa tài khoản** | Kém: Phải tạo user riêng rẽ tại từng tài khoản AWS. | Rất tốt: Hỗ trợ Cross-Account AssumeRole linh hoạt. | Tuyệt vời: Cung cấp quyền truy cập vào hàng trăm tài khoản từ 1 Portal. | Không áp dụng: Dành cho User ứng dụng, không quản trị AWS. | Tốt: Kết nối nhiều VPC và tài khoản thông qua RAM hoặc AD Connector. |
| **Rủi ro rò rỉ bảo mật** | **Cực cao** nếu Access Key bị commit lên GitHub công khai. | **Rất thấp**: Khóa lưu trên RAM, tự hết hạn, không ghi ổ đĩa. | **Cực thấp**: Quản lý tập trung, thu hồi quyền tức thì khi nghỉ việc. | **Thấp**: Chuẩn OIDC/OAuth 2.0 an toàn. | **Thấp**: Bảo vệ bởi giao thức xác thực Active Directory chuẩn doanh nghiệp. |
| **Mô hình tính phí** | **Miễn phí \$0.00** | **Miễn phí \$0.00** | **Miễn phí \$0.00** | Miễn phí 50,000 MAUs đầu; sau đó tính phí theo bậc người dùng hoạt động. | Tính phí theo giờ máy chủ AD (\$0.05/h - \$0.40/h tùy phiên bản). |

---

## 6. Mô Hình Tính Phí & Chiến Lược Tối Ưu Chi Phí (FinOps & Cost Optimization)

### 6.1. Bảng Cấu Trúc Định Giá Chi Tiết

| Thành phần Dịch Vụ | Đơn giá AWS niêm yết | Cơ chế đo lường | Ghi chú tối ưu hóa chi phí FinOps |
| :--- | :--- | :--- | :--- |
| **AWS IAM Core** (Users, Roles, Policies, STS) | **\$0.00** | Miễn phí không giới hạn số lượng | Tận dụng tối đa để thay thế các phần mềm PAM/IAM thương mại đắt tiền cho hạ tầng AWS. |
| **AWS IAM Identity Center** | **\$0.00** | Miễn phí đăng nhập đa tài khoản | Tiết kiệm hàng ngàn USD chi phí bản quyền giải pháp SSO bên thứ 3 khi truy cập AWS. |
| **AWS Organizations & SCPs** | **\$0.00** | Miễn phí tạo OUs và áp dụng SCPs | Sử dụng Consolidated Billing để kích hoạt Volume Tier Discount tự động. |
| **AWS IAM Access Analyzer** (External Access) | **\$0.00** | Quét tài nguyên chia sẻ ngoài tài khoản | Miễn phí hoàn toàn cho kiểm tra bảo mật cấu hình S3, KMS, IAM Roles. |
| **IAM Access Analyzer** (Unused Access) | **\$0.20 / IAM identity / tháng** | Đo lường theo số lượng IAM Role & IAM User được quét | Chỉ bật trên các tài khoản Production trọng yếu hoặc kích hoạt định kỳ 1 tháng trước kỳ kiểm toán. |
| **AWS Directory Service** (AD Connector) | **\$0.05 / giờ** (~\$36.50/tháng) | 2 proxy instances chạy liên tục | Rẻ hơn 87% so với việc khởi tạo cụm AWS Managed Microsoft AD độc lập. |
| **AWS Directory Service** (Managed Enterprise AD) | **\$0.40 / giờ** (~\$292/tháng) | Cụm 2 Domain Controllers chuyên dụng | Chỉ sử dụng khi không có sẵn Active Directory on-premises và cần tính năng Domain Trust phức tạp. |

---

### 6.2. 5 Kịch Bản Tối Ưu Hóa Chi Phí Thực Tế (FinOps Scenarios)

#### Kịch bản 1: Kích hoạt Consolidated Billing trong AWS Organizations để hưởng Volume Tier Discounts
- **Bối cảnh**: Doanh nghiệp mở rộng quy mô, vận hành 20 tài khoản AWS độc lập với 20 thẻ tín dụng riêng lẻ. Mỗi tài khoản lưu trữ trung bình 40 TB trên Amazon S3 Standard.
- **Tính toán chi phí riêng rẽ**:
  - Đơn giá bậc 1 S3 Standard (0 - 50 TB): \$0.023/GB. Do không tài khoản nào vượt 50 TB, toàn bộ 800 TB của công ty đều bị tính ở đơn giá cao nhất:
  $$ \text{Cost}_{\text{Separate}} = 20 \times (40{,}000 \times 0.023) = 20 \times \$920 = \$18{,}400/\text{tháng} $$
- **Giải pháp tối ưu**:
  - Gộp 20 tài khoản vào AWS Organizations qua **Consolidated Billing** dưới 1 Payer Account:
  - 50 TB đầu: $ 50{,}000 \times 0.023 = \$1{,}150 $
  - 450 TB tiếp theo: $ 450{,}000 \times 0.022 = \$9{,}900 $
  - 300 TB còn lại: $ 300{,}000 \times 0.021 = \$6{,}300 $
  $$ \text{Cost}_{\text{Consolidated}} = 1{,}150 + 9{,}900 + 6{,}300 = \$17{,}350/\text{tháng} $$
- **Hiệu quả kinh tế**:
  $$ \text{Tiết kiệm} = \$18{,}400 - \$17{,}350 = \$1{,}050/\text{tháng} \quad (\$12{,}600/\text{năm}) \implies \text{Tiết kiệm } 5.7\% \text{ chi phí lưu trữ} $$

#### Kịch bản 2: Chia sẻ tự động hạn mức Savings Plans & Reserved Instances qua Organizations
- **Bối cảnh**: Tài khoản `Dev-Account` cam kết mua Compute Savings Plans trị giá \$20/giờ trong 3 năm. Sau khi chuyển đổi hệ thống sang kiến trúc Serverless, mức tiêu thụ compute của `Dev-Account` giảm xuống còn \$4/giờ, lãng phí \$16/giờ cam kết. Trong khi đó, tài khoản `Prod-Account` đang chi trả \$35/giờ cho các máy chủ EC2 On-Demand.
- **Tính toán chi phí**:
  - Khi chưa liên kết Organizations: `Dev-Account` trả thừa $ 16 \times 730 = \$11{,}680/\text{tháng} $; `Prod-Account` trả $ 35 \times 730 = \$25{,}550/\text{tháng} $.
- **Giải pháp tối ưu**:
  - Đưa cả 2 tài khoản vào cùng AWS Organization và bật tính năng **Discount Sharing**.
  - Phần cam kết \$16/giờ dư thừa của `Dev-Account` tự động được bù trừ vào các máy chủ EC2 On-Demand của `Prod-Account` (hạ giá từ On-Demand xuống mức chiết khấu Savings Plans ~40%).
- **Hiệu quả kinh tế**:
  $$ \text{Tiết kiệm tức thì} = 16 \times 730 = \$11{,}680/\text{tháng} \quad (\$140{,}160/\text{năm}) $$

#### Kịch bản 3: Thay thế Managed Microsoft AD Enterprise bằng AD Connector
- **Bối cảnh**: Doanh nghiệp cần xác thực cho 150 người dùng Windows EC2 và WorkSpaces. Công ty đã có sẵn cụm Active Directory on-premises đặt tại văn phòng. Kỹ sư dự định triển khai AWS Managed Microsoft AD Enterprise Edition trên đám mây.
- **Tính toán chi phí**:
  $$ \text{Cost}_{\text{Managed AD}} = \$0.40 \times 730 = \$292/\text{tháng} \quad (\$3{,}504/\text{năm}) $$
- **Giải pháp tối ưu**:
  - Triển khai **AWS Directory Service AD Connector** kết nối trực tiếp về Domain Controller on-premises qua VPN IPsec hiện có:
  $$ \text{Cost}_{\text{AD Connector}} = \$0.05 \times 730 = \$36.50/\text{tháng} \quad (\$438/\text{năm}) $$
- **Hiệu quả kinh tế**:
  $$ \text{Tiết kiệm} = \$292 - \$36.50 = \$255.50/\text{tháng} \quad (\$3{,}066/\text{năm}) \implies \text{Giảm } 87.5\% \text{ chi phí} $$

#### Kịch bản 4: Triệt tiêu rủi ro tài chính do lộ lọt Access Keys bằng IAM Identity Center & STS
- **Bối cảnh**: Doanh nghiệp cấp phát 120 cặp Access Keys tĩnh cho các lập trình viên lưu trên máy cá nhân. Nếu chỉ 1 Access Key bị lộ lên kho mã nguồn công khai, bot tự động có thể chiếm quyền và khởi tạo 50 máy ảo GPU `g5.12xlarge` (\$5.672/giờ) để đào tiền mã hóa.
- **Thiệt hại ước tính chỉ sau 48 giờ**:
  $$ \text{Thiệt hại} = 50 \times \$5.672 \times 48 = \$13{,}612.80 $$
- **Giải pháp tối ưu**:
  - Thu hồi toàn bộ Access Keys tĩnh của người dùng cá nhân.
  - Chuyển sang **IAM Identity Center** với chi phí **\$0.00**. Lập trình viên sử dụng `aws configure sso` để nhận credentials tạm thời có thời hạn tối đa 4 giờ.
- **Hiệu quả kinh tế**:
  $$ \text{Chi phí phần mềm} = \$0.00; \quad \text{Rủi ro tài chính bị triệt tiêu } 100\% $$

#### Kịch bản 5: Tối ưu hóa chi phí phân tích quyền thừa với IAM Access Analyzer
- **Bối cảnh**: Đơn vị có 1,500 IAM Roles tạm thời từ hệ thống CI/CD và 100 IAM Users. Nếu bật tính năng phân tích quyền thừa (Unused Access Analyzer) liên tục 24/7 trên toàn bộ 1,600 identities:
  $$ \text{Cost}_{\text{Continuous}} = 1{,}600 \times \$0.20 = \$320/\text{tháng} \quad (\$3{,}840/\text{năm}) $$
- **Giải pháp tối ưu**:
  - Cấu hình Analyzer có chọn lọc: Chỉ theo dõi 100 IAM Users và 50 IAM Roles quan trọng của môi trường Production.
  - Sử dụng tính năng **IAM Access Advisor** (truy cập miễn phí qua Console và API) để tự động hóa rà soát Least Privilege qua script định kỳ không tốn phí.
  $$ \text{Cost}_{\text{Optimized}} = 150 \times \$0.20 = \$30/\text{tháng} $$
- **Hiệu quả kinh tế**:
  $$ \text{Tiết kiệm} = \$320 - \$30 = \$290/\text{tháng} \quad (\$3{,}480/\text{năm}) \implies \text{Giảm } 90.6\% \text{ chi phí kiểm toán} $$

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Tình huống sự cố (Problem) | Nguyên nhân cốt lõi (Root Cause) | Các bước điều tra & Chỉ số giám sát (Metrics & Logs) | Giải pháp khắc phục (Remediation) | Biện pháp phòng ngừa (Prevention) |
| :--- | :--- | :--- | :--- | :--- |
| **Ứng dụng trên EC2 báo lỗi `AccessDenied` khi gọi S3 API** | 1. EC2 chưa được gán Instance Profile.<br>2. Policy của Role thiếu action `s3:GetObject`.<br>3. S3 Bucket Policy có Explicit Deny. | - Chạy `curl http://169.254.169.254/latest/meta-data/iam/info`.<br>- Kiểm tra event `errorCode: AccessDenied` trong **AWS CloudTrail Event History**. | 1. Gán Instance Profile vào EC2 qua AWS CLI/Console.<br>2. Bổ sung quyền vào Role hoặc gỡ Explicit Deny trong Bucket Policy. | Chuẩn hóa quy trình tạo máy ảo qua Terraform IaC, không cấu hình thủ công. |
| **Lỗi `ExpiredToken` đột ngột xuất hiện trên ứng dụng đang chạy** | Token tạm thời của STS hết hạn nhưng ứng dụng giữ cache token cũ trong bộ nhớ RAM mà không refresh. | - Kiểm tra application logs: `The security token included in the request is expired`.<br>- Theo dõi CloudTrail `AssumeRole` duration. | Nâng cấp AWS SDK lên phiên bản mới nhất; khởi tạo AWS Client ở cấp độ phù hợp để SDK tự động làm mới credentials ngầm. | Không bao giờ tự trích xuất access key/secret key từ metadata để lưu vào biến tĩnh toàn cục. |
| **Không thể xóa IAM Role dù đã detach toàn bộ policies** | Role vẫn còn đang được liên kết với một Instance Profile hoặc được dùng làm Service-Linked Role bởi dịch vụ đang hoạt động. | - Chạy lệnh `aws iam list-instance-profiles-for-role --role-name <RoleName>`.<br>- Kiểm tra thông báo lỗi `Cannot delete entity, must detach from instance profile first`. | Chạy `aws iam remove-role-from-instance-profile` sau đó xóa instance profile rồi mới tiến hành xóa Role. | Tự động hóa dọn dẹp hạ tầng thông qua Terraform `terraform destroy`. |
| **Admin tài khoản con không thể tạo tài nguyên tại Region Singapore** | Bị chặn bởi Service Control Policy (SCP) ở cấp độ Root hoặc OU trong AWS Organizations. | - Tra cứu CloudTrail log tìm sự kiện `Client.UnauthorizedOperation` với lỗi `explicit deny in a service control policy`. | Kiểm tra cây thư mục AWS Organizations và cập nhật lại SCP để bổ sung Region `ap-southeast-1` vào danh sách cho phép. | Triển khai SCP kiểm thử trên một Test OU trước khi áp dụng toàn bộ tổ chức. |
| **Lỗi `InvalidClientTokenId` hoặc `SignatureDoesNotMatch` trên CLI** | Cặp Access Key bị thu hồi/vô hiệu hóa, hoặc đồng hồ hệ thống của máy tính bị lệch quá 15 phút so với chuẩn UTC. | - Kiểm tra trạng thái khóa qua `aws iam list-access-keys`.<br>- Kiểm tra chênh lệch thời gian máy chủ: `w32tm /query /status` hoặc `chronyc tracking`. | 1. Kích hoạt lại Access Key hoặc cấp mới.<br>2. Đồng bộ hóa đồng hồ hệ thống với máy chủ NTP chuẩn (`time.aws.com`). | Bật đồng bộ thời gian NTP tự động trên toàn bộ hệ thống máy trạm và máy chủ. |

---

## 8. Condition operators và lỗi thu hồi quyền từ SCS

**Nguồn:** Security Specialty · Section 06 · Lectures 124–149, 164–166. Phần liên kết danh tính và khôi phục S3: [Identity nâng cao](Security/Identity_Federation_Access_Control_Advanced.md).

### 8.1 Đọc condition theo kiểu dữ liệu của context key

| Operator/key | Cách hiểu | Sai lầm thường gặp |
|---|---|---|
| `StringLike` | Wildcard `*`/`?` trên chuỗi | Dùng để kiểm tra CIDR thay cho `IpAddress` |
| `ForAnyValue:StringEquals` | Có ít nhất một giá trị request khớp tập policy | Dùng set operator cho key chỉ có một giá trị |
| `ForAllValues:StringEquals` | Tất cả giá trị request nằm trong tập cho phép | Request không có key cũng có thể khớp; thêm `Null: false` trên **cùng key** nếu bắt buộc hiện diện |
| `Null` | `true`: key thiếu/null; `false`: hiện diện | Nhầm với kiểm tra literal chuỗi `"null"` |
| `aws:PrincipalOrgID` | Tổ chức của principal | Không tự kiểm tra vị trí tài nguyên; service principal có thể cần ngoại lệ |
| `aws:SourceIp` | IP request trực tiếp tới dịch vụ | Request qua VPC endpoint/service-to-service có context khác; xét `SourceVpce`, `VpcSourceIp`, `ViaAWSService` theo luồng |
| `aws:RequestedRegion` | Region endpoint được gọi | Không bảo đảm mọi tác động/replica đều ở Region đó; cần ngoại lệ cho dịch vụ global |
| `aws:ResourceTag/<key>` | Thuộc tính resource khi action hỗ trợ key này | Không ép tagging lúc tạo; cần `RequestTag`, `TagKeys` và quyền sửa tag phù hợp |

Ví dụ fragment Condition chỉ chấp nhận request có tag keys trong allowlist và có key đó:

```json
{
  "ForAllValues:StringEquals": {"aws:TagKeys": ["Project", "Owner"]},
  "Null": {"aws:TagKeys": "false"}
}
```

Fragment trên **không bắt buộc cả Project và Owner đều có mặt**; muốn ép từng tag phải kiểm tra từng `aws:RequestTag/...`. Tag key trong `aws:TagKeys` phân biệt hoa/thường; Deny bảo vệ tag khỏi sửa cần xét biến thể casing, ví dụ `ForAnyValue:StringEqualsIgnoreCase`. [Set operators](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-single-vs-multi-valued-context-keys.html)

### 8.2 Principal nào được resource policy cấp quyền?

Trong cùng account, grant trực tiếp cho IAM user ARN có ngoại lệ với implicit deny của identity policy/boundary; grant cho IAM role ARN vẫn chịu boundary/session policy. Grant trực tiếp cho **role session ARN** có quy tắc khác grant cho role. Không rút gọn thành “boundary chặn mọi resource policy”. Explicit Deny áp dụng vẫn chặn; cross-account phải xét cả phía caller lẫn resource, SCP/RCP khi áp dụng. [Chi tiết policy evaluation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)

`sts:ExternalId` chống confused deputy khi bên thứ ba assume role cho nhiều khách; bên thứ ba cấp external ID riêng cho từng khách, đồng thời trust policy vẫn giới hạn principal của họ. External ID không phải mật khẩu hay giải pháp MFA. Với AWS service principal, dùng `aws:SourceArn`/`aws:SourceAccount` khi dịch vụ hỗ trợ thay vì sao chép external ID vào mọi trust policy.

Thu hồi role session dùng explicit Deny cho `aws:TokenIssueTime` trước mốc UTC, đồng thời khóa đường phát hành session mới. **Sửa/xóa trust policy không tự vô hiệu STS session đã cấp**. IMDSv2 dùng token lấy bằng PUT để đọc metadata; bắt buộc token giảm một số kiểu SSRF, nhưng mã đã chạy trên instance vẫn có thể dùng role nếu được phép. Chặn quyền quá rộng ở execution role và kiểm soát container hop limit theo kiến trúc, không dựa riêng IMDSv2.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Quản Trị Định Danh AWS (Golden Rules)
1. **Khóa chặt tài khoản Root**: Luôn bảo vệ bằng Hardware MFA (FIDO2) với tối đa 8 thiết bị dự phòng và không tạo Access Key cho Root (`CM-PT4 Q28`).
2. **Loại bỏ khóa tĩnh (No Long-Term Credentials)**: Chuyển 100% nhân sự sang **IAM Identity Center** và toàn bộ máy chủ/container sang **IAM Roles**.
3. **Nguyên tắc Đặc quyền Tối thiểu (Principle of Least Privilege)**: Luôn cấp quyền tối thiểu cần thiết; kiểm tra định kỳ và thu hồi quyền thừa qua **IAM Access Advisor** và **IAM Access Analyzer**.
4. **Quy tắc Explicit Deny**: Bất kỳ một câu lệnh Deny nào đều ghi đè và hủy bỏ toàn bộ các câu lệnh Allow trong phạm vi action của nó (`CM-PT6 Q57`).
5. **Rào chắn đa tài khoản (Guardrails First)**: Sử dụng **Service Control Policies (SCPs)** trong AWS Organizations để thiết lập ranh giới an toàn tối đa cho mọi tài khoản con (loại trừ Service-Linked Roles `U-PT3 Q24`).
6. **Bảo vệ chống SSRF**: Bắt buộc cấu hình **IMDSv2** (`HttpTokens=required`, HopLimit=1) cho toàn bộ máy ảo EC2.
7. **Phòng chống Confused Deputy**: Luôn yêu cầu `sts:ExternalId` khi cấp quyền cho bên thứ 3 AssumeRole vào hệ thống của bạn.

---

### Danh Mục Kiểm Tra Năng Lực (Learning Checklist)
- [ ] Tôi hiểu rõ sự khác biệt giữa IAM User, Group, Role, và nguyên lý hoạt động của AWS STS.
- [ ] Tôi có thể viết một IAM Policy JSON chuẩn mực với đầy đủ 5 thành tố (Version, Statement, Effect, Action, Resource, Condition).
- [ ] Tôi giải thích được logic đánh giá phân quyền (Default Deny, Explicit Deny, SCP, Boundary, Resource/Identity Policies).
- [ ] Tôi hiểu phạm vi của Explicit Deny: `ds:Delete*` chỉ chặn Directory Service, không chặn `ec2:Delete*` hay `ec2:TerminateInstances` (`CM-PT6 Q57`).
- [ ] Tôi phân biệt được ARN Cấp Bucket (`arn:aws:s3:::bucket` cho `s3:ListBucket`) và ARN Cấp Object (`arn:aws:s3:::bucket/*` cho `s3:GetObject`) (`TD-Set1 Q61`, `U-PT1 Q27`).
- [ ] Tôi nắm vững nguyên lý hoạt động của `AWS Resource Access Manager (AWS RAM)` để chia sẻ Subnet, Transit Gateway xuyên tài khoản Org (`TD-Set1 Q03`, `CM-PT3 Q55`).
- [ ] Tôi hiểu cách cấu hình `RDS IAM Database Authentication` với token 15 phút để loại bỏ mật khẩu database tĩnh (`TD-Set1 Q18`, `TD-Set5 Q52`).
- [ ] Tôi phân biệt được hướng thiết lập `One-Way Forest Trust` (AWS tin tưởng On-Prem AD) và trường hợp sử dụng `AD Connector` (`CM-PT2 Q65`, `TD-Set5 Q02`).
- [ ] Tôi nắm vững các ngoại lệ của SCP: Service-Linked Roles và Management Account hoàn toàn miễn nhiễm với SCP (`U-PT3 Q24`).
- [ ] Tôi biết cách áp dụng SCP với Condition `ec2:InstanceType` để giới hạn dòng máy ảo EC2 cho tài khoản Dev (`CM-PT3 Q18`, `CM-PT4 Q32`).
- [ ] Tôi hiểu cách cấu hình `Root Multi-MFA` (tối đa 8 thiết bị) và thiết lập `Alternate Contacts` cho bảo mật và tài chính (`CM-PT4 Q28`, `U-PT6 Q38`).
- [ ] Tôi biết cách dùng `EC2 Instance Connect` để đẩy SSH public key tạm thời 60 giây mà không cần lưu private key `.pem` tĩnh (`U-PT4 Q41`).
- [ ] Tôi biết cách cấu hình Instance Profile cho EC2 và Task Role cho ECS để loại bỏ khóa tĩnh.
- [ ] Tôi hiểu rõ cách thức thiết lập OIDC giữa AWS và GitHub Actions để triển khai CI/CD không cần Access Key.
- [ ] Tôi nắm vững các chỉ số CloudTrail và các bước xử lý sự cố khi gặp lỗi `AccessDenied` hoặc `ExpiredToken`.
- [ ] Tôi có thể thiết kế kiến trúc phân quyền đa tài khoản kết hợp giữa AWS Organizations, SCPs và IAM Identity Center.

---

### Liên kết và Tài liệu Liên quan
- 📖 [Ghi Chú Bài Học Chương 04: IAM & AWS CLI](../Lesson_Notes/04_IAM_and_AWS_CLI.md)
- 📖 [Ghi Chú Bài Học Chương 25: Quản Trị Định Danh Doanh Nghiệp Nâng Cao](../Lesson_Notes/25_Identity_and_Access_Management_Advanced.md)
- 📖 [Bảng Thuật Ngữ Kỹ Thuật (GLOSSARY.md)](../GLOSSARY.md)
- ⏭️ Tiếp tục chuyển sang chuyên đề: [AWS Key Management Service (KMS) & Mã Hóa Dữ Liệu](./KMS_Security_Encryption.md).

---

### Liên kết và Tài liệu Liên quan
- 📖 [Ghi Chú Bài Học Chương 04: IAM & AWS CLI](../Lesson_Notes/04_IAM_and_AWS_CLI.md)
- 📖 [Ghi Chú Bài Học Chương 25: Quản Trị Định Danh Doanh Nghiệp Nâng Cao](../Lesson_Notes/25_Identity_and_Access_Management_Advanced.md)
- 📖 [Bảng Thuật Ngữ Kỹ Thuật (GLOSSARY.md)](../GLOSSARY.md)
- ⏭️ Tiếp tục chuyển sang chuyên đề: [AWS Key Management Service (KMS) & Mã Hóa Dữ Liệu](./KMS_Security_Encryption.md).
