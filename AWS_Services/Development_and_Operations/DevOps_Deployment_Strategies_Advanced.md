# Triển khai theo giai đoạn và khôi phục phiên bản trên AWS

## 1. Xác định đơn vị thay đổi

Một đội vận hành sắp phát hành quy tắc tính phí giao hàng. Có ba thay đổi độc lập: binary của ứng dụng, cấu hình bật quy tắc và schema của dữ liệu. Mỗi loại có cách chuyển traffic, kiểm tra và phục hồi riêng. Hãy lập bảng gồm phiên bản đang chạy, artifact sắp triển khai, chỉ số dừng, người quyết định và thời gian giữ bản cũ. Nội dung phục vụ SDLC automation, IaC và incident response của DOP-C02, đồng thời hỗ trợ phần testing/deployment của DVA-C03. [Exam guide DOP-C02](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02.html)

## 2. IaC từ một stack tới nhiều tài khoản

| Cơ chế | Cách dùng | Bẫy khi đánh giá phương án |
|---|---|---|
| Change set | Tạo bản xem trước từ template và parameters mục tiêu. Xem Add, Modify, Remove và thuộc tính Replacement trước khi execute. | Change set có thể tạo thành công dù lúc thực thi thiếu quota, thiếu quyền hoặc resource name đã tồn tại. |
| Drift detection | So thuộc tính thực tế được hỗ trợ với các thuộc tính khai báo rõ trong template. Điều tra thay đổi ngoài pipeline trước khi cập nhật. | Trạng thái IN_SYNC chỉ mô tả phần đã được kiểm tra. Thuộc tính để giá trị mặc định và resource thiếu hỗ trợ có thể nằm ngoài phép so. |
| StackSets | Phát hành cùng template thành stack instances theo account/Region. Tổ chức có thể dùng service-managed permissions, target OU và auto-deployment cho account mới. | Chia theo đợt, đặt failure tolerance và giới hạn concurrency để lỗi policy hoặc quota ở một Region không lan rộng. |
| Custom resource | Provider nhận Create/Update/Delete và gửi kết quả về ResponseURL. Dùng PhysicalResourceId ổn định cho cùng tài nguyên, xử lý Delete an toàn khi tài nguyên đã vắng mặt. | Đổi physical ID trong Update có thể kích hoạt replacement và Delete đối với bản cũ. Provider cần phản hồi trên cả nhánh lỗi. |
| Helper scripts trên EC2 | cfn-init đọc metadata để cấu hình máy. cfn-signal báo kết quả bootstrap cho CreationPolicy hoặc rolling update có chờ tín hiệu. cfn-hup theo dõi thay đổi metadata. | EC2 vào trạng thái running sớm hơn thời điểm ứng dụng đã sẵn sàng nhận traffic. |

[AWS về change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) · [CloudFormation chuyên sâu](../CloudFormation_Systems_Manager.md)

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

## 4. Pipeline, artifact và tham số chạy

| Tích hợp | Trách nhiệm và điểm kiểm tra |
|---|---|
| CodeBuild → S3/ECR → CodePipeline | Build và test một lần, ghi revision, checksum hoặc image digest. Promote cùng artifact qua các môi trường để kết quả test đại diện cho bản production. |
| EC2 Image Builder → launch template → ASG | Recipe kết hợp base image, component build và test. Phát hành AMI đã test qua launch template version rồi thay instance theo đợt. Giữ AMI cũ và snapshot cần thiết trong cửa sổ phục hồi. |
| CodeDeploy → CloudWatch | Cấu hình alarm và automatic rollback. Chọn chỉ số có lưu lượng thực, định nghĩa cách xử lý khi thiếu dữ liệu và kiểm tra quyền đọc alarm của service role. |
| AWS AppConfig → ứng dụng | Dùng configuration profile, validator, deployment strategy và environment monitor. Ứng dụng nạp cấu hình mới qua agent/API. Alarm có thể kích hoạt rollback trong giai đoạn theo dõi. [AppConfig deployment monitoring](https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html) |

## 5. Chọn kiểu chuyển traffic

| Đích | Cơ chế | Khi nào chọn |
|---|---|---|
| EC2 in-place | CodeDeploy agent dừng/cập nhật/chạy lại ứng dụng theo batch. Minimum healthy hosts giới hạn mức đồng thời. | Đội chấp nhận vài máy tạm rời dịch vụ và muốn giảm compute dự phòng. Kiểm tra capacity còn lại đủ phục vụ tải đỉnh. |
| EC2 blue/green | Tạo nhóm máy thay thế, kiểm tra sức khỏe rồi chuyển phục vụ qua load balancer. | Cần giữ nguyên fleet cũ một thời gian để chuyển ngược. Tính chi phí hai fleet và giới hạn quota. |
| ECS blue/green qua CodeDeploy | Tạo replacement task set. Hai target group cho phép test green trước khi đổi production listener. Với ALB có thể phân lưu lượng theo canary/linear. | Muốn phát hiện lỗi theo tỷ lệ request ở container mới. Với NLB, CodeDeploy chỉ hỗ trợ cấu hình ECSAllAtOnce. |
| Lambda qua CodeDeploy | Hai published version cùng được phục vụ qua alias. Canary chuyển một phần ban đầu rồi chuyển phần còn lại; linear tăng theo bước đều. | Chọn theo thời gian lỗi biểu hiện, lưu lượng và số mẫu tối thiểu. Cấu hình hook để kiểm tra trước/sau chuyển traffic. |

Nếu schema thay đổi, dùng **expand–migrate–contract**: thêm cấu trúc tương thích với cả hai phiên bản, backfill, chuyển đọc/ghi rồi mới xóa cấu trúc cũ sau khi hết cửa sổ rollback. Việc chuyển alias về bản trước không tự đảo dữ liệu đã ghi. [Cấu hình CodeDeploy theo compute platform](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

## 6. FinOps trong cửa sổ chuyển đổi

Ước lượng chi phí phần green theo thời gian chạy song song, kể cả capacity dư dành cho rollback. Ví dụ một fleet 6 instance chạy song song đầy đủ trong 30 phút tạo thêm 3 instance-hour trước khi tính EBS, load balancer và truyền dữ liệu. Gắn lifecycle vào build artifacts và snapshot sau khi xác định bản tối thiểu cần cho recovery. Với pipeline chạy ít, dùng build theo yêu cầu và so thời gian build tiết kiệm được với dung lượng cache.

## 7. Chẩn đoán một lần deploy thất bại

| Dấu hiệu | Kiểm chứng | Bước khôi phục |
|---|---|---|
| EC2 liên tục lỗi ở ApplicationStop | Xem log của agent và hook thuộc revision thành công trước đó | Sửa nguyên nhân khiến script cũ thất bại, xử lý trường hợp process đã dừng và kiểm thử vòng nâng cấp kế tiếp. |
| ECS green ổn ở test listener nhưng production trả 5xx | Đối chiếu port, health check, target group, log ứng dụng và hợp đồng dữ liệu của hai revision | Dừng chuyển traffic và đưa về blue trong cửa sổ giữ fleet, sau đó tái hiện bằng cùng request. |
| Canary trông ổn dù một tính năng chính hỏng | So request count ở green và dữ liệu của alarm, chạy synthetic transaction có assertion nghiệp vụ | Bổ sung đo lỗi theo version và tín hiệu nghiệp vụ trước khi tăng phần trăm. |
| CloudFormation chờ custom resource | So stack events, log provider và đường trả response tới presigned URL | Khôi phục khả năng phản hồi, tái chạy trong sandbox, xác minh Delete và rollback. |

## 8. Tự kiểm tra

- [ ] Chọn chiến lược phát hành khi có thể nhân đôi compute trong 15 phút, còn lỗi chỉ biểu hiện sau 20 phút. Giải thích giả thiết nào phải thay đổi.
- [ ] Nêu bằng chứng cho thấy một change set sửa tham số tại chỗ và một bằng chứng cho thấy bản thay đổi đã chạy.
- [ ] Phân biệt thao tác rollback traffic, rollback cấu hình và khôi phục dữ liệu.
- [ ] Phác thảo rollout nhiều account có đợt thử nhỏ, điều kiện dừng và bước khôi phục.

Liên hệ với [CI/CD và Developer Tools](../CI_CD_Developer_Tools.md), [ELB và Auto Scaling](../ELB_and_ASG_High_Availability.md) và [vòng đời Lambda](../Lambda_Serverless_Architecture.md).
