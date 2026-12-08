# Từ cảnh báo đến hồ sơ sự cố trên AWS

**Mục tiêu ôn thi.** Với SCS-C03, luyện chọn nguồn tín hiệu cho Domain 1 (Detection) và chứng cứ cho Domain 2 (Incident Response). Với SOA-C03, luyện đọc báo cáo rồi chuyển đúng việc cho chủ tài nguyên trong task 4.2.5. [Đề cương SCS-C03](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html) · [Domain 1 Detection](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain1.html) · [Domain 2 Incident Response](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain2.html) · [Domain 4 của SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain4.html)

## 1. Mỗi dịch vụ trả lời câu hỏi nào?

| Câu hỏi của đội trực | Nguồn phù hợp | Điều phải xác minh tiếp |
|---|---|---|
| Có hoạt động bất thường trên tài khoản hoặc workload? | GuardDuty phân tích telemetry và phát threat finding | Tài nguyên, thời điểm đầu/cuối và tính chất hành vi |
| Thành phần phần mềm nào có lỗ hổng đã biết? | Inspector đánh giá tài nguyên được hỗ trợ như EC2, image ECR và Lambda | Phiên bản thực sự được triển khai, scan coverage, bản sửa |
| Object nào trong S3 chứa dữ liệu nhạy cảm? | Macie phân loại nội dung S3, báo sensitive data findings | Phạm vi đã phân tích, quyền truy cập và chủ dữ liệu |
| Control nào không đạt chuẩn của tổ chức? | Security Hub CSPM, các standards và control findings | Control, trạng thái đánh giá mới nhất, tài nguyên liên quan |
| Tín hiệu nào kết hợp thành một exposure đáng điều tra? | Security Hub tương quan threat, vulnerability, configuration và quan hệ tài nguyên | Tín hiệu nguồn và đường truy cập hình thành exposure |
| Những thực thể nào liên quan trong cùng khoảng thời gian? | Detective cung cấp behavior graph để điều tra | Principal, tài khoản, IP, thời gian và các sự kiện gốc |
| Cần truy vấn log chuẩn hóa nhiều tài khoản trong nhiều tháng? | Security Lake lưu dữ liệu bảo mật chuẩn OCSF trên S3 | Nguồn đăng ký, Region, khoảng lưu giữ và quyền của subscriber |

### 1.1 Bản đồ theo domain SCS-C03

| Task trong exam guide | Câu hỏi đề hay hỏi | Dịch vụ trọng tâm trong file |
|---|---|---|
| 1.1 Monitoring và alerting cho account/organization | Bật phát hiện mối đe dọa cho mọi account mới, gom cảnh báo về một chỗ | GuardDuty delegated admin, Security Hub, EventBridge |
| 1.2 Logging solutions | Nguồn log nào cho câu hỏi điều tra nào, lưu ở đâu, chuẩn hóa ra sao | CloudTrail organization trail, CloudTrail Lake, Security Lake (OCSF) |
| 1.3 Troubleshoot monitoring | Dashboard trống, thiếu finding, thiếu log | Region, delegated admin, suppression rule, quyền KMS khi export |
| 2.1 Thiết kế và kiểm thử IR plan | Runbook, chuẩn bị quyền truy cập khẩn cấp, tài khoản forensics | SSM Automation, Step Functions, AWS Security Incident Response |
| 2.2 Respond to security events | Cô lập, thu chứng cứ, xác định phạm vi, root cause | Detective, snapshot EBS, memory capture, revoke sessions |
| 3.2 Compute workloads | Quét lỗ hổng image, Lambda, runtime monitoring | Inspector, GuardDuty Runtime Monitoring |

Tình huống điển hình của SCS-C03: một công ty có hàng trăm account trong AWS Organizations, đội bảo mật trung tâm muốn **mọi account mới tự động được giám sát**, finding mức cao **tự kích hoạt playbook**, còn chứng cứ được lưu ở **account forensics riêng** mà đội ứng dụng không xóa được. File này đi theo đúng chuỗi đó: phát hiện → tổng hợp → điều tra → ngăn chặn → phục hồi → bài học. [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain1.html) · [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain2.html)

## 2. Đọc một finding và nhận diện bẫy

Ghi **account, Region, resource ID, provider, finding ID, first seen, last seen** trước khi ghép hai cảnh báo. Một tên role có thể xuất hiện ở nhiều tài khoản. Số lần một finding được cập nhật cũng khác với số tài nguyên bị ảnh hưởng.

Trong GuardDuty, xem finding loại `AttackSequence:` trước để nắm chuỗi sự kiện liên quan. Trong Security Hub, bắt đầu từ **exposure finding**, rồi truy về từng nguồn. Security Hub dùng OCSF trong giao diện/API thế hệ mới. Security Hub CSPM dùng ASFF cho control và tích hợp CSPM. Khi bộ lọc trả rỗng, xác định giao diện và schema đang đọc. [Exposure findings](https://docs.aws.amazon.com/securityhub/latest/userguide/exposure-findings.html) · [Tích hợp CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-internal-providers.html)

Một CVE Inspector gắn với image là đầu mối để cập nhật image. Để kết luận dữ liệu đã bị đọc cần chứng cứ hoạt động thích hợp, chẳng hạn CloudTrail S3 data events cho bucket liên quan nếu đã được ghi nhận trong khoảng cần xét. Macie có thể xác nhận loại dữ liệu trong bucket, còn lịch sử chia sẻ và tải object phải tra ở nguồn khác.

### 2.1 Amazon GuardDuty: nguồn dữ liệu và protection plans

GuardDuty là dịch vụ **regional**. Bật ở mỗi Region đang dùng, kể cả Region "không dùng", vì kẻ tấn công thường tạo tài nguyên ở Region ít ai nhìn. GuardDuty tự lấy dữ liệu từ luồng nội bộ của AWS; bạn **không cần** tự bật VPC Flow Logs hay trail để GuardDuty phân tích các foundational data sources, và việc đó cũng không tạo bản log nào trong account của bạn.

| Thành phần | Dữ liệu phân tích | Ví dụ phát hiện |
|---|---|---|
| Foundational | CloudTrail management events, VPC Flow Logs, Route 53 Resolver DNS query logs | API gọi từ IP bất thường, EC2 liên lạc domain đào coin |
| S3 Protection | CloudTrail S3 data events | Truy cập object bất thường, tắt Block Public Access đáng ngờ |
| EKS Protection | EKS audit logs | Truy cập Kubernetes API ẩn danh, tạo pod đặc quyền |
| Runtime Monitoring | Sự kiện runtime từ security agent trên EKS, ECS kể cả Fargate, EC2 | Process lạ, reverse shell, truy cập file nhạy cảm trong container |
| Malware Protection for EC2 | Quét agentless snapshot EBS khi có finding đáng ngờ hoặc quét theo yêu cầu | Trojan trên volume gắn với instance bị nghi |
| Malware Protection for S3 | Quét object mới tải lên bucket được chọn, có thể dùng không cần bật GuardDuty đầy đủ | File upload chứa mã độc, gắn tag kết quả quét lên object |
| RDS Protection | Login activity của database được hỗ trợ như Aurora | Đăng nhập brute force, đăng nhập thành công bất thường |
| Lambda Protection | Network activity logs của Lambda | Function gọi tới máy chủ command-and-control |

Danh sách engine và loại tài nguyên được hỗ trợ thay đổi theo thời gian; tra trang tính năng trước khi khẳng định trong thiết kế. [GuardDuty features](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-features-activation-model.html) · [Malware Protection for S3](https://docs.aws.amazon.com/guardduty/latest/ug/gdu-malware-protection-s3.html) · [Runtime Monitoring](https://docs.aws.amazon.com/guardduty/latest/ug/runtime-monitoring.html)

**Đọc tên finding.** Mẫu chung là `ThreatPurpose:ResourceTypeAffected/ThreatFamilyName.DetectionMechanism!Artifact`. Ví dụ `UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS` nghĩa là credential của instance role đang được dùng từ ngoài AWS, tức gần như chắc chắn đã bị đánh cắp. `CryptoCurrency:EC2/BitcoinTool.B!DNS` cho biết phát hiện đến từ DNS log. [Finding format](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-format.html)

**Extended Threat Detection.** GuardDuty tương quan nhiều tín hiệu, gồm cả API activity và runtime, trong cửa sổ thời gian để sinh finding `AttackSequence:`, chẳng hạn chuỗi xâm phạm credential IAM, chuỗi xâm phạm dữ liệu S3 hoặc chuỗi xâm phạm cluster EKS. Tính năng bật mặc định khi GuardDuty đang chạy; độ phủ cho EKS, ECS hay EC2 phụ thuộc protection plan tương ứng. Một attack sequence thường có severity cao nhất, kèm danh sách tín hiệu, tactic/technique MITRE ATT&CK và tài nguyên liên quan. [Extended Threat Detection](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-extended-threat-detection.html)

**Giảm nhiễu đúng cách.**
- **Suppression rule** là filter với action ARCHIVE. Finding khớp vẫn được tạo nhưng tự lưu trữ và **không** gửi tới Security Hub, Detective, S3 export hay EventBridge. Dùng cho hành vi đã được chấp nhận, ví dụ máy quét lỗ hổng nội bộ gây `Recon:EC2/Portscan`.
- **Trusted IP list** khiến GuardDuty không sinh finding cho hoạt động từ IP trong danh sách đối với nguồn được hỗ trợ. **Threat list** ngược lại, bổ sung IP xấu của riêng bạn. Trong mô hình multi-account, danh sách do account administrator quản lý áp dụng cho member. [Lists](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html)
- Không nên tắt cả protection plan chỉ vì một nguồn ồn; giảm nhiễu bằng filter hẹp theo tài nguyên/tag.

**Multi-account.** Management account của Organizations chỉ định **delegated administrator** cho GuardDuty, làm ở từng Region. Delegated admin bật auto-enable cho account mới và cấu hình protection plan tập trung. Member không tự tắt được GuardDuty khi được quản lý qua Organizations. [Managing accounts with Organizations](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html)

### 2.2 Amazon Inspector: lỗ hổng phần mềm và lộ diện mạng

| Loại quét | Cách hoạt động | Ghi chú đề thi |
|---|---|---|
| EC2 | Agent-based qua SSM Agent, hoặc agentless qua snapshot EBS trong chế độ hybrid | Instance không có SSM Agent vẫn có thể được quét agentless khi bật hybrid |
| Network reachability | Phân tích đường mạng từ internet tới port mở của EC2 | Không cần agent; dùng cho câu "port nào thực sự lộ ra ngoài" |
| ECR enhanced scanning | Quét image khi push và quét liên tục khi có CVE mới | Thay basic scanning của ECR; finding gắn image digest |
| Lambda standard | Dependency của function và layer | Phát hiện package có CVE |
| Lambda code scanning | Phân tích code ứng dụng tìm lỗi như injection, lộ credential | Bật riêng với Lambda standard |
| Code security | Quét repository mã nguồn tích hợp: SAST, SCA, IaC | Đưa phát hiện lên sớm, trước khi build image |
| CIS scans | Đánh giá OS của EC2 theo CIS Benchmarks, chạy theo lịch hoặc on-demand | Kết quả là báo cáo tuân thủ, khác CVE finding |
| SBOM export | Xuất SBOM dạng CycloneDX hoặc SPDX ra S3 | Cần bucket và KMS key cho phép Inspector ghi |

Inspector score điều chỉnh CVSS theo ngữ cảnh, ví dụ hạ điểm khi không có đường mạng khai thác. Trong pipeline CI/CD, công cụ `inspector-sbomgen` sinh SBOM và API quét SBOM cho phép chặn build trước khi image vào ECR. [Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html) · [SBOM export](https://docs.aws.amazon.com/inspector/latest/user/sbom-export.html) · [CIS scans](https://docs.aws.amazon.com/inspector/latest/user/scanning-cis.html) · [CI/CD](https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html)

### 2.3 Amazon Macie: dữ liệu nhạy cảm trong S3

- **Automated sensitive data discovery** lấy mẫu object trên toàn bộ bucket theo chu kỳ, tính **sensitivity score** cho từng bucket. Phù hợp khi cần bức tranh rộng với chi phí kiểm soát được.
- **Sensitive data discovery job** quét đầy đủ phạm vi bạn chọn, chạy một lần hoặc theo lịch. Phù hợp khi kiểm toán yêu cầu kết luận cho một bucket cụ thể.
- **Managed data identifiers** do AWS cung cấp: thẻ tín dụng, credential, PII theo quốc gia. **Custom data identifier** gồm regex, keyword, khoảng cách tối đa giữa keyword và match, ignore words; dùng cho mã nhân viên, mã hợp đồng nội bộ.
- **Allow list** bỏ qua chuỗi hoặc regex được biết là không nhạy cảm, ví dụ số điện thoại tổng đài công khai.
- Hai loại finding: **policy finding** như bucket bị public hoặc tắt mã hóa mặc định, và **sensitive data finding** như `SensitiveData:S3Object/Personal`.
- Macie cần đọc và giải mã object. Với SSE-KMS dùng customer managed key, key policy phải cho phép service-linked role của Macie. Object SSE-C không phân tích được. Sensitive data discovery results nên được ghi vào bucket S3 mã hóa bằng KMS để lưu dài hạn. [Macie](https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html) · [Custom identifiers](https://docs.aws.amazon.com/macie/latest/user/custom-data-identifiers.html) · [Allow lists](https://docs.aws.amazon.com/macie/latest/user/allow-lists.html)

### 2.4 Security Hub, Security Hub CSPM, Detective, Security Lake

**Security Hub CSPM** (tên mới của Security Hub thế hệ trước) chạy security controls dựa trên AWS Config, nên phải bật **AWS Config recorder** cho các resource type liên quan ở mỗi Region. Các standards thường gặp: AWS Foundational Security Best Practices (FSBP), CIS AWS Foundations Benchmark, PCI DSS, NIST SP 800-53. Tính năng then chốt:
- **Central configuration**: từ delegated admin ở home Region, tạo configuration policy bật standard/control cho OU hoặc account, gồm cả linked Regions.
- **Cross-Region aggregation**: gom finding từ linked Regions về aggregation Region.
- **Automation rules**: tự cập nhật trường finding như severity, workflow status, note khi khớp điều kiện, ví dụ hạ severity cho account sandbox.
- **Custom actions**: người phân tích chọn finding và gửi sự kiện tới EventBridge để chạy remediation có kiểm soát.
- Finding dạng ASFF; Security Hub thế hệ mới tương quan và hiển thị theo OCSF, sinh **exposure finding**. [Central configuration](https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html) · [Automation rules](https://docs.aws.amazon.com/securityhub/latest/userguide/automation-rules.html) · [Standards](https://docs.aws.amazon.com/securityhub/latest/userguide/standards-reference.html)

**Amazon Detective** dựng behavior graph từ CloudTrail, VPC Flow Logs, finding GuardDuty và các nguồn tùy chọn như EKS audit logs. Dùng khi cần trả lời "principal này đã làm gì, từ IP nào, có giống baseline không" và để xem finding groups. Detective không chặn gì; đó là công cụ root cause analysis. [Detective](https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html)

**Amazon Security Lake** chuẩn hóa log về **OCSF**, lưu Parquet trong S3 của account delegated admin, quản lý quyền bằng Lake Formation. Nguồn AWS gốc gồm CloudTrail, VPC Flow Logs, Route 53 Resolver query logs, Security Hub findings, EKS audit logs, AWS WAF logs; có thể thêm custom source đã chuyển sang OCSF. **Subscriber** có hai kiểu: **data access** nhận thông báo object mới qua SQS/HTTPS endpoint để SIEM kéo dữ liệu, và **query access** nhận quyền truy vấn qua Lake Formation để dùng Athena hoặc công cụ tương thích. Rollup Region gom dữ liệu từ các contributing Region. [Subscribers](https://docs.aws.amazon.com/security-lake/latest/userguide/subscriber-management.html) · [Sources](https://docs.aws.amazon.com/security-lake/latest/userguide/source-management.html)

### 2.5 CloudTrail Lake và AWS Security Incident Response

**CloudTrail Lake** lưu sự kiện trong event data store và cho phép truy vấn SQL trực tiếp, có thể tạo event data store cấp organization, chọn loại event và thời hạn lưu. Phù hợp khi đề yêu cầu "truy vấn SQL hoạt động API nhiều năm mà không dựng Athena/Glue". Trail ghi ra S3 kèm Athena vẫn là phương án phổ biến khi cần định dạng mở. Trước khi chọn cho dự án mới, đối chiếu trạng thái và mô hình giá hiện hành trên trang docs. [CloudTrail Lake](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html)

**AWS Security Incident Response** là dịch vụ có trả phí giúp phân loại finding từ GuardDuty và tích hợp Security Hub, quản lý case, phối hợp với AWS Customer Incident Response Team (CIRT) 24/7 khi cần, và chuẩn bị quyền truy cập cho các account được gắn qua Organizations. Đề thi dùng dịch vụ này khi yêu cầu "hỗ trợ ứng phó từ chuyên gia AWS và quy trình case tập trung", khác với AWS Support case thông thường hay Shield Response Team chỉ cho DDoS. [Security Incident Response](https://docs.aws.amazon.com/security-ir/latest/userguide/what-is.html)

## 3. Xử lý sự cố tại một cửa hàng và bài thực hành

```mermaid
flowchart LR
  G[GuardDuty] --> H[Security Hub]
  I[Inspector] --> H
  M[Macie] --> H
  C[Security Hub CSPM] --> H
  H --> T[Phân loại và giao chủ sở hữu]
  T --> D[Detective và CloudTrail]
  D --> P[Hồ sơ sự cố]
  L[Security Lake] --> Q[Athena theo thời gian]
  Q --> P
```

**Tình huống.** Đội trực nhận cảnh báo cho workload thanh toán. Lập timeline, ghi điều đã biết và câu hỏi còn mở. Người phụ trách IR quyết định phạm vi cô lập cùng chủ ứng dụng; người giữ chứng cứ lưu bản gốc có giới hạn truy cập, thời điểm thu thập, nguồn, checksum và lịch sử bàn giao. Sau khắc phục, đối chiếu phiên bản mới, mức phủ giám sát và thời điểm hết tái diễn. [AWS Security Incident Response Guide](https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/welcome.html)

**Bài tập ngoại tuyến.** Đọc bốn bản ghi giả lập cùng tài khoản và Region, thời gian UTC. Ghép theo định danh tài nguyên trước khi đọc đáp án.

| Giờ | Nguồn | Bản ghi |
|---|---|---|
| 08:00 | Inspector | Image digest D7 chạy trên workload W1 có package cần cập nhật |
| 08:04 | GuardDuty | Hoạt động bất thường liên quan role R1 của W1 |
| 08:05 | CloudTrail S3 data event | Session của R1 thực hiện GetObject thành công trên object O2 của bucket B2 |
| 08:08 | Macie | Object O3 trong cùng bucket B2 chứa dữ liệu nhạy cảm |

1. Viết ba dòng mô tả hoạt động, kết luận và điểm chưa biết. Nêu chứng cứ cần xin thêm để trả lời câu hỏi “R1 đã đọc object có dữ liệu nhạy cảm chưa?”.
2. Đối chiếu: có bằng chứng đọc O2. Finding phân loại là của **O3**. Muốn xác định nội dung O2 cần kết quả phân loại của đúng object/version. Muốn biết O3 từng bị đọc cần tra data events cho O3 trong phạm vi thời gian có log.
3. Giao xử lý package D7 cho chủ workload và điều tra session R1 cho đội IR. Ghi lý do giữ cả hai việc trong hồ sơ. Bài dùng bốn bản ghi trên trang, không tạo tài nguyên và không cần dọn.

### 3.1 Kiến trúc playbook tự động trong Organizations

```mermaid
flowchart TB
  subgraph Member["Account ứng dụng"]
    EC2[EC2 bị nghi]
    GDm[GuardDuty member]
  end
  subgraph SecTool["Account Security Tooling - delegated admin"]
    GDa[GuardDuty admin]
    EB[EventBridge rule severity cao]
    SF[Step Functions playbook]
    L1[Lambda cô lập SG]
    SSM[SSM Automation thu memory]
  end
  subgraph Forensic["Account Forensics"]
    SNAP[Snapshot EBS đã chia sẻ]
    S3F[S3 Object Lock chứng cứ]
  end
  GDm --> GDa
  GDa --> EB
  EB --> SF
  SF --> L1
  SF --> SSM
  L1 --> EC2
  SSM --> S3F
  SF --> SNAP
  SF --> T[SNS và ticket cho đội IR]
```

Thứ tự playbook cho EC2 bị nghi xâm phạm, theo hướng dẫn IR của AWS:

1. **Ghi nhận**: lưu metadata instance, tag `IR-Case=<mã>`, `IR-Status=quarantined`. Bật termination protection để không ai lỡ terminate.
2. **Tách khỏi dịch vụ**: detach khỏi Auto Scaling group, nếu không ASG có thể thay thế và terminate instance; deregister khỏi target group.
3. **Cô lập mạng**: security group theo dõi kết nối (tracked). Đổi sang SG không có rule **chưa cắt** kết nối đang tồn tại. Cách được khuyến nghị: gán trước một SG cho phép mọi lưu lượng để các kết nối chuyển thành untracked, sau đó gán SG cô lập không có rule. Có thể bổ sung NACL nhưng NACL tác động cả subnet. [Connection tracking](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html)
4. **Thu dữ liệu volatile**: memory capture qua SSM Run Command bằng công cụ như AVML/LiME, ghi ra S3 forensics. Làm **trước** khi stop instance vì stop làm mất RAM.
5. **Thu dữ liệu bền**: snapshot mọi EBS volume, sao chép sang account forensics. Snapshot mã hóa bằng AWS managed key `aws/ebs` không chia sẻ được; cần re-encrypt bằng customer managed key và cấp quyền key cho account forensics.
6. **Xử lý credential**: thu hồi session của instance role bị lộ, xoay vòng secret mà instance từng đọc.
7. **Điều tra và phục hồi**: phân tích trong account forensics, dựng lại workload từ AMI sạch, không "vá tại chỗ" máy bị nhiễm.

AWS có giải pháp mẫu **Automated Forensics Orchestrator for Amazon EC2** triển khai Step Functions cho các bước thu thập trên. [IR Guide - Containment](https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/containment.html) · [Automated Forensics Orchestrator](https://aws.amazon.com/solutions/implementations/automated-forensic-orchestrator-for-amazon-ec2/)

### 3.2 Lab CLI: GuardDuty sample findings → EventBridge → SNS, kèm suppression rule

**Cảnh báo chi phí.** GuardDuty có thời gian dùng thử cho account/Region chưa từng bật, sau đó tính phí theo khối lượng dữ liệu phân tích. Sample finding không tính phí phân tích riêng. SNS email trong lab gần như không tốn phí. Nếu account đã có detector do tổ chức quản lý, **không** xóa detector; chỉ dọn rule, topic và filter bạn tạo. Dùng account sandbox.

```bash
export AWS_REGION=ap-southeast-1
# 1. Lấy detector có sẵn hoặc tạo mới cho lab
D=$(aws guardduty list-detectors --query 'DetectorIds[0]' --output text)
if [ "$D" = "None" ]; then
  D=$(aws guardduty create-detector --enable --query DetectorId --output text); CREATED=yes
fi
# 2. Topic SNS nhận cảnh báo
TOPIC=$(aws sns create-topic --name lab-gd-high --query TopicArn --output text)
aws sns subscribe --topic-arn "$TOPIC" --protocol email --notification-endpoint you@example.com
ACC=$(aws sts get-caller-identity --query Account --output text)
aws sns set-topic-attributes --topic-arn "$TOPIC" --attribute-name Policy --attribute-value \
'{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"events.amazonaws.com"},"Action":"sns:Publish","Resource":"'"$TOPIC"'"}]}'
# 3. Rule EventBridge cho finding severity >= 7
aws events put-rule --name lab-gd-high --event-pattern \
'{"source":["aws.guardduty"],"detail-type":["GuardDuty Finding"],"detail":{"severity":[{"numeric":[">=",7]}]}}'
aws events put-targets --rule lab-gd-high --targets "Id=sns,Arn=$TOPIC"
# 4. Sinh sample findings: một loại severity cao, một loại thấp
aws guardduty create-sample-findings --detector-id "$D" \
  --finding-types "UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS" "Recon:EC2/PortProbeUnprotectedPort"
aws guardduty list-findings --detector-id "$D" \
  --finding-criteria '{"Criterion":{"service.additionalInfo.sample":{"Eq":["true"]}}}'
```

5. Xác nhận email subscription, rồi chờ email cho finding severity cao. Finding `Recon:` thường có severity thấp hơn nên không vượt ngưỡng.
6. Tạo suppression rule cho loại `Recon:EC2/PortProbeUnprotectedPort`, chạy lại create-sample-findings, rồi kiểm tra finding mới có trạng thái archived.

```bash
aws guardduty create-filter --detector-id "$D" --name lab-suppress-portprobe --action ARCHIVE \
  --finding-criteria '{"Criterion":{"type":{"Eq":["Recon:EC2/PortProbeUnprotectedPort"]}}}'
aws guardduty list-findings --detector-id "$D" \
  --finding-criteria '{"Criterion":{"service.archived":{"Eq":["true"]}}}'
```

**Nghiệm thu.** Bạn nhận email cho finding credential exfiltration; finding port probe mới bị archive. Giải thích vì sao finding đã archive sẽ không kích hoạt playbook.

**Dọn tài nguyên.**

```bash
aws events remove-targets --rule lab-gd-high --ids sns
aws events delete-rule --name lab-gd-high
aws sns delete-topic --topic-arn "$TOPIC"
aws guardduty delete-filter --detector-id "$D" --filter-name lab-suppress-portprobe
[ "$CREATED" = "yes" ] && aws guardduty delete-detector --detector-id "$D"
```

### 3.3 Đoạn lệnh tham khảo cho containment, chỉ dùng trên instance lab

```bash
I=i-0123456789abcdef0
aws ec2 modify-instance-attribute --instance-id "$I" --disable-api-termination
aws ec2 create-tags --resources "$I" --tags Key=IR-Case,Value=CASE-001 Key=IR-Status,Value=quarantined
aws autoscaling detach-instances --instance-ids "$I" --auto-scaling-group-name app-asg --no-should-decrement-desired-capacity
aws ec2 modify-instance-attribute --instance-id "$I" --groups sg-allow-all-temp
aws ec2 modify-instance-attribute --instance-id "$I" --groups sg-isolation-no-rules
for v in $(aws ec2 describe-volumes --filters Name=attachment.instance-id,Values="$I" --query 'Volumes[].VolumeId' --output text); do
  aws ec2 create-snapshot --volume-id "$v" --description "CASE-001 $I" \
    --tag-specifications 'ResourceType=snapshot,Tags=[{Key=IR-Case,Value=CASE-001}]'
done
```

Thay ID bằng tài nguyên lab của bạn. Snapshot tính phí lưu trữ cho đến khi bị xóa; khi dọn lab, xóa snapshot, terminate instance lab sau khi tắt termination protection và xóa hai security group tạm.

## 4. Tích hợp và bàn giao

| Điểm bàn giao | Hành động phân tích | Dấu hiệu đúng |
|---|---|---|
| Security Hub → đội trực | Gom các finding nguồn theo tài nguyên và exposure | Ticket có ARN/ID, Region, mốc thời gian và liên kết bằng chứng |
| Detective → CloudTrail | Từ entity trong graph, đối chiếu principal và thời gian trong sự kiện gốc | Phân biệt được bên gọi, API và kết quả |
| Security Lake → Athena | Chọn dataset, account, Region và partition thời gian | Ghi query cùng khoảng thời gian để đồng nghiệp tái kiểm tra |
| Inspector → đội phát hành | Đối chiếu digest có finding với digest đang chạy | Kiểm tra đánh giá mới cho artifact thay thế |

### 4.1 Luồng tích hợp cần thuộc

| Nguồn → Đích | Cơ chế | Lưu ý |
|---|---|---|
| GuardDuty, Inspector, Macie → EventBridge | Mỗi dịch vụ phát event cho finding mới/cập nhật | GuardDuty gửi finding mới gần như ngay; tần suất gửi finding cập nhật cấu hình được trên detector |
| GuardDuty → S3 | Export findings tới bucket, bắt buộc KMS key | Key policy phải cho GuardDuty dùng key; bucket policy cho phép ghi |
| Security Hub CSPM → EventBridge | Event "Security Hub Findings - Imported" và custom action | Dùng custom action khi muốn người phân tích duyệt trước khi remediate |
| EventBridge → Step Functions → Lambda/SSM | Playbook nhiều bước, có retry, có bước chờ duyệt | Chọn Step Functions khi cần trạng thái, nhánh và phê duyệt thủ công |
| Security Hub → Systems Manager OpsCenter | Tạo OpsItem cho finding để theo dõi xử lý | Phù hợp câu "quản lý vấn đề vận hành tập trung" |
| Security Lake → SIEM bên thứ ba | Subscriber data access hoặc query access | Dữ liệu ở OCSF, giảm công parse |
| CloudTrail → CloudWatch Logs → metric filter | Báo động API nhạy cảm như ConsoleLogin của root | CIS controls trong Security Hub CSPM kiểm tra các alarm này |
| AWS Config → conformance pack/remediation | Rule phát hiện cấu hình sai, SSM Automation khắc phục | Đây là "detective + corrective control" cho cấu hình |

### 4.2 Phản ứng khi credential IAM bị lộ

| Loại credential | Hành động ngăn chặn | Điều thường bị quên |
|---|---|---|
| Access key IAM user | Deactivate key, tạo key mới cho chủ sở hữu hợp lệ, sau đó xóa key cũ | Tra CloudTrail mọi API của key; tìm user, role, access key, Lambda, EC2 mới do kẻ tấn công tạo |
| Session của IAM role, kể cả instance role | Dùng **Revoke active sessions** của role: IAM gắn inline policy `AWSRevokeOlderSessions` deny mọi action với điều kiện `aws:TokenIssueTime` trước thời điểm thu hồi | Session cấp sau thời điểm thu hồi vẫn hợp lệ; phải loại bỏ nguồn bị lộ, ví dụ instance nhiễm, nếu không kẻ tấn công lấy lại credential mới |
| Credential instance bị dùng ngoài AWS | Revoke sessions, cô lập instance; cân nhắc điều kiện `aws:EC2InstanceSourceVPC` và `aws:EC2InstanceSourcePrivateIPv4` trong policy để credential chỉ dùng được từ instance gốc | GuardDuty `InstanceCredentialExfiltration` là dấu hiệu kích hoạt |
| Root user | Đổi mật khẩu, kiểm tra MFA, xóa access key của root nếu có, liên hệ AWS Support | Với Organizations, có thể quản lý tập trung root access và loại bỏ root credential của member |
| Người dùng IAM Identity Center | Vô hiệu hóa user ở identity source, xóa quyền permission set | Session đang hoạt động có thể còn hiệu lực tới khi hết hạn; kết hợp deny theo thời gian cấp token nếu cần |

[Revoking role sessions](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html) · [Compromised credentials playbook](https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/appendix-b-incident-response-playbooks.html)

Mẫu policy deny theo thời điểm cấp token:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Deny",
    "Action": "*",
    "Resource": "*",
    "Condition": {"DateLessThan": {"aws:TokenIssueTime": "2026-12-01T08:00:00Z"}}
  }]
}
```

## 5. Chọn kiến trúc theo câu hỏi

- Kiểm toán viên cần bằng chứng control đã được đánh giá cho nhiều tài khoản. Dùng Security Hub CSPM, lưu control ID, trạng thái và phạm vi Region. Nếu cần chi tiết thay đổi cấu hình, lần theo AWS Config.
- Đội IR cần truy vết các bên đã tương tác với một role trong một cửa sổ thời gian. Dùng Detective để tìm liên hệ và CloudTrail để xác nhận API. Nếu đã thu đủ log vào Security Lake, dùng Athena đối chiếu trên nhiều tài khoản.
- Đội dữ liệu cần phân loại một tập object trước khi chia sẻ. Chọn Macie cho nhu cầu phát hiện nội dung nhạy cảm; kiểm tra quyền chia sẻ bằng IAM và chính sách của bucket. [Bản đồ IAM trong repo](../IAM_Identity_and_Access_Management.md)

### 5.1 Ma trận quyết định chi tiết

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Phát hiện EC2 liên lạc với IP/domain độc hại, không cài agent | GuardDuty foundational | Inspector tìm CVE, không phân tích hành vi mạng |
| Phát hiện process lạ trong container ECS Fargate | GuardDuty Runtime Monitoring | Foundational chỉ thấy flow/DNS/API, không thấy process |
| Quét file người dùng upload vào S3 trước khi xử lý | GuardDuty Malware Protection for S3 | Macie tìm dữ liệu nhạy cảm, không tìm malware |
| Tìm CVE trong image trước và sau khi push ECR | Inspector ECR enhanced scanning + SBOM trong CI | GuardDuty không quét package |
| Tìm số thẻ tín dụng trong hàng nghìn bucket với chi phí thấp | Macie automated sensitive data discovery | Job quét toàn bộ tốn hơn nếu chỉ cần ước lượng rủi ro |
| Mã nội bộ dạng EMP-123456 cần được coi là nhạy cảm | Macie custom data identifier | Managed identifier không biết định dạng riêng |
| Bật cùng bộ standard cho mọi OU, mọi Region, tự áp dụng cho account mới | Security Hub CSPM central configuration | Bật thủ công từng account không bền khi account mới xuất hiện |
| Tìm nguyên nhân gốc: role làm gì, từ đâu, khác baseline thế nào | Detective | CloudTrail Event History chỉ có management events trong khoảng ngắn, không có graph |
| SIEM bên thứ ba cần log chuẩn hóa từ nhiều account | Security Lake với subscriber | Tự viết Lambda parse từng nguồn tốn công vận hành |
| Truy vấn SQL hoạt động API cấp tổ chức, lưu dài hạn, ít hạ tầng | CloudTrail Lake | Event History không đủ thời gian lưu và không có SQL |
| Playbook có nhánh, retry, chờ người phê duyệt | Step Functions | Một Lambda dài khó quản lý trạng thái và timeout |
| Cần chuyên gia AWS hỗ trợ điều tra sự cố bảo mật 24/7 | AWS Security Incident Response | Shield Response Team chỉ cho sự kiện DDoS với Shield Advanced |

### 5.2 Bẫy thi

| # | Tình huống và từ khóa | Đáp án đúng | Distractor và lý do sai |
|---|---|---|---|
| 1 | "Bật GuardDuty nhưng không thấy finding cho hoạt động ở Region khác" | Bật GuardDuty ở mọi Region, dùng delegated admin auto-enable | "Bật VPC Flow Logs": GuardDuty không cần bạn bật Flow Logs; vấn đề là phạm vi Region |
| 2 | "Máy quét lỗ hổng nội bộ liên tục tạo finding Recon, cần giảm nhiễu nhưng vẫn giữ phát hiện khác" | Suppression rule hẹp theo loại finding và IP/instance của máy quét | "Tắt GuardDuty cho VPC đó" hoặc "trusted IP list cho cả dải mạng": mất phát hiện cho các mối đe dọa thật |
| 3 | "Credential của instance role bị dùng từ IP ngoài AWS" | Revoke active sessions của role, cô lập instance, điều tra | "Xóa role": phá ứng dụng và không xóa được session đã cấp; "đổi access key": role không có access key dài hạn |
| 4 | "Đổi SG sang SG không có rule nhưng kết nối reverse shell vẫn còn" | Kết nối tracked vẫn tồn tại; dùng chiến lược SG cho phép tất cả rồi chuyển sang SG cô lập, hoặc NACL | "Security group bị lỗi": SG hoạt động đúng thiết kế connection tracking |
| 5 | "Cần thu bằng chứng trước khi tắt instance" | Memory capture trước, sau đó snapshot EBS | "Stop instance rồi snapshot": stop làm mất dữ liệu bộ nhớ |
| 6 | "Chia sẻ snapshot cho account forensics bị lỗi" | Snapshot đang dùng aws/ebs; copy với customer managed key và cấp quyền key | "Bật public snapshot": vi phạm bảo mật và vẫn không giải quyết key |
| 7 | "Security Hub CSPM không đánh giá control cho resource" | Bật AWS Config recorder cho resource type đó ở Region tương ứng | "Bật thêm standard": standard vẫn dựa vào Config |
| 8 | "Dữ liệu phải ở định dạng chuẩn mở để SIEM và Athena dùng chung" | Security Lake với OCSF | "Gửi tất cả vào CloudWatch Logs": không chuẩn hóa schema |
| 9 | "Finding đã bị suppression rule nhưng playbook vẫn cần chạy" | Thu hẹp suppression rule; finding archive bởi suppression không tới EventBridge | "Thêm target EventBridge": event không được phát nên target không giúp |
| 10 | "Macie không phân loại object được mã hóa" | Cấp quyền dùng KMS key cho service-linked role của Macie; SSE-C không hỗ trợ | "Tăng quyền IAM cho người chạy job": Macie dùng service-linked role |
| 11 | "Chặn build khi image có CVE critical" | Inspector quét SBOM trong pipeline, fail build theo ngưỡng | "Chỉ dựa vào ECR scan on push": phát hiện sau khi image đã vào registry |
| 12 | "Ngăn đội ứng dụng xóa bằng chứng" | Account forensics riêng, SCP hạn chế, S3 Object Lock | "IAM policy trong account ứng dụng": admin của account đó có thể sửa policy |

## 6. Chi phí gắn với độ phủ

Lập bảng theo cặp account–Region và loại telemetry. Chi phí thay đổi theo protection plan của GuardDuty, loại tài nguyên Inspector quét, lượng dữ liệu Macie phân tích và dung lượng Security Lake lưu. Với truy vấn Athena, so sánh bytes scanned trên cùng khoảng thời gian trước và sau khi thêm điều kiện partition. Đối với dữ liệu điều tra, thống nhất thời hạn lưu với chủ dữ liệu trước khi rút ngắn vòng đời. [Security Lake](https://docs.aws.amazon.com/security-lake/latest/userguide/what-is-security-lake.html)

### 6.1 Đòn bẩy chi phí theo dịch vụ

| Dịch vụ | Yếu tố tính phí chính | Cách tối ưu không làm mất phát hiện |
|---|---|---|
| GuardDuty | Khối lượng event/log được phân tích theo nguồn và protection plan, số tài nguyên/vCPU với Runtime Monitoring, dung lượng quét malware | Dùng trang Usage của GuardDuty để thấy nguồn tốn nhất; bật Runtime Monitoring cho workload quan trọng trước; không tắt foundational |
| Inspector | Số instance, image, function được quét và số lần quét lại | Đặt ECR re-scan duration phù hợp, xóa image cũ không dùng qua lifecycle policy |
| Macie | Số bucket được giám sát và GB dữ liệu được phân tích | Ưu tiên automated discovery lấy mẫu; job đầy đủ chỉ cho bucket có sensitivity score cao |
| Security Hub CSPM | Số lần kiểm tra control và số finding ingest | Tắt control không áp dụng; giảm Config recording cho resource type không cần |
| Security Lake | GB ingest và chuẩn hóa, lưu trữ S3 | Chọn nguồn cần thiết, đặt lifecycle chuyển lớp lưu trữ và hết hạn theo chính sách |
| Detective | Khối lượng dữ liệu đưa vào behavior graph | Dùng có chủ đích cho account quan trọng |
| CloudTrail Lake | Dung lượng ingest và lưu, dữ liệu quét khi truy vấn | Chọn đúng event type; giới hạn khoảng thời gian trong SQL |

Hầu hết dịch vụ có thời gian dùng thử và trang ước tính chi phí trong console; dùng chúng trước khi bật toàn tổ chức. Không suy diễn đơn giá từ tài liệu cũ; xem [GuardDuty pricing](https://aws.amazon.com/guardduty/pricing/), [Inspector pricing](https://aws.amazon.com/inspector/pricing/), [Macie pricing](https://aws.amazon.com/macie/pricing/), [Security Hub pricing](https://aws.amazon.com/security-hub/pricing/).

Chi phí sự cố cũng là FinOps: một access key lộ dùng để chạy EC2 đào coin có thể tạo hóa đơn lớn trong vài giờ. Đặt AWS Budgets và Cost Anomaly Detection như một tín hiệu phát hiện bổ sung.

## 7. Chẩn đoán khi thiếu bằng chứng

| Triệu chứng | Phép kiểm tra đầu tiên | Cách diễn giải |
|---|---|---|
| Xem finding tại tài khoản nguồn nhưng dashboard trống | Account quản trị, Region tổng hợp, Region nguồn, bộ lọc, trạng thái tích hợp | Dashboard thiếu dữ liệu chưa đủ để kết luận tài nguyên an toàn |
| Event History không có GetObject | Loại event, cấu hình thu S3 data events, lúc bắt đầu ghi và nơi lưu | Tra đúng kho log của trail hoặc event data store có thu loại event đó |
| Phân loại Macie chưa có trên một object | Object có nằm trong phạm vi lần quét, Macie có thể đọc và giải mã hay không | Ghi “chưa xác minh” đến khi có kết quả đúng object |
| Log tập trung đến trễ | So sánh event time với ingestion time và trạng thái nguồn | Mở rộng cửa sổ truy vấn, ghi thời điểm chốt timeline |

### 7.1 Thêm triệu chứng thường gặp

| Triệu chứng | Nguyên nhân hay gặp | Cách xử lý |
|---|---|---|
| Rule EventBridge không bắn khi có finding GuardDuty | Rule tạo ở Region khác Region của finding, pattern sai `detail-type`, hoặc finding bị suppression | Tạo rule ở đúng Region hoặc dùng Security Hub aggregation; kiểm tra pattern bằng test-event-pattern |
| SNS không nhận message từ EventBridge | Topic policy không cho `events.amazonaws.com` publish; topic mã hóa bằng KMS key mà EventBridge không được dùng | Sửa topic policy và key policy |
| Export GuardDuty findings sang S3 thất bại | Key policy KMS hoặc bucket policy thiếu quyền cho GuardDuty | Theo đúng mẫu policy trong docs export findings |
| Inspector báo instance "unmanaged" | SSM Agent không chạy, thiếu instance profile có quyền SSM, không có đường tới endpoint SSM | Sửa SSM hoặc bật quét agentless |
| Member account không thấy trong delegated admin | Chưa auto-enable, account được thêm trước khi bật, hoặc sai Region | Bật lại cho member hiện có, kiểm tra từng Region |
| Security Hub CSPM control "No data" | Config recorder tắt hoặc không ghi resource type | Bật recorder, đợi đánh giá |
| Snapshot chia sẻ không thấy ở account forensics | Snapshot mã hóa key không chia sẻ được hoặc chia sẻ sai Region | Copy với customer managed key, chia sẻ key, kiểm tra Region |
| Revoke sessions nhưng hoạt động độc hại tiếp diễn | Kẻ tấn công vẫn lấy session mới từ nguồn bị nhiễm hoặc có access key/user khác | Cô lập nguồn, rà mọi principal mới tạo trong CloudTrail |

## 8. Điều tra chuyên sâu và khôi phục quyền truy cập máy

### 8.1 Phạm vi pentest, DDoS Simulation và AWS Abuse Report

**Nguồn:** SCS · Section 04 · Lectures 051–061. Transcript là nguồn tình huống; chính sách kiểm thử phải theo bản hiện hành.

- **Penetration Testing:** khóa học nêu 8 nhóm EC2/NAT/ELB, RDS, CloudFront, Aurora, API Gateway, Lambda/Lambda@Edge, Lightsail và Beanstalk. Danh sách hiện hành đã mở rộng, gồm cả ECS/Fargate, OpenSearch, FSx và các dịch vụ khác. Chỉ kiểm thử tài sản được ủy quyền; không suy rộng quyền test ứng dụng thành quyền đánh giá hạ tầng AWS. C2 cần phê duyệt trước. DNS zone walking/hijacking, flooding và takeover nằm trong hoạt động bị cấm theo chính sách. [AWS pentest policy](https://aws.amazon.com/security/penetration-testing/)
- **DDoS Simulation:** dùng AWS DDoS Test Partner đã được duyệt; target phải thuộc tài khoản sở hữu có Shield Advanced và đáp ứng điều kiện protected resource hoặc API Gateway edge-optimized. Không phát traffic từ tài nguyên AWS. Chính sách hiện hành giới hạn 20 Gbit/s, 5 triệu packet/s cho CloudFront hoặc 50.000 packet/s cho tài nguyên khác, và 50.000 request/s. Đối tác tuân thủ điều kiện không cần xin phép riêng từng đợt; ngoại lệ cần quy trình phê duyệt trước, không đồng nhất việc này với yêu cầu liên hệ SRT cho mọi test. [DDoS testing policy](https://aws.amazon.com/security/ddos-simulation-testing/)
- **AWS Abuse Report:** lưu case ID, thời gian UTC, account/Region, resource/IP và bằng chứng hoạt động. Xác minh thông báo qua kênh AWS chính thức, điều tra workload/credential liên quan, phản hồi biện pháp đã xử lý và theo dõi case. AWS Health → EventBridge → hệ thống trực giúp không bỏ sót thông báo; không coi “24 giờ” trong lecture là SLA chung cho mọi case.

### 8.2 Bằng chứng nào trả lời được câu hỏi nào?

**Nguồn:** SCS · Sections 03–04 · Lectures 007–012, 023, 031–036, 043–049, 053–054.

| Câu hỏi | Luồng điều tra | Giới hạn cần nhớ |
|---|---|---|
| Account nào chưa có độ phủ GuardDuty? | Đối chiếu organization inventory với membership, detector, Region và protection plans; delegated admin không đồng nghĩa mọi Region/plan đã sẵn sàng | GuardDuty lấy telemetry nền độc lập với log khách tự xuất; thiếu log group Flow Logs không chứng minh GuardDuty thiếu nguồn |
| Finding nào liên quan cùng principal/instance? | Detective behavior graph: pivot từ finding sang role/session, IP và cửa sổ thời gian | Graph giúp điều tra; finding tương quan không tự chứng minh nguyên nhân |
| Kiểm tra cấu hình hay attack path? | Security Hub CSPM dùng controls/standards và ASFF; Security Hub mới tương quan exposure/attack path với OCSF | Lecture 010 gọi bản cũ là Security Hub; không dùng API/format hai thế hệ thay nhau |
| Ai sửa policy hoặc tắt logging? | Organization trail → S3 log archive → Athena, lọc thời gian/account/eventSource/eventName và session issuer | Event history không thay kho lưu dài hạn; data events phải có selector phù hợp |
| Host nào trao đổi nhiều nhất? | Flow Logs hoặc Resolver logs → CloudWatch Contributor Insights, nhóm theo IP/domain và đếm hoặc tổng byte | Top contributor là tín hiệu ưu tiên điều tra, chưa phải bằng chứng tấn công |
| Có đường mạng trái yêu cầu không? | VPC Network Access Analyzer: Network Access Scope mô tả đường cần tìm và ngoại lệ, phân tích cấu hình SG/NACL/routes | Phân tích đường có thể tồn tại; không gửi packet và không chứng minh ứng dụng đang lắng nghe |
| Cần payload packet? | Traffic Mirroring từ ENI được hỗ trợ → appliance sau NLB; nhiều công cụ khác nhau có thể qua packet broker | Flow Logs chỉ có metadata; packet mã hóa vẫn cần cơ chế giải mã phù hợp |

Traffic Mirroring tập trung qua peering/TGW cần kiểm tra đường tới collector, VXLAN, MTU, capacity và chi phí truyền; collector mới là nơi giải mã/phân tích/xuất capture sang S3. Không cấu hình S3 làm mirror target trực tiếp. Flow Logs không ghi mọi loại lưu lượng: ví dụ IMDS, Amazon DNS, DHCP và Time Sync; dùng nguồn telemetry tương ứng thay vì kết luận “không có hoạt động”.

**Route 53 Query Logging:** public hosted-zone query logs gửi CloudWatch Logs tại `us-east-1`; đó là truy vấn tới authoritative DNS, không phải mọi query của EC2. Resolver query logging là theo Region/VPC, hỗ trợ CloudWatch Logs/S3/Firehose và chia sẻ cấu hình qua RAM. Cache DNS khiến một số lần phân giải không sinh bản ghi mới. OpenSearch VPC domain cần đường mạng và SG trước khi xét domain policy rồi fine-grained access control; IAM authentication cần SigV4, trong khi internal user database có luồng basic auth riêng.

**CloudTrail Data Lake trong lecture 031** là pattern trail → S3 → Athena. Không đồng nhất thuật ngữ này với **CloudTrail Lake [Legacy / Maintenance]**, vốn đã được ghi nhận không nhận khách mới trong [bản cập nhật dịch vụ](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md). Xem [phân biệt dịch vụ và format](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html).

### 8.3 Tách containment khỏi bảo toàn chứng cứ

Với EC2 nghi bị xâm nhập, ghi nhận instance/ENI/volume/role, thời gian và ticket; điều phối ASG/ELB để instance không bị tự thay thế trước khi thu chứng cứ. Termination protection của EC2 không đủ để ngăn Auto Scaling terminate. Chụp EBS không giữ RAM; nếu cần chứng cứ volatile, quy trình thu RAM phải đi trước thao tác stop, với công cụ đã chuẩn bị và quyền được giới hạn.

Quarantine SG hạn chế kết nối mới nhưng **không bảo đảm cắt ngay flow đã được connection tracking theo dõi**; thiết kế containment phải xét kết nối đang mở và đường quản trị/thu chứng cứ. Phân tích trên bản sao snapshot, lưu chuỗi bàn giao và hash artifact. Với S3, đối chiếu CloudTrail data events nếu đã bật; với RDS, bổ sung DB audit log vì CloudTrail không thể hiện toàn bộ SQL. Với container, bảo toàn image digest, task/pod metadata và logs trước khi workload bị thay.

Credential bị lộ cần xử lý cả khóa dài hạn lẫn STS session đã phát hành. Đổi trust policy ngăn lần assume tiếp theo nhưng không tự hủy session hiện hữu; xem [STS và thu hồi phiên](Identity_Federation_Access_Control_Advanced.md). Phạm vi điều tra gồm persistence như user/role/key mới, policy bị sửa và tài nguyên ở Region ít dùng.

### 8.4 EC2 key pair, Serial Console và EC2 Rescue

**Nguồn:** SCS · Section 04 · Lectures 055–060.

| Tình huống | Cách tiếp cận | Điều kiện/bẫy |
|---|---|---|
| Private SSH key lộ | Thay public key trong `authorized_keys` của đúng OS user; rà soát AMI và automation cài key | Xóa EC2 key pair trên console không xóa public key trên máy; SSH chứng minh sở hữu private key bằng chữ ký, không gửi private key cho server |
| Linux mất key, SSM còn hoạt động | Session Manager/Run Command qua đường quản trị đã cấu hình để sửa key | Cần IAM, agent và connectivity tương ứng; không mặc định mọi máy có SSM |
| Linux SSH/network hỏng | EC2 Serial Console để sửa boot/network/sshd, hoặc cứu offline EBS trên helper instance cùng AZ | Serial Console cần instance/Region hỗ trợ, bật account access và IAM; OS login có điều kiện riêng, không phụ thuộc SG/đường mạng của instance |
| Linux không còn đường truy cập | Snapshot trước; stop, tháo root EBS, mount trên helper, sửa file rồi gắn lại đúng thiết bị | Xét KMS, filesystem và owner/mode; stop có thể mất instance-store data. Sửa user data không bảo đảm cloud-init tự chạy lại ở mọi lần boot |
| Windows mất Administrator password | Chọn runbook ResetAccess hoặc EC2Rescue theo EC2Config/EC2Launch/EC2Launch v2 của AMI | Không áp đường dẫn/config của agent đời cũ cho mọi Windows AMI; bảo vệ mật khẩu và artifact khôi phục |
| Cần chẩn đoán OS | EC2Rescue Linux: boot, kernel, SSH và log; Windows: boot, registry, RDP/firewall và log | Bản thu thập/chẩn đoán khác bản sửa tự động; xem tham số runbook trước khi chạy |

Ví dụ **chỉ đọc** để xem điều kiện và tham số của runbook trong Region đang chọn:

```bash
aws ssm describe-document --name AWSSupport-ResetAccess
aws ssm get-document --name AWSSupport-ResetAccess --document-format JSON
aws ec2 get-serial-console-access-status
```

Đối chiếu [Serial Console](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html) và [AWSSupport-ResetAccess](https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-resetaccess.html); runbook có thể dùng helper instance, nên không suy diễn rằng mọi máy đích bắt buộc đang online với SSM.

## 9. Tự kiểm tra

- [ ] Nêu một câu hỏi cho GuardDuty, Inspector và Macie; chỉ ra loại chứng cứ mỗi dịch vụ tạo ra.
- [ ] Phân biệt exposure finding, control finding, raw event và đối chiếu chúng bằng tài nguyên cùng mốc thời gian.
- [ ] Dựa vào bốn bản ghi mẫu, chỉ ra kết luận nào phải hoãn và cần xin thêm bằng chứng nào.
- [ ] Giải thích lý do bản ghi forensics cần checksum, dấu thời gian và lịch sử người truy cập. [CloudWatch và CloudTrail trong repo](../CloudWatch_CloudTrail_Observability.md)

- [ ] Liệt kê foundational data sources của GuardDuty và protection plan cần cho EKS, Fargate, S3 upload, Aurora login, Lambda.
- [ ] Giải thích khác nhau giữa suppression rule, trusted IP list và archive thủ công.
- [ ] Đọc tên finding `UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS` và đề xuất ba bước phản ứng đầu tiên.
- [ ] Phân biệt Inspector EC2 agent-based và agentless, Lambda standard và code scanning, CIS scan và CVE finding.
- [ ] Chọn giữa Macie automated discovery và discovery job; viết một custom data identifier và một allow list.
- [ ] Nêu điều kiện tiên quyết để Security Hub CSPM đánh giá control và cách central configuration áp cho OU.
- [ ] Phân biệt subscriber data access và query access của Security Lake.
- [ ] Viết thứ tự playbook EC2: tag, termination protection, detach ASG, cô lập SG đúng cách, memory capture, snapshot, chia sẻ sang account forensics.
- [ ] Giải thích cơ chế `AWSRevokeOlderSessions` và vì sao chỉ revoke là chưa đủ.
- [ ] Hoàn thành lab GuardDuty → EventBridge → SNS và đã dọn tài nguyên.
- [ ] Nêu khi nào dùng AWS Security Incident Response, khi nào dùng Shield Response Team.

Liên kết thêm: [IAM](../IAM_Identity_and_Access_Management.md) · [KMS](../KMS_Security_Encryption.md) · [Governance đa account](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) · [Vận hành tự động](../Development_and_Operations/CloudOps_Operations_Automation.md) · [Bảo vệ dữ liệu](Data_Protection_Secrets_Certificates.md) · [Bảo mật mạng](Network_Security_WAF_Shield_Firewall.md)
