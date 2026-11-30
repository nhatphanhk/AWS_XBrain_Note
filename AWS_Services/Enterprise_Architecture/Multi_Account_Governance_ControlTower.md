# Quản trị nhiều tài khoản với AWS Organizations và Control Tower

## 1. Thiết kế ranh giới trách nhiệm

Một tập đoàn muốn mỗi sản phẩm có tài khoản dev và prod riêng, mọi tài khoản mới đều gửi log về nơi kiểm toán, còn đội bảo mật có thể điều tra xuyên tài khoản. Tách account khi cần ranh giới quyền, chi phí, quota hoặc phạm vi sự cố độc lập. Nhóm account vào organizational unit (OU) theo **chính sách cần kế thừa**. Khi hai bộ phận cùng phải tuân thủ một chuẩn prod, hai bộ phận có thể dùng chung OU prod dù báo cáo cho hai lãnh đạo khác nhau.

SAP-C03 yêu cầu cân nhắc độ phức tạp tổ chức. DOP-C02 chú trọng cơ chế triển khai kiểm soát lặp lại được. SCS-C03 nhấn mạnh quyền hiệu lực và bằng chứng tuân thủ. [SAP-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03.html) · [DOP-C02, Security and Compliance](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain6.html) · [SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03.html)

## 2. Xác định policy tác động lên ai

| Loại policy | Đối tượng cần kiểm soát | Ví dụ và giới hạn |
|---|---|---|
| Service control policy (SCP) | Quyền tối đa của IAM principal trong member account dưới nhánh áp dụng, kể cả root của member | Chặn thao tác ngừng ghi audit. Explicit deny ở OU cha vẫn có hiệu lực với role admin của account con. SCP không cấp Allow cho role, không ràng buộc management account hay service-linked role |
| Resource control policy (RCP) | Quyền tối đa đối với tài nguyên **thuộc member account** của dịch vụ được hỗ trợ | Giới hạn truy cập từ principal ngoài tổ chức tới bucket của công ty. Kiểm tra cả resource policy, điều kiện, ngoại lệ service principal và IAM của bên gọi khi truy cập cross-account |
| Declarative policy | Thuộc tính cấu hình được service hỗ trợ | Áp trạng thái chặn chia sẻ công khai EBS snapshot ở cấp dịch vụ. Kiểm tra phạm vi của đúng thuộc tính khi đọc effective policy |
| Tag policy | Quy tắc tag, chính tả, giá trị và required keys theo loại resource/cách triển khai hỗ trợ | Chuẩn hóa `CostCenter`. Kiểm tra riêng enforcement đối với tag sai giá trị và required-tag reporting/enforcement cho IaC |
| Backup policy | Chính sách backup kế thừa thành effective backup plan trong member account | Chọn resource, lịch, retention, destination vault và IAM role. Nghiệm thu bằng recovery point và thử restore |

Với SCP theo allow-list, xác nhận hành động được cho phép dọc root → OU → account. Việc bỏ một Allow ở cấp cha có thể làm hỏng cả nhóm account. Với cách dùng FullAWSAccess và thêm Deny hẹp, khoanh vùng tác động bằng OU thử trước. RCP cần kiểm tra **account sở hữu tài nguyên**, kể cả khi principal gọi nằm ngoài tổ chức. [SCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) · [RCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html) · [Declarative controls](https://docs.aws.amazon.com/controltower/latest/controlreference/declarative-controls.html) · [Tag enforcement](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies-enforcement.html)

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

## 4. Kết nối dịch vụ xuyên tài khoản

| Nhu cầu | Cấu hình | Bằng chứng vận hành |
|---|---|---|
| Nhân viên dùng danh tính công ty ở nhiều account | Liên kết IdP với IAM Identity Center, dùng group + permission set + account assignment | User thuộc đúng group, thấy đúng account/role, tác vụ thực tế còn chịu SCP |
| Dùng chung subnet hoặc Transit Gateway | Chủ sở hữu tạo AWS RAM resource share, cấp cho OU/account được phép. Bật sharing with Organizations khi cần | Consumer nhìn thấy resource được chia sẻ. Kiểm tra route, attachment hoặc quyền quản lý tương ứng |
| Quản lý backup tập trung | Bật tích hợp AWS Backup, gắn backup policy vào OU, chuẩn bị vault và role từng Region | Kiểm tra effective policy ở member account, kết quả job và thử restore |
| Truy nguyên ai sửa control | CloudTrail ở phạm vi tổ chức, ghi vào tài khoản log với quyền đọc tách biệt | Event có danh tính, API, thời gian, account và Region phù hợp |

Chia sẻ resource qua RAM giữ quyền sở hữu ở tài khoản cung cấp. Permission set mô tả quyền của người đăng nhập. Hai thao tác trả lời hai câu hỏi khác nhau khi một nhân viên nhìn thấy subnet dùng chung nhưng tạo instance thất bại. [Backup policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html)

## 5. Chọn loại control từ bằng chứng cần có

| Khi nào cần tác động? | Chọn | Nghiệm thu |
|---|---|---|
| Ngay khi có API vượt ranh giới đã thiết kế | Preventive control qua SCP, RCP hoặc declarative policy tùy mục tiêu | Yêu cầu thử trong OU canary bị từ chối hoặc thuộc tính dịch vụ đã được áp |
| Trước khi CloudFormation provision resource mới | Proactive control dùng CloudFormation hook | Stack thử có cấu hình vi phạm bị chặn theo chế độ áp dụng |
| Sau khi tài nguyên đã tồn tại hoặc bị sửa ngoài pipeline | Detective control, ví dụ AWS Config rule | Resource bị đánh dấu NON_COMPLIANT sau evaluation. Bổ sung remediation nếu phải sửa tự động |

**Bẫy thường gặp.** Bật hook cho CloudFormation không chứng minh mọi đường tạo tài nguyên đều được kiểm soát. Hỏi đề bài cần ngăn hành vi của principal, thực thi thuộc tính service hay kiểm tra tài nguyên đang tồn tại, rồi chọn cơ chế có đúng phạm vi. [Control Tower controls](https://docs.aws.amazon.com/controltower/latest/controlreference/optional-controls.html)

## 6. Chi phí khi tăng số account

Đếm số Region được quản trị nhân với số account và lượng thay đổi tài nguyên. Một rule được nhân rộng có thể làm tăng Config evaluations, một pipeline AFT có thêm phí build/log, còn bản sao backup phát sinh phí lưu và chuyển dữ liệu. Đối chiếu tag phân bổ chi phí, account và dịch vụ trong dữ liệu billing để phân bổ cho đội sở hữu. Chọn retention theo thời hạn kiểm toán và định giá riêng bản backup cần giữ lâu. [Kiến thức billing](../Cloud_Foundations_Billing_Support.md)

## 7. Khoanh vùng lỗi theo lớp

| Triệu chứng | Dữ kiện cần kiểm tra |
|---|---|
| Role có AdministratorAccess vẫn bị AccessDenied | Dùng CloudTrail xác định principal thực, account sở hữu resource và action. Rà SCP theo nhánh OU, permissions boundary, session policy, RCP và resource policy khi liên quan |
| Đã chuyển account sang OU mới nhưng mất quyền | So sánh toàn bộ tổ tiên và SCP trước/sau, rà permission set provisioning, kiểm tra bằng một API đọc mẫu |
| Resource được ghi nhận vi phạm nhưng vẫn tồn tại | Xác định control thuộc loại detective và thời điểm evaluation. Gán quy trình xử lý cùng owner, deadline, bằng chứng sửa |
| Account Factory đã tạo account nhưng bootstrap thất bại | Xem pipeline stage, execution role, Region và xung đột tài nguyên. Giữ account ID để retry customization đúng đích |
| Chính sách backup có hiệu lực nhưng không có recovery point | Kiểm tra selector thực sự match resource, tài nguyên được hỗ trợ, vault, KMS, role, khoảng thời gian job và lỗi ở member account |

## 8. Hands-on kiểm tra chính sách trước khi triển khai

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

- [ ] Vẽ lại luồng một account từ yêu cầu Git tới lúc có bằng chứng log đầu tiên.
- [ ] Với yêu cầu cấm truy cập bucket từ bên ngoài tổ chức, xác định chủ sở hữu, dịch vụ được hỗ trợ và các principal hợp lệ cần xét.
- [ ] Nêu một ví dụ phải kết hợp kiểm soát trước triển khai và phát hiện sau triển khai. [IAM và quyền hiệu lực](../IAM_Identity_and_Access_Management.md)
