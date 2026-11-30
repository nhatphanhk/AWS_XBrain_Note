# Chọn điểm kiểm soát lưu lượng trên AWS

**Mục tiêu ôn thi.** Trong SCS-C03 Domain 3, bắt đầu từ giao thức, hướng lưu lượng và tài nguyên cần bảo vệ. Với SOA-C03, luyện cách kiểm tra từng lớp khi client nhận lỗi DNS, timeout hoặc HTTP 403. [Đề cương Security Specialty](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03.html) · [Đề cương CloudOps Associate](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03.html)

## 1. Sáu dịch vụ và điểm đặt

| Dịch vụ | Điểm kiểm soát | Ví dụ trong doanh nghiệp |
|---|---|---|
| AWS WAF | HTTP(S) tại tài nguyên được hỗ trợ như CloudFront, ALB, API Gateway REST API | Đếm request theo đường dẫn hoặc áp dụng rate-based rule |
| AWS Shield | Khả năng chống DDoS, với Shield Advanced cung cấp thêm chức năng cho tài nguyên đăng ký bảo vệ | Đội trực cần khả năng giám sát và hỗ trợ ứng phó DDoS nâng cao |
| AWS Network Firewall | Endpoint trên đường định tuyến VPC, rule stateless/stateful | Kiểm tra kết nối từ workload private đi ra ngoài |
| Route 53 Resolver DNS Firewall | Truy vấn DNS đi qua VPC Resolver của VPC liên kết | Áp chính sách cho danh sách domain từ mạng nội bộ |
| AWS Firewall Manager | Phạm vi Organizations, account, OU và tài nguyên trong policy | Duy trì cùng baseline WAF cho các tài khoản ứng dụng |
| AWS Verified Access | Truy cập ứng dụng theo trust provider và chính sách | Kiểm tra danh tính và bối cảnh thiết bị trước ứng dụng nhân sự |

Firewall Manager phân phối và theo dõi chính sách. Dữ liệu thực tế đi qua điểm thực thi như web ACL hoặc firewall endpoint. Verified Access xét policy truy cập ứng dụng và trust context; một ứng dụng public phục vụ khách hàng vẫn có bài toán lọc HTTP riêng. [Phạm vi WAF, Shield và Firewall Manager](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html) · [Verified Access](https://docs.aws.amazon.com/verified-access/latest/ug/what-is-verified-access.html)

## 2. Các quyết định dễ nhầm

**Thứ tự WAF.** Web ACL xét rule theo số priority tăng dần. Count ghi nhận và tiếp tục đánh giá. Allow hoặc Block có thể kết thúc đánh giá; default action áp dụng khi không có rule kết thúc. Tách phạm vi tài nguyên regional và CloudFront khi tra cấu hình. Một rate-based rule tổng hợp request theo khóa và cửa sổ đánh giá; nó thích hợp làm giảm tải bất thường, còn hạn ngạch chính xác cho từng khách cần cơ chế ở ứng dụng. [Cách WAF xử lý action](https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html)

**Đường đi hai chiều.** Rule stateful của Network Firewall cần thấy hai hướng của một flow qua cùng firewall endpoint. Kiểm tra route của subnet nguồn, subnet đích và đường về theo AZ. Lập sơ đồ cả hai chiều trước khi thay đổi rule. [Xử lý asymmetric routing](https://docs.aws.amazon.com/network-firewall/latest/developerguide/asymmetric-routing.html)

**Phạm vi DNS.** DNS Firewall so khớp domain của truy vấn đi qua Resolver. Quyết định DNS ở bước phân giải tên. Để điều tra kết nối TCP tiếp theo, cần telemetry tương ứng ở tầng mạng. Với Verified Access, còn phải kiểm tra danh tính, thuộc tính thiết bị nếu policy sử dụng chúng và khả năng backend phục vụ request. [Resolver DNS Firewall](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-dns-firewall.html)

## 3. Kiến trúc và bài thực hành đọc WAF log

```mermaid
flowchart LR
  Public[Khách hàng] --> CF[CloudFront với web ACL]
  CF --> Web[Ứng dụng bán hàng]
  Staff[Nhân viên] --> VA[Verified Access]
  VA --> HR[Ứng dụng nhân sự]
  App[Workload VPC] --> DNS[VPC Resolver với DNS Firewall]
  App --> NFW[Endpoint Network Firewall]
  NFW --> Egress[Đường egress]
  FM[Firewall Manager] -. policy .-> CF
  FM -. policy .-> NFW
```

**Tình huống.** Đội web muốn đếm số request tìm kiếm trước khi thay đổi chính sách. Một kỹ sư nhìn dashboard thấy rule `observe-search` đã match hai lần và báo rằng cả hai request đều bị chặn. Hãy dùng các trường log để kiểm tra.

**Thực hành bằng PowerShell.** Chạy đoạn sau trên máy cá nhân. Ba dòng JSON đã rút gọn từ cấu trúc WAF log để giữ các trường cần đọc. Giá trị là dữ liệu giả lập.

```powershell
$samples = @'
{"httpRequest":{"requestId":"r1","uri":"/search"},"nonTerminatingMatchingRules":[{"ruleId":"observe-search","action":"COUNT"}],"terminatingRuleId":"Default_Action","action":"ALLOW"}
{"httpRequest":{"requestId":"r2","uri":"/search"},"nonTerminatingMatchingRules":[{"ruleId":"observe-search","action":"COUNT"}],"terminatingRuleId":"maintenance","action":"BLOCK"}
{"httpRequest":{"requestId":"r3","uri":"/health"},"nonTerminatingMatchingRules":[],"terminatingRuleId":"Default_Action","action":"ALLOW"}
'@
$rows = $samples -split '\r?\n' | ForEach-Object { $_ | ConvertFrom-Json }
$rows | Select-Object @{n='Request';e={$_.httpRequest.requestId}},
    @{n='CountRules';e={$_.nonTerminatingMatchingRules.ruleId -join ','}},
    terminatingRuleId, action
```

**Đối chiếu.** r1 và r2 cùng khớp rule Count. Chỉ r2 bị `maintenance` chặn. r3 đi theo default action. Thử đổi action cuối của r1 trong bản mẫu thành BLOCK và gán terminating rule tương ứng; dự đoán lại số lượt match Count và số lượt bị chặn trước khi chạy. Đóng phiên PowerShell để dọn biến. Bài không tạo lưu lượng hay tài nguyên AWS. [Ý nghĩa trường WAF log](https://docs.aws.amazon.com/waf/latest/developerguide/logging-fields.html)

## 4. Tích hợp và bằng chứng cần thu

| Tích hợp | Dữ liệu cần đối chiếu | Kết quả có ích |
|---|---|---|
| CloudFront/ALB + WAF | Scope, tài nguyên liên kết, rule kết thúc, URI và thời điểm | Xác định request đã qua đúng web ACL chưa |
| Resolver + DNS Firewall | VPC association, rule group priority, query name, action | Khoanh vùng lỗi ở bước phân giải tên |
| Route table + Network Firewall | Endpoint ID, AZ và log flow cho hai chiều | Xác nhận path của kết nối cần kiểm tra |
| Verified Access + trust provider | Identity context, policy của group và endpoint, access log | Giải thích khác biệt giữa hai đối tượng dùng cùng ứng dụng |
| Firewall Manager + Organizations | OU mục tiêu, tag, resource type, trạng thái compliance | Biết tài khoản mới có nằm trong phạm vi baseline |

## 5. Ma trận lựa chọn theo yêu cầu

| Ràng buộc đề bài | Chọn | Điều kiện để phương án có tác dụng |
|---|---|---|
| Lọc request đến một API theo URI và phương thức HTTP | WAF | Endpoint thuộc loại hỗ trợ liên kết web ACL |
| Chống DDoS nâng cao cho hệ thống tiếp nhận thanh toán công khai | Đánh giá Shield Advanced và WAF cho HTTP | Chọn đúng tài nguyên được bảo vệ, chuẩn bị quy trình trực |
| Chỉ nhân viên đủ điều kiện được mở cổng nội bộ | Verified Access | Trust provider cung cấp đúng thuộc tính mà policy xét |
| Kiểm soát phân giải tên trong nhiều VPC | DNS Firewall và chính sách tập trung nếu dùng nhiều account | Xác định VPC và luồng thực sự dùng Resolver |
| SOC cần kiểm tra stateful cho lưu lượng đi qua subnet inspection | Network Firewall | Route đã đưa traffic hai chiều qua cùng endpoint |

## 6. FinOps theo điểm thực thi

Ước lượng WAF theo web ACL, rule, số request và tính năng tính phí bổ sung. Đối với Network Firewall, dự tính endpoint-hours theo số AZ, GB xử lý và chi phí đường truyền trong kiến trúc inspection. Tách chi phí logging khỏi chi phí xử lý. So sánh nhu cầu hỗ trợ và tài nguyên đủ điều kiện trước khi dự kiến phí đăng ký Shield Advanced. Trong lab này đọc log giả lập là đủ để kiểm chứng ngữ nghĩa rule. [AWS WAF pricing](https://aws.amazon.com/waf/pricing/) · [AWS Network Firewall pricing](https://aws.amazon.com/network-firewall/pricing/) · [Shield pricing](https://aws.amazon.com/shield/pricing/)

## 7. Chẩn đoán theo biểu hiện

| Biểu hiện | Điều cần tra trước | Bước tiếp theo |
|---|---|---|
| Ứng dụng trả 403 | WAF log có terminating action BLOCK cho đúng request không? | Nếu WAF ALLOW, kiểm tra xác thực và log backend |
| Truy vấn DNS có phản hồi chặn | Query name, association VPC, rule priority | So với danh sách domain và action mong đợi |
| TCP gián đoạn khi qua inspection | Route theo từng AZ của cả đường đi và về | So flow log và trạng thái endpoint trước khi chỉnh rule |
| Toàn OU đạt compliance trừ account mới | Tài nguyên, tag và OU có thuộc policy scope? | Tra status và thời gian đánh giá của Firewall Manager |

## 8. Checklist tự kiểm tra

- [ ] Vẽ ba đường riêng cho khách hàng, nhân viên nội bộ và workload cần egress.
- [ ] Từ fixture, giải thích vì sao hai request đều match Count lại nhận hai kết quả khác nhau.
- [ ] Chỉ ra tại sao lưu lượng đúng rule stateful vẫn cần định tuyến đối xứng.
- [ ] Chọn chỉ số để dự toán nếu số request tăng gấp đôi nhưng số AZ giữ nguyên. [Nền tảng VPC](../VPC_Networking.md) · [Route 53](../Route53_DNS.md)
