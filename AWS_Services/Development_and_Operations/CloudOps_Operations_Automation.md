# CloudOps · Từ cảnh báo đến khôi phục có kiểm chứng

## 1. Những quyết định người vận hành phải đưa ra

Đêm trước ngày bán hàng lớn, nhiều máy chủ của cửa hàng thiếu bản vá. Đội trực cần biết máy nào bị ảnh hưởng, cập nhật theo từng nhóm và chứng minh dịch vụ vẫn nhận đơn sau thay đổi. Ba câu hỏi tương ứng với ba loại bằng chứng: trạng thái cấu hình, kết quả thực thi và sức khỏe ứng dụng. Đối chiếu phần triển khai và tự động hóa của [SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain3.html) và phần ứng phó sự kiện của [DOP-C02](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02.html).

## 2. Vòng đời một thao tác trên fleet

**Systems Manager (SSM).** Để Run Command hoặc Patch Manager thao tác bên trong hệ điều hành, máy phải xuất hiện dưới dạng managed node, có SSM Agent hoạt động, quyền phù hợp và đường ra các endpoint cần thiết. Chọn node bằng tag môi trường và vai trò. Xem danh sách target trước khi chạy. Sai tag có thể để toàn bộ fleet nằm ngoài đợt vá.

| Công cụ | Đầu vào và cách vận hành | Kết quả cần đọc |
|---|---|---|
| Run Command | Command document và nhóm node cho một yêu cầu tức thời | Trạng thái và output **từng node** |
| State Manager | Association gắn document với target, lịch và tham số | Lần áp cấu hình gần nhất và association compliance |
| Patch Manager | Baseline quy định bản vá được duyệt. Patch policy qua Quick Setup đặt lịch scan/install cho tài khoản và Region | Bản vá thiếu, lỗi cài đặt, máy cần khởi động lại |
| Automation | Runbook nhiều bước, có tham số, nhánh, chờ, gọi API hoặc gọi Run Command | Execution ID, step lỗi, output và bước khôi phục |

**Giới hạn tác động.** Chạy canary trên một nhóm nhỏ. Chỉ mở rộng sau khi xác nhận giao dịch thử thành công và error rate còn trong ngưỡng. Max concurrency giới hạn số target chạy đồng thời. Error threshold ngăn khởi chạy thêm khi đạt ngưỡng theo cơ chế của tác vụ. Những thao tác đang chạy có thể vẫn hoàn tất. Với bước có side effect, kiểm tra trạng thái ngay trước khi sửa để việc retry an toàn.

**AWS Config remediation.** Rule đánh giá trạng thái, remediation gọi SSM Automation với resource ID và execution role phù hợp. Một snapshot đánh giá cũ có thể kích hoạt sau khi resource đã được sửa. Runbook cần đọc lại giá trị hiện tại, thoát thành công khi đã đạt chuẩn, ghi kết quả sau khi sửa. [Cấu hình auto remediation](https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html)

## 3. Tổ chức xử lý một sự cố

```mermaid
flowchart LR
  A[CloudWatch alarm] --> B[EventBridge]
  H[AWS Health event] --> B
  B --> O[OpsItem]
  O --> R[SSM Automation]
  R --> C[Nhóm canary]
  C --> V[Kiểm tra giao dịch và metric]
  V --> D{Đạt ngưỡng?}
  D -->|Có| F[Tiếp tục theo lô]
  D -->|Chưa| P[Dừng và khôi phục]
```

CloudWatch Agent thu thập bộ nhớ trong guest, mức sử dụng filesystem và application logs theo cấu hình. Đối chiếu namespace, dimension, chu kỳ và thời gian của metric với alarm. AWS Health cung cấp sự kiện có thể tác động tới tài khoản hoặc tài nguyên, chẳng hạn bảo trì theo lịch. Đối chiếu entity bị ảnh hưởng và khung giờ với telemetry trước khi kết luận nguyên nhân.

Gom tín hiệu của cùng sự cố vào OpsItem, lưu resource ARN, timeline, execution ID và người phụ trách. Với tài khoản đã bật Incident Manager, response plan gắn quy trình điều phối, escalation và runbook. Từ 07/11/2025 AWS dừng nhận khách hàng mới cho Incident Manager. Đội triển khai mới có thể dùng OpsCenter quản lý vấn đề và tích hợp hệ thống trực của mình để gọi người xử lý. [Thông báo AWS](https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-availability-change.html)

## 4. Ghép tín hiệu với bằng chứng

| Câu hỏi của người trực | Dịch vụ kết hợp | Bằng chứng để đóng sự cố |
|---|---|---|
| Node đã nhận bản vá chưa? | Patch Manager, SSM Inventory/Compliance, CloudWatch | Lần scan sau cài đặt cùng kiểm tra giao dịch ở phiên bản mới |
| Resource có trở lại cấu hình chuẩn? | AWS Config và Automation | Step đọc lại trạng thái cùng lần evaluation tiếp theo |
| Bản sao lưu có phục hồi được nghiệp vụ? | AWS Backup restore testing và kiểm tra ứng dụng | Recovery point dùng thử, thời gian phục hồi, xác nhận dữ liệu đọc được |
| Dịch vụ chịu được một lỗi đã giả định? | Resilience Hub, CloudWatch và AWS FIS | So sánh mục tiêu trước thử nghiệm với thời gian phục hồi và mức mất dữ liệu quan sát được |

## 5. Chọn công cụ theo yêu cầu phục hồi

**AWS Backup** tạo recovery point theo plan. Restore testing khôi phục vào môi trường thử và cho phép xác minh trước khi dọn. So tuổi dữ liệu thực tế với RPO và tính RTO tới lúc người dùng dùng lại được ứng dụng. Ví dụ backup hoàn tất lúc 01:00, sự cố lúc 03:00, hệ thống mất các thay đổi sau 01:00. Nếu RPO là 15 phút thì việc restore nhanh không đủ. [AWS Backup restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html)

**Resilience Hub** đánh giá ứng dụng theo resiliency policy và đề xuất cải thiện cho các loại gián đoạn. **AWS Fault Injection Service (FIS)** tạo một thí nghiệm có hành động, targets, role và stop condition. Trong staging, xác định trạng thái ổn định trước khi thử, chỉ định canary theo tag và đặt CloudWatch alarm dừng thử nghiệm. Sau khi dừng, kiểm tra phục hồi và xử lý các tác động còn lại của hành động đã chạy. [Resilience Hub](https://docs.aws.amazon.com/resilience-hub/latest/userguide/what-is.html) · [FIS stop conditions](https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html)

## 6. Chi phí vận hành

Theo dõi chi phí theo số metric tùy chỉnh và dimension, lượng log nạp và thời gian lưu, configuration item cùng rule evaluation của AWS Config, bước Automation, dung lượng backup và tài nguyên được phục hồi trong thử nghiệm. Không dùng mã đơn làm dimension cho metric của từng request. Lưu mã đơn trong log có thời hạn để điều tra và dùng dimension ổn định như service/environment cho cảnh báo.

## 7. Chẩn đoán từ triệu chứng

| Triệu chứng | Kiểm tra theo thứ tự |
|---|---|
| Lệnh không đến một nhóm máy | Đối chiếu account/Region và tag, xem node có Online trong Fleet Manager, kiểm tra agent log, IAM và kết nối endpoint |
| Alarm không có dữ liệu RAM | Đối chiếu agent config, quyền PutMetricData, namespace và bộ dimension thực tế rồi xem cách alarm xử lý missing data |
| Remediation báo thành công nhưng vẫn NON_COMPLIANT | So execution target với resource ID, kiểm tra trạng thái sau khi chạy và thời điểm đánh giá lại |
| Đã có recovery point nhưng không đạt RTO | Tách thời gian chờ restore, khởi động phụ thuộc, chạy migration và chuyển traffic. Ghi thời điểm bắt đầu/kết thúc mỗi bước |

## 8. Hands-on và tự kiểm tra

**Bài thử đọc lại cấu hình bằng runbook.** Dùng một tài khoản lab với quyền tạo parameter, automation document và execution. Trong SSM Parameter Store tạo Standard String riêng, chẳng hạn `/lab-ops-<hậu-tố>/release` với giá trị `blue`. Trong Documents tạo **Automation** document bằng YAML dưới đây, đặt tên riêng `LabReadRelease-<hậu-tố>`. Chạy bằng quyền người gọi có `ssm:GetParameter` trên parameter lab.

```yaml
schemaVersion: '0.3'
description: Read the active release from a lab parameter
parameters:
  ParameterName:
    type: String
mainSteps:
  - name: readRelease
    action: aws:executeAwsApi
    inputs:
      Service: ssm
      Api: GetParameter
      Name: '{{ ParameterName }}'
    outputs:
      - Name: Release
        Selector: $.Parameter.Value
        Type: String
outputs:
  - readRelease.Release
```

1. Chạy với đúng tên parameter. Ghi execution ID và `readRelease.Release = blue`. Đổi giá trị thành `green` rồi chạy lại. Bằng chứng nghiệm thu là hai execution thành công với hai giá trị khác nhau.
2. Chạy với tên parameter chưa tồn tại trong prefix lab. Mở **Step details**, xác định bước và lỗi `ParameterNotFound`. Phân biệt với `AccessDenied` bằng error code nếu role bị giới hạn đúng một ARN.
3. Dọn đúng document và parameter đã tạo. Bài không cần khởi chạy EC2 hoặc tạo alarm. Lượt chạy Automation có thể phát sinh phí. [Cách SSM truyền output](https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-outputs-inputs.html)

- [ ] Chỉ ra ở bước nào một thao tác sửa Config có thể bị chạy lại và cách xử lý khi resource đã compliant.
- [ ] Giải thích vì sao patch scan thành công vẫn cần thêm bằng chứng cài đặt và health check.
- [ ] Phân biệt đánh giá thiết kế phục hồi, thử gây lỗi và xác minh bản restore bằng một ví dụ riêng. [SSM và CloudFormation](../CloudFormation_Systems_Manager.md) · [Giám sát](../CloudWatch_CloudTrail_Observability.md) · [Khôi phục thảm họa](../Disaster_Recovery_Migration.md)
