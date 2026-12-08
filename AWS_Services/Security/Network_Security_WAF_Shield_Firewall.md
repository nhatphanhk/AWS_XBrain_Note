# Chọn điểm kiểm soát lưu lượng trên AWS

**Mục tiêu ôn thi.** Trong SCS-C03 Domain 3, bắt đầu từ giao thức, hướng lưu lượng và tài nguyên cần bảo vệ. Với SOA-C03, luyện cách kiểm tra từng lớp khi client nhận lỗi DNS, timeout hoặc HTTP 403. [Đề cương Security Specialty](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html) · [Domain 3 Infrastructure Security](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain3.html) · [Đề cương CloudOps Associate](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03.html)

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

### 1.1 Bản đồ theo domain SCS-C03

| Task trong exam guide | Nội dung trong file |
|---|---|
| 3.1 Edge security: CloudFront headers, WAF, OWASP Top 10, Shield Advanced, geo, rate limiting, client fingerprinting, third-party WAF rules | WAF, Shield, CloudFront OAC, signed URL/cookies, geo restriction, field-level encryption |
| 3.3 Network controls: SG, NACL, Network Firewall, segmentation north/south và east/west, Verified Access, Network Access Analyzer | Network Firewall, GWLB, DNS Firewall, SG vs NACL, VPC endpoint policy |
| 5.1 Data in transit: secure/private access qua PrivateLink, VPC endpoints, Verified Access | VPC endpoint policies, Verified Access |
| 6 Governance: áp chính sách nhất quán trên Organizations | Firewall Manager |

Hai hướng lưu lượng cần tách khi đọc đề: **north/south** là vào/ra internet hoặc on-premises; **east/west** là giữa VPC, subnet hoặc workload với nhau. Lớp L7 HTTP(S) thuộc về WAF; lớp L3/L4 và IPS thuộc Network Firewall hoặc appliance sau GWLB; lớp phân giải tên thuộc DNS Firewall. [Domain 3](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain3.html)

## 2. Các quyết định dễ nhầm

**Thứ tự WAF.** Web ACL xét rule theo số priority tăng dần. Count ghi nhận và tiếp tục đánh giá. Allow hoặc Block có thể kết thúc đánh giá; default action áp dụng khi không có rule kết thúc. Tách phạm vi tài nguyên regional và CloudFront khi tra cấu hình. Một rate-based rule tổng hợp request theo khóa và cửa sổ đánh giá; nó thích hợp làm giảm tải bất thường, còn hạn ngạch chính xác cho từng khách cần cơ chế ở ứng dụng. [Cách WAF xử lý action](https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html)

**Đường đi hai chiều.** Rule stateful của Network Firewall cần thấy hai hướng của một flow qua cùng firewall endpoint. Kiểm tra route của subnet nguồn, subnet đích và đường về theo AZ. Lập sơ đồ cả hai chiều trước khi thay đổi rule. [Xử lý asymmetric routing](https://docs.aws.amazon.com/network-firewall/latest/developerguide/asymmetric-routing.html)

**Phạm vi DNS.** DNS Firewall so khớp domain của truy vấn đi qua Resolver. Quyết định DNS ở bước phân giải tên. Để điều tra kết nối TCP tiếp theo, cần telemetry tương ứng ở tầng mạng. Với Verified Access, còn phải kiểm tra danh tính, thuộc tính thiết bị nếu policy sử dụng chúng và khả năng backend phục vụ request. [Resolver DNS Firewall](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-dns-firewall.html)

### 2.1 AWS WAF chi tiết

**Tài nguyên được liên kết web ACL:** CloudFront distribution (scope CLOUDFRONT, quản lý ở us-east-1), ALB, API Gateway REST API, AppSync GraphQL API, Cognito user pool, App Runner, Verified Access instance và Amplify. **Không** gắn trực tiếp vào NLB, API Gateway HTTP API hay EC2; muốn lọc L7 cho các thành phần đó, đặt CloudFront hoặc ALB phía trước. [Resources you can protect](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html)

| Thành phần | Điểm cần nhớ |
|---|---|
| Web ACL capacity units (WCU) | Mỗi rule tốn WCU theo độ phức tạp; web ACL có ngân sách WCU, vượt mức có thể tốn thêm phí hoặc cần yêu cầu tăng |
| Rule statement | IP set, geo match, regex pattern set, string match, size constraint, SQLi, XSS, label match, rate-based; kết hợp bằng AND/OR/NOT |
| Action | Allow, Block (có thể trả custom response), Count, CAPTCHA, Challenge |
| Labels | Rule thêm label vào request; rule có priority lớn hơn match theo label. Managed rule group cũng phát label, cho phép "Count rồi quyết định sau" |
| Managed rule groups | AWS Managed Rules như Core rule set, Known bad inputs, SQL database, IP reputation, Anonymous IP list; rule group từ AWS Marketplace của bên thứ ba |
| Override | Đặt từng rule trong managed group sang Count để thử nghiệm trước khi bật Block |
| Body inspection | WAF chỉ kiểm tra phần đầu của body theo giới hạn từng loại tài nguyên; cấu hình hành vi oversize handling | 

[Body size limits](https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-setting-body-inspection-limit.html) · [Managed rule groups](https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-list.html) · [Labels](https://docs.aws.amazon.com/waf/latest/developerguide/waf-labels.html)

**Rate-based rule.** Đếm request theo khóa tổng hợp: IP nguồn, IP trong header như X-Forwarded-For khi đứng sau proxy, hoặc **custom keys** kết hợp header, cookie, query argument, HTTP method, label namespace, JA3/JA4 fingerprint tùy tài nguyên hỗ trợ. Có thể thu hẹp phạm vi bằng scope-down statement, ví dụ chỉ đếm `/login`. Có độ trễ ngắn trước khi chặn, nên đừng hứa giới hạn chính xác từng request. [Rate-based rules](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html)

**Bot và gian lận.**
- **Bot Control**: mức Common nhận diện bot tự khai báo, mức Targeted phát hiện bot tinh vi bằng tín hiệu trình duyệt và hành vi. Kết hợp application integration SDK để gửi token.
- **Fraud Control ATP** (account takeover prevention): kiểm tra request tới trang **đăng nhập**, phát hiện credential stuffing, credential đã bị lộ.
- **Fraud Control ACFP** (account creation fraud prevention): kiểm tra trang **đăng ký tài khoản**, phát hiện tạo tài khoản giả hàng loạt.
- **CAPTCHA** bắt người dùng giải câu đố; **Challenge** chạy thử thách ngầm trong trình duyệt, không cần người dùng thao tác. Cả hai cấp token có immunity time. Không phù hợp cho API gọi máy-máy vì client không chạy được thử thách. [Bot Control](https://docs.aws.amazon.com/waf/latest/developerguide/waf-bot-control.html) · [ATP](https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html) · [ACFP](https://docs.aws.amazon.com/waf/latest/developerguide/waf-acfp.html) · [CAPTCHA và Challenge](https://docs.aws.amazon.com/waf/latest/developerguide/waf-captcha-and-challenge.html)

**Logging.** Đích là CloudWatch Logs log group, S3 bucket hoặc Amazon Data Firehose; tên đích phải bắt đầu bằng `aws-waf-logs-`. Có thể redact trường như header Authorization và dùng logging filter chỉ giữ request bị Block/Count. Security Lake có thể thu WAF logs dưới dạng OCSF. [WAF logging](https://docs.aws.amazon.com/waf/latest/developerguide/logging.html)

### 2.2 AWS Shield Standard và Shield Advanced

| Tiêu chí | Shield Standard | Shield Advanced |
|---|---|---|
| Kích hoạt | Tự động cho mọi khách hàng, không phí riêng | Đăng ký có cam kết và phí hàng tháng, áp dụng cho tổ chức |
| Lớp bảo vệ | Tấn công L3/L4 phổ biến | L3/L4 nâng cao và L7 khi kết hợp WAF, gồm automatic application layer DDoS mitigation |
| Tài nguyên | Hạ tầng AWS nói chung | Đăng ký cụ thể: CloudFront, Route 53 hosted zone, Global Accelerator, ELB, Elastic IP gắn EC2 |
| Hỗ trợ con người | Không | Shield Response Team 24/7, proactive engagement khi kết hợp health check |
| Bảo vệ chi phí | Không | Cost protection: yêu cầu credit cho chi phí scale tăng do DDoS trên tài nguyên được bảo vệ |
| Phát hiện | Mặc định | Health-based detection dựa trên Route 53 health check để phát hiện nhạy hơn và giảm báo nhầm |
| Quan sát | Hạn chế | Metrics, thông tin sự kiện chi tiết, protection groups |

Để SRT hỗ trợ, cấp IAM role cho SRT truy cập WAF/Shield của bạn và quyền đọc bucket log nếu cần. Một số tính năng như SRT yêu cầu gói AWS Support phù hợp. Shield Advanced cũng bao gồm phí WAF cho tài nguyên được bảo vệ ở phạm vi quy định trong trang giá. [Shield Advanced overview](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary.html) · [Health-based detection](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-health-checks.html) · [SRT](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html)

### 2.3 AWS Network Firewall

- **Endpoint** đặt ở firewall subnet riêng trong từng AZ; route table của subnet ứng dụng, IGW (edge association) hoặc TGW đưa lưu lượng qua endpoint.
- **Stateless rule group**: so khớp 5-tuple từng gói, thứ tự theo priority, action pass, drop hoặc forward to stateful. Có default action cho gói không khớp, cho cả gói đầy đủ và gói phân mảnh.
- **Stateful rule group**: ba dạng là **5-tuple standard**, **domain list** (cho phép/chặn theo HTTP Host và TLS SNI) và **Suricata compatible IPS rules**. Rule order nên dùng **strict order** để rule được xét đúng thứ tự bạn đặt; action order là cách xét theo nhóm action.
- **AWS managed rule groups** cho domain/IP threat signatures giúp không phải tự duy trì danh sách.
- **TLS inspection configuration** dùng certificate trong ACM để giải mã, kiểm tra và mã hóa lại lưu lượng inbound hoặc outbound. Outbound cần CA mà client tin cậy.
- **Logging**: alert log, flow log và TLS log tới S3, CloudWatch Logs hoặc Firehose.

```text
pass tls $HOME_NET any -> $EXTERNAL_NET 443 (tls.sni; content:"api.partner.example"; endswith; msg:"allow partner"; sid:100001; rev:1;)
drop tls $HOME_NET any -> $EXTERNAL_NET any (msg:"deny other TLS"; flow:to_server; sid:100002; rev:1;)
```

[Suricata rules](https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-ips.html) · [Domain list](https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html) · [TLS inspection](https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html) · [Rule order](https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html)

**Deployment models.**
- **Distributed**: mỗi VPC có firewall endpoint riêng. Đơn giản về định tuyến, nhiều endpoint hơn.
- **Centralized**: inspection VPC nối Transit Gateway; mọi lưu lượng east/west hoặc egress đi qua inspection VPC. Bật **appliance mode** trên TGW attachment của inspection VPC để giữ đối xứng theo AZ. Network Firewall cũng hỗ trợ gắn trực tiếp vào TGW trong các cấu hình mới hơn; xem docs trước khi chọn.
- **Combined**: inspection ở egress tập trung và tại VPC có yêu cầu riêng. [Deployment models](https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html)

### 2.4 Firewall Manager, DNS Firewall, SG và NACL, endpoint policy, Verified Access, GWLB

**Firewall Manager** yêu cầu AWS Organizations, một account administrator và **AWS Config** bật trong account mục tiêu. Loại policy: WAF, Shield Advanced, security group (common SG, content audit, usage audit để dọn SG thừa), Network Firewall, Route 53 Resolver DNS Firewall, Network ACL, firewall bên thứ ba. Scope theo account, OU, resource type, tag; có tùy chọn tự remediate tài nguyên không tuân thủ. [Firewall Manager policies](https://docs.aws.amazon.com/waf/latest/developerguide/working-with-policies.html)

**Route 53 Resolver DNS Firewall**: rule group chứa domain list tự tạo hoặc AWS managed domain list; action ALLOW, ALERT, BLOCK với phản hồi NODATA, NXDOMAIN hoặc OVERRIDE. Cấu hình fail open/fail closed khi DNS Firewall không phản hồi. Tính năng nâng cao phát hiện DNS tunneling và domain do thuật toán sinh. **Giới hạn**: chỉ áp cho truy vấn qua Route 53 Resolver; workload tự đặt DNS server ngoài sẽ bỏ qua, nên chặn cổng 53 ra ngoài bằng SG/NACL/Network Firewall. [DNS Firewall](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-dns-firewall-overview.html)

| Tiêu chí | Security group | Network ACL |
|---|---|---|
| Gắn vào | ENI | Subnet |
| Trạng thái | Stateful, phản hồi tự cho phép | Stateless, phải mở cả chiều về, gồm ephemeral ports |
| Rule | Chỉ allow | Allow và deny, xét theo số thứ tự nhỏ trước |
| Tham chiếu | Có thể tham chiếu SG khác, prefix list | CIDR |
| Dùng khi | Kiểm soát mặc định cho workload | Chặn nhanh một dải IP, guardrail cấp subnet |

**VPC endpoint policy.** Gateway endpoint cho S3/DynamoDB và interface endpoint hỗ trợ endpoint policy để giới hạn **tài nguyên nào** truy cập được qua endpoint, ví dụ chỉ bucket thuộc tổ chức bằng `aws:ResourceOrgID`. Phía bucket dùng `aws:SourceVpce` hoặc `aws:SourceVpc` để chỉ nhận request qua endpoint. `aws:SourceIp` không chứa IP private khi đi qua VPC endpoint, nên bucket policy theo IP sẽ chặn nhầm. Đây là nền của **data perimeter**. [Endpoint policies](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html) · [Data perimeters](https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/building-a-data-perimeter-on-aws.html)

**AWS Verified Access** cung cấp truy cập zero trust tới ứng dụng nội bộ không qua VPN. Trust provider gồm IAM Identity Center hoặc OIDC cho danh tính và các nhà cung cấp device trust; chính sách viết bằng Cedar ở group và endpoint. Ngoài HTTP(S), Verified Access hỗ trợ endpoint giao thức non-HTTP như TCP cho SSH/RDP/database theo khả năng hiện hành. Có thể gắn WAF vào Verified Access instance. [Verified Access policies](https://docs.aws.amazon.com/verified-access/latest/ug/auth-policies.html)

**Gateway Load Balancer** đưa lưu lượng tới fleet appliance bên thứ ba như IDS/IPS hay firewall thế hệ mới, đóng gói GENEVE trên cổng 6081, giữ nguyên gói gốc. Gateway Load Balancer endpoint được đặt làm next hop trong route table. Chọn GWLB khi đề yêu cầu "dùng appliance của vendor hiện có, scale tự động". [GWLB](https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html)

### 2.5 CloudFront như lớp bảo vệ biên

- **Origin Access Control (OAC)** cho S3 origin: bucket policy chỉ cho phép service principal `cloudfront.amazonaws.com` với điều kiện `AWS:SourceArn` là distribution. OAC hỗ trợ SSE-KMS và các method ghi; OAI là cơ chế cũ. Key policy của KMS key cũng phải cho CloudFront dùng.
- **Signed URL** cho từng file riêng hoặc client không hỗ trợ cookie; **signed cookies** cho nhiều file như toàn bộ thư mục video HLS. Ký bằng **trusted key group** (khuyến nghị) thay cho CloudFront key pair của root.
- **Geo restriction** cấp distribution chặn/cho phép theo quốc gia. Cần điều kiện phức tạp hơn như "chặn quốc gia X trừ đường dẫn Y" thì dùng WAF geo match.
- **Field-level encryption** mã hóa các trường POST cụ thể tại edge bằng public key; chỉ thành phần backend có private key mới giải mã được, kể cả khi hệ thống trung gian ghi log.
- **Bảo vệ origin**: ALB dùng security group với AWS managed prefix list của CloudFront origin-facing, cộng custom header bí mật được WAF trên ALB kiểm tra. CloudFront **VPC origins** cho phép origin ở private subnet.
- Viewer protocol policy chuyển HTTP sang HTTPS, security policy TLS tối thiểu, response headers policy thêm HSTS, CSP. [OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) · [Signed URLs vs cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html) · [Field-level encryption](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html) · [VPC origins](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html)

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

### 3.1 Kiến trúc inspection tập trung với Transit Gateway

```mermaid
flowchart LR
  subgraph Spoke["VPC ứng dụng A và B"]
    APP[Workload subnet]
  end
  APP --> TGW[Transit Gateway]
  TGW -->|"route table spoke trỏ 0.0.0.0/0 tới inspection"| INSP
  subgraph INSP["Inspection VPC - appliance mode bật"]
    FWE[Network Firewall endpoint mỗi AZ]
  end
  FWE --> NAT[NAT Gateway egress VPC]
  NAT --> IGW[Internet Gateway]
  FWE -->|east-west| TGW
  FMS[Firewall Manager] -.-> FWE
  DNSF[DNS Firewall] -.-> APP
```

### 3.2 Lab CLI: web ACL có IP set và rate-based rule trước API Gateway

**Cảnh báo chi phí.** Web ACL tính phí theo tháng và theo rule, chia theo giờ; request WAF và API Gateway tính theo số lượng. Lab chạy dưới một giờ có chi phí nhỏ nhưng **phải dọn** để web ACL không tiếp tục tính phí. Dùng account sandbox, Region tùy chọn.

```bash
export AWS_REGION=ap-southeast-1
# 1. REST API với MOCK integration
API=$(aws apigateway create-rest-api --name lab-waf-api --query id --output text)
ROOT=$(aws apigateway get-resources --rest-api-id "$API" --query 'items[0].id' --output text)
aws apigateway put-method --rest-api-id "$API" --resource-id "$ROOT" --http-method GET --authorization-type NONE
aws apigateway put-integration --rest-api-id "$API" --resource-id "$ROOT" --http-method GET \
  --type MOCK --request-templates '{"application/json":"{\"statusCode\": 200}"}'
aws apigateway put-method-response --rest-api-id "$API" --resource-id "$ROOT" --http-method GET --status-code 200
aws apigateway put-integration-response --rest-api-id "$API" --resource-id "$ROOT" --http-method GET --status-code 200 \
  --response-templates '{"application/json":"{\"ok\":true}"}'
aws apigateway create-deployment --rest-api-id "$API" --stage-name prod
URL="https://$API.execute-api.$AWS_REGION.amazonaws.com/prod"
# 2. IP set chặn IP hiện tại của bạn ở bước sau
MYIP=$(curl -s https://checkip.amazonaws.com)
IPSET=$(aws wafv2 create-ip-set --name lab-block --scope REGIONAL --ip-address-version IPV4 \
  --addresses "$MYIP/32" --query Summary.ARN --output text)
```

```bash
# 3. Web ACL: rule 0 Count theo IP set, rule 1 rate-based Block
cat > rules.json <<EOF
[
 {"Name":"ipset-observe","Priority":0,"Statement":{"IPSetReferenceStatement":{"ARN":"$IPSET"}},
  "Action":{"Count":{}},"VisibilityConfig":{"SampledRequestsEnabled":true,"CloudWatchMetricsEnabled":true,"MetricName":"ipsetObserve"}},
 {"Name":"rate-limit","Priority":1,"Statement":{"RateBasedStatement":{"Limit":100,"AggregateKeyType":"IP"}},
  "Action":{"Block":{}},"VisibilityConfig":{"SampledRequestsEnabled":true,"CloudWatchMetricsEnabled":true,"MetricName":"rateLimit"}}
]
EOF
ACL=$(aws wafv2 create-web-acl --name lab-acl --scope REGIONAL --default-action Allow={} --rules file://rules.json \
  --visibility-config SampledRequestsEnabled=true,CloudWatchMetricsEnabled=true,MetricName=labAcl --query Summary.ARN --output text)
aws wafv2 associate-web-acl --web-acl-arn "$ACL" \
  --resource-arn "arn:aws:apigateway:$AWS_REGION::/restapis/$API/stages/prod"
# 4. Tạo tải và quan sát mã trả về
for i in $(seq 1 300); do curl -s -o /dev/null -w '%{http_code}\n' "$URL"; done | sort | uniq -c
```

1. Ban đầu mọi request trả 200; rule IP set chỉ Count. Sau khi vượt ngưỡng và qua độ trễ đánh giá, request trả 403. Nếu chưa thấy 403, đợi một phút rồi chạy lại vòng lặp.
2. Xem sampled requests để thấy terminating rule:

```bash
NOW=$(date -u +%s)
aws wafv2 get-sampled-requests --web-acl-arn "$ACL" --rule-metric-name rateLimit --scope REGIONAL \
  --time-window StartTime=$((NOW-3600)),EndTime=$NOW --max-items 10
```

3. Dự đoán: nếu đổi rule `ipset-observe` sang Block, request đầu tiên trả mã nào và rule nào là terminating? Thử bằng `update-web-acl` với lock token từ `get-web-acl`.

**Dọn tài nguyên.**

```bash
aws wafv2 disassociate-web-acl --resource-arn "arn:aws:apigateway:$AWS_REGION::/restapis/$API/stages/prod"
LT=$(aws wafv2 get-web-acl --name lab-acl --scope REGIONAL --id "${ACL##*/}" --query LockToken --output text)
aws wafv2 delete-web-acl --name lab-acl --scope REGIONAL --id "${ACL##*/}" --lock-token "$LT"
LT=$(aws wafv2 get-ip-set --name lab-block --scope REGIONAL --id "${IPSET##*/}" --query LockToken --output text)
aws wafv2 delete-ip-set --name lab-block --scope REGIONAL --id "${IPSET##*/}" --lock-token "$LT"
aws apigateway delete-rest-api --rest-api-id "$API"
rm -f rules.json
```

## 4. Tích hợp và bằng chứng cần thu

| Tích hợp | Dữ liệu cần đối chiếu | Kết quả có ích |
|---|---|---|
| CloudFront/ALB + WAF | Scope, tài nguyên liên kết, rule kết thúc, URI và thời điểm | Xác định request đã qua đúng web ACL chưa |
| Resolver + DNS Firewall | VPC association, rule group priority, query name, action | Khoanh vùng lỗi ở bước phân giải tên |
| Route table + Network Firewall | Endpoint ID, AZ và log flow cho hai chiều | Xác nhận path của kết nối cần kiểm tra |
| Verified Access + trust provider | Identity context, policy của group và endpoint, access log | Giải thích khác biệt giữa hai đối tượng dùng cùng ứng dụng |
| Firewall Manager + Organizations | OU mục tiêu, tag, resource type, trạng thái compliance | Biết tài khoản mới có nằm trong phạm vi baseline |

### 4.1 Tích hợp nâng cao

| Kết hợp | Mục đích | Lưu ý cấu hình |
|---|---|---|
| CloudFront + WAF + Shield Advanced | Bảo vệ L3–L7 ở edge, hấp thụ tấn công trước khi tới Region | Web ACL scope CLOUDFRONT ở us-east-1; đăng ký distribution làm protected resource |
| CloudFront + ALB origin | Bắt mọi truy cập đi qua CloudFront | SG của ALB dùng prefix list CloudFront origin-facing, WAF trên ALB kiểm tra custom header |
| WAF logs → Firehose → S3 → Athena | Điều tra request bị chặn dài hạn | Tên Firehose bắt đầu `aws-waf-logs-` |
| WAF → Security Lake | Chuẩn hóa log sang OCSF cho SIEM | Bật nguồn WAF logs trong Security Lake |
| Network Firewall alert log → CloudWatch → EventBridge | Thông báo khi IPS phát hiện | Tạo metric filter hoặc subscription filter |
| GuardDuty finding → Lambda → Network Firewall/WAF IP set | Tự động chặn IP độc hại | Kiểm soát kích thước IP set và thời gian hết hạn chặn |
| Firewall Manager + Security Hub CSPM | Báo cáo tài nguyên không tuân thủ policy | Firewall Manager gửi finding vào Security Hub |
| Inspector network reachability + Network Access Analyzer | Tìm đường mạng không cần thiết | Network Access Analyzer xét theo phạm vi truy cập bạn định nghĩa |
| VPC Flow Logs, TGW flow logs, Resolver query logs | Bằng chứng cho troubleshooting và điều tra | Chọn nguồn theo tầng: flow cho L3/L4, Resolver cho DNS |
| Site-to-Site VPN, Direct Connect + MACsec | Kết nối hybrid an toàn | Direct Connect mặc định không mã hóa; dùng MACsec trên kết nối hỗ trợ hoặc VPN qua DX |

## 5. Ma trận lựa chọn theo yêu cầu

| Ràng buộc đề bài | Chọn | Điều kiện để phương án có tác dụng |
|---|---|---|
| Lọc request đến một API theo URI và phương thức HTTP | WAF | Endpoint thuộc loại hỗ trợ liên kết web ACL |
| Chống DDoS nâng cao cho hệ thống tiếp nhận thanh toán công khai | Đánh giá Shield Advanced và WAF cho HTTP | Chọn đúng tài nguyên được bảo vệ, chuẩn bị quy trình trực |
| Chỉ nhân viên đủ điều kiện được mở cổng nội bộ | Verified Access | Trust provider cung cấp đúng thuộc tính mà policy xét |
| Kiểm soát phân giải tên trong nhiều VPC | DNS Firewall và chính sách tập trung nếu dùng nhiều account | Xác định VPC và luồng thực sự dùng Resolver |
| SOC cần kiểm tra stateful cho lưu lượng đi qua subnet inspection | Network Firewall | Route đã đưa traffic hai chiều qua cùng endpoint |

### 5.1 Ma trận quyết định mở rộng

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Chặn SQL injection, XSS cho ALB | WAF managed rule groups SQLi và Core rule set | Network Firewall không tối ưu cho ngữ nghĩa HTTP ứng dụng |
| Giới hạn số lần đăng nhập từ một IP | WAF rate-based rule với scope-down `/login` | Security group không đếm request |
| Phát hiện credential stuffing trên trang đăng nhập | WAF Fraud Control ATP | Rate-based rule bỏ sót tấn công phân tán nhiều IP |
| Ngăn tạo tài khoản giả hàng loạt | WAF Fraud Control ACFP | ATP chỉ dành cho trang đăng nhập |
| Lọc egress theo FQDN cho workload private | Network Firewall domain list hoặc DNS Firewall | Security group không lọc theo tên miền |
| Kiểm tra payload bên trong HTTPS đi ra internet | Network Firewall TLS inspection | Domain list chỉ thấy SNI, không thấy nội dung |
| Dùng appliance firewall của vendor đã mua | GWLB + GWLB endpoint | Network Firewall không chạy image của vendor |
| Áp WAF bắt buộc cho mọi ALB mới trong tổ chức | Firewall Manager WAF policy | Tự gắn từng ALB không bền khi account mới xuất hiện |
| Chặn truy vấn tới domain C2 đã biết | DNS Firewall với AWS managed domain list | WAF không thấy truy vấn DNS |
| Chặn ngay một dải IP tấn công cho cả subnet | NACL deny | Security group không có deny |
| Nhân viên truy cập ứng dụng nội bộ không qua VPN, xét thiết bị | Verified Access | Client VPN cấp truy cập mạng rộng hơn và không đánh giá từng request |
| S3 chỉ cho phép truy cập qua CloudFront, có SSE-KMS | OAC + bucket policy + key policy | OAI không hỗ trợ SSE-KMS |
| Bảo vệ số thẻ trong form ngay từ edge | Field-level encryption | HTTPS chỉ bảo vệ đến điểm kết thúc TLS |
| Cần hỗ trợ chuyên gia DDoS và hoàn chi phí scale | Shield Advanced | Shield Standard không có SRT và cost protection |

### 5.2 Bẫy thi

| # | Tình huống và từ khóa | Đáp án đúng | Distractor và lý do sai |
|---|---|---|---|
| 1 | "Gắn WAF cho NLB" | Đặt CloudFront hoặc ALB có WAF phía trước; NLB dùng Shield/SG | "Associate web ACL với NLB": NLB không hỗ trợ |
| 2 | "Web ACL cho CloudFront không thấy trong Region ap-southeast-1" | Web ACL scope CLOUDFRONT tạo ở us-east-1 | "Tạo REGIONAL web ACL rồi gắn": scope không khớp |
| 3 | "Thử rule managed mà không làm hỏng production" | Override rule sang Count, theo dõi log và label | "Bật Block rồi rollback nếu lỗi": gây gián đoạn |
| 4 | "Chặn quốc gia nhưng cho đối tác ở quốc gia đó qua đường dẫn API" | WAF geo match kết hợp IP set/điều kiện URI | "CloudFront geo restriction": chỉ chặn cả distribution theo quốc gia |
| 5 | "Rule stateful Network Firewall không áp dụng, kết nối chập chờn" | Sửa routing đối xứng, bật appliance mode trên TGW attachment | "Thêm rule pass": nguyên nhân là asymmetric routing |
| 6 | "DNS Firewall đã chặn domain nhưng instance vẫn phân giải được" | Instance dùng DNS server ngoài; chặn outbound port 53 không qua Resolver | "Thêm domain vào list lần nữa": truy vấn không đi qua Resolver |
| 7 | "Bucket policy theo aws:SourceIp chặn ứng dụng sau khi thêm gateway endpoint" | Dùng `aws:SourceVpce` hoặc `aws:SourceVpc` | "Thêm IP public của NAT": request qua endpoint không có IP đó |
| 8 | "Kẻ tấn công vào ALB trực tiếp, bỏ qua CloudFront có WAF" | Prefix list CloudFront trong SG của ALB + custom header kiểm tra bởi WAF | "Chỉ dùng geo restriction": không ngăn truy cập trực tiếp ALB |
| 9 | "Phân phối nhiều file video cho thuê bao trả phí" | Signed cookies | "Signed URL": phải ký từng file, không phù hợp HLS nhiều segment |
| 10 | "Firewall Manager không áp policy cho account mới" | Bật AWS Config ở account đó và kiểm tra scope OU/tag | "Tạo lại policy": thiếu điều kiện tiên quyết |
| 11 | "SG đã xóa rule nhưng một IP vẫn kết nối được" | Kết nối tracked còn tồn tại; dùng NACL để cắt ngay | "SG có thể deny IP": SG chỉ có allow |
| 12 | "Cần chặn bot nhưng khách là API mobile không chạy JavaScript" | Bot Control kết hợp mobile SDK hoặc rate-based và xác thực | "Bật CAPTCHA cho API": client máy không giải được |

## 6. FinOps theo điểm thực thi

Ước lượng WAF theo web ACL, rule, số request và tính năng tính phí bổ sung. Đối với Network Firewall, dự tính endpoint-hours theo số AZ, GB xử lý và chi phí đường truyền trong kiến trúc inspection. Tách chi phí logging khỏi chi phí xử lý. So sánh nhu cầu hỗ trợ và tài nguyên đủ điều kiện trước khi dự kiến phí đăng ký Shield Advanced. Trong lab này đọc log giả lập là đủ để kiểm chứng ngữ nghĩa rule. [AWS WAF pricing](https://aws.amazon.com/waf/pricing/) · [AWS Network Firewall pricing](https://aws.amazon.com/network-firewall/pricing/) · [Shield pricing](https://aws.amazon.com/shield/pricing/)

### 6.1 Đòn bẩy tối ưu

- **WAF**: gom rule vào ít web ACL hơn khi chính sách giống nhau; dùng scope-down statement để rule tốn kém như Bot Control, ATP, ACFP chỉ đánh giá đường dẫn cần thiết, vì các nhóm này tính thêm phí theo request được kiểm tra. Theo dõi WCU để tránh vượt ngân sách.
- **Shield Advanced**: phí đăng ký là cấp tổ chức; khi đã đăng ký, bật bảo vệ cho mọi tài nguyên đủ điều kiện quan trọng để tận dụng. Cost protection chỉ áp cho tài nguyên đã được bảo vệ trước sự kiện.
- **Network Firewall**: mô hình centralized giảm số endpoint nhưng thêm phí xử lý dữ liệu TGW; mô hình distributed ngược lại. NAT Gateway đứng sau firewall endpoint có thể được giảm phí theo chương trình hiện hành; kiểm tra trang giá.
- **Logging**: log toàn bộ request WAF cho website lớn rất tốn; dùng logging filter giữ Block/Count, đặt lifecycle trên S3.
- **DNS Firewall**: tính theo domain trong list và số truy vấn xử lý.
- [CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/) · [Firewall Manager pricing](https://aws.amazon.com/firewall-manager/pricing/) · [Route 53 pricing](https://aws.amazon.com/route53/pricing/)

## 7. Chẩn đoán theo biểu hiện

| Biểu hiện | Điều cần tra trước | Bước tiếp theo |
|---|---|---|
| Ứng dụng trả 403 | WAF log có terminating action BLOCK cho đúng request không? | Nếu WAF ALLOW, kiểm tra xác thực và log backend |
| Truy vấn DNS có phản hồi chặn | Query name, association VPC, rule priority | So với danh sách domain và action mong đợi |
| TCP gián đoạn khi qua inspection | Route theo từng AZ của cả đường đi và về | So flow log và trạng thái endpoint trước khi chỉnh rule |
| Toàn OU đạt compliance trừ account mới | Tài nguyên, tag và OU có thuộc policy scope? | Tra status và thời gian đánh giá của Firewall Manager |

### 7.1 Thêm triệu chứng

| Biểu hiện | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| CloudFront trả 403 AccessDenied từ S3 | Bucket policy thiếu statement cho OAC hoặc `AWS:SourceArn` sai distribution; key policy KMS thiếu CloudFront | Sửa bucket policy và key policy |
| Signed URL trả 403 | Hết hạn, sai key group, đồng hồ client lệch, policy chứa resource không khớp | Kiểm tra expiry và key ID trong URL |
| Rate-based rule không chặn | Khóa tổng hợp là IP của CloudFront/proxy thay vì IP client | Dùng forwarded IP hoặc custom key phù hợp |
| WAF chặn upload file lớn hợp lệ | Rule SizeRestrictions trong Core rule set | Override rule đó sang Count cho đường dẫn upload bằng scope-down |
| WAF log không xuất hiện | Tên đích không có tiền tố `aws-waf-logs-` hoặc thiếu quyền | Đổi tên/quyền theo docs |
| Network Firewall drop gói hợp lệ | Default stateless action drop, hoặc rule order sai | Forward to stateful, dùng strict order, đọc alert log |
| TLS inspection làm lỗi ứng dụng | Client không tin CA dùng để ký lại | Phân phối CA vào trust store hoặc loại trừ đích |
| Shield Advanced không phát hiện sự kiện L7 | Tài nguyên không gắn web ACL hoặc chưa bật automatic application layer mitigation | Gắn web ACL, bật tính năng, thêm health check |
| Verified Access trả từ chối | Thuộc tính trust context không khớp policy Cedar | Đọc access log, kiểm tra claim từ trust provider |

## 8. Các ranh giới mạng từ tình huống SCS

**Nguồn:** SCS · Section 05 · Lectures 082, 088–095, 105–106, 113, 119–121; Section 09 · Lecture 260.

### 8.1 Endpoint policy, SG outbound và Client VPN

Endpoint policy **giới hạn** request đi qua endpoint, không tự cấp quyền dịch vụ và không chặn client đi qua public endpoint khác. Kiểm tra lần lượt DNS/route → endpoint SG (interface endpoint) → endpoint policy → IAM/resource policy → KMS nếu có. Với S3 gateway endpoint, route table dùng prefix list; policy phân biệt bucket ARN cho `ListBucket` và object ARN cho `GetObject`. Muốn ép đường truy cập phải xét thêm resource policy/SCP phù hợp và ngoại lệ cho AWS service gọi thay mặt.

SG outbound tham chiếu managed prefix list giúp theo dõi dải IP dịch vụ thay vì chép CIDR tĩnh. Prefix list có weight/quota; SG tham chiếu SG khác không mang theo các rule của SG đó. AWS-managed prefix list cho S3/CloudFront chỉ đại diện dải địa chỉ, không chứng minh request thuộc tài khoản hay distribution cụ thể.

Client VPN có **mutual certificate authentication**, **Active Directory authentication** hoặc **SAML federation**. Mutual auth có thể kết hợp một phương thức xác thực người dùng được hỗ trợ; route vào subnet và authorization rule vẫn cần sau khi authentication thành công. Với Verified Access, trust provider cung cấp user/device context để xét policy cho ứng dụng nội bộ; backend vẫn phải reachable và SG cho phép đường từ endpoint. Chọn Verified Access theo ứng dụng/trust context; chọn Client VPN khi cần kết nối mạng theo client và route.

### 8.2 Firewall, CloudFront và DNSSEC

Network Firewall centralized inspection cần đường đi/về đối xứng, TGW appliance mode khi phù hợp, và `HOME_NET` bao gồm CIDR của các spoke nếu rule kiểm tra traffic từ spoke. Domain rule dựa HTTP Host/TLS SNI không tự giải mã payload HTTPS; TLS inspection có cấu hình certificate và trust riêng. Chỉ sửa rule không giải quyết được route bỏ qua endpoint.

**Shield Advanced metrics:** `DDoSDetected` cho trạng thái phát hiện, các metric attack BPS/PPS/RPS cho quy mô; metric availability phụ thuộc loại tài nguyên/lớp tấn công. Phân biệt traffic attack với traffic hợp lệ và theo dõi health/latency/5xx của ứng dụng; một điểm metric không thay incident timeline. [Shield metrics](https://docs.aws.amazon.com/waf/latest/developerguide/shield-metrics.html)

**CloudFront Field-Level Encryption** dùng public key để mã hóa các field nhạy cảm được chọn, chỉ backend giữ private key giải mã. Nó bảo vệ field qua các hop trung gian, bổ sung cho HTTPS; không biến toàn bộ request thành nội dung mà WAF/backend đều đọc được. **OAC** dùng SigV4 và bucket policy giới hạn service principal CloudFront theo distribution ARN; với SSE-KMS cần xét key policy. **OAI** là cơ chế cũ cho S3 origin; S3 website endpoint là custom origin, không dùng OAC/OAI như S3 REST origin.

**Route 53 DNSSEC:** signing public zone và DS record ở parent tạo chain of trust; thiếu/mismatch DS có thể làm resolver trả SERVFAIL. Resolver DNSSEC validation là cơ chế kiểm tra chữ ký ở phía truy vấn VPC, khác hosted-zone signing. DNSSEC xác thực nguồn/toàn vẹn DNS, không mã hóa query. [DNSSEC signing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html)

## 9. Checklist tự kiểm tra

- [ ] Vẽ ba đường riêng cho khách hàng, nhân viên nội bộ và workload cần egress.
- [ ] Từ fixture, giải thích vì sao hai request đều match Count lại nhận hai kết quả khác nhau.
- [ ] Chỉ ra tại sao lưu lượng đúng rule stateful vẫn cần định tuyến đối xứng.
- [ ] Chọn chỉ số để dự toán nếu số request tăng gấp đôi nhưng số AZ giữ nguyên. [Nền tảng VPC](../VPC_Networking.md) · [Route 53](../Route53_DNS.md)

- [ ] Liệt kê tài nguyên gắn được web ACL và cách bảo vệ NLB.
- [ ] Giải thích label, Count, Challenge, CAPTCHA và khi nào dùng ATP, ACFP, Bot Control.
- [ ] Phân biệt Shield Standard và Advanced theo SRT, cost protection, health-based detection, automatic L7 mitigation.
- [ ] Viết một rule Suricata cho phép một SNI và chặn phần còn lại; giải thích strict order.
- [ ] Vẽ mô hình inspection tập trung với TGW và chỉ ra vì sao cần appliance mode.
- [ ] Nêu điều kiện tiên quyết của Firewall Manager và các loại policy.
- [ ] Giải thích vì sao DNS Firewall có thể bị bỏ qua và cách đóng lỗ hổng.
- [ ] Viết bucket policy dùng `aws:SourceVpce` và endpoint policy dùng `aws:ResourceOrgID`.
- [ ] Chọn giữa signed URL và signed cookies; OAC và OAI; geo restriction và WAF geo match.
- [ ] Hoàn thành lab rate-based rule và đã xóa web ACL, IP set, API.

Liên kết thêm: [VPC](../VPC_Networking.md) · [Hybrid networking](../Enterprise_Architecture/Hybrid_Advanced_Networking.md) · [S3 và CloudFront](../S3_and_CloudFront_Storage.md) · [ELB](../ELB_and_ASG_High_Availability.md) · [Phát hiện và ứng phó](Security_Detection_Response_Services.md) · [Bảo vệ dữ liệu](Data_Protection_Secrets_Certificates.md)
