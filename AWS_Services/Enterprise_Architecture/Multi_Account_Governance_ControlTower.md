# Quản trị nhiều tài khoản với AWS Organizations và Control Tower

**Mục tiêu ôn thi:** File phục vụ **SAP-C03**, Content Domain 2 – Task 2.3 *Design multi-account governance and compliance solutions* (Organizations, OU, Control Tower, Account Factory, centralized logging, RAM, SCP và RCP) và Domain 3 – Task 3.3 *Design cost allocation and visibility solutions* (tag, cost categories, chargeback/showback, Budgets). Kiến thức cũng dùng cho DOP-C02 và SCS-C03. [SAP-C03 Domain 2](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain2.html) · [SAP-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain3.html)

## 1. Thiết kế ranh giới trách nhiệm

Một tập đoàn muốn mỗi sản phẩm có tài khoản dev và prod riêng, mọi tài khoản mới đều gửi log về nơi kiểm toán, còn đội bảo mật có thể điều tra xuyên tài khoản. Tách account khi cần ranh giới quyền, chi phí, quota hoặc phạm vi sự cố độc lập. Nhóm account vào organizational unit (OU) theo **chính sách cần kế thừa**. Khi hai bộ phận cùng phải tuân thủ một chuẩn prod, hai bộ phận có thể dùng chung OU prod dù báo cáo cho hai lãnh đạo khác nhau.

SAP-C03 yêu cầu cân nhắc độ phức tạp tổ chức. DOP-C02 chú trọng cơ chế triển khai kiểm soát lặp lại được. SCS-C03 nhấn mạnh quyền hiệu lực và bằng chứng tuân thủ. [SAP-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03.html) · [DOP-C02, Security and Compliance](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain6.html) · [SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03.html)

### Thiết kế OU tham chiếu

AWS khuyến nghị nhóm OU theo chức năng và chính sách, không theo sơ đồ tổ chức nhân sự ([Organizing Your AWS Environment](https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html)):

| OU | Chứa gì | Chính sách điển hình |
|---|---|---|
| Security | Log Archive, Security Tooling/Audit | Chỉ đội bảo mật truy cập, chặn xóa log |
| Infrastructure | Network hub, shared services, IPAM | Chỉ pipeline mạng được sửa TGW/DX |
| Workloads → Prod / SDLC | Account ứng dụng theo môi trường | Prod chặt hơn: chặn Region ngoài danh sách, bắt buộc mã hóa |
| Sandbox | Thử nghiệm cá nhân | Budget thấp, không kết nối mạng công ty |
| Policy Staging | Account thử SCP/RCP trước khi áp rộng | Canary cho guardrail mới |
| Suspended | Account chờ đóng | SCP deny-all |
| Exceptions, Deployments, Transitional | Ngoại lệ có thời hạn, CI/CD, account vừa nhập từ tổ chức khác | Chính sách riêng, có review định kỳ |

### Consolidated billing và chế độ “all features”

- Organizations có hai chế độ: **consolidated billing only** và **all features**. SCP, RCP, declarative policy, tag policy… chỉ dùng được khi bật all features; bật lại yêu cầu mọi member account chấp nhận (account được mời).
- Một hóa đơn ở management account (payer). Mức sử dụng gộp để hưởng **bậc giá theo khối lượng** (ví dụ S3, data transfer) và **chia sẻ Reserved Instances/Savings Plans** giữa các account; có thể tắt chia sẻ cho từng account trong Billing preferences.
- Management account không bị SCP/RCP ràng buộc ⇒ không chạy workload trong đó, giới hạn người dùng tối đa. [Consolidated billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

## 2. Xác định policy tác động lên ai

| Loại policy | Đối tượng cần kiểm soát | Ví dụ và giới hạn |
|---|---|---|
| Service control policy (SCP) | Quyền tối đa của IAM principal trong member account dưới nhánh áp dụng, kể cả root của member | Chặn thao tác ngừng ghi audit. Explicit deny ở OU cha vẫn có hiệu lực với role admin của account con. SCP không cấp Allow cho role, không ràng buộc management account hay service-linked role |
| Resource control policy (RCP) | Quyền tối đa đối với tài nguyên **thuộc member account** của dịch vụ được hỗ trợ | Giới hạn truy cập từ principal ngoài tổ chức tới bucket của công ty. Kiểm tra cả resource policy, điều kiện, ngoại lệ service principal và IAM của bên gọi khi truy cập cross-account |
| Declarative policy | Thuộc tính cấu hình được service hỗ trợ | Áp trạng thái chặn chia sẻ công khai EBS snapshot ở cấp dịch vụ. Kiểm tra phạm vi của đúng thuộc tính khi đọc effective policy |
| Tag policy | Quy tắc tag, chính tả, giá trị và required keys theo loại resource/cách triển khai hỗ trợ | Chuẩn hóa `CostCenter`. Kiểm tra riêng enforcement đối với tag sai giá trị và required-tag reporting/enforcement cho IaC |
| Backup policy | Chính sách backup kế thừa thành effective backup plan trong member account | Chọn resource, lịch, retention, destination vault và IAM role. Nghiệm thu bằng recovery point và thử restore |

Với SCP theo allow-list, xác nhận hành động được cho phép dọc root → OU → account. Việc bỏ một Allow ở cấp cha có thể làm hỏng cả nhóm account. Với cách dùng FullAWSAccess và thêm Deny hẹp, khoanh vùng tác động bằng OU thử trước. RCP cần kiểm tra **account sở hữu tài nguyên**, kể cả khi principal gọi nằm ngoài tổ chức. [SCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) · [RCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html) · [Declarative controls](https://docs.aws.amazon.com/controltower/latest/controlreference/declarative-controls.html) · [Tag enforcement](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies-enforcement.html)

### Bảng đầy đủ các loại policy của Organizations

| Nhóm | Policy | Tác động | Ghi nhớ thi |
|---|---|---|---|
| Authorization | SCP | Giới hạn quyền tối đa của principal trong member account | Không cấp quyền; không áp lên management account và service-linked role |
| Authorization | RCP | Giới hạn quyền tối đa trên tài nguyên của member account, áp cho mọi principal kể cả ngoài tổ chức | Chỉ cho dịch vụ được hỗ trợ (danh sách mở rộng dần, gồm S3, STS, KMS, SQS, Secrets Manager…); không áp tài nguyên trong management account |
| Declarative | Amazon EC2 declarative policy | Áp trạng thái cấu hình ở control plane của dịch vụ: block public access cho AMI/EBS snapshot, VPC Block Public Access, IMDS mặc định, serial console, allowed images… | Có hiệu lực cả với service-linked role và tính năng mới của dịch vụ; có account status report và thông báo lỗi tùy chỉnh |
| Declarative/management | Tag policy | Chuẩn hóa key, giá trị, chữ hoa/thường; có thể enforce cho loại resource được hỗ trợ | Không bắt buộc phải *có* tag trên mọi resource – kết hợp SCP điều kiện `aws:RequestTag` hoặc Config rule |
| Declarative/management | Backup policy | Sinh backup plan hiệu lực trong account | Cần vault và role trong từng account/Region |
| Declarative/management | AI services opt-out policy | Chặn AWS dùng nội dung của các dịch vụ AI để cải thiện dịch vụ | Áp ở root để phủ toàn tổ chức |
| Declarative/management | Chat applications, Security Hub và các policy dịch vụ khác | Quản lý cấu hình dịch vụ tương ứng | Kiểm tra danh sách mới nhất trong docs |

[Policy types](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies.html) · [EC2 declarative policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative.html) · [AI opt-out](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html)

### Đánh giá quyền khi có SCP và RCP

```mermaid
flowchart TD
  R[Request tới resource] --> D1{"Có explicit Deny ở bất kỳ policy nào?"}
  D1 -->|Có| X[Deny]
  D1 -->|Không| RCP{"Resource thuộc member account: RCP cho phép?"}
  RCP -->|Không| X
  RCP -->|Có hoặc không áp dụng| SCP{"Principal thuộc member account: SCP mọi cấp cho phép?"}
  SCP -->|Không| X
  SCP -->|Có hoặc không áp dụng| ID{"Identity policy hoặc resource policy cho phép?"}
  ID -->|Không| X
  ID -->|Có| B{"Permissions boundary và session policy cho phép?"}
  B -->|Không| X
  B -->|Có| A[Allow]
```

- **SCP kế thừa theo giao:** quyền phải được Allow ở **mọi cấp** root → OU → account; một Deny ở bất kỳ cấp nào thắng. Mặc định `FullAWSAccess` được gắn ở mọi nút.
- **RCP:** AWS gắn sẵn `RCPFullAWSAccess`; RCP của bạn thường viết dạng Deny có điều kiện (ví dụ deny `s3:*` khi `aws:PrincipalOrgID` khác tổ chức và `aws:PrincipalIsAWSService` là false). Đây là nền tảng **data perimeter**: SCP chặn *identity của tôi* đi ra tài nguyên lạ, RCP chặn *identity lạ* vào tài nguyên của tôi, VPC endpoint policy chặn *mạng*.
- **Truy cập cross-account trong cùng tổ chức:** SCP của account gọi và RCP của account chủ resource **đều** được đánh giá. [Policy evaluation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) · [Data perimeters](https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/building-a-data-perimeter-on-aws.html)

## 3. Landing zone và vòng đời tài khoản

```mermaid
flowchart TD
  Request[Yêu cầu account trong Git] --> AFT[AFT pipeline]
  AFT --> AF[Control Tower Account Factory]
  AF --> OU[OU của workload]
  OU --> Ac[Member account]
  OU --> CT[Controls và baseline]
  Ac --> L[Log Archive account]
  Ac --> AU[Audit account]
  IdP[IdP và IAM Identity Center] --> Ac
```

Management account vận hành Organizations. Dùng member account chuyên trách và delegated administrator cho các dịch vụ hỗ trợ để giảm số người phải vào management account. Landing zone của Control Tower cung cấp cơ sở quản trị cho các account đã enroll, với Log Archive cho bằng chứng và Audit cho đội kiểm toán. Với account đang chạy, kiểm tra điều kiện enrollment, Region và tài nguyên trùng tên trước khi đăng ký OU hoặc enroll.

**Account Factory for Terraform (AFT).** Yêu cầu account dạng mã đi qua code review trong repo rồi pipeline gọi Control Tower để cấp tài khoản. Tách phần áp cho mọi account khỏi customization riêng cho từng workload. Kiểm tra kết quả cả provisioning lẫn customization và chạy lại bước bị lỗi khi phù hợp. Account đã tạo thành công nhưng thiếu log forwarding vẫn là một triển khai chưa đạt. [Control Tower landing zone](https://docs.aws.amazon.com/controltower/latest/userguide/how-control-tower-works.html) · [AFT](https://docs.aws.amazon.com/controltower/latest/userguide/aft-overview.html)

### Control Tower: thành phần cần thuộc

| Thành phần | Ý nghĩa |
|---|---|
| Landing zone | Môi trường multi-account được dựng theo best practice: Organizations, Security OU với Log Archive và Audit, Identity Center, CloudTrail tổ chức, AWS Config, Region governance |
| Control (guardrail) | Theo **behavior**: preventive (SCP, RCP, declarative policy), detective (AWS Config rule), proactive (CloudFormation Hook kiểm tra trước khi tạo). Theo **guidance**: mandatory, strongly recommended, elective |
| Region deny control | Chặn dùng Region ngoài danh sách được quản trị (có ngoại lệ cho dịch vụ toàn cục) |
| Account Factory | Tạo account chuẩn qua console/Service Catalog product; gán OU, email, Identity Center user |
| Account Factory Customization (AFC) | Blueprint (CloudFormation/Terraform trong Service Catalog) áp khi tạo hoặc update account |
| AFT | Pipeline GitOps bằng Terraform: account request, global customization, account customization, provisioning customization |
| Drift | Thay đổi ngoài Control Tower: sửa/xóa SCP do Control Tower quản lý, di chuyển account giữa OU bằng Organizations, xóa OU đã đăng ký, gỡ account… Xử lý bằng *repair/reset landing zone*, *re-register OU* hoặc *update account* |
| Landing zone version | Cập nhật định kỳ; sau update cần update/re-register OU để account nhận baseline mới |

[Control Tower controls](https://docs.aws.amazon.com/controltower/latest/controlreference/controls.html) · [Drift](https://docs.aws.amazon.com/controltower/latest/userguide/drift.html) · [AFC](https://docs.aws.amazon.com/controltower/latest/userguide/af-customization-page.html)

### Hands-on kiểm tra chính sách trước khi triển khai

**Đề bài.** Đội bảo mật muốn chặn dừng một trail bằng SCP. Đầu tiên kiểm tra cú pháp policy rồi dự đoán phạm vi tác động. Dùng Bash trong CloudShell với quyền `access-analyzer:ValidatePolicy`, không cần gắn policy vào Organizations.

```bash
lab_dir=$(mktemp -d)
cat > "$lab_dir/audit.json" <<'JSON'
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "ProtectAuditRecording",
    "Effect": "Deny",
    "Action": "cloudtrail:StopLogging",
    "Resource": "*"
  }]
}
JSON
aws accessanalyzer validate-policy --policy-type SERVICE_CONTROL_POLICY \
  --policy-document "file://$lab_dir/audit.json" \
  --query 'findings[?findingType==`ERROR`].[issueCode,findingDetails]' --output json
```

1. Mong đợi danh sách lỗi rỗng. Sửa `Effect` thành `Block` trong tệp và chạy lại. Mong đợi validator trả lỗi. Việc validate chỉ kiểm tra nội dung, không thay đổi chính sách thực tế. [ValidatePolicy](https://docs.aws.amazon.com/access-analyzer/latest/APIReference/API_ValidatePolicy.html)
2. Giả sử policy bản hợp lệ chỉ gắn vào OU Prod. Dự đoán kết quả riêng cho bốn trường hợp: role admin trong Prod gọi StopLogging (bị SCP chặn), root của member Prod gọi cùng API (bị chặn), role trong OU Sandbox gọi cùng API (SCP này ngoài nhánh), role trong Prod gọi DescribeTrails (SCP này không quyết định quyền đọc). Ba câu trả lời sau cần diễn giải phạm vi hoặc các policy còn tham gia.
3. Dọn tệp lab bằng `rm -- "$lab_dir/audit.json"` rồi `rmdir -- "$lab_dir"`. Không có tài nguyên AWS được tạo trong bài.

### Lab CLI: tag policy và effective policy trên OU thử nghiệm

> **Điều kiện và chi phí:** cần chạy trong **management account** (hoặc delegated admin cho policy management) của **tổ chức sandbox**, đã bật all features. Organizations và policy không tính phí; rủi ro nằm ở việc gắn nhầm vào OU thật. Chỉ dùng OU lab trống.

```bash
ROOT=$(aws organizations list-roots --query 'Roots[0].Id' --output text)
aws organizations enable-policy-type --root-id $ROOT --policy-type TAG_POLICY 2>/dev/null || true
OU=$(aws organizations create-organizational-unit --parent-id $ROOT --name lab-tag-ou \
  --query OrganizationalUnit.Id --output text)
cat > /tmp/tagpol.json <<'JSON'
{"tags":{"costcenter":{"tag_key":{"@@assign":"CostCenter"},
 "tag_value":{"@@assign":["100","200"]},
 "enforced_for":{"@@assign":["ec2:instance"]}}}}
JSON
POL=$(aws organizations create-policy --name lab-costcenter --type TAG_POLICY \
  --description "lab" --content file:///tmp/tagpol.json --query Policy.PolicySummary.Id --output text)
aws organizations attach-policy --policy-id $POL --target-id $OU
aws organizations list-policies-for-target --target-id $OU --filter TAG_POLICY
```

Nghiệm thu: di chuyển một **account lab** vào OU (nếu có) rồi chạy `aws organizations describe-effective-policy --policy-type TAG_POLICY --target-id <account-id>`; với instance EC2 mới trong account đó, tag `CostCenter=999` sẽ bị từ chối do `enforced_for`. Xem báo cáo tuân thủ tag ở Resource Groups/Tag Editor.

**Dọn dẹp:**

```bash
aws organizations detach-policy --policy-id $POL --target-id $OU
aws organizations delete-policy --policy-id $POL
aws organizations delete-organizational-unit --organizational-unit-id $OU   # OU phải trống
rm -f /tmp/tagpol.json
```

## 4. Kết nối dịch vụ xuyên tài khoản

| Nhu cầu | Cấu hình | Bằng chứng vận hành |
|---|---|---|
| Nhân viên dùng danh tính công ty ở nhiều account | Liên kết IdP với IAM Identity Center, dùng group + permission set + account assignment | User thuộc đúng group, thấy đúng account/role, tác vụ thực tế còn chịu SCP |
| Dùng chung subnet hoặc Transit Gateway | Chủ sở hữu tạo AWS RAM resource share, cấp cho OU/account được phép. Bật sharing with Organizations khi cần | Consumer nhìn thấy resource được chia sẻ. Kiểm tra route, attachment hoặc quyền quản lý tương ứng |
| Quản lý backup tập trung | Bật tích hợp AWS Backup, gắn backup policy vào OU, chuẩn bị vault và role từng Region | Kiểm tra effective policy ở member account, kết quả job và thử restore |
| Truy nguyên ai sửa control | CloudTrail ở phạm vi tổ chức, ghi vào tài khoản log với quyền đọc tách biệt | Event có danh tính, API, thời gian, account và Region phù hợp |

Chia sẻ resource qua RAM giữ quyền sở hữu ở tài khoản cung cấp. Permission set mô tả quyền của người đăng nhập. Hai thao tác trả lời hai câu hỏi khác nhau khi một nhân viên nhìn thấy subnet dùng chung nhưng tạo instance thất bại. [Backup policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html)

### Delegated administrator và account công cụ bảo mật

Nhiều dịch vụ cho phép đăng ký một member account làm **delegated administrator** để quản lý toàn tổ chức mà không cần đăng nhập management account: GuardDuty, Security Hub, Amazon Inspector, Macie, IAM Access Analyzer, AWS Config (aggregator), Firewall Manager, Detective, AWS Backup, CloudFormation StackSets, VPC IPAM, IAM Identity Center, Security Lake. Mẫu chuẩn: **Security Tooling account** làm delegated admin cho dịch vụ bảo mật, **Log Archive account** giữ CloudTrail tổ chức, Config snapshot, VPC Flow Logs trong S3 có Object Lock/bucket policy chặn xóa. [Services that work with Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services_list.html)

| Dịch vụ | Vai trò trong governance | Chi tiết thi |
|---|---|---|
| AWS RAM | Chia sẻ subnet (VPC sharing), TGW, Resolver rule, IPAM pool, License Manager config, Route 53 Profiles… | Bật sharing with Organizations để share cho OU không cần accept; participant trong VPC sharing tạo resource nhưng không sửa VPC/subnet |
| Service Catalog | Portfolio chứa product (CloudFormation/Terraform), share cho account/OU | **Launch constraint**: IAM role mà Service Catalog dùng để provision – user cuối chỉ cần quyền dùng product, không cần quyền tạo resource bên dưới. **Template constraint** giới hạn giá trị tham số. **TagOptions** chuẩn hóa tag |
| IAM Identity Center | Nguồn danh tính (built-in, AD, IdP ngoài qua SAML + SCIM); permission set = role được provision vào account | Permission set gồm AWS managed policy, customer managed policy reference (policy phải tồn tại cùng tên trong account đích), inline policy, permissions boundary; hỗ trợ ABAC qua attribute |
| CloudTrail organization trail | Một trail ghi mọi account | Member account không tắt/sửa được trail tổ chức |
| Config aggregator + conformance pack | Tổng hợp compliance toàn tổ chức, triển khai rule hàng loạt | Aggregator chỉ đọc; remediation chạy ở account nguồn |
| Security Lake | Chuẩn hóa log bảo mật theo OCSF vào S3 | Dùng cho điều tra/SIEM |
| CloudWatch cross-account observability | Monitoring account xem metric/log/trace của source account | Không phải copy log |

[Service Catalog constraints](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints.html) · [Permission sets](https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html) · [RAM shareable resources](https://docs.aws.amazon.com/ram/latest/userguide/shareable.html)

## 5. Chọn loại control từ bằng chứng cần có

| Khi nào cần tác động? | Chọn | Nghiệm thu |
|---|---|---|
| Ngay khi có API vượt ranh giới đã thiết kế | Preventive control qua SCP, RCP hoặc declarative policy tùy mục tiêu | Yêu cầu thử trong OU canary bị từ chối hoặc thuộc tính dịch vụ đã được áp |
| Trước khi CloudFormation provision resource mới | Proactive control dùng CloudFormation hook | Stack thử có cấu hình vi phạm bị chặn theo chế độ áp dụng |
| Sau khi tài nguyên đã tồn tại hoặc bị sửa ngoài pipeline | Detective control, ví dụ AWS Config rule | Resource bị đánh dấu NON_COMPLIANT sau evaluation. Bổ sung remediation nếu phải sửa tự động |

**Bẫy thường gặp.** Bật hook cho CloudFormation không chứng minh mọi đường tạo tài nguyên đều được kiểm soát. Hỏi đề bài cần ngăn hành vi của principal, thực thi thuộc tính service hay kiểm tra tài nguyên đang tồn tại, rồi chọn cơ chế có đúng phạm vi. [Control Tower controls](https://docs.aws.amazon.com/controltower/latest/controlreference/optional-controls.html)

### Ma trận quyết định mở rộng

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Ngăn mọi người trong member account tắt CloudTrail/GuardDuty | SCP Deny | IAM policy do admin account sửa được; Config rule chỉ phát hiện sau |
| Không principal ngoài tổ chức nào truy cập S3/KMS của công ty, kể cả khi bucket policy bị sửa sai | RCP với `aws:PrincipalOrgID` | SCP không áp lên principal ngoài tổ chức |
| Không cho chia sẻ công khai AMI/EBS snapshot, áp cả cho tính năng mới | EC2 declarative policy | SCP chặn theo API, có thể sót API mới |
| Chuẩn hóa giá trị tag CostCenter | Tag policy (+ enforced_for) | Tag policy một mình không buộc resource phải có tag |
| Bắt buộc có tag khi tạo resource | SCP với điều kiện `aws:RequestTag` / `Null`, hoặc proactive control | Config rule chỉ báo sau khi tạo |
| Chỉ cho dùng hai Region | Control Tower Region deny control hoặc SCP `aws:RequestedRegion` (loại trừ dịch vụ toàn cục) | Xóa VPC mặc định không ngăn tạo resource |
| Tạo account hàng loạt bằng Git, review code | AFT | Account Factory console cần thao tác tay |
| Người dùng tự tạo EC2 chuẩn mà không có quyền ec2:RunInstances | Service Catalog + launch constraint | Cấp quyền rộng vi phạm least privilege |
| Đội bảo mật quản trị GuardDuty mà không vào management account | Delegated administrator | Dùng management account tăng rủi ro |
| Chia sẻ subnet cho nhiều account để dùng chung NAT/TGW | VPC sharing qua RAM | Peering từng account tốn chi phí, khó quản |
| Đăng nhập một lần cho 300 account từ Entra ID/Okta | IAM Identity Center + SAML + SCIM | Tạo IAM user mỗi account khó thu hồi |
| Kiểm tra tài nguyên đã tồn tại có tuân thủ | Detective control (Config) + remediation SSM | SCP không đánh giá tài nguyên hiện hữu |
| Ngăn template CloudFormation tạo bucket không mã hóa | Proactive control (CloudFormation Hook) | Detective chỉ phát hiện sau khi tạo |
| Reseller cần hóa đơn theo giá riêng cho từng khách | AWS Billing Conductor | Cost Explorer chỉ hiển thị giá thực trả |

### Bẫy thi

1. **“Gắn SCP Allow ec2:* cho OU để cấp quyền cho developer”** → SCP **không cấp quyền**, vẫn cần IAM policy/permission set. Distractor coi SCP như IAM policy là sai.
2. **“SCP chặn root của management account”** → SCP không áp cho management account. Đáp án đúng: không chạy workload ở management account, bảo vệ root bằng MFA.
3. **“Chặn bên ngoài tổ chức đọc bucket dù bucket policy cho phép public”** → RCP (kèm S3 Block Public Access). Distractor: SCP – không áp được lên principal bên ngoài.
4. **“Thay đổi SCP do Control Tower tạo trực tiếp trong Organizations”** → gây **drift**; phải sửa qua Control Tower. Distractor: “sửa trong Organizations nhanh hơn”.
5. **“Di chuyển account giữa OU bằng Organizations console”** → drift với Control Tower; dùng Account Factory/update account.
6. **“Tag policy bảo đảm mọi resource có tag”** → sai; tag policy chuẩn hóa giá trị và chặn giá trị sai với resource hỗ trợ. Muốn bắt buộc có tag cần SCP điều kiện hoặc Config rule `required-tags`.
7. **“Cost allocation tag hiện ngay trong Cost Explorer cho dữ liệu quá khứ”** → tag phải được **activate** ở payer account; dữ liệu từ khi activate (có thể yêu cầu backfill trong phạm vi docs cho phép). Distractor: activate ở member account.
8. **“Budgets action tự dừng tài nguyên khi vượt ngân sách”** → Budgets action có thể áp IAM policy, SCP hoặc nhắm EC2/RDS instance; cần execution role. Distractor: “Cost Anomaly Detection tự dừng tài nguyên” – nó chỉ cảnh báo.
9. **“Service Catalog user cần quyền tạo CloudFormation stack và EC2”** → không cần nếu dùng launch constraint. Distractor: gắn AdministratorAccess.
10. **“Customer managed policy reference trong permission set báo lỗi provision”** → policy cùng tên/path phải tồn tại trong account đích. Distractor: “Identity Center tự tạo policy”.
11. **“Dùng consolidated billing only để áp SCP”** → phải bật all features.
12. **“Detective control ngăn tạo resource vi phạm”** → sai; detective chỉ phát hiện. Muốn chặn trước dùng preventive hoặc proactive.

## 6. Chi phí khi tăng số account

Đếm số Region được quản trị nhân với số account và lượng thay đổi tài nguyên. Một rule được nhân rộng có thể làm tăng Config evaluations, một pipeline AFT có thêm phí build/log, còn bản sao backup phát sinh phí lưu và chuyển dữ liệu. Đối chiếu tag phân bổ chi phí, account và dịch vụ trong dữ liệu billing để phân bổ cho đội sở hữu. Chọn retention theo thời hạn kiểm toán và định giá riêng bản backup cần giữ lâu. [Kiến thức billing](../Cloud_Foundations_Billing_Support.md)

### Công cụ FinOps cho tổ chức nhiều account

| Nhu cầu | Công cụ | Lưu ý |
|---|---|---|
| Phân bổ chi phí theo đội/dự án | **Cost allocation tags** (user-defined, AWS-generated như `aws:createdBy`) activate ở payer account | Chỉ tag đã activate mới vào báo cáo; chuẩn hóa bằng tag policy |
| Gom chi phí theo quy tắc nghiệp vụ | **Cost Categories** (theo account, tag, dịch vụ, chia tỷ lệ shared cost) | Dùng cho chargeback/showback |
| Chia chi phí container dùng chung | Split cost allocation data cho ECS/EKS | Phân bổ theo task/pod |
| Báo cáo chi tiết | Data Exports (CUR 2.0) + Athena/QuickSight, Cost Explorer | CUR là nguồn chi tiết nhất |
| Hóa đơn pro forma theo bảng giá riêng | **AWS Billing Conductor**: billing group, pricing rule (markup/discount), custom line item | Không thay đổi hóa đơn thực tế AWS tính cho payer |
| Cảnh báo và hành động | **AWS Budgets** (cost, usage, RI/SP coverage & utilization) + **Budgets actions** (áp IAM policy, áp SCP, stop EC2/RDS) | Action có thể tự động hoặc cần phê duyệt |
| Phát hiện chi bất thường | Cost Anomaly Detection (ML) | Chỉ cảnh báo |
| Tối ưu cam kết | Savings Plans/RI ở payer, theo dõi coverage | Chia sẻ trong tổ chức theo billing preference |

[Billing Conductor](https://docs.aws.amazon.com/billingconductor/latest/userguide/what-is-billingconductor.html) · [Cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html) · [Budgets actions](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html) · [Cost Categories](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-cost-categories.html)

## 7. Khoanh vùng lỗi theo lớp

| Triệu chứng | Dữ kiện cần kiểm tra |
|---|---|
| Role có AdministratorAccess vẫn bị AccessDenied | Dùng CloudTrail xác định principal thực, account sở hữu resource và action. Rà SCP theo nhánh OU, permissions boundary, session policy, RCP và resource policy khi liên quan |
| Đã chuyển account sang OU mới nhưng mất quyền | So sánh toàn bộ tổ tiên và SCP trước/sau, rà permission set provisioning, kiểm tra bằng một API đọc mẫu |
| Resource được ghi nhận vi phạm nhưng vẫn tồn tại | Xác định control thuộc loại detective và thời điểm evaluation. Gán quy trình xử lý cùng owner, deadline, bằng chứng sửa |
| Account Factory đã tạo account nhưng bootstrap thất bại | Xem pipeline stage, execution role, Region và xung đột tài nguyên. Giữ account ID để retry customization đúng đích |
| Chính sách backup có hiệu lực nhưng không có recovery point | Kiểm tra selector thực sự match resource, tài nguyên được hỗ trợ, vault, KMS, role, khoảng thời gian job và lỗi ở member account |

### Triệu chứng bổ sung

| Triệu chứng | Nguyên nhân | Cách xử lý |
|---|---|---|
| Control Tower báo landing zone drift | SCP/OU/account bị sửa ngoài Control Tower | Repair/reset landing zone, re-register OU |
| Account enroll thất bại | Thiếu role `AWSControlTowerExecution`, Config recorder/trail trùng, Region chưa quản trị | Tạo role, xóa recorder/delivery channel cũ, thử lại |
| AFT pipeline lỗi ở bước customization | Lỗi Terraform, thiếu quyền role AFT, state lock | Xem CodeBuild log, sửa code, chạy lại pipeline cho account |
| User Identity Center thấy account nhưng không vào được | Permission set chưa provision lại sau khi sửa, hoặc SCP chặn | Re-provision permission set, kiểm tra SCP |
| RAM share không hiện ở consumer | Chưa bật sharing with Organizations hoặc invitation chưa accept | Bật trong RAM settings ở management account, hoặc accept invitation |
| Service Catalog launch lỗi AccessDenied | Launch constraint role thiếu quyền hoặc trust policy | Sửa role của launch constraint |
| Báo cáo chi phí không có tag | Tag chưa activate hoặc resource chưa gắn | Activate tag, áp tag policy + SCP bắt buộc |
| Budgets action không chạy | Execution role thiếu quyền, action ở chế độ chờ phê duyệt | Kiểm tra role và trạng thái action |
| RCP chặn cả dịch vụ AWS truy cập bucket (ví dụ CloudTrail ghi log) | Điều kiện thiếu `aws:PrincipalIsAWSService`/`aws:SourceOrgID` | Bổ sung ngoại lệ cho service principal |

### Lệnh chẩn đoán nhanh (chỉ đọc)

```bash
# Account đang nằm ở OU nào, chịu những SCP nào ở từng cấp
aws organizations list-parents --child-id 111122223333
aws organizations list-policies-for-target --target-id 111122223333 --filter SERVICE_CONTROL_POLICY
aws organizations list-policies-for-target --target-id ou-xxxx-yyyyyyyy --filter RESOURCE_CONTROL_POLICY
# Policy hiệu lực (tag, backup, declarative EC2...) trên account
aws organizations describe-effective-policy --policy-type TAG_POLICY --target-id 111122223333
# Ai là delegated admin cho dịch vụ nào
aws organizations list-delegated-administrators
aws organizations list-delegated-services-for-account --account-id 444455556666
# Control Tower: control đã bật trên một OU
aws controltower list-enabled-controls --target-identifier arn:aws:organizations::MGMT_ACCOUNT:ou/o-xxxx/ou-xxxx-yyyyyyyy
```

Thay ID ví dụ bằng ID thật. Kết hợp CloudTrail event `errorCode=AccessDenied`: thông báo lỗi của nhiều dịch vụ ghi rõ loại policy chặn (ví dụ “explicit deny in a service control policy” hoặc “resource control policy”), giúp khoanh vùng nhanh. [Access denied messages](https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html)

## 8. Identity protocols, policy families và cộng tác dữ liệu từ SAP

**Nguồn:** SAP · Sections 03, 12–13, 17 · Lecture 008 và 208; chuỗi Organizations/Control Tower/Cost.

### 8.1 Giao thức nào nằm ở bước nào?

| Chuẩn | Dữ liệu/luồng | Giải quyết | Không tự cung cấp |
|---|---|---|---|
| SAML 2.0 | Signed XML assertion từ IdP sang service provider | Workforce federation/SSO, như đăng nhập qua Identity Center | Tự động tạo/xóa user/group directory |
| SCIM | API provisioning user/group | Đồng bộ lifecycle danh tính từ IdP | Authentication token để gọi AWS API |
| OAuth 2.0 | Access token theo grant và scopes | Delegated authorization cho API | Giao thức xác thực người dùng chuẩn chỉ bằng access token |
| OIDC | Identity layer trên OAuth, ID token có claims | Sign-in/federation cho web/mobile/workload theo cấu hình | Quyền IAM hoặc quyền dữ liệu nếu chưa có mapping/policy |

Ví dụ external IdP cho workforce: SCIM đồng bộ user/group, SAML xác thực đăng nhập, permission sets ánh xạ quyền account; AWS API dùng STS credentials. Không lấy ID token gọi SigV4 API trực tiếp. Disable user ở IdP cần xét cả session/token đang tồn tại và thời gian revoke/expiry.

### 8.2 Chọn policy theo đối tượng quản trị

SCP đặt trần principal trong member account, RCP đặt trần resource của dịch vụ hỗ trợ; cả hai không tự cấp quyền. Tag policy chuẩn hóa key/value và compliance theo hỗ trợ, không mặc định ép mọi resource luôn có tag. Backup policy quy định kế hoạch backup nhiều account, cần IAM/service prerequisites và kiểm chứng recovery points. AI services opt-out policy quản lý việc sử dụng nội dung cho cải tiến dịch vụ theo phạm vi hỗ trợ, không thay retention, data residency hoặc quyền dùng data.

Control Tower kết hợp preventive/detective/proactive controls theo từng cơ chế, với phạm vi OU/Region/resource cụ thể. Đăng ký OU không có nghĩa mọi loại resource đã được control hỗ trợ; account vending còn cần baseline logging, identity, budgets và ownership. Không gỡ/sửa resource do landing zone quản lý như tài nguyên standalone khi troubleshooting.

CUR/Data Exports đưa dữ liệu chi phí chi tiết vào phân tích; Cost Categories nhóm theo business rules, còn tags phải được chuẩn hóa/kích hoạt phù hợp. CUR không tự biết “business owner” nếu thiếu mapping; chi phí shared services, network và discounts cần quy tắc phân bổ. Đối chiếu cùng kỳ billing, currency và amortization trước khi so sánh account.

### 8.3 AWS Clean Rooms

Collaboration chỉ định thành viên và quyền query/nhận kết quả; configured tables tham chiếu nguồn dữ liệu và **analysis rules** quyết định cột, phép phân tích và output được phép. Không cần sao chép toàn bộ raw data cho đối tác để họ tự SQL. Tuy nhiên không khẳng định “Clean Rooms không bao giờ trả row-level”: **list analysis rule** có thể xuất danh sách overlap theo quyền đã cấu hình; aggregation/custom có kiểm soát khác. Đánh giá minimum aggregation, query templates và nguy cơ suy luận từ nhiều query. [Analysis rules](https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules.html) · [List rules](https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-list.html)

## 9. Checklist tự kiểm tra

- [ ] Vẽ lại luồng một account từ yêu cầu Git tới lúc có bằng chứng log đầu tiên.
- [ ] Với yêu cầu cấm truy cập bucket từ bên ngoài tổ chức, xác định chủ sở hữu, dịch vụ được hỗ trợ và các principal hợp lệ cần xét.
- [ ] Nêu một ví dụ phải kết hợp kiểm soát trước triển khai và phát hiện sau triển khai. [IAM và quyền hiệu lực](../IAM_Identity_and_Access_Management.md)
- [ ] Vẽ cấu trúc OU tham chiếu và giải thích vì sao có Policy Staging, Suspended.
- [ ] Phân biệt consolidated billing only và all features.
- [ ] So sánh SCP, RCP, declarative policy: tác động lên ai, có áp service-linked role không.
- [ ] Đi qua flowchart đánh giá quyền cho một request cross-account trong tổ chức.
- [ ] Liệt kê ba loại control theo behavior và cơ chế kỹ thuật của từng loại.
- [ ] Nêu ba nguyên nhân drift và cách xử lý.
- [ ] Giải thích AFT gồm những repo/customization nào.
- [ ] Biết launch constraint trong Service Catalog giải quyết vấn đề quyền ra sao.
- [ ] Biết permission set chứa những loại policy nào và yêu cầu của customer managed policy reference.
- [ ] Chọn đúng công cụ cho showback (Cost Categories), pro forma (Billing Conductor), hành động tự động (Budgets actions).
- [ ] Đã chạy lab tag policy và dọn OU, policy.

Đọc thêm: [Mạng hybrid](Hybrid_Advanced_Networking.md) · [Chiến lược di chuyển](Migration_Modernization_Strategy.md) · [Security detection](../Security/Security_Detection_Response_Services.md)
