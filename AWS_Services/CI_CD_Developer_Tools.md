# Tài Liệu Học Tập Chuyên Sâu: Công Cụ Lập Trình, Hạ Tầng Bằng Mã & CI/CD Trên AWS (CLI, SDK, CDK, CodeBuild, CodeDeploy, CodePipeline)

> **Tài liệu chuẩn hóa kiến trúc đám mây & DataOps**: Hướng dẫn toàn diện theo tiêu chuẩn Senior Cloud DevOps & Data Engineer (Cập nhật mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu 100% thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ kỳ thi **AWS Certified Data Engineer – Associate (DEA-C01)**, **SAA-C03 / DVA-C03** và tự động hóa triển khai Data Pipelines (CI/CD & IaC).  
> **Nguồn bài giảng liên quan**: Section 14 – *Developer Tools* (Lectures 292–302).

---

## 1. Tổng Quan Nhóm Dịch Vụ Developer Tools & CI/CD (Service Overview)

### 1. Bức tranh kiến trúc Automation, IaC & CI/CD trên AWS

```mermaid
flowchart LR
    subgraph Access["1. Giao Tiếp & Hạ Tầng Bằng Mã (IaC)"]
        CLI["AWS CLI & SDK (Boto3)\nAccess Keys / IAM Roles"]
        CDK["AWS CDK (TypeScript, Python, Java, .NET)\ncdk synth -> CloudFormation"]
        SAM["AWS SAM\nsam local invoke / deploy"]
    end

    subgraph Pipeline["2. Đường Ống CI/CD (CodePipeline Orchestration)"]
        Repo["Source Repository\nGitHub / CodeCommit / S3"]
        Build["AWS CodeBuild\nbuildspec.yml • Test & Package\n(Serverless Pay-as-you-go)"]
        Deploy["AWS CodeDeploy\nappspec.yml • Hybrid (EC2, On-prem)\nLambda / ECS Blue-Green"]
    end

    subgraph Targets["3. Đích Triển Khai Data & App"]
        CFN["AWS CloudFormation\nGlue, Redshift, Kinesis, MWAA"]
        Compute["EC2 / On-Premises / Lambda / ECS\n& S3 Artifacts (DAGs, PySpark)"]
    end

    CDK -->|cdk synth| SAM
    CDK -->|Biên dịch| CFN
    Repo -->|Push code| Build --> Deploy
    Build -->|Upload PySpark/DAGs| Compute
    Deploy --> Compute
    Build -->|Deploy Stack| CFN
```

### 2. Bài toán cốt lõi mà từng dịch vụ giải quyết
1. **AWS CLI & AWS SDKs**: Cho phép tự động hóa vận hành từ dòng lệnh (AWS CLI xây dựng trên **Boto3 — AWS SDK for Python**) hoặc nhúng lời gọi API trực tiếp vào mã nguồn ứng dụng/pipeline (Python, Java, Go, Node.js, .NET, C++, Mobile/IoT SDKs).
2. **AWS CDK (Cloud Development Kit)**: Định nghĩa hạ tầng đám mây bằng **ngôn ngữ lập trình quen thuộc (TypeScript, Python, Java, Go, .NET)** thay cho YAML/JSON thuần túy, kiểm tra kiểu dữ liệu (*type-safe*) lúc biên dịch và tổng hợp (`cdk synth`) thành **AWS CloudFormation** templates.
3. **AWS CodeBuild**: Dịch vụ biên dịch, chạy unit test/data-quality test và đóng gói artifact hoàn toàn **Serverless** (`buildspec.yml`), tự động co giãn và tính phí theo thời gian build thực tế.
4. **AWS CodeDeploy**: Dịch vụ triển khai ứng dụng tự động theo mô hình **Hybrid** (hỗ trợ cả **EC2**, **On-premises servers** cài CodeDeploy Agent, **AWS Lambda** và **Amazon ECS**).
5. **AWS CodePipeline**: Bộ điều phối CI/CD trung tâm (*Continuous Integration / Continuous Delivery*), kết nối các bước Source → Build → Test → Approval → Deploy trên toàn hệ sinh thái AWS và bên thứ ba.

> [!NOTE]
> **Cập nhật vòng đời dịch vụ DevTools (2024–2026)**:
> - **AWS CodeCommit**: Từng ngừng nhận khách mới 07/2024 nhưng **đã quay lại trạng thái General Availability (GA) từ 24/11/2025**.
> - **AWS CodeStar** (ngừng 25/07/2024) và **Amazon CodeCatalyst** (đóng khách mới 07/11/2025) → dùng **CodePipeline + CodeBuild + CodeDeploy** hoặc **GitHub Actions**.
> - **AWS Cloud9** (đóng khách mới 07/2024) → dùng **AWS CloudShell** hoặc IDE cục bộ + AWS Toolkit.

### 3. Khi nào KHÔNG nên dùng (Anti-patterns & Giải pháp thay thế)
* ❌ **Chia sẻ chung Access Key ID & Secret Access Key cá nhân hoặc hardcode vào code/Git**: Nguy cơ rò rỉ tài khoản cực cao.  
  👉 *Giải pháp thay thế*: Mỗi người dùng tạo Access Key riêng (bảo vệ bằng MFA/Console password riêng), và trên EC2/Lambda/Glue/CodeBuild **luôn dùng IAM Roles**, tuyệt đối không dùng Access Keys tĩnh!
* ❌ **Tự dựng máy chủ Jenkins trên EC2 chạy 24/7 chỉ để chạy các job build Python/CDK vài lần mỗi ngày**: Tốn phí EC2 nhàn rỗi và công vá lỗi bảo mật.  
  👉 *Giải pháp thay thế*: **AWS CodeBuild + AWS CodePipeline** (Serverless, trả theo phút/giây build thực tế).
* ❌ **Dùng CloudFormation YAML viết tay hàng nghìn dòng lặp lại cho nhiều Data Pipelines giống nhau**: Dễ lỗi thụt lề, không tái sử dụng được logic lập trình.  
  👉 *Giải pháp thay thế*: **AWS CDK** (dùng L2/L3 Constructs, vòng lặp và kiểm thử unit test hạ tầng).

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts & Operations)

### 1. Ba Phương Thức Truy Cập AWS & Bảo Mật Credentials
1. **AWS Management Console**: Giao diện web — bảo vệ bằng Username/Password + **MFA** (không dùng Root account cho thao tác hằng ngày).
2. **AWS CLI (Command Line Interface)**: Công cụ dòng lệnh mã nguồn mở viết trên **Boto3 (Python SDK)**; dùng Access Keys (hoặc **IAM Identity Center / AWS SSO** short-lived credentials qua `aws sso login`).
3. **AWS SDKs (Software Development Kits)**: Bộ thư viện nhúng trong code ứng dụng (Python `boto3`, Java, JS/TS, Go, .NET, C++, PHP, Ruby, Mobile & IoT SDKs).

---

### 2. AWS CDK (Cloud Development Kit) vs CloudFormation vs AWS SAM

* **Cơ chế hoạt động của AWS CDK**:
  * Lập trình hạ tầng + mã nguồn runtime (Lambda code, Docker containers) chung trong 1 dự án bằng **TypeScript, Python, Java, .NET, Go**.
  * Sử dụng **Constructs** ở 3 cấp độ:
    * **L1 Constructs (`Cfn*`)**: Ánh xạ 1-1 tài nguyên CloudFormation gốc.
    * **L2 Constructs**: Bọc sẵn cấu hình mặc định an toàn, phương thức helper tiện lợi (ví dụ tự tạo `VPC` qua 3 AZs, `grantReadWrite()` tự sinh IAM Policy tối thiểu!).
    * **L3 Constructs (Patterns)**: Tổ hợp nhiều dịch vụ thành kiến trúc chuẩn (ví dụ `ApplicationLoadBalancedFargateService`).
  * Quy trình: `cdk synth` (biên dịch ra CloudFormation YAML/JSON) → `cdk diff` → `cdk deploy`.
* **Phân biệt CDK vs AWS SAM & Cách kết hợp**:

| Tiêu chí | AWS CDK | AWS SAM (Serverless Application Model) | AWS CloudFormation thuần |
| :--- | :--- | :--- | :--- |
| **Cách viết** | Ngôn ngữ lập trình (Python, TS, Java...) — **Type-safe** | YAML/JSON khai báo tối giản cho Serverless (`AWS::Serverless::*`) | YAML/JSON khai báo chuẩn |
| **Phạm vi dịch vụ** | **Toàn bộ dịch vụ AWS** (Superset của CloudFormation) | Tập trung **Serverless** (Lambda, API GW, DynamoDB, Step Functions) | Toàn bộ dịch vụ AWS |
| **Test cục bộ** | Kết hợp **`cdk synth`** + **`sam local invoke`** | **`sam local invoke` / `sam local start-api`** (Docker) | Không có local runtime |

---

### 3. AWS CodeBuild, AWS CodeDeploy & AWS CodePipeline (Bộ Ba CI/CD)

* **AWS CodeBuild**:
  * Đọc mã nguồn từ CodeCommit / GitHub / Bitbucket / S3, thực thi các pha trong file **`buildspec.yml`** (`install`, `pre_build`, `build`, `post_build`), chạy unit test (pytest cho PySpark/Glue, `cdk synth`) và xuất **build artifacts** lên S3 hoặc đẩy Docker image lên Amazon ECR.
  * Hỗ trợ chạy bên trong **VPC** (để kết nối DB test/Artifactory nội bộ) và bật caching (S3/Local Docker layer cache) để tăng tốc build.
* **AWS CodeDeploy**:
  * Đọc file cấu hình **`appspec.yml`** để điều phối nâng cấp phiên bản (v1 → v2).
  * **3 Nền tảng đích hỗ trợ**:
    1. **EC2 / On-Premises (Hybrid)**: Yêu cầu cài **CodeDeploy Agent** lên các máy chủ đã cấp phát sẵn; hỗ trợ In-place Rolling và Blue/Green (với ASG/ELB).
    2. **AWS Lambda**: Traffic shifting (Canary / Linear / All-at-once) qua Lambda Aliases + CloudWatch Alarms tự rollback.
    3. **Amazon ECS**: Blue/Green deployment đổi Target Group trên ALB.
  * *(Lưu ý: CodeDeploy hoạt động **độc lập**, không bắt buộc phải dùng Beanstalk hay CloudFormation).*
* **AWS CodePipeline**:
  * Công cụ điều phối CI/CD quản lý hoàn toàn theo các **Stages** (Source → Build → Test → Manual Approval → Deploy) và **Actions**.
  * Tích hợp đa dạng: CodeCommit, GitHub, Bitbucket, S3, CodeBuild, CodeDeploy, CloudFormation, Elastic Beanstalk, ECS, Lambda, Step Functions, và custom plugins.
  * **Ứng dụng trọng tâm DataOps**: Khi kỹ sư dữ liệu push code mới (PySpark Glue scripts, Airflow DAGs, SQL Redshift migrations, CDK stacks) lên Git → CodePipeline tự động chạy CodeBuild kiểm tra cú pháp/DQDL/pytest → đồng bộ script lên S3 Bucket của Glue/MWAA và chạy `cdk deploy` cập nhật hạ tầng.

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

1. **Test cục bộ Lambda viết bằng AWS CDK trước khi đẩy lên AWS**: Chạy `cdk synth` để xuất CloudFormation template, sau đó dùng **`sam local invoke`** trỏ vào template vừa sinh ra để chạy thử Lambda trên Docker local.
2. **Triển khai tự động nâng cấp ứng dụng đồng thời trên cả EC2 và máy chủ On-Premises**: Cài **CodeDeploy Agent** lên cả hai môi trường và dùng **AWS CodeDeploy** với `appspec.yml` từ một giao diện quản lý thống nhất.
3. **CI/CD cho Data Platform (Glue ETL + MWAA DAGs + Redshift Schemas)**: Git Push → **CodePipeline** → **CodeBuild** (chạy `pytest`, `flake8`, `cdk synth`) → Sync DAGs/PySpark lên S3 + Deploy CDK/CloudFormation stack + kích hoạt bước kiểm thử tích hợp qua Step Functions.

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

* **🪤 Bẫy 1 — Tưởng nhầm AWS CDK thay thế hoàn toàn và không dùng CloudFormation**:
  * Thực chất **AWS CDK biên dịch (`cdk synth`) thành CloudFormation templates** ở tầng dưới để triển khai tài nguyên an toàn theo stack!
* **🪤 Bẫy 2 — Dùng AWS Elastic Beanstalk để deploy code lên máy chủ On-Premises trong trung tâm dữ liệu**:
  * Elastic Beanstalk chỉ chạy trên tài nguyên AWS (EC2/ASG/ELB). Muốn deploy tự động lên **cả EC2 và On-premises servers**, phải dùng **AWS CodeDeploy** (Hybrid service + CodeDeploy Agent).
* **🪤 Bẫy 3 — Lầm tưởng AWS CLI dùng thư viện riêng tách biệt với SDK**:
  * Thực tế AWS CLI được xây dựng trực tiếp trên **Boto3 (AWS SDK for Python)**.
* **🪤 Bẫy 4 — Quên cài CodeDeploy Agent trên EC2 / On-Premises khi triển khai bằng CodeDeploy**:
  * CodeDeploy không tự SSH vào server như Ansible; nó giao tiếp với **CodeDeploy Agent** chạy trên từng máy chủ đích (và máy chủ EC2 cần IAM Instance Profile có quyền đọc S3 artifact).

### 📊 III. Ma Trận Quyết Định Nhanh (Exam Decision Matrix)

| Yêu cầu kỹ thuật | Lựa chọn chuẩn AWS | Phương án bị loại & Lý do |
| :--- | :--- | :--- |
| Viết IaC bằng Python/TypeScript có kiểm tra kiểu & tái sử dụng L2/L3 constructs | **AWS CDK** (`cdk synth` → CloudFormation) | Viết CloudFormation YAML thủ công |
| Kiểm thử cục bộ ứng dụng Serverless được viết bằng AWS CDK | **`cdk synth` + `sam local invoke`** | Phải deploy lên AWS cloud mới test được |
| Biên dịch, chạy unit tests và đóng gói artifact Serverless không quản lý build server | **AWS CodeBuild** (`buildspec.yml`) | Tự dựng Jenkins EC2 chạy 24/7 |
| Nâng cấp tự động ứng dụng trên cả **EC2 và On-Premises servers** | **AWS CodeDeploy** (`appspec.yml` + Agent) | AWS Elastic Beanstalk (chỉ hỗ trợ AWS cloud) |
| Điều phối toàn bộ quy trình CI/CD từ Git Push → Build → Test → Deploy | **AWS CodePipeline** | Viết script bash cron tự kéo git và chạy lệnh |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### Phát hành cùng một artifact qua staging và production (DOP-C02)

Đội thanh toán cần chứng minh bản chạy ở production chính là bản đã qua kiểm thử ở staging. CodeBuild tạo artifact một lần và lưu định danh phiên bản (ví dụ S3 object version hoặc image digest). CodePipeline chuyển cùng định danh qua các stage. Cấu hình riêng cho môi trường và thông tin xác thực được cấp tại thời điểm deploy. Nếu build lại từ nhánh trong bước production, hai môi trường có thể chạy dependency khác nhau dù cùng commit.

| Quyết định | Cấu hình và bằng chứng |
|---|---|
| Khi nào bắt đầu? | Ở pipeline V2, đặt điều kiện đầu stage (Entry) với DeploymentWindow cho giờ phát hành. Khi thử ngoài cửa sổ, xem kết quả condition trong lịch sử execution. |
| Khi nào coi bản mới ổn định? | Ở bước canary, gửi cả giao dịch kiểm thử và quan sát số yêu cầu, tỷ lệ lỗi, latency. Khi cấu hình điều kiện On Success dùng CloudWatchAlarm, chọn thời gian quan sát đủ cho alarm có dữ liệu. |
| Quay lại bản nào? | Ghi execution ID, artifact digest, alias hoặc task definition cũ. Kiểm tra phiên bản cũ đọc được schema sau migration. Tách bước thay đổi schema bất tương thích ra khỏi đợt phát hành ứng dụng. |

**Tự kiểm tra.** Pipeline báo deploy thành công, nhưng các request có mã giảm giá đều lỗi. Nếu canary chưa nhận request có mã, một alarm xanh chưa kiểm chứng được luồng này. Thêm giao dịch canary đại diện, xác định số mẫu tối thiểu và tiêu chí rollback trước khi tăng traffic. [AWS về điều kiện của stage](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works-conditions.html) · [Chiến lược triển khai theo dịch vụ](./Development_and_Operations/DevOps_Deployment_Strategies_Advanced.md)

```mermaid
sequenceDiagram
    autonumber
    actor DE as Data Engineer
    participant Git as Git Repo (CodeCommit / GitHub)
    participant CP as AWS CodePipeline
    participant CB as AWS CodeBuild
    participant CFN as CloudFormation (CDK Stack)
    participant S3 as S3 Scripts & DAGs Bucket

    DE->>Git: git push (PySpark ETL, MWAA DAGs, CDK Python)
    Git->>CP: Webhook / EventBridge kích hoạt Pipeline
    CP->>CB: Stage Build & Test (buildspec.yml)
    CB->>CB: Chạy pytest + flake8 + cdk synth
    CB->>S3: Upload PySpark scripts & DAGs đã kiểm thử
    CP->>CFN: Stage Deploy (Triển khai CDK/CFN Change Set)
    CFN-->>DE: Hoàn tất triển khai an toàn & có thể Rollback
```

---

## 4. Bảng Tích Hợp Với Các Dịch Vụ AWS Khác (Integration Table)

| Dịch vụ tích hợp | Cơ chế kết nối | Kịch bản sử dụng chuẩn |
| :--- | :--- | :--- |
| **AWS CloudFormation** | Engine triển khai bên dưới của **CDK & SAM** | Quản lý state, rollback tự động, drift detection cho toàn bộ stack |
| **Amazon S3 & ECR** | Artifact Store & Container Registry | CodePipeline/CodeBuild lưu build artifacts trên S3 và Docker images trên ECR |
| **AWS Glue & Amazon MWAA** | Sync S3 Scripts/DAGs từ CodeBuild/CodePipeline | Tự động hóa triển khai ETL code và Airflow DAGs từ Git lên Production |
| **AWS Step Functions & Lambda** | CodePipeline Custom Action / CodeDeploy Lambda | Chạy data validation integration tests trong bước test của CI/CD |
| **AWS Secrets Manager & KMS** | Environment Variables trong `buildspec.yml` | Bảo mật Git tokens, Docker credentials và mã hóa S3 Artifact Bucket |

---

## 5. Bảng So Sánh Trong Hệ Sinh Thái AWS (Ecosystem Comparison)

| Tiêu chí | AWS CodeCommit | AWS CodeBuild | AWS CodeDeploy | AWS CodePipeline |
| :--- | :--- | :--- | :--- | :--- |
| **Vai trò trong CI/CD** | **Source Control** (Git repo) | **CI — Build & Test** | **CD — Deployment Engine** | **CI/CD Orchestrator** |
| **Tệp cấu hình chính** | `.gitignore`, Git branches | **`buildspec.yml`** | **`appspec.yml`** | Pipeline Definition (JSON/CDK/CFN) |
| **Nền tảng chạy / Đích** | Managed Git trên AWS (quay lại GA 11/2025) | Serverless Build Containers (Linux/Win/ARM) | **EC2, On-Premises, Lambda, ECS** | Kết nối Source → Build → Test → Deploy |
| **Tính phí** | Theo active users & storage/requests | **Theo phút/giây chạy build** | Miễn phí cho EC2/Lambda/ECS; \$0.02/instance update cho On-Premises | Theo active pipelines / action executions |

---

## 6. FinOps & Chiến Lược Tối Ưu Chi Phí (Cost Optimization)

1. **AWS CodeBuild Compute Type & Caching**: Chọn compute size vừa đủ (`BUILD_GENERAL1_SMALL` cho script Python/CDK nhẹ) và bật **S3/Local Caching** cho `pip`/`npm` packages để rút ngắn thời gian tính tiền build.
2. **CodeDeploy trên AWS hoàn toàn miễn phí**: Dùng CodeDeploy cho EC2, Lambda, ECS không tốn phí dịch vụ (chỉ trả \$0.02/lần triển khai cho on-premises instance).
3. **CodePipeline V2 Execution Modes**: Dùng chế độ `SUPERSEDED` hoặc `QUEUED` hợp lý để tránh build chồng chéo tốn tiền CodeBuild khi developer push nhiều commit liên tiếp.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề | Nguyên nhân khả dĩ | Giải pháp xử lý |
| :--- | :--- | :--- |
| **CodeDeploy trên EC2 đứng mãi ở trạng thái `Pending` hoặc `InProgress`** | Chưa cài hoặc service `codedeploy-agent` bị dừng, hoặc EC2 thiếu IAM Instance Profile truy cập S3 | SSH/SSM vào EC2 kiểm tra `sudo service codedeploy-agent status`, gắn IAM Role có quyền đọc S3 Artifact Bucket |
| **CodeBuild không truy cập được RDS/Redshift test trong VPC** | Chưa cấu hình VPC/Private Subnets cho CodeBuild project hoặc thiếu NAT Gateway để tải packages | Cấu hình VPC + Security Group cho CodeBuild, đảm bảo Private Subnet có NAT Gateway hoặc VPC Endpoints |
| **`cdk deploy` báo lỗi thiếu bootstrap resources (`CDKToolkit` stack)** | Chưa chạy bootstrap trên Account/Region đích | Chạy lệnh `cdk bootstrap aws://<ACCOUNT_ID>/<REGION>` trước khi deploy lần đầu |
| **AWS CLI báo `ExpiredToken` hoặc `InvalidClientTokenId`** | Access keys hết hạn, sai thời gian hệ thống hoặc session SSO đã hết | Chạy `aws sso login` (hoặc cập nhật keys/IAM Role); tuyệt đối không hardcode keys vào repo |

---

## 8. Pipeline chuyên sâu từ DVA/DOP

**Nguồn:** DOP · Section 03 · Lectures 011–028; DVA · Section 24. **CodeCommit đã trở lại GA từ 11/2025** theo [bản cập nhật](../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md); không lấy trạng thái hạn chế khách mới của khóa cũ làm trạng thái hiện tại.

### 8.1 CodeBuild: buildspec, cache và VPC

Buildspec phân biệt `install`, `pre_build`, `build`, `post_build`, artifacts và reports. Biến build/runtime có precedence riêng; secret dùng Secrets Manager/Parameter Store cùng quyền đọc/KMS, không in `env` hay bật shell trace làm lộ giá trị. Privileged mode chỉ bật cho job Docker cần daemon; tăng phạm vi tin cậy của build, không phải sửa mọi lỗi build bằng cách bật nó.

```yaml
version: 0.2
phases:
  build:
    commands:
      - npm ci
      - npm test
      - npm run build
artifacts:
  files:
    - '**/*'
  base-directory: dist
```

Ví dụ giả định repo Node có lockfile, scripts `test`/`build` và output `dist`; đó không phải template cho mọi ngôn ngữ. Cache phụ thuộc phải gắn lockfile/toolchain để tránh artifact cũ; cache không thay release artifact đã test. Với CodeBuild trong VPC, ENI không tự có public IP dù subnet có IGW route; cần NAT hoặc tập VPC endpoints phù hợp. Lỗi DOWNLOAD_SOURCE có thể do S3/KMS/source connection/network; tách chúng bằng phase log. [CodeBuild VPC](https://docs.aws.amazon.com/codebuild/latest/userguide/vpc-support.html)

### 8.2 CodePipeline: quyền và revision

Cross-account deployment có ba lớp độc lập: **artifact S3 bucket policy**, **customer managed KMS key policy + IAM decrypt**, và **action role/trust phía đích**. Dùng ARN key rõ ràng, không dựa alias để định danh key giữa account. CloudFormation deploy còn có service role riêng; quyền pipeline assume action role không cấp mọi quyền cho CloudFormation.

Cross-Region action cần artifact store/key ở Region tương ứng. Trong cùng stage, action cùng `runOrder` chạy song song; khác runOrder tạo dependency. Không đồng nhất nhiều action chạy song song với execution mode cho nhiều lần chạy pipeline. Custom action worker nhận job, xử lý idempotent, gửi trạng thái thành công/thất bại; không tự hoàn tất chỉ vì job đã được lấy. Lambda action cũng phải báo kết quả cho CodePipeline theo integration tương ứng. [Cross-account pipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html)

CloudFormation action có thể tạo change set → approval → execute; người duyệt phải thấy **đúng artifact/revision, parameter overrides, resource replacement và quyền tăng thêm**. Approval không có giá trị nếu action sau build lại source mới khác revision được duyệt. CodeConnections tạo từ IaC có thể ở PENDING tới khi hoàn tất liên kết OAuth trong console; không sửa bằng cách cấp admin cho build role.

### 8.3 CodeArtifact và CodeCommit

CodeArtifact **domain** là ranh giới quản trị/lưu trữ package và repository policy; **upstream repository** tạo chuỗi phân giải dependency sau một endpoint. External connection tới public registry không giống upstream nội bộ. Kiểm soát package origin và version để hạn chế dependency confusion; khóa dependency đã test. Token authorization có vòng đời riêng và cần quyền lấy token/domain/repository đúng; token đăng nhập không phải quyền publish mọi repo.

CodeCommit branch protection phối hợp IAM condition trên ref và approval rule template; git credential helper/HTTPS hoặc SSH key là cơ chế truy cập khác nhau. Trigger SNS/Lambda và EventBridge phục vụ tự động hóa; branch approval không thay test trên revision merge cuối.

Xem [CodeDeploy/Beanstalk/AppConfig](Development_and_Operations/DevOps_Deployment_Strategies_Advanced.md) cho traffic shifting và rollback.

## 9. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Vàng Của Developer Tools & CI/CD Trên AWS
1. **Access Keys là bí mật cá nhân** (tuyệt đối không dùng chung hay đưa lên Git); luôn ưu tiên **IAM Roles** (và IAM Identity Center) cho mọi dịch vụ AWS.
2. **AWS CLI** xây dựng trên **Boto3 (Python SDK)**; dùng SDK để tích hợp AWS API vào mã nguồn ứng dụng.
3. **AWS CDK** định nghĩa hạ tầng bằng Python/TS/Java/.NET (L1/L2/L3 Constructs) và biên dịch (`cdk synth`) ra **CloudFormation**; kết hợp **`sam local invoke`** để test Lambda cục bộ.
4. **AWS CodeBuild** (`buildspec.yml`) là dịch vụ build & test Serverless, tính phí theo thời gian chạy thực tế.
5. **AWS CodeDeploy** (`appspec.yml`) triển khai tự động trên cả **EC2, On-Premises (cài Agent), Lambda và ECS**.
6. **AWS CodePipeline** là lớp điều phối CI/CD trung tâm nối Source → Build → Test → Approval → Deploy.
7. Với **DataOps**, dùng CodePipeline + CodeBuild + CDK để kiểm thử tự động và triển khai **PySpark Glue jobs, MWAA DAGs và Redshift/Athena schemas** an toàn, có thể rollback.

### ✅ Danh Mục Kiểm Tra Kiến Thức (Learning Checklist)
- [ ] Phân biệt Console vs AWS CLI vs AWS SDKs và nguyên tắc bảo mật Access Keys.
- [ ] Hiểu rõ **AWS CDK** (Constructs L1/L2/L3, `cdk synth` → CloudFormation) và sự khác biệt/kết hợp với **AWS SAM**.
- [ ] Nắm vững vai trò và tệp cấu hình của **CodeBuild (`buildspec.yml`)**, **CodeDeploy (`appspec.yml`, Hybrid EC2 + On-premises)**, và **CodePipeline**.
- [ ] Biết cách áp dụng CI/CD để kiểm thử và phát hành an toàn các pipeline Data Engineering (Glue, MWAA, CDK, SAM).

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [CloudFormation & Systems Manager (IaC)](./CloudFormation_Systems_Manager.md)
- 📖 [Deployment & Management Services (Beanstalk, ACM, Batch)](./Other_Services_Deployment_Management.md)
- 📖 [Serverless Architecture: Lambda & AWS SAM](./Lambda_Serverless_Architecture.md)
- 📖 [Chuyên Đề Sâu: EMR, Spark & Amazon MWAA](./Data_Engineering/EMR_Spark_MWAA_Orchestration.md)
- 📖 [Bản Đồ Tri Thức Master](./_KNOWLEDGE_MAP.md)
