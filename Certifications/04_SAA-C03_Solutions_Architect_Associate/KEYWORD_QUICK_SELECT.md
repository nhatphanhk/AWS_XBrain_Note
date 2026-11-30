# ⚡ SAA-C03 — Keyword Quick Select

> **Cách dùng**: Nhấn `Ctrl + F` tìm từ khóa trong đề $\rightarrow$ đọc ✅ **CHỌN** $\rightarrow$ đọc 💡 **Vì Sao / Móc Nhớ** $\rightarrow$ gạch ❌ **KHÔNG CHỌN** (~~đáp án nhiễu~~).
> Bảng bám exam guide SAA-C03 v1.1 (29/10/2026), sắp theo 4 domain: D1 30% · D2 26% · D3 24% · D4 20%. Nội dung được **cô đọng** từ [00_MASTER_REFLEX](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) và [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md) — chỉ giữ phản xạ ở mức quyết định kiến trúc SAA. Chi tiết theo nhóm dịch vụ xem các file `KEYWORD_QUICK_SELECT/01–15`.
> Số liệu thay đổi gần đây (SQS 1 MiB, S3 object 50 TB, Snowball Edge/Migration Hub ngừng nhận khách mới…) xem [15_SERVICE_UPDATES_2024_2026](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md); đề có thể vẫn dùng số cũ.
> Xem bản đồ kỳ thi: [README.md](./README.md).

---

## 🟥 DOMAIN 1: DESIGN SECURE ARCHITECTURES (30%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"org-wide guardrail, deny service/Region for every account in an OU"** | **Service Control Policy (SCP)** | Đặt "trần quyền" ở cấp Organization/OU, áp cả root của member account; **không** áp cho management account; SCP không tự cấp quyền. | ~~Permissions Boundary~~ ~~IAM policy từng account~~ |
| **"limit max permissions a developer can grant to roles they create"** | **IAM Permissions Boundary** | Trần quyền cho **từng user/role**, chống tự nâng quyền. | ~~SCP~~ |
| **"set up multi-account landing zone with guardrails, account factory"** | **AWS Control Tower** | Dựng landing zone chuẩn, guardrails (preventive = SCP, detective = Config rules), Account Factory. | ~~Organizations alone~~ |
| **"single sign-on to multiple accounts with corporate identity"** | **IAM Identity Center** + permission sets | SSO tập trung, tích hợp AD/SAML 2.0 IdP. | ~~Tạo IAM user ở từng account~~ ~~Cognito~~ |
| **"use existing on-prem Active Directory, no password sync to cloud"** | **AD Connector** (Directory Service) | Proxy chuyển xác thực về AD on-prem. | ~~AWS Managed Microsoft AD~~ (khi cần AD đầy đủ trên AWS) |
| **"full Microsoft AD on AWS, trust with on-prem AD"** | **AWS Managed Microsoft AD** | AD thật chạy managed, thiết lập trust 2 chiều được. | ~~AD Connector~~ ~~Simple AD~~ |
| **"EC2/Lambda call AWS APIs without hard-coded keys"** | **IAM role** (instance profile / execution role) | STS cấp credential tạm thời, tự rotate. | ~~Access key trong code/biến môi trường~~ |
| **"cross-account access with temporary credentials"** | **IAM role + trust policy (`sts:AssumeRole`)** | Account A assume role ở account B. | ~~Chia sẻ access key IAM user~~ |
| **"third-party vendor assumes role in our account"** | **IAM role + External ID** | External ID chống *confused deputy*. | ~~Tạo IAM user cho vendor~~ |
| **"grant another account / service access to a specific bucket/function"** | **Resource-based policy** (bucket policy, Lambda/SNS resource policy) | Gắn trên tài nguyên, chỉ định principal account khác — không cần assume role. | ~~SCP~~ |
| **"protect root user"** | **MFA + mật khẩu mạnh, không dùng root hằng ngày, không tạo root access key** | Root có toàn quyền, IAM policy trong account không giới hạn được root. | ~~Chia sẻ root~~ ~~Dùng root cho admin hằng ngày~~ |
| **"find resources shared publicly or with external accounts"** | **IAM Access Analyzer** | Phân tích resource policy để phát hiện truy cập ngoài zone of trust. | ~~Trusted Advisor~~ ~~CloudTrail~~ |
| **"private subnet instances need outbound internet (IPv4)"** | **NAT Gateway** (đặt ở public subnet) | Managed, scale cao, cần Elastic IP; HA = 1 NAT GW/AZ. | ~~Internet Gateway trực tiếp~~ ~~NAT instance~~ |
| **"IPv6 instances need outbound-only internet"** | **Egress-only Internet Gateway** | NAT GW không dùng cho IPv6. | ~~NAT Gateway~~ |
| **"block a specific malicious IP at subnet level"** | **Network ACL – rule Deny** | NACL stateless, có Allow + Deny, xét rule theo số thứ tự. | ~~Security Group~~ (chỉ có Allow) |
| **"DB only accepts traffic from web tier"** | **Security Group referencing** (inbound từ SG của web tier) | SG stateful, tham chiếu SG thay vì IP. | ~~NACL theo CIDR~~ |
| **"access S3/DynamoDB from private subnet without internet"** | **Gateway VPC Endpoint** | Thêm route, miễn phí, có endpoint policy. | ~~NAT Gateway~~ ~~Interface endpoint cho S3 khi không cần on-prem~~ |
| **"access AWS services privately (SSM, KMS, SQS…), reachable from on-prem"** | **Interface VPC Endpoint (PrivateLink)** | ENI có private IP trong subnet. | ~~Gateway endpoint~~ (chỉ S3/DynamoDB) |
| **"admin access to EC2 without opening port 22 / no bastion"** | **SSM Session Manager** | Không mở inbound port, có log phiên. | ~~Bastion host~~ |
| **"store DB credentials with automatic rotation"** | **AWS Secrets Manager** | Rotation tích hợp RDS/Aurora qua Lambda. | ~~SSM Parameter Store~~ (không auto-rotate native) ~~hard-code~~ |
| **"user sign-up/sign-in for web/mobile app, social login"** | **Amazon Cognito User Pools** | Identity Pools cấp credential AWS tạm thời cho user. | ~~IAM users~~ ~~IAM Identity Center~~ |
| **"block SQL injection / XSS / rate-limit by IP on ALB, CloudFront, API Gateway"** | **AWS WAF** | Firewall Layer 7, managed rules, rate-based rules. | ~~Security Group~~ ~~Shield Standard~~ |
| **"DDoS protection with 24/7 response team & cost protection"** | **AWS Shield Advanced** | Shield Standard miễn phí, tự động cho mọi khách (L3/L4). | ~~Shield Standard~~ ~~WAF alone~~ |
| **"central WAF/Shield/SG policy across all accounts"** | **AWS Firewall Manager** | Cần AWS Organizations. | ~~WAF từng account~~ |
| **"stateful inspection / IPS for VPC traffic"** | **AWS Network Firewall** | Lọc traffic ở tầng VPC (L3–L7); WAF chỉ cho HTTP(S) tại ALB/CloudFront/API GW. | ~~WAF~~ |
| **"threat detection from CloudTrail, VPC Flow Logs, DNS logs"** | **Amazon GuardDuty** | ML phát hiện bất thường, không cần agent. | ~~Inspector~~ ~~Macie~~ |
| **"discover PII in S3"** | **Amazon Macie** | ML phân loại dữ liệu nhạy cảm trong S3. | ~~GuardDuty~~ |
| **"encrypt at rest with audit of key usage, AWS-integrated"** | **AWS KMS (customer managed key)** | Key policy + CloudTrail log mỗi lần dùng key; bật auto rotation. | ~~SSE-S3~~ (không kiểm soát key) |
| **"dedicated single-tenant HSM, customer controls keys"** | **AWS CloudHSM** (hoặc KMS custom key store dựa trên CloudHSM) | Key material không rời HSM do khách quản lý. | ~~KMS default key store~~ |
| **"customer provides own key per request, AWS must not store it"** | **SSE-C** | Khách gửi key kèm request, S3 không lưu key. | ~~SSE-KMS~~ |
| **"encrypt across Regions with the same key (DR)"** | **KMS multi-Region keys** | Cùng key ID/material ở nhiều Region. | ~~Copy key thủ công~~ |
| **"high request rate SSE-KMS causing KMS throttling/cost"** | **S3 Bucket Key** | Giảm mạnh số lần gọi KMS. | ~~Xin tăng KMS quota~~ |
| **"share encrypted RDS snapshot to another account"** | **Encrypt bằng customer managed key + share key + share snapshot** | Snapshot mã hóa bằng AWS managed key **không share được**. | ~~Share snapshot mã hóa bằng default key~~ |
| **"HTTPS certificate for ALB/CloudFront, auto renewal"** | **AWS Certificate Manager (ACM)** | Public cert miễn phí, tự gia hạn; cert cho CloudFront phải ở **us-east-1**. | ~~Tự upload cert vào EC2~~ |
| **"WORM, nobody can delete even root, fixed retention"** | **S3 Object Lock – Compliance mode** | Governance mode: user có quyền đặc biệt vẫn bypass được. Cần bật versioning. | ~~Governance mode~~ ~~Bucket policy deny~~ |
| **"protect object indefinitely until explicitly removed"** | **S3 Object Lock – Legal hold** | Legal hold không có ngày hết hạn. | ~~Retention period~~ |
| **"immutable backups, ransomware protection"** | **AWS Backup Vault Lock (compliance mode)** | Sau cooling-off không ai xóa/đổi được. | ~~Governance mode~~ |

---

## 🟧 DOMAIN 2: DESIGN RESILIENT ARCHITECTURES (26%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"decouple tiers, absorb traffic bursts, async processing"** | **Amazon SQS** | Queue buffer, consumer scale độc lập. | ~~Gọi trực tiếp đồng bộ~~ |
| **"preserve order, exactly-once processing"** | **SQS FIFO** (MessageGroupId) | Standard: at-least-once, best-effort ordering. | ~~SQS Standard~~ |
| **"one message to many subscribers (fan-out)"** | **SNS topic → nhiều SQS queue** | Pub/sub + queue cho mỗi consumer. | ~~1 SQS queue cho nhiều consumer~~ |
| **"route events by content to targets, SaaS events, schedule"** | **Amazon EventBridge** | Event bus với rule lọc theo pattern, scheduler. | ~~SNS~~ (lọc đơn giản hơn) |
| **"message processed twice / reappears in queue"** | **Tăng Visibility Timeout** | Message hiện lại khi consumer chưa xóa kịp trong visibility timeout. | ~~Delay queue~~ |
| **"messages that keep failing / poison pill"** | **Dead-letter queue (DLQ)** | Cô lập message lỗi sau maxReceiveCount. | ~~Tăng retention~~ |
| **"migrate app using JMS/AMQP/MQTT without code changes"** | **Amazon MQ** | Broker ActiveMQ/RabbitMQ managed. | ~~SQS/SNS~~ (phải sửa code) |
| **"orchestrate multi-step workflow, retries, human approval"** | **AWS Step Functions** | State machine; Standard tối đa 1 năm, Express tối đa 5 phút. | ~~Lambda gọi chuỗi Lambda~~ |
| **"REST API serverless, throttling, API keys"** | **API Gateway + Lambda** | Managed API, tích hợp Cognito/WAF. | ~~EC2 tự viết API~~ |
| **"backend task > 29 seconds behind API"** | **Async: API Gateway → SQS/Step Functions, trả 202** | Timeout tích hợp mặc định 29s. | ~~Tăng Lambda timeout sau API GW~~ |
| **"partners upload via SFTP to S3, keep existing scripts"** | **AWS Transfer Family** | Endpoint SFTP/FTPS/FTP/AS2 managed vào S3/EFS. | ~~EC2 SFTP server~~ ~~DataSync~~ |
| **"run containers without managing servers"** | **ECS/EKS on Fargate** | Serverless compute cho container. | ~~ECS on EC2~~ |
| **"Kubernetes, open-source, cloud-agnostic"** | **Amazon EKS** | ECS là orchestrator riêng của AWS. | ~~ECS~~ |
| **"containers need shared persistent storage across AZs"** | **Amazon EFS** mount vào task | EBS gắn 1 AZ. | ~~EBS~~ ~~Instance store~~ |
| **"route by URL path/host to microservices"** | **ALB** (path/host-based routing) | Layer 7. | ~~NLB~~ ~~CLB~~ |
| **"stateless web tier, session must survive instance loss"** | **Lưu session ở ElastiCache/DynamoDB** | Cho phép scale ngang & thay instance tự do. | ~~Sticky session lưu RAM~~ |
| **"synchronous standby, automatic failover in another AZ"** | **RDS Multi-AZ** | Sync replication; standby (instance deployment) không phục vụ đọc. | ~~Read Replica~~ (async) |
| **"readable standbys, faster failover"** | **RDS Multi-AZ DB cluster** | 1 writer + 2 reader standby ở 3 AZ. | ~~Multi-AZ DB instance~~ |
| **"cross-Region DR for relational DB, RPO ~1s, RTO ~1 min"** | **Aurora Global Database** | Replicate ở tầng storage, promote Region phụ nhanh. | ~~Cross-Region read replica~~ ~~Snapshot copy~~ |
| **"multi-Region active-active writes, NoSQL"** | **DynamoDB Global Tables** | Mọi Region đều ghi. | ~~Aurora Global Database~~ (1 Region ghi) |
| **"Lambda overwhelms DB connections / faster failover"** | **RDS Proxy** | Connection pooling, giảm thời gian failover. | ~~Tăng max_connections~~ |
| **"active-passive failover between Regions with health checks"** | **Route 53 failover routing** | Health check primary → chuyển secondary. | ~~Simple routing~~ |
| **"DR: only data replicated & core running, compute off"** | **Pilot Light** | Rẻ hơn warm standby, RTO dài hơn. | ~~Warm Standby~~ |
| **"DR: scaled-down full copy always running"** | **Warm Standby** | Scale up khi sự cố. | ~~Pilot Light~~ ~~Backup & Restore~~ |
| **"DR: lowest cost, RTO/RPO hours OK"** | **Backup & Restore** (AWS Backup cross-Region copy) | Rẻ nhất, chậm nhất. | ~~Multi-site active-active~~ |
| **"DR: near-zero RTO, traffic served from both Regions"** | **Multi-site active-active** | Đắt nhất. | ~~Warm Standby~~ |
| **"tolerate loss of 1 AZ and keep 100% capacity"** | **Dàn đủ capacity trên các AZ còn lại** (vd 3 AZ × 50%) | Tính capacity N+1 theo AZ. | ~~2 AZ × 50%~~ |
| **"replace unhealthy instances automatically"** | **Auto Scaling group + ELB health check** | ASG dùng ELB health check thay vì chỉ EC2 status. | ~~CloudWatch alarm reboot~~ |
| **"centralized backup policy across accounts/services"** | **AWS Backup** (backup plan + Organizations) | Gom backup EC2/EBS/RDS/EFS/DynamoDB… | ~~Script snapshot tự viết~~ |
| **"trace latency across microservices"** | **AWS X-Ray** | Distributed tracing, service map. | ~~CloudWatch Logs~~ |
| **"replicate S3 objects to another Region"** | **S3 Cross-Region Replication** (+ Batch Replication cho object có sẵn) | CRR chỉ replicate object mới; cần versioning. | ~~Lifecycle rule~~ |

---

## 🟦 DOMAIN 3: DESIGN HIGH-PERFORMING ARCHITECTURES (24%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"highest IOPS, sub-millisecond, critical DB on EBS"** | **EBS io2 Block Express** | Provisioned IOPS SSD cho DB I/O-intensive. | ~~gp3~~ (khi vượt giới hạn gp3) ~~st1~~ |
| **"general-purpose SSD, set IOPS/throughput independently of size"** | **EBS gp3** | Tách IOPS/throughput khỏi dung lượng, rẻ hơn gp2. | ~~io2~~ (đắt hơn khi không cần) |
| **"large sequential throughput: big data, logs, data warehouse on EBS"** | **EBS st1** (Throughput Optimized HDD) | HDD tối ưu MB/s; không làm boot volume. | ~~gp3~~ ~~sc1~~ |
| **"temporary, highest I/O, data can be lost (cache, buffer, scratch)"** | **EC2 Instance Store** | NVMe gắn vật lý, mất dữ liệu khi stop/terminate. | ~~EBS~~ |
| **"shared block volume for cluster-aware app, same AZ"** | **EBS io1/io2 Multi-Attach** | Tối đa 16 instance Nitro cùng AZ. | ~~EFS~~ |
| **"shared POSIX/NFS file system across many Linux instances, multi-AZ"** | **Amazon EFS** | Elastic, trả theo dùng; có IA tier. | ~~EBS~~ ~~S3~~ |
| **"Windows SMB share, Active Directory, NTFS ACL"** | **FSx for Windows File Server** | Thay thế file server Windows. | ~~EFS~~ (NFS, Linux) |
| **"HPC/ML parallel file system, hundreds of GB/s, linked to S3"** | **FSx for Lustre** | Scratch (tạm) hoặc Persistent. | ~~EFS~~ ~~EBS~~ |
| **"NetApp ONTAP features, NFS + SMB + iSCSI multi-protocol"** | **FSx for NetApp ONTAP** | Đa giao thức, snapshot/clone ONTAP. | ~~FSx for Windows~~ |
| **"on-prem apps access S3 via NFS/SMB with local cache"** | **Storage Gateway – S3 File Gateway** | Cache cục bộ, dữ liệu ở S3. | ~~DataSync~~ (chỉ di chuyển) |
| **"upload large files fast from far-away clients to S3"** | **S3 Transfer Acceleration + multipart upload** | Vào edge location gần nhất rồi đi backbone AWS. | ~~CloudFront GET cache~~ |
| **"scale for a known daily peak (8 AM)"** | **ASG Scheduled scaling** | Scale trước giờ cao điểm đã biết. | ~~Target tracking~~ (phản ứng sau) |
| **"keep average CPU at 50%"** | **Target tracking scaling** | Tự tính số instance để giữ metric. | ~~Simple scaling~~ |
| **"scale based on SQS backlog"** | **Target tracking theo backlog per instance** (ApproximateNumberOfMessages / số instance) | Scale worker theo độ dài hàng đợi. | ~~Scale theo CPU~~ |
| **"lowest inter-node latency, HPC"** | **Cluster placement group** (+ EFA cho MPI) | Cùng rack/AZ. | ~~Spread~~ ~~Partition~~ |
| **"Lambda is CPU-bound and slow"** | **Tăng memory của Lambda** | CPU cấp tỷ lệ với memory (128 MB – 10 GB). | ~~Tăng timeout~~ |
| **"batch jobs, managed queue & compute, long-running"** | **AWS Batch** (trên EC2/Spot hoặc Fargate) | Không giới hạn 15 phút như Lambda. | ~~Lambda~~ |
| **"big data processing with Spark/Hadoop"** | **Amazon EMR** | Cluster managed, dùng Spot cho task node. | ~~Glue~~ (khi cần kiểm soát cluster) ~~EC2 tự dựng~~ |
| **"offload read-heavy queries / reporting from primary DB"** | **RDS/Aurora Read Replica** | Async, dùng reader endpoint (Aurora). | ~~Multi-AZ standby~~ |
| **"read replicas overloaded at peaks"** | **Aurora Auto Scaling cho replicas** | Tự thêm/bớt Aurora Replica. | ~~Tăng size thủ công~~ |
| **"cache frequent DB queries, sub-ms, sorted sets / leaderboard"** | **ElastiCache (Redis OSS / Valkey)** | Lazy loading / write-through. | ~~Memcached~~ (không có cấu trúc dữ liệu phong phú) |
| **"DynamoDB microsecond reads, no app rewrite"** | **DAX** | API tương thích DynamoDB. | ~~ElastiCache~~ |
| **"DynamoDB hot partition / throttling with spare capacity"** | **Partition key high-cardinality** | Phân tán đều request trên các partition. | ~~Tăng RCU/WCU~~ |
| **"key-value, single-digit ms at any scale, serverless"** | **Amazon DynamoDB** | NoSQL managed, on-demand hoặc provisioned. | ~~RDS~~ |
| **"heterogeneous migration Oracle/SQL Server → Aurora PostgreSQL"** | **AWS SCT + AWS DMS** | SCT chuyển schema/code; DMS chuyển dữ liệu (CDC). | ~~DMS only~~ |
| **"static IPs, TCP/UDP, global users, fast regional failover"** | **AWS Global Accelerator** | 2 anycast IP, đi backbone AWS từ edge. | ~~CloudFront~~ (HTTP, cache) |
| **"cache static/dynamic HTTP content globally"** | **Amazon CloudFront** | CDN; OAC bảo vệ S3 origin. | ~~Global Accelerator~~ |
| **"API clients must allowlist a fixed IP"** | **NLB + Elastic IP** (hoặc Global Accelerator) | ALB không có IP tĩnh. | ~~ALB~~ |
| **"connect hundreds of VPCs + on-prem, transitive"** | **Transit Gateway** (+ Direct Connect gateway / transit VIF) | Hub-and-spoke, inter-Region peering giữa TGW. | ~~Full-mesh VPC peering~~ |
| **"consistent, high-bandwidth private link to on-prem"** | **AWS Direct Connect** | Không qua internet; không mã hóa mặc định. | ~~Site-to-Site VPN~~ |
| **"Direct Connect but traffic must be encrypted"** | **Direct Connect + IPsec VPN** (hoặc MACsec nếu hỗ trợ) | DX tự nó không mã hóa. | ~~DX alone~~ |
| **"expose service to other VPCs with overlapping CIDR"** | **AWS PrivateLink** (endpoint service sau NLB) | Không định tuyến theo CIDR. | ~~VPC peering~~ ~~TGW~~ |
| **"real-time streaming ingest, multiple consumers, replay"** | **Kinesis Data Streams** | Retention 24h → 365 ngày; enhanced fan-out cho consumer riêng. | ~~SQS~~ ~~Firehose~~ |
| **"load streaming data to S3/Redshift/OpenSearch, no code, near real-time"** | **Amazon Data Firehose** (Kinesis Data Firehose) | Managed delivery, buffer, transform bằng Lambda; không ghi trực tiếp vào DynamoDB. | ~~Kinesis Data Streams + consumer tự viết~~ |
| **"convert CSV to Parquet, serverless ETL, catalog"** | **AWS Glue** (ETL job + crawler + Data Catalog) | Parquet columnar → Athena quét ít hơn. | ~~EMR~~ (khi không cần cluster) |
| **"ad hoc SQL on S3, serverless, pay per query"** | **Amazon Athena** | Trả theo dữ liệu quét. | ~~Redshift~~ ~~RDS~~ |
| **"central data lake permissions across accounts, column-level"** | **AWS Lake Formation** | Quản lý quyền tập trung trên Glue Data Catalog. | ~~Bucket policy từng bucket~~ |
| **"dashboards / BI visualization"** | **Amazon Quick** (tên cũ QuickSight) | BI serverless. | ~~CloudWatch dashboards~~ |
| **"online transfer NFS/SMB → S3/EFS/FSx, scheduled, fast"** | **AWS DataSync** | Agent on-prem, mã hóa, kiểm tra toàn vẹn. | ~~Storage Gateway~~ ~~rsync tự viết~~ |

---

## 🟩 DOMAIN 4: DESIGN COST-OPTIMIZED ARCHITECTURES (20%)

| Từ Khóa Trong Đề Thi | ✅ CHỌN | 💡 Vì Sao / Móc Nhớ | ❌ KHÔNG CHỌN |
|:---|:---|:---|:---|
| **"temporary files kept < 30 days"** | **S3 Standard** | Standard-IA/One Zone-IA tính tối thiểu 30 ngày. | ~~Standard-IA~~ |
| **"unknown/changing access pattern, no retrieval fee"** | **S3 Intelligent-Tiering** | Tự chuyển tầng theo truy cập. | ~~Standard-IA~~ |
| **"infrequent but needs millisecond access, multi-AZ"** | **S3 Standard-IA** | Phí retrieval, tối thiểu 30 ngày. | ~~Glacier Flexible~~ |
| **"re-creatable data, infrequent, cheapest IA"** | **S3 One Zone-IA** | 1 AZ — chỉ cho dữ liệu tái tạo được. | ~~Standard-IA~~ |
| **"archive, accessed ~quarterly, ms retrieval"** | **S3 Glacier Instant Retrieval** | Rẻ hơn Standard-IA khi truy cập rất ít. | ~~Glacier Flexible~~ |
| **"archive, retrieval minutes–hours OK"** | **S3 Glacier Flexible Retrieval** | Expedited/Standard/Bulk. | ~~Glacier IR~~ |
| **"compliance archive 7–10 years, 12–48h retrieval OK"** | **S3 Glacier Deep Archive** | Rẻ nhất. | ~~Glacier Flexible~~ |
| **"move objects automatically between classes over time"** | **S3 Lifecycle rules** (transition + expiration) | Không transition ngược (vd Intelligent-Tiering → Standard). | ~~Script Lambda tự viết~~ |
| **"requesters pay for download/data transfer"** | **S3 Requester Pays** | Người tải trả phí request + data transfer. | ~~Bucket policy~~ |
| **"replace on-prem tape library"** | **Storage Gateway – Tape Gateway** → Glacier / Deep Archive | VTL tương thích phần mềm backup hiện có. | ~~File Gateway~~ |
| **"tens/hundreds of TB, network too slow"** | **Thiết bị offline** (Snowball Edge trong đề; khách mới: **AWS Data Transfer Terminal**) | Snowball Edge không nhận khách mới từ 07/11/2025 — đề vẫn có thể hỏi. | ~~Internet transfer nhiều tháng~~ |
| **"cold infrequent sequential data on EBS, cheapest"** | **EBS sc1** (Cold HDD) | Rẻ nhất trong EBS. | ~~st1~~ ~~gp3~~ |
| **"automate EBS snapshot creation & retention"** | **Amazon Data Lifecycle Manager** (hoặc AWS Backup) | Policy theo tag. | ~~Cron script~~ |
| **"fault-tolerant, interruptible batch, cheapest"** | **Spot Instances** (đa dạng instance type/AZ) | Giảm tới 90% so với On-Demand. | ~~Reserved~~ ~~On-Demand~~ |
| **"steady baseline 24/7 for 1–3 years"** | **Reserved Instances / Savings Plans** cho baseline + On-Demand/Spot cho phần tăng | Phối hợp theo lớp tải. | ~~Toàn bộ On-Demand~~ |
| **"commitment flexible across EC2, Fargate, Lambda"** | **Compute Savings Plans** | Linh hoạt family/Region/OS. | ~~EC2 Instance Savings Plans~~ ~~Standard RI~~ |
| **"reserve capacity in a specific AZ without long term"** | **On-Demand Capacity Reservation** | Savings Plans không giữ chỗ. | ~~Savings Plans~~ |
| **"stop Dev/Test outside business hours"** | **Instance Scheduler on AWS** | Tắt/bật theo lịch dựa trên tag. | ~~Tắt thủ công~~ |
| **"rightsize over-provisioned instances"** | **AWS Compute Optimizer** | Khuyến nghị dựa trên metric CloudWatch. | ~~Cost Explorer~~ (chỉ xem chi phí) |
| **"resume quickly with RAM state preserved"** | **EC2 Hibernate** | RAM ghi xuống EBS root (mã hóa). | ~~Stop/Start thường~~ |
| **"cheap compute for sporadic short tasks"** | **AWS Lambda** | Trả theo request + thời gian chạy, không trả khi idle. | ~~EC2 chạy 24/7~~ |
| **"ECS cost: pay only vCPU/memory of tasks"** | **Fargate**; EC2 launch type trả theo EC2/EBS bên dưới | Fargate hợp tải biến động; EC2 hợp tải ổn định, utilization cao. | — |
| **"third-party virtual appliances inline (firewall/IDS)"** | **Gateway Load Balancer** | GENEVE, chèn appliance trong suốt. | ~~NLB~~ ~~ALB~~ |
| **"spiky / unpredictable relational workload"** | **Aurora Serverless v2** | Scale ACU theo tải. | ~~Aurora provisioned lớn cố định~~ |
| **"unpredictable DynamoDB traffic"** | **DynamoDB on-demand** | Predictable → provisioned + auto scaling rẻ hơn. | ~~Provisioned cố định~~ |
| **"DB used only 2 days a week for tests"** | **Snapshot → terminate → restore khi cần** | Không trả tiền instance lúc idle. | ~~Stop DB~~ (RDS tự start lại sau 7 ngày) |
| **"spiky analytics warehouse, pay per use"** | **Redshift Serverless** | Không duy trì cluster lúc idle. | ~~Provisioned cluster lớn~~ |
| **"time-series IoT metrics"** | **Amazon Timestream** | DB chuyên time series. | ~~RDS~~ |
| **"columnar analytics on PB data"** | **Amazon Redshift** | Columnar, MPP. | ~~RDS~~ ~~DynamoDB~~ |
| **"read replica data transfer cost"** | **Cùng Region miễn phí; cross-Region tính phí** | Chỉ dùng cross-Region khi cần DR/latency. | — |
| **"private subnet → S3 traffic cost via NAT"** | **Gateway VPC Endpoint** | Miễn phí, bỏ phí xử lý dữ liệu của NAT GW. | ~~NAT Gateway~~ |
| **"HA NAT for private subnets in 2 AZs"** | **1 NAT Gateway mỗi AZ**, route table mỗi AZ trỏ NAT cùng AZ | Tránh single point of failure & phí cross-AZ; 1 NAT dùng chung rẻ hơn nhưng mất HA. | ~~1 NAT Gateway dùng chung~~ (khi đề yêu cầu HA) |
| **"connect two VPCs cheaply, no transitive need"** | **VPC Peering** | Không phí theo giờ; TGW tính phí attachment + data. | ~~Transit Gateway~~ (khi chỉ 2–3 VPC) |
| **"hybrid connection quick & cheap, internet OK"** | **Site-to-Site VPN** | Dựng trong vài phút; DX cho băng thông ổn định/lớn. | ~~Direct Connect~~ |
| **"reduce origin load & egress cost for global static content"** | **CloudFront** (+ Price Class giới hạn edge) | Cache tại edge; Price Class giảm chi phí khi user tập trung vài vùng. | ~~Tăng size origin~~ |
| **"track cost by team/project"** | **Cost allocation tags** (phải activate trong Billing) | Không hồi tố dữ liệu trước khi activate. | ~~Tag thường chưa activate~~ |
| **"alert when forecasted spend exceeds threshold"** | **AWS Budgets** (+ Budget Actions) | Cost Explorer chỉ phân tích/forecast. | ~~Cost Explorer~~ |
| **"most granular billing data for Athena/Quick"** | **Cost and Usage Report (CUR)** | Xuất S3, chi tiết theo giờ/resource. | ~~Cost Explorer~~ |

---

## 🧠 Quy Tắc Chọn Nhanh Theo Ràng Buộc Cuối Câu

| Ràng buộc trong câu hỏi | Ưu tiên | Tránh |
|---|---|---|
| **LEAST operational overhead** | Managed / serverless (Fargate, Lambda, Aurora Serverless, DynamoDB, managed endpoint) | Tự dựng trên EC2, script cron |
| **MOST cost-effective** | Đúng yêu cầu với chi phí thấp nhất: Spot cho tải chịu gián đoạn, lifecycle S3, gateway endpoint | Giải pháp rẻ nhưng vi phạm HA/durability đề yêu cầu |
| **Highly available** | Multi-AZ, ASG ≥ 2 AZ, ELB, Route 53 health check | 1 instance, 1 NAT GW dùng chung, 1 AZ |
| **Disaster recovery (Region)** | Chọn theo RPO/RTO: Backup & Restore → Pilot Light → Warm Standby → Active-Active | Multi-AZ (chỉ chống mất AZ, không chống mất Region) |
| **Without code changes** | EFS/FSx (file), DAX (DynamoDB), Amazon MQ (JMS/AMQP), RDS Proxy | S3 API, ElastiCache (phải sửa code) |
| **MOST secure** | IAM role + least privilege, private subnet + VPC endpoint, KMS CMK | Access key dài hạn, public subnet, 0.0.0.0/0 |

---

## 🔗 Liên Kết

- 🗺️ Bản đồ exam guide: [README.md](./README.md) · 📝 Luyện đề theo task: [Practice_Questions.md](./Practice_Questions.md)
- ⚡ Phản xạ toàn bộ: [00_MASTER_REFLEX](../../KEYWORD_QUICK_SELECT/00_MASTER_REFLEX.md) · 🪤 40 bẫy: [10_TRAPS](../../KEYWORD_QUICK_SELECT/10_TRAPS.md) · 📖 Định nghĩa dịch vụ: [SERVICE_DEFINITIONS](../../KEYWORD_QUICK_SELECT/SERVICE_DEFINITIONS.md)
- Theo nhóm: [01_COMPUTE](../../KEYWORD_QUICK_SELECT/01_COMPUTE.md) · [02_STORAGE](../../KEYWORD_QUICK_SELECT/02_STORAGE.md) · [03_DATABASE](../../KEYWORD_QUICK_SELECT/03_DATABASE.md) · [04_NETWORK](../../KEYWORD_QUICK_SELECT/04_NETWORK.md) · [05_SECURITY](../../KEYWORD_QUICK_SELECT/05_SECURITY.md) · [06_MESSAGING](../../KEYWORD_QUICK_SELECT/06_MESSAGING.md) · [07_ANALYTICS](../../KEYWORD_QUICK_SELECT/07_ANALYTICS.md) · [08_MIGRATION_DR](../../KEYWORD_QUICK_SELECT/08_MIGRATION_DR.md) · [09_COST](../../KEYWORD_QUICK_SELECT/09_COST.md) · [14_SERVERLESS_PATTERNS](../../KEYWORD_QUICK_SELECT/14_SERVERLESS_PATTERNS.md)
- 🎓 Hub chứng chỉ: [../README.md](../README.md)
