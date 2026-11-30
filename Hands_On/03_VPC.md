# 03 · Tìm subnet bị gán nhầm route table

Nhóm ứng dụng cần một subnet cho web và một subnet cho dữ liệu. Yêu cầu nghiệm thu là chỉ subnet web có default route IPv4 trực tiếp đến internet gateway (IGW). Bạn có thể kiểm tra thiết kế này trước khi khởi chạy máy chủ.

**Chuẩn bị.** Dùng VPC Console với quyền quản lý VPC, subnet, route table và internet gateway trong sandbox. Chọn **VPC only**. Bài dùng IPv4, không cần cấp public IP, chạy EC2 hay tạo NAT gateway.

1. Tạo VPC `lab-orders` với CIDR `10.42.0.0/16`. Tạo subnet `lab-web` (`10.42.1.0/24`) và `lab-data` (`10.42.2.0/24`) trong VPC đó. Ghi ID để tránh nhầm với default VPC.
2. Tạo IGW `lab-igw`, **Attach** vào VPC. Tạo hai route table riêng là `lab-public` và `lab-private` cho VPC. Cả hai có route `10.42.0.0/16 → local`. Chỉ thêm `0.0.0.0/0 → lab-igw` vào `lab-public`.
3. Tạo lỗi cấu hình trong lab bằng cách liên kết cả hai subnet với `lab-public` qua **Subnet associations**. Từ trang chi tiết **từng subnet**, mở **Route table**, ghi route table ID và target cho đích `8.8.8.8`. Cả hai hiện đều chọn IGW qua default route.
4. Sửa association của `lab-data` sang `lab-private`. Lặp lại phép tra ở bước 3. **Đạt** khi web vẫn chọn IGW, data không còn route khớp đích trên, và cả hai vẫn có route local tới địa chỉ của nhau. Kết quả này kiểm chứng định tuyến. Muốn kiểm tra kết nối từ một instance còn cần xét địa chỉ IP, security group và network ACL.

**Câu hỏi ôn thi.** Nếu tầng dữ liệu chỉ cần truy cập S3 cùng Region qua địa chỉ IPv4, có thể bổ sung đường nào mà vẫn giữ subnet riêng? **Tự đối chiếu:** tạo S3 gateway endpoint và liên kết với route table của subnet dữ liệu. Route theo S3 prefix list đáp ứng yêu cầu hẹp này. [VPC trong repo](../AWS_Services/VPC_Networking.md) · [AWS giải thích route qua IGW](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html)

**Dọn dẹp.** Chọn riêng VPC `lab-orders` → **Delete VPC**. Kiểm tra danh sách phụ thuộc trên màn hình xác nhận có đúng hai subnet, route table và IGW của bài. Sau khi hoàn tất, tìm lại các ID ở bước 1–2 trong Region.
