# Triển khai theo giai đoạn và khôi phục phiên bản trên AWS

**Mục tiêu ôn thi:** phục vụ **AWS Certified DevOps Engineer – Professional (DOP-C02)**, trọng tâm Domain 1 *SDLC Automation*, Domain 2 *Configuration Management and IaC*, Domain 3 *Resilient Cloud Solutions* và một phần Domain 5 *Incident and Event Response* (rollback theo alarm, DevOps Guru); đồng thời hỗ trợ phần deployment của DVA-C03. [Exam guide DOP-C02](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html)

## 1. Xác định đơn vị thay đổi

Một đội vận hành sắp phát hành quy tắc tính phí giao hàng. Có ba thay đổi độc lập: binary của ứng dụng, cấu hình bật quy tắc và schema của dữ liệu. Mỗi loại có cách chuyển traffic, kiểm tra và phục hồi riêng. Hãy lập bảng gồm phiên bản đang chạy, artifact sắp triển khai, chỉ số dừng, người quyết định và thời gian giữ bản cũ. Nội dung phục vụ SDLC automation, IaC và incident response của DOP-C02, đồng thời hỗ trợ phần testing/deployment của DVA-C03. [Exam guide DOP-C02](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02.html)

### 1.1 Bản đồ công cụ theo đơn vị thay đổi

| Đơn vị thay đổi | Công cụ build/đóng gói | Công cụ phát hành | Cách quay lại |
|---|---|---|---|
| Code ứng dụng trên EC2/on-prem | CodeBuild → S3 revision | CodeDeploy in-place hoặc blue/green, Elastic Beanstalk | Redeploy revision trước, chuyển traffic về fleet cũ |
| Container | CodeBuild → ECR image digest | ECS native blue/green, CodeDeploy ECS, EKS controller | Chuyển listener về target group blue |
| Lambda | SAM/CDK → version | CodeDeploy canary/linear trên alias | Alias về version cũ |
| AMI | EC2 Image Builder | Launch template version + ASG instance refresh | Launch template version cũ |
| Cấu hình, feature flag | Git + validator | AppConfig deployment strategy | Rollback tự động theo alarm, hoặc deploy lại version cấu hình cũ |
| Hạ tầng | CloudFormation/CDK, cfn-guard, Hooks | Change set, StackSets | Rollback trigger, rollback stack, khôi phục dữ liệu riêng |

## 2. IaC từ một stack tới nhiều tài khoản

| Cơ chế | Cách dùng | Bẫy khi đánh giá phương án |
|---|---|---|
| Change set | Tạo bản xem trước từ template và parameters mục tiêu. Xem Add, Modify, Remove và thuộc tính Replacement trước khi execute. | Change set có thể tạo thành công dù lúc thực thi thiếu quota, thiếu quyền hoặc resource name đã tồn tại. |
| Drift detection | So thuộc tính thực tế được hỗ trợ với các thuộc tính khai báo rõ trong template. Điều tra thay đổi ngoài pipeline trước khi cập nhật. | Trạng thái IN_SYNC chỉ mô tả phần đã được kiểm tra. Thuộc tính để giá trị mặc định và resource thiếu hỗ trợ có thể nằm ngoài phép so. |
| StackSets | Phát hành cùng template thành stack instances theo account/Region. Tổ chức có thể dùng service-managed permissions, target OU và auto-deployment cho account mới. | Chia theo đợt, đặt failure tolerance và giới hạn concurrency để lỗi policy hoặc quota ở một Region không lan rộng. |
| Custom resource | Provider nhận Create/Update/Delete và gửi kết quả về ResponseURL. Dùng PhysicalResourceId ổn định cho cùng tài nguyên, xử lý Delete an toàn khi tài nguyên đã vắng mặt. | Đổi physical ID trong Update có thể kích hoạt replacement và Delete đối với bản cũ. Provider cần phản hồi trên cả nhánh lỗi. |
| Helper scripts trên EC2 | cfn-init đọc metadata để cấu hình máy. cfn-signal báo kết quả bootstrap cho CreationPolicy hoặc rolling update có chờ tín hiệu. cfn-hup theo dõi thay đổi metadata. | EC2 vào trạng thái running sớm hơn thời điểm ứng dụng đã sẵn sàng nhận traffic. |

[AWS về change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) · [CloudFormation chuyên sâu](../CloudFormation_Systems_Manager.md)

### 2.1 StackSets: service-managed vs self-managed

| Tiêu chí | Self-managed permissions | Service-managed permissions |
|---|---|---|
| Thiết lập quyền | Tự tạo role `AWSCloudFormationStackSetAdministrationRole` ở account quản trị và `AWSCloudFormationStackSetExecutionRole` ở từng account đích | Bật trusted access với AWS Organizations; CloudFormation tự tạo role cần thiết |
| Đích triển khai | Danh sách account ID | Organizational unit hoặc cả organization |
| Account mới | Phải thêm thủ công | **Automatic deployment**: account mới vào OU tự nhận stack instance, tùy chọn giữ/xóa stack khi account rời OU |
| Quản trị viên | Account bất kỳ | Management account hoặc **delegated administrator** |
| Dùng khi | Account ngoài Organization, kiểm soát role chi tiết | Guardrail và baseline cho toàn tổ chức |

Operation preferences: **maximum concurrent accounts**, **failure tolerance**, thứ tự Region tuần tự hay song song. [StackSets permission models](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html)

### 2.2 Các cơ chế an toàn của CloudFormation

| Cơ chế | Mục đích | Điểm thi |
|---|---|---|
| Rollback triggers | Gắn CloudWatch alarm vào stack; nếu alarm vào ALARM trong lúc tạo/cập nhật hoặc trong **monitoring time** sau đó, stack tự rollback | Khác CodeDeploy alarm rollback: tác động ở tầng stack. [Rollback triggers](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html) |
| DeletionPolicy | Khi resource bị xóa khỏi stack hoặc stack bị xóa: `Delete`, `Retain`, `Snapshot` (resource hỗ trợ như EBS volume, RDS, ElastiCache, Redshift), `RetainExceptOnCreate` | Giữ bảng/bucket dữ liệu khi xóa stack |
| UpdateReplacePolicy | Áp dụng cho resource **cũ** khi cập nhật buộc replacement | DeletionPolicy không bảo vệ trường hợp replacement; cần cả hai |
| Stack policy | Chặn update/replace resource quan trọng trong stack update | Không ngăn xóa stack; dùng termination protection cho việc đó |
| Termination protection | Chặn xóa stack | Bật ở stack production |
| Hooks | Kiểm tra chủ động trước create/update/delete resource, stack hoặc change set; Guard hook (luật cfn-guard), Lambda hook hoặc hook tùy biến; failure mode FAIL hoặc WARN | Chặn resource không tuân thủ **trước khi** được tạo, khác AWS Config phát hiện sau. [CloudFormation Hooks](https://docs.aws.amazon.com/cloudformation-cli/latest/hooks-userguide/what-is-cloudformation-hooks.html) |
| cfn-guard | DSL policy-as-code, chạy trong CI để kiểm template trước khi deploy | Kết hợp cfn-lint (cú pháp, thuộc tính) và cfn-guard (luật tổ chức) |
| Custom resource | Lambda hoặc SNS nhận request qua `ServiceToken`, gửi SUCCESS/FAILED về ResponseURL | Quên gửi response làm stack chờ tới timeout |
| Dynamic references | `{{resolve:ssm:...}}`, `{{resolve:secretsmanager:...}}` | Không đưa secret vào parameter hay template |
| Continue update rollback | Xử lý stack kẹt UPDATE_ROLLBACK_FAILED, có thể skip resource | Sửa nguyên nhân trước, skip có thể làm stack lệch thực tế |

Mẫu cfn-guard ngắn:

```
let buckets = Resources.*[ Type == 'AWS::S3::Bucket' ]
rule s3_encrypted when %buckets !empty {
  %buckets.Properties.BucketEncryption exists
}
```

```bash
cfn-guard validate --data orders-release.yaml --rules s3.guard
```

## 3. Bài thực hành đọc phạm vi thay đổi trước khi phát hành

```mermaid
flowchart LR
    S[Template trong Git] --> C[Change set]
    C --> V[Review replacement và dữ liệu]
    V --> E[Execute trên sandbox]
    E --> O[Kiểm tra trạng thái thực tế]
```

Trong **CloudFormation Console**, chọn một Region sandbox. Role cần quyền quản lý stack/change set và SSM Parameter Store cho tham số lab. Lưu template dưới đây thành `orders-release.yaml`. Tạo stack riêng `lab-orders-release`. SSM tạo tên tham số tự động. Dữ liệu mẫu là nhãn phát hành, có thể dùng Standard parameter.

```yaml
AWSTemplateFormatVersion: '2010-09-09'
Parameters:
  ReleaseLabel:
    Type: String
    Default: blue
Resources:
  ReleaseMarker:
    Type: AWS::SSM::Parameter
    Properties:
      Type: String
      Value: !Ref ReleaseLabel
Outputs:
  ParameterName:
    Value: !Ref ReleaseMarker
```

1. Đợi CREATE_COMPLETE, mở **Outputs**, tìm tham số theo ParameterName trong Parameter Store và xác nhận value `blue`.
2. Tạo **change set for current stack**, dùng template hiện tại và đổi ReleaseLabel thành `green`. Trong chi tiết change set, `ReleaseMarker` dự kiến là **Modify**, **Replacement = False**. Chưa execute thì value vẫn là `blue`.
3. Execute change set. Khi UPDATE_COMPLETE, đọc lại đúng tên tham số. **Đạt** khi tên không đổi và giá trị là `green`. Nếu cần trả về blue, tạo một change set mới với tham số cũ và kiểm tra lại phạm vi.
4. **Dọn dẹp.** Xóa stack lab, đợi DELETE_COMPLETE và xác nhận parameter đã biến mất. Bài chỉ tạo một tham số cùng stack quản lý nó. Với thay đổi dữ liệu thật, còn cần backup và kế hoạch khôi phục dữ liệu.

### 3.1 Lab CLI: change set, drift và rollback trigger

**Cảnh báo chi phí:** chỉ tạo SSM Standard parameter và một CloudWatch alarm; alarm có phí theo tháng nhỏ, xóa ngay sau lab.

```bash
aws cloudformation create-change-set --stack-name lab-orders-release \
  --change-set-name to-green --use-previous-template \
  --parameters ParameterKey=ReleaseLabel,ParameterValue=green
aws cloudformation describe-change-set --stack-name lab-orders-release \
  --change-set-name to-green --query 'Changes[].ResourceChange.[Action,LogicalResourceId,Replacement]'
aws cloudformation execute-change-set --stack-name lab-orders-release --change-set-name to-green

aws cloudformation detect-stack-drift --stack-name lab-orders-release
aws cloudformation describe-stack-resource-drifts --stack-name lab-orders-release
```

Sửa tay value của parameter trong Parameter Store rồi chạy lại drift detection để thấy trạng thái **MODIFIED**. Cập nhật stack kèm rollback trigger (ARN alarm có sẵn trong account lab):

```bash
aws cloudformation update-stack --stack-name lab-orders-release --use-previous-template \
  --parameters ParameterKey=ReleaseLabel,ParameterValue=blue \
  --rollback-configuration 'RollbackTriggers=[{Arn=arn:aws:cloudwatch:REGION:ACCOUNT:alarm:lab-release-alarm,Type=AWS::CloudWatch::Alarm}],MonitoringTimeInMinutes=5'
aws cloudwatch set-alarm-state --alarm-name lab-release-alarm \
  --state-value ALARM --state-reason "lab rollback test"
```

Nếu set ALARM trong lúc update hoặc trong 5 phút monitoring, stack chuyển sang UPDATE_ROLLBACK_COMPLETE.

### 3.2 Lab CodePipeline V2: trigger theo Git tag và execution mode

```mermaid
flowchart LR
    G[Git push tag v*] --> P[CodePipeline V2 trigger]
    P --> B[CodeBuild build và test report]
    B --> A[Manual approval qua SNS]
    A --> D[CodeDeploy hoặc ECS blue/green]
    D --> M[CloudWatch alarm]
    M -->|ALARM| R[Rollback tự động]
```

Đoạn cấu hình trong định nghĩa pipeline (rút gọn; source action dùng CodeConnections):

```json
{
  "pipelineType": "V2",
  "executionMode": "QUEUED",
  "variables": [{ "name": "ReleaseChannel", "defaultValue": "stable" }],
  "triggers": [{
    "providerType": "CodeStarSourceConnection",
    "gitConfiguration": {
      "sourceActionName": "Source",
      "push": [{ "tags": { "includes": ["v*"] } }]
    }
  }]
}
```

```bash
aws codepipeline get-pipeline --name lab-pipeline > pipeline.json   # sửa executionMode/triggers rồi:
aws codepipeline update-pipeline --cli-input-json file://pipeline.json
aws codepipeline start-pipeline-execution --name lab-pipeline \
  --variables name=ReleaseChannel,value=beta
aws codepipeline list-pipeline-executions --pipeline-name lab-pipeline
```

Khi chạy `update-pipeline`, bỏ khối `metadata` khỏi file JSON lấy từ get-pipeline. **Dọn dẹp:** `aws codepipeline delete-pipeline --name lab-pipeline`, xóa project CodeBuild, artifact bucket (làm rỗng trước), connection và log group. Pipeline V2 tính phí theo phút thực thi action, CodeBuild theo phút build. [Pipeline types](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types.html)

## 4. Pipeline, artifact và tham số chạy

| Tích hợp | Trách nhiệm và điểm kiểm tra |
|---|---|
| CodeBuild → S3/ECR → CodePipeline | Build và test một lần, ghi revision, checksum hoặc image digest. Promote cùng artifact qua các môi trường để kết quả test đại diện cho bản production. |
| EC2 Image Builder → launch template → ASG | Recipe kết hợp base image, component build và test. Phát hành AMI đã test qua launch template version rồi thay instance theo đợt. Giữ AMI cũ và snapshot cần thiết trong cửa sổ phục hồi. |
| CodeDeploy → CloudWatch | Cấu hình alarm và automatic rollback. Chọn chỉ số có lưu lượng thực, định nghĩa cách xử lý khi thiếu dữ liệu và kiểm tra quyền đọc alarm của service role. |
| AWS AppConfig → ứng dụng | Dùng configuration profile, validator, deployment strategy và environment monitor. Ứng dụng nạp cấu hình mới qua agent/API. Alarm có thể kích hoạt rollback trong giai đoạn theo dõi. [AppConfig deployment monitoring](https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html) |

### 4.1 CodePipeline V2

| Tính năng | Chi tiết |
|---|---|
| Triggers | Lọc theo push hoặc pull request, theo branch, Git tag, file path (glob include/exclude) cho source dùng connection |
| Pipeline variables | Khai báo ở cấp pipeline, truyền giá trị khi start execution; action đọc qua `#{variables.Name}`. Action cũng xuất variables (namespace) cho action sau |
| Execution mode **SUPERSEDED** | Mặc định; execution mới hơn có thể vượt và thay thế execution cũ đang chờ ở stage |
| Execution mode **QUEUED** | Execution xếp hàng xử lý lần lượt theo thứ tự, không bị thay thế |
| Execution mode **PARALLEL** | Các execution chạy độc lập, đồng thời; hợp với nhánh tính năng |
| Manual approval | Gửi SNS, người có quyền `codepipeline:PutApprovalResult` duyệt; quá thời hạn chờ thì action thất bại |
| Stage conditions và rollback | V2 hỗ trợ điều kiện entry/on-success/on-failure (ví dụ kiểm tra CloudWatch alarm) và rollback stage về execution thành công trước |

### 4.2 CodeBuild

```yaml
version: 0.2
env:
  variables: { NODE_ENV: test }
  parameter-store: { DB_HOST: /orders/db_host }
  secrets-manager: { NPM_TOKEN: orders/npm:token }
phases:
  install:
    runtime-versions: { nodejs: 20 }
    commands: [ "aws codeartifact login --tool npm --domain acme --repository shared" ]
  pre_build:
    commands: [ "npm ci" ]
  build:
    commands: [ "npm test -- --reporters=jest-junit", "npm run build" ]
  post_build:
    commands: [ "echo build done" ]
reports:
  unit-tests:
    files: [ "junit.xml" ]
    file-format: JUNITXML
artifacts:
  files: [ "dist/**/*", "appspec.yml" ]
cache:
  paths: [ "/root/.npm/**/*" ]
```

Phase theo thứ tự install → pre_build → build → post_build; post_build vẫn chạy khi build lỗi, nên kiểm tra biến `CODEBUILD_BUILD_SUCCEEDING` trước khi push image. Cache: **S3 cache** dùng chung giữa các host build; **local cache** (source, Docker layer, custom) chỉ hiệu quả khi build kế tiếp rơi vào cùng host. Reports nhận định dạng test (JUnit, NUnit, TestNG, Cucumber, TRX…) và code coverage (JaCoCo, Cobertura, Clover, SimpleCov). Build Docker cần **privileged mode**. [Buildspec reference](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html)

### 4.3 CodeDeploy: appspec hooks

| Nền tảng | Thứ tự lifecycle hooks có script/Lambda của bạn |
|---|---|
| EC2/On-premises in-place | ApplicationStop → (DownloadBundle) → BeforeInstall → (Install) → AfterInstall → ApplicationStart → ValidateService; có load balancer thêm BeforeBlockTraffic/AfterBlockTraffic và BeforeAllowTraffic/AfterAllowTraffic |
| ECS blue/green | BeforeInstall → AfterInstall → AfterAllowTestTraffic → BeforeAllowTraffic → AfterAllowTraffic (hook là Lambda function) |
| Lambda | BeforeAllowTraffic → AfterAllowTraffic (hook Lambda gọi `PutLifecycleEventHookExecutionStatus`) |

Deployment configuration: EC2 `CodeDeployDefault.AllAtOnce/HalfAtATime/OneAtATime`; Lambda `LambdaCanary10Percent5Minutes`, `LambdaLinear10PercentEvery1Minute`, `LambdaAllAtOnce`; ECS `ECSCanary10Percent5Minutes`, `ECSLinear10PercentEvery1Minutes`, `ECSAllAtOnce`; có thể tạo cấu hình tùy chỉnh. **Rollback**: bật automatic rollback khi deployment fail hoặc khi alarm vào ALARM; CodeDeploy triển khai lại revision tốt gần nhất như một **deployment mới** (ID mới). On-premises: đăng ký server bằng IAM user hoặc IAM role session (khuyến nghị), cài agent, gắn tag để deployment group chọn. [AppSpec hooks](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)

### 4.4 ECS native blue/green

ECS có chiến lược deployment blue/green tích hợp sẵn trong service (deployment controller ECS), không cần CodeDeploy: tạo service revision green, chuyển traffic qua ALB, NLB hoặc Service Connect, giữ blue trong **bake time** để rollback tức thì, chạy **lifecycle hooks** bằng Lambda ở các giai đoạn, kết hợp deployment circuit breaker và CloudWatch alarm. AWS tiếp tục bổ sung các chiến lược chuyển traffic dần; kiểm tra danh sách hiện hành tại [ECS deployment types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html). Đề thi viết trước khi có tính năng này sẽ dùng CodeDeploy cho ECS blue/green.

### 4.5 AppConfig feature flags

Thành phần: application → environment (có CloudWatch alarm monitor) → configuration profile (loại **feature flags** hoặc freeform; nguồn hosted, S3, SSM Parameter, Secrets Manager…) → validator (JSON Schema hoặc Lambda) → **deployment strategy** gồm deployment duration, growth type (linear hoặc exponential), growth factor và **final bake time**. Strategy có sẵn như `AppConfig.AllAtOnce`, `AppConfig.Linear50PercentEvery30Seconds`, `AppConfig.Canary10Percent20Minutes`. Ứng dụng lấy cấu hình qua AppConfig Agent/Lambda extension (cache cục bộ, poll định kỳ). Feature flag tách **deploy** khỏi **release**: code mới đã chạy production nhưng tính năng chỉ bật khi flag bật. [AppConfig deployment strategies](https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html)

### 4.6 CodeGuru, DevOps Guru, Image Builder, Elastic Beanstalk

| Dịch vụ | Vai trò trong DevOps | Ghi chú |
|---|---|---|
| CodeGuru Reviewer | Review pull request tự động, phát hiện lỗi và vấn đề bảo mật trong Java/Python | AWS đã thông báo thay đổi về khả năng dùng cho khách mới; dự án mới cân nhắc Amazon Q Developer code review hoặc Amazon Inspector code security. Xem [CodeGuru Reviewer](https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/welcome.html) |
| CodeGuru Profiler | Profile CPU/latency ứng dụng đang chạy, tìm method tốn kém | Agent gửi profiling data; dùng trên môi trường thật với overhead thấp |
| DevOps Guru | ML phát hiện bất thường vận hành, sinh **insight** reactive/proactive, gợi ý khắc phục; phạm vi theo CloudFormation stack, tag hoặc cả account | Gửi SNS, tích hợp Systems Manager OpsCenter; DevOps Guru for RDS phân tích hiệu năng DB |
| EC2 Image Builder | Pipeline = image recipe (parent image + build/test components) + infrastructure configuration + distribution configuration (Region, account, cập nhật launch template) + lịch chạy | Có thể chạy khi có bản vá của parent image, quét lỗ hổng bằng Inspector, lifecycle policy dọn AMI cũ |

Elastic Beanstalk deployment policies:

| Policy | Capacity trong lúc deploy | Downtime | Rollback | Chi phí thêm |
|---|---|---|---|---|
| All at once | Toàn bộ instance cập nhật cùng lúc | Có | Deploy lại bản cũ | Không |
| Rolling | Giảm theo batch | Không, nhưng giảm capacity | Deploy lại, chậm | Không |
| Rolling with additional batch | Giữ đủ capacity nhờ batch mới | Không | Deploy lại | Thêm một batch tạm |
| Immutable | Tạo ASG tạm với instance mới, chuyển sang khi healthy | Không | Nhanh: hủy instance mới | Gấp đôi tạm thời |
| Traffic splitting | Instance mới nhận một tỷ lệ traffic trong evaluation time (canary) | Không | Nhanh, tự chuyển về bản cũ khi unhealthy | Gấp đôi tạm thời |
| Blue/green (không phải policy) | Môi trường riêng, **swap environment URLs** (CNAME) | Không | Swap lại | Hai môi trường |

[Beanstalk deployment policies](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html)

### 4.7 Cross-account pipeline với KMS CMK

```mermaid
flowchart LR
    subgraph TA[Tools account]
      CP[CodePipeline] --> S3[Artifact bucket]
      K[KMS customer managed key] -.-> S3
    end
    subgraph PA[Prod account]
      R[Cross-account role] --> CD[CodeDeploy hoặc CloudFormation]
    end
    CP -->|AssumeRole qua RoleArn của action| R
    R -->|Đọc artifact, Decrypt| S3
```

Các bước bắt buộc: (1) artifact bucket mã hóa bằng **customer managed KMS key** – AWS managed key `aws/s3` không cho account khác dùng; (2) key policy cho phép role của account đích `kms:Decrypt`, `kms:DescribeKey`; (3) bucket policy cho phép account đích `s3:GetObject`/`s3:PutObject`; (4) ở account đích tạo role mà pipeline role được phép assume, role này có quyền deploy và đọc bucket/key; (5) khai báo `RoleArn` trên action; với CloudFormation action còn cần **deployment role** (role CloudFormation dùng) trong account đích. Pipeline nhiều Region cần artifact store ở mỗi Region với key tương ứng. [Cross-account pipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html)

## 5. Chọn kiểu chuyển traffic

| Đích | Cơ chế | Khi nào chọn |
|---|---|---|
| EC2 in-place | CodeDeploy agent dừng/cập nhật/chạy lại ứng dụng theo batch. Minimum healthy hosts giới hạn mức đồng thời. | Đội chấp nhận vài máy tạm rời dịch vụ và muốn giảm compute dự phòng. Kiểm tra capacity còn lại đủ phục vụ tải đỉnh. |
| EC2 blue/green | Tạo nhóm máy thay thế, kiểm tra sức khỏe rồi chuyển phục vụ qua load balancer. | Cần giữ nguyên fleet cũ một thời gian để chuyển ngược. Tính chi phí hai fleet và giới hạn quota. |
| ECS blue/green qua CodeDeploy | Tạo replacement task set. Hai target group cho phép test green trước khi đổi production listener. Với ALB có thể phân lưu lượng theo canary/linear. | Muốn phát hiện lỗi theo tỷ lệ request ở container mới. Với NLB, CodeDeploy chỉ hỗ trợ cấu hình ECSAllAtOnce. |
| Lambda qua CodeDeploy | Hai published version cùng được phục vụ qua alias. Canary chuyển một phần ban đầu rồi chuyển phần còn lại; linear tăng theo bước đều. | Chọn theo thời gian lỗi biểu hiện, lưu lượng và số mẫu tối thiểu. Cấu hình hook để kiểm tra trước/sau chuyển traffic. |

Nếu schema thay đổi, dùng **expand–migrate–contract**: thêm cấu trúc tương thích với cả hai phiên bản, backfill, chuyển đọc/ghi rồi mới xóa cấu trúc cũ sau khi hết cửa sổ rollback. Việc chuyển alias về bản trước không tự đảo dữ liệu đã ghi. [Cấu hình CodeDeploy theo compute platform](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

### 5.1 Ma trận quyết định theo đề bài

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Chỉ chạy pipeline release khi push Git tag dạng v1.2.3 | CodePipeline V2 trigger với tag filter | EventBridge + Lambda tự lọc là code thừa; V1 không có trigger filter |
| Mỗi commit phải được deploy theo thứ tự, không bỏ qua | Execution mode QUEUED | SUPERSEDED có thể bỏ qua execution cũ; PARALLEL không đảm bảo thứ tự |
| Nhiều nhánh tính năng chạy pipeline độc lập cùng lúc | PARALLEL | QUEUED làm nhánh chờ nhau |
| Build nhanh hơn nhờ dependency cache dùng chung | CodeBuild S3 cache | Local cache chỉ hiệu quả khi cùng host |
| Hiển thị kết quả unit test và coverage trong console | CodeBuild reports | Chỉ đọc log build khó theo dõi xu hướng |
| Lambda chuyển 10% traffic trong 10 phút, rollback khi lỗi | CodeDeploy canary + CloudWatch alarm | Weighted alias thủ công không tự rollback |
| ECS chuyển traffic sau khi test trên test listener | ECS blue/green (native hoặc CodeDeploy) với test listener | Rolling update không có giai đoạn test cô lập |
| Bật tính năng cho 5% người dùng, tắt tức thì không cần deploy | AppConfig feature flag | Biến môi trường Lambda cần publish version mới |
| Baseline IAM role cho mọi account mới trong OU | StackSets service-managed + automatic deployment | Self-managed cần thêm account thủ công |
| Chặn template tạo S3 không mã hóa trước khi deploy | CloudFormation Hooks / cfn-guard trong CI | AWS Config chỉ phát hiện sau khi resource đã tồn tại |
| Giữ snapshot RDS khi xóa stack | DeletionPolicy Snapshot | UpdateReplacePolicy chỉ áp dụng khi replacement |
| Beanstalk không giảm capacity, chi phí thấp nhất | Rolling with additional batch | Immutable tốn gấp đôi tạm thời; Rolling giảm capacity |
| Beanstalk rollback nhanh nhất, không ảnh hưởng instance cũ | Immutable | Rolling phải deploy lại từng batch |
| Golden AMI vá bảo mật hàng tháng cho nhiều account | EC2 Image Builder + distribution configuration | Script user data mỗi lần boot làm chậm scale-out và không nhất quán |
| Phát hiện bất thường vận hành mà không tự đặt ngưỡng | DevOps Guru | Alarm tĩnh cần biết ngưỡng trước |

### 5.2 Bẫy thi

1. **"Deploy cross-account báo AccessDenied khi đọc artifact"** → artifact bucket dùng customer managed KMS key, key policy + bucket policy cho account đích. **Distractor:** chỉ sửa bucket policy – object vẫn mã hóa bằng key account đích không dùng được.
2. **"Lambda canary rollback chậm dù lỗi tăng"** → gắn CloudWatch alarm vào deployment group và bật rollback on alarm. **Distractor:** tăng thời gian canary – chỉ kéo dài thời gian người dùng gặp lỗi.
3. **"Script ApplicationStop thất bại khiến deployment mới không chạy được"** → ApplicationStop chạy script của **revision trước**; sửa hoặc dùng tùy chọn bỏ qua lỗi ApplicationStop. **Distractor:** sửa script trong revision mới – không có hiệu lực ở hook đầu tiên.
4. **"Xóa stack nhưng phải giữ bảng DynamoDB"** → DeletionPolicy Retain. **Distractor:** stack policy – không ngăn xóa stack.
5. **"Cập nhật đổi tên bucket buộc replacement, dữ liệu cũ mất"** → UpdateReplacePolicy Retain/Snapshot. **Distractor:** chỉ có DeletionPolicy – không áp cho replacement.
6. **"Stack kẹt CREATE_IN_PROGRESS với custom resource hàng giờ"** → Lambda không gửi response về ResponseURL ở nhánh lỗi. **Distractor:** tăng timeout Lambda – vẫn không gửi phản hồi.
7. **"Account mới gia nhập OU phải tự có cấu hình bảo mật"** → StackSets service-managed + auto-deployment. **Distractor:** self-managed StackSets – không tự nhận account mới.
8. **"Pipeline bị bỏ qua một số commit khi push liên tục"** → đang dùng SUPERSEDED; đổi QUEUED. **Distractor:** tăng concurrency CodeBuild.
9. **"Beanstalk cần canary theo tỷ lệ request"** → Traffic splitting. **Distractor:** Rolling – chia theo instance, không đánh giá tỷ lệ request trước khi hoàn tất.
10. **"Beanstalk blue/green"** → tạo environment mới + Swap environment URLs. **Distractor:** chọn policy Immutable vì nghĩ là blue/green – immutable vẫn trong cùng environment.
11. **"Phát hiện thay đổi thủ công trên resource do CloudFormation quản lý"** → drift detection (kết hợp AWS Config rule cho phát hiện liên tục). **Distractor:** change set – chỉ so template mới với stack, không so thực tế.
12. **"Tách release tính năng khỏi deploy code, rollback cấu hình theo alarm"** → AppConfig feature flag + environment monitor. **Distractor:** Parameter Store – không có deployment strategy và rollback tự động.
13. **"Post_build push image dù test thất bại"** → kiểm tra `CODEBUILD_BUILD_SUCCEEDING` hoặc đặt push trong build phase. **Distractor:** thêm manual approval – không sửa nguyên nhân.

## 6. FinOps trong cửa sổ chuyển đổi

Ước lượng chi phí phần green theo thời gian chạy song song, kể cả capacity dư dành cho rollback. Ví dụ một fleet 6 instance chạy song song đầy đủ trong 30 phút tạo thêm 3 instance-hour trước khi tính EBS, load balancer và truyền dữ liệu. Gắn lifecycle vào build artifacts và snapshot sau khi xác định bản tối thiểu cần cho recovery. Với pipeline chạy ít, dùng build theo yêu cầu và so thời gian build tiết kiệm được với dung lượng cache.

### 6.1 Đòn bẩy chi phí trong chuỗi CI/CD

| Thành phần | Chi phí phát sinh từ | Cách giảm |
|---|---|---|
| CodePipeline | V1 theo pipeline hoạt động/tháng; V2 theo phút thực thi action | Pipeline ít chạy hợp V2; tránh action chờ lâu không cần thiết |
| CodeBuild | Phút build × loại compute | Cache dependency, chọn compute nhỏ cho lint/test, arm64, reserved capacity khi build liên tục |
| Blue/green, Immutable, Traffic splitting | Hai fleet song song | Rút ngắn bake time dựa trên dữ liệu lỗi thực tế; termination wait time hợp lý |
| Artifact S3, ECR | Dung lượng tích lũy | Lifecycle rule cho artifact, ECR lifecycle policy giữ N image gần nhất |
| Image Builder | Instance build/test, snapshot AMI | Lifecycle policy xóa AMI và snapshot cũ |
| StackSets | Resource nhân theo account × Region | Chỉ deploy Region đang dùng; kết hợp SCP chặn Region thừa |
| DevOps Guru | Theo số resource được phân tích | Giới hạn coverage bằng tag/stack quan trọng |

## 7. Chẩn đoán một lần deploy thất bại

| Dấu hiệu | Kiểm chứng | Bước khôi phục |
|---|---|---|
| EC2 liên tục lỗi ở ApplicationStop | Xem log của agent và hook thuộc revision thành công trước đó | Sửa nguyên nhân khiến script cũ thất bại, xử lý trường hợp process đã dừng và kiểm thử vòng nâng cấp kế tiếp. |
| ECS green ổn ở test listener nhưng production trả 5xx | Đối chiếu port, health check, target group, log ứng dụng và hợp đồng dữ liệu của hai revision | Dừng chuyển traffic và đưa về blue trong cửa sổ giữ fleet, sau đó tái hiện bằng cùng request. |
| Canary trông ổn dù một tính năng chính hỏng | So request count ở green và dữ liệu của alarm, chạy synthetic transaction có assertion nghiệp vụ | Bổ sung đo lỗi theo version và tín hiệu nghiệp vụ trước khi tăng phần trăm. |
| CloudFormation chờ custom resource | So stack events, log provider và đường trả response tới presigned URL | Khôi phục khả năng phản hồi, tái chạy trong sandbox, xác minh Delete và rollback. |

### 7.1 Bảng triệu chứng bổ sung

| Triệu chứng | Nguyên nhân thường gặp | Xác minh và sửa |
|---|---|---|
| CodeDeploy EC2 kẹt "Pending" rồi timeout | Agent không chạy hoặc instance thiếu quyền đọc S3 revision | `systemctl status codedeploy-agent`, log `/var/log/aws/codedeploy-agent/`, instance profile có quyền S3 |
| Deployment báo "too few healthy instances" | Minimum healthy hosts quá cao so với số instance | Giảm cấu hình hoặc tăng số instance |
| ECS blue/green không chuyển traffic | Health check target group green fail, port sai, hook Lambda trả Failed | Xem target health, log hook, security group |
| StackSets FAILED ở một số account | Thiếu execution role (self-managed), SCP chặn, quota | Xem status reason của stack instance, kiểm tra trusted access |
| UPDATE_ROLLBACK_FAILED | Resource bị sửa/xóa ngoài stack | Sửa thủ công rồi `continue-update-rollback`, có thể skip resource |
| Hook CloudFormation chặn deploy | Template vi phạm luật Guard | Đọc thông điệp hook, sửa template; dùng WARN trong giai đoạn thử |
| Pipeline không khởi chạy khi push tag | Trigger filter sai pattern, connection chưa ở trạng thái Available | Kiểm tra cấu hình trigger, trạng thái CodeConnections |
| Manual approval hết hạn | Người duyệt không nhận SNS | Kiểm tra subscription SNS, thời hạn approval |
| AppConfig deployment tự rollback | Alarm của environment vào ALARM trong deployment hoặc bake time | Xem lịch sử alarm, sửa cấu hình rồi deploy lại |
| Beanstalk immutable thất bại | Instance mới không qua health check | Xem log instance mới, `.ebextensions`, health enhanced |
| Image Builder pipeline fail ở test | Component test lỗi hoặc instance không có quyền SSM | Log ở S3/CloudWatch, instance profile có AmazonSSMManagedInstanceCore và EC2InstanceProfileForImageBuilder |

## 8. Các cơ chế rollout và điều phối fleet từ DOP

**Nguồn:** DOP · Sections 03–05 · CodeDeploy, Elastic Beanstalk, AppConfig và Lectures 157–160; DVA · Sections 17, 24.

### 8.1 CodeDeploy không có cùng vòng đời trên mọi compute

| Target | Artifact/hook | Điều cần kiểm tra khi fail |
|---|---|---|
| EC2/on-premises | `appspec.yml`, file mapping và lifecycle scripts chạy bởi agent; in-place hoặc blue/green theo cấu hình | Agent/IAM/artifact access, script timeout/user/permissions, healthy hosts và LB deregistration |
| ECS với CodeDeploy controller | AppSpec chỉ task definition, container name/port; hai target groups và test/production listener khi dùng | Task set mới, health check, capacity, listener và hook validation |
| Lambda | Published version + alias, Before/AfterAllowTraffic hooks | Execution role của hook, báo kết quả lifecycle event, alarm và lỗi chỉ ở version mới |

EC2 `ApplicationStop` lấy script từ **revision đã deploy thành công trước đó**; sửa script trong revision mới không tự chữa lỗi stop cũ. Script cần idempotent. Rollback CodeDeploy là một deployment của revision tốt trước đó; không tự đảo DB migration, message đã gửi hay dữ liệu người dùng. Giữ schema backward compatible và test hỗn hợp hai version. [CodeDeploy lifecycle](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)

### 8.2 Beanstalk và thay đổi cấu hình

| Mode | Capacity khi rollout | Đánh đổi |
|---|---|---|
| All-at-once | Update cả fleet | Gián đoạn và rollback rộng |
| Rolling | Từng batch của fleet hiện hữu | Giảm capacity trong batch, có thời gian trộn version |
| Rolling with additional batch | Thêm batch trước | Giữ capacity, tăng chi phí tạm |
| Immutable | Fleet tạm với version mới | Kiểm tra trước chuyển; cần quota/capacity cho fleet bổ sung |
| Traffic splitting | Fleet mới nhận một phần traffic để đánh giá | Tách tỷ lệ traffic và thời gian đánh giá; cần metric đủ mẫu |

`.ebextensions` chứa option settings và cấu hình resource theo platform; `.platform` hooks gắn giai đoạn platform provisioning/deploy trên nền tảng hỗ trợ. Không giả định một hook chạy duy nhất một lần hay thứ tự giống mọi đời platform. Lifecycle policy cho application versions chỉ dọn version theo điều kiện; kiểm tra riêng source bundles S3, logs, AMI/snapshot và phiên bản đang được dùng.

**AWS AppConfig** tách rollout configuration/feature flag khỏi deploy binary: validator (JSON Schema/Lambda), deployment strategy (growth/bake) và alarm rollback. Validator kiểm tra cấu trúc/ngữ nghĩa lúc kiểm định, alarm kiểm tra tác động vận hành. Client cần agent/extension hoặc cơ chế polling/cache để nhận bản mới; cập nhật hosted configuration không có nghĩa mọi client đổi ngay.

### 8.3 Auto Scaling và giới hạn rollout

Lifecycle hooks giữ `Pending:Wait` để bootstrap/đăng ký hoặc `Terminating:Wait` để drain/thu log; worker gửi heartbeat nếu cần và complete lifecycle action. Thiết kế timeout/default result và xử lý event lặp; hook không thể giữ instance vô hạn. Event notifications SNS và EventBridge có format/phạm vi khác nhau, consumer phải xác định đúng transition.

Termination policy xét AZ balance và cấu hình fleet trước tiêu chí chọn instance; “oldest instance luôn bị xóa trước” là sai. Warm pools giảm thời gian khởi tạo bằng instance pre-initialized ở trạng thái hỗ trợ; stopped/hibernated vẫn tốn storage, và phiên bản AMI/config có thể cũ khi đưa vào phục vụ. Kiểm tra health/bootstrap lại khi lấy từ pool.

Application Auto Scaling điều chỉnh scalable target của dịch vụ như ECS/DynamoDB, khác EC2 ASG. Đừng để hai cơ chế cùng ghi desired capacity mà không xác định controller chính. Với Amplify, branch/backend environment và secret/access role phải được quản lý theo môi trường; build thành công không chứng minh backend production tương ứng đã được promote.

## 9. Tự kiểm tra

- [ ] Chọn chiến lược phát hành khi có thể nhân đôi compute trong 15 phút, còn lỗi chỉ biểu hiện sau 20 phút. Giải thích giả thiết nào phải thay đổi.
- [ ] Nêu bằng chứng cho thấy một change set sửa tham số tại chỗ và một bằng chứng cho thấy bản thay đổi đã chạy.
- [ ] Phân biệt thao tác rollback traffic, rollback cấu hình và khôi phục dữ liệu.
- [ ] Phác thảo rollout nhiều account có đợt thử nhỏ, điều kiện dừng và bước khôi phục.

- [ ] Cấu hình CodePipeline V2 trigger chỉ chạy khi có tag `v*` trên nhánh main và giải thích ba execution mode.
- [ ] Viết buildspec có reports, cache S3 và chặn push image khi test thất bại.
- [ ] Liệt kê thứ tự appspec hooks cho EC2, ECS và Lambda.
- [ ] Thiết lập rollback tự động theo CloudWatch alarm cho CodeDeploy và cho CloudFormation stack.
- [ ] Phân biệt StackSets self-managed và service-managed, nêu khi nào cần delegated administrator.
- [ ] Phân biệt DeletionPolicy, UpdateReplacePolicy, stack policy và termination protection.
- [ ] Viết một luật cfn-guard và giải thích chỗ đặt nó trong pipeline hoặc trong Hook.
- [ ] Thiết kế AppConfig feature flag với deployment strategy và alarm rollback.
- [ ] Chọn Beanstalk deployment policy cho ba yêu cầu: rẻ nhất, không giảm capacity, rollback nhanh nhất.
- [ ] Vẽ pipeline cross-account với KMS CMK, bucket policy và role ở account đích.
- [ ] Mô tả pipeline Image Builder phân phối AMI tới nhiều account và cập nhật launch template.

Liên hệ với [CI/CD và Developer Tools](../CI_CD_Developer_Tools.md), [ELB và Auto Scaling](../ELB_and_ASG_High_Availability.md) và [vòng đời Lambda](../Lambda_Serverless_Architecture.md). Xem thêm [KMS](../KMS_Security_Encryption.md), [ECS và Fargate](../ECS_Fargate_Containers.md), [quản trị nhiều account](../Enterprise_Architecture/Multi_Account_Governance_ControlTower.md) và [Observability chuyên sâu](Observability_XRay_OpenTelemetry_AppSignals.md).
