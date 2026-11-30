# Mạng hybrid cho kiến trúc sư giải pháp

## 1. Từ nhu cầu ứng dụng đến sơ đồ kết nối

Một doanh nghiệp có ERP tại trung tâm dữ liệu, API ở hai AWS Region và môi trường phát triển dùng riêng. ERP cần kết nối ổn định tới API prod, DNS phải phân giải được cả hai phía, dev không được trở thành đường trung chuyển. Đội mạng còn phải chứng minh chi nhánh tiếp tục làm việc khi mất một điểm kết nối vật lý. Ghi riêng yêu cầu băng thông, thời gian phục hồi, mã hóa, địa chỉ nguồn/đích và người chịu trách nhiệm DNS. Phần này hỗ trợ quyết định kiến trúc ở SAP-C03. [SAP-C03 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03.html)

## 2. Ghép đúng đường truyền và virtual interface

| Thành phần | Khi nào dùng | Điều phải kiểm tra |
|---|---|---|
| Site-to-Site VPN | Khởi động nhanh, IPsec trên internet, hoặc đường dự phòng | Cấu hình cả hai tunnel, kiểm tra BGP hoặc static route phù hợp và khả năng tải khi failover |
| Direct Connect (DX) | Kết nối có dung lượng và đường đi dự kiến giữa khách hàng và AWS | Thời gian cung cấp, đối tác viễn thông, vị trí kết nối, độc lập của hai tuyến vật lý |
| Public VIF | Đến public endpoint của dịch vụ AWS qua DX | Public prefixes và chính sách quảng bá BGP |
| Private VIF | Đến VPC qua virtual private gateway (VGW), trực tiếp hoặc qua DX gateway | Prefix VPC và liên kết gateway đúng account |
| Transit VIF | Qua DX gateway tới Transit Gateway (TGW) | Danh sách allowed prefixes của association, route table TGW và return path |
| SiteLink | Cho các địa điểm khách hàng kết nối với nhau qua mạng DX giữa các PoP | Cùng DX gateway và SiteLink được bật trên VIF tương thích ở các điểm cần kết nối |

**Tính sẵn sàng.** LAG dùng LACP để gộp link tại một endpoint DX. Mất cả địa điểm có thể làm mất toàn bộ LAG. Nếu yêu cầu sống sót khi một địa điểm hỏng, dùng đường ở vị trí độc lập và kiểm tra cả last mile, router, nguồn điện cùng dung lượng tuyến dự phòng. BGP chỉ chuyển sang prefix có thể học được. Kiểm tra hai chiều quảng bá và longest-prefix match trước khi điều chỉnh thuộc tính ưu tiên.

**Mã hóa.** Một đường DX riêng vẫn cần quyết định về phạm vi mã hóa. MACsec bảo vệ đoạn Ethernet giữa các thiết bị hỗ trợ trên kết nối DX đáp ứng điều kiện. IPsec hoặc TLS bảo vệ phạm vi khác. Khi hợp đồng yêu cầu mã hóa đến ứng dụng, xác định hai đầu phiên và các điểm kết thúc mã hóa trên sơ đồ. [Các loại VIF](https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html) · [DX gateway và TGW](https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-transit-gateways.html) · [LAG](https://docs.aws.amazon.com/directconnect/latest/UserGuide/lags.html) · [MACsec](https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html)

## 3. Lần theo một request và gói trả lời

```mermaid
flowchart LR
  D[ERP tại datacenter] --> CE[Router khách hàng]
  CE --> DX[DX transit VIF]
  DX --> DG[Direct Connect gateway]
  DG --> T[Transit Gateway]
  CE --> VPN[Site-to-Site VPN dự phòng]
  VPN --> T
  T --> PROD[VPC prod]
  T --> SVC[VPC dịch vụ dùng chung]
  DEV[VPC dev] --> T
```

1. Router chọn next hop theo prefix đích và thông tin BGP. DX gateway chuyển tiếp theo association. Xác định attachment mà gói **đi vào** TGW.
2. Mỗi attachment được associate với một TGW route table tại một thời điểm. TGW tra bảng này khi gói đến. Propagation đưa prefix của một attachment vào những bảng được chọn. Với nhiều trust zone, tắt tùy chọn mặc định rồi mô tả rõ mỗi cặp association/propagation.
3. Ở VPC prod, kiểm tra subnet của attachment theo AZ, VPC route table, security group và network ACL trên đường cần đi. Với stateful inspection qua appliance VPC, kiểm tra tính đối xứng của cả hai chiều và appliance mode trên attachment phù hợp.
4. Vẽ lại từ IP của API về IP của ERP. Subnet workload cần route về on-prem qua TGW, bảng gắn với attachment prod cần có prefix on-prem, phía datacenter cần nhận và chấp nhận route. Hai phía có đường ra mặc định vẫn có thể thiếu đường về cụ thể.

**Hai họ địa chỉ.** Với dual stack, kiểm tra route IPv4 và IPv6 riêng, record A/AAAA, rule security group/NACL và hỗ trợ IPv6 trên từng attachment. Một default route `0.0.0.0/0` chỉ khớp IPv4. Cần kiểm tra từng đường thật khi DNS trả cả A và AAAA. [TGW route tables](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html)

## 4. DNS và các dịch vụ kết nối

| Tích hợp | Quyết định thiết kế | Phép thử |
|---|---|---|
| Route 53 VPC Resolver inbound endpoint | DNS on-prem forward suffix riêng của AWS tới IP inbound endpoint. Private hosted zone phải hiển thị trong VPC mà endpoint dùng để phân giải | Từ datacenter, query đúng FQDN cho một record đã biết rồi thử kết nối port ứng dụng |
| Resolver outbound endpoint + forwarding rule | Với domain nội bộ on-prem, tạo rule theo suffix, chọn IP DNS đích và associate rule với VPC khách | Từ VPC, query record nội bộ. Kiểm tra route, TCP/UDP 53 và quyền trên security group |
| AWS RAM + TGW hoặc Resolver rule | Network account sở hữu, chia sẻ cho các account được phép. Chủ workload vẫn cần hoàn thiện association hay route phù hợp | Kiểm tra phía consumer nhìn thấy resource và đúng VPC dùng rule |
| Flow Logs + Resolver query logs + tunnel telemetry | Tách ba câu hỏi: có trả lời DNS, có luồng mạng, tunnel có hoạt động? | Đối chiếu timestamp, địa chỉ và port. Mã hóa đích log và giới hạn quyền đọc |

Nếu cả hai phía cùng forward một suffix về cho nhau, truy vấn có thể lặp tới timeout. Chỉ định rõ hệ thống authoritative cho mỗi suffix và tránh forward vòng. [Hybrid DNS với Route 53 Resolver](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html)

## 5. Ma trận quyết định kiến trúc

| Yêu cầu thực tế | Chọn hướng thiết kế | Đánh đổi cần nêu |
|---|---|---|
| Ít VPC, kết nối trực tiếp theo cặp | VPC peering | Mỗi cặp tự quản route, peering không tự cho phép transit qua VPC thứ ba |
| Nhiều VPC và đường on-prem trong một Region, cần tách prod/dev | Transit Gateway, route table theo trust zone | Theo dõi cả association, propagation và route table trong từng VPC |
| Nhiều chi nhánh/Region cần chính sách segment thống nhất | AWS Cloud WAN với core network policy | Đánh giá thay đổi policy và route xuất hiện trong từng segment trước khi triển khai |
| Nhóm ứng dụng cần truy cập dịch vụ theo tên, chính sách truy cập ở mức service | VPC Lattice service network, associations và auth policies phù hợp | Đánh giá giao thức, chính sách danh tính và tài nguyên ứng dụng cần công bố |
| Cần công bố một dịch vụ hẹp qua private endpoint | AWS PrivateLink | Xác định phía provider, consumer, DNS và điểm phát sinh phí endpoint |

**Bẫy thi.** Câu hỏi yêu cầu dịch vụ A gọi đúng dịch vụ B ở account khác chưa đủ để suy ra cần nối toàn bộ CIDR của hai VPC. Nếu ứng dụng cần định tuyến IP xuyên nhiều mạng và giao thức, hãy vẽ đường đi hai chiều. Nếu cần công bố một API riêng, hãy phân tích ranh giới dịch vụ cùng yêu cầu danh tính. [Cloud WAN](https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html) · [VPC Lattice](https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html)

## 6. Ước lượng chi phí theo luồng

Tách phần cố định theo giờ và phần thay đổi theo lưu lượng. Một luồng từ chi nhánh qua VPN/TGW tới VPC có chi phí tunnel/attachment và xử lý hoặc chuyển dữ liệu tùy loại attachment, Region và hướng truyền. DX bổ sung phí port, data transfer out và phí nhà cung cấp last mile. Resolver endpoint có chi phí theo số IP và truy vấn. Inspection tập trung có thể đưa gói qua nhiều lần xử lý hoặc qua AZ. Vẽ từng hop, ghi số GB mỗi chiều và yêu cầu dự phòng trước khi so sánh. Một thiết kế dự phòng phải đủ băng thông cho tải thực khi tuyến chính mất.

## 7. Chẩn đoán một kết nối hybrid

| Quan sát | Bước kiểm chứng tiếp theo |
|---|---|
| BGP Established, một subnet không tới được ERP | Kiểm tra prefix được import/export, allowed prefixes, các bảng TGW hai chiều và bảng subnet cụ thể |
| DNS trả đúng IP, TCP timeout | Kiểm tra route hai chiều, security group, NACL và firewall on-prem. Xác nhận ứng dụng đang lắng nghe đúng port |
| Ping IPv4 thành công, client dual stack lỗi chập chờn | Thử A và AAAA riêng, xác định family được client chọn và tra route/rule cho family đó |
| Chỉ một AZ hỏng hoặc khi thêm inspection thì session bị reset | Xem attachment subnet theo AZ, return path và appliance mode, sau đó so Flow Logs cùng thời điểm |
| Muốn kiểm tra đường A → B trên AWS | Reachability Analyzer phân tích cấu hình cho source, destination và protocol/port được hỗ trợ, chỉ ra thành phần chặn |
| Muốn tìm mọi đường trong phạm vi phân tích vi phạm quy tắc phân đoạn | Network Access Analyzer kiểm tra network access scope đã định và trả findings để đối chiếu |

Hai analyzer làm việc trên mô hình cấu hình trong phạm vi được hỗ trợ. Sử dụng kiểm tra DNS, kết nối ứng dụng và telemetry thực tế để xác nhận data plane, nhất là phần nằm ngoài AWS. [Reachability Analyzer](https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html) · [Network Access Analyzer](https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/what-is-network-access-analyzer.html)

## 8. Hands-on tìm một chiều bị mất route

**Điều kiện.** Dùng sandbox cho phép tạo VPC, subnet, TGW, route table và attachment. Bài phát sinh phí theo giờ của hai VPC attachment. Không cần EC2, VPN hoặc DX. Mục tiêu là kiểm chứng bảng định tuyến, vì vậy không cần tạo lưu lượng ứng dụng.

1. Ở một Region, tạo hai VPC riêng `Lab-A` (`10.81.0.0/16`) và `Lab-B` (`10.82.0.0/16`), mỗi VPC có một subnet /24 trong cùng AZ. Tạo TGW, tắt **Default route table association** và **Default route table propagation**.
2. Tạo hai VPC attachment, chọn subnet vừa tạo, đợi trạng thái Available. Tạo hai TGW route table `From-A`, `From-B`. Associate A vào From-A và B vào From-B. Trong **Propagations** của From-A, enable attachment B. Ban đầu để From-B trống.
3. Mở tab **Routes** của từng bảng. Ghi đường đi mà mỗi bảng biết tới CIDR bên kia. Nếu dùng CloudShell, thay `tgw-rtb-THAY-ID` bằng ID của From-A rồi chạy lệnh dưới. Đổi sang ID của From-B và đích `10.81.0.0/16` cho phép thử thứ hai.

```bash
aws ec2 search-transit-gateway-routes \
  --transit-gateway-route-table-id tgw-rtb-THAY-ID \
  --filters Name=route-search.exact-match,Values=10.82.0.0/16 \
  --query 'Routes[].[DestinationCidrBlock,Type,State]' --output json
```

4. **Nghiệm thu.** From-A trả route tới `10.82.0.0/16` kiểu `propagated`, trạng thái `active`. From-B ban đầu trả `[]` cho đích A. Enable propagation của **attachment A** vào From-B, đợi route active rồi tra lại. Lưu hai kết quả trước và sau. Nếu chạy workload thật, còn phải thêm route CIDR phía kia về TGW trong route table của subnet workload ở cả hai VPC.
5. **Dọn dẹp.** Xóa hai attachment lab, đợi chúng bị xóa, xóa hai TGW route table rồi TGW. Xóa hai subnet và hai VPC lab. Xác nhận không còn attachment mang ID của bài trong Region. [CLI tra TGW routes](https://docs.aws.amazon.com/cli/latest/reference/ec2/search-transit-gateway-routes.html)

- [ ] Dự đoán bảng nào sẽ thay đổi nếu bật propagation A vào From-A thay vì From-B.
- [ ] Phác thảo failover khi cả điểm DX chính mất điện và chỉ ra một giả định cần đo trong thử nghiệm.
- [ ] Chọn đúng hướng inbound/outbound cho hai truy vấn DNS ngược chiều. [VPC cơ bản](../VPC_Networking.md) · [Route 53](../Route53_DNS.md)
