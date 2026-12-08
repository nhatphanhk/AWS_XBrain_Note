# Mạng hybrid cho kiến trúc sư giải pháp

**Mục tiêu ôn thi:** File phục vụ **SAP-C03** (AWS Certified Solutions Architect – Professional), Content Domain 1 – Task 1.3 *Design hybrid cloud integration patterns* và Task 1.4 *Design network architectures*; đồng thời hỗ trợ Domain 3 – Task 3.2 *Optimize data transfer and network costs* (chi phí TGW data processing, PrivateLink, NAT, inter-AZ). Đọc xong phải tự chọn được DX/VPN/TGW/Cloud WAN/PrivateLink/VPC Lattice và chứng minh đường đi hai chiều. [SAP-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html) · [SAP-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain3.html)

## 1. Từ nhu cầu ứng dụng đến sơ đồ kết nối

Một doanh nghiệp có ERP tại trung tâm dữ liệu, API ở hai AWS Region và môi trường phát triển dùng riêng. ERP cần kết nối ổn định tới API prod, DNS phải phân giải được cả hai phía, dev không được trở thành đường trung chuyển. Đội mạng còn phải chứng minh chi nhánh tiếp tục làm việc khi mất một điểm kết nối vật lý. Ghi riêng yêu cầu băng thông, thời gian phục hồi, mã hóa, địa chỉ nguồn/đích và người chịu trách nhiệm DNS. Phần này hỗ trợ quyết định kiến trúc ở SAP-C03. [SAP-C03 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03.html)

### Bộ câu hỏi chốt trước khi vẽ

| Câu hỏi | Vì sao quan trọng |
|---|---|
| Băng thông ổn định cần bao nhiêu, có cam kết latency/jitter không? | Quyết định DX hay VPN qua internet, dedicated hay hosted |
| Mất một DX location thì có được phép giảm băng thông không? | Quyết định mô hình resiliency maximum/high/dev-test |
| Lưu lượng cần mã hóa ở lớp nào (L2, IP, ứng dụng)? | MACsec, IPsec VPN over DX hay TLS |
| Có bao nhiêu VPC, Region, account, chi nhánh? Có tăng nhanh không? | Peering, TGW hay Cloud WAN |
| Đối tượng cần truy cập là cả mạng hay chỉ một dịch vụ? | Routing IP hay PrivateLink/VPC Lattice |
| Ai sở hữu DNS cho từng suffix? | Resolver inbound/outbound, forwarding rule, Route 53 Profiles |
| CIDR có chồng lấn với on-prem hoặc đối tác không? | PrivateLink, NAT riêng, hoặc tái cấp phát với IPAM |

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

### 2.1 Direct Connect: dedicated hay hosted

| Tiêu chí | Dedicated connection | Hosted connection |
|---|---|---|
| Ai cấp port | AWS cấp một port vật lý riêng tại DX location, khách tự kéo cross-connect hoặc thuê đối tác | AWS Direct Connect Partner cấp một phần dung lượng trên kết nối của họ |
| Tốc độ | Các tốc độ port cố định cao (ví dụ 1, 10, 100, 400 Gbps tùy location) | Dải tốc độ nhỏ hơn và linh hoạt hơn do partner cung cấp |
| Số VIF | Nhiều VIF trên một connection (giới hạn theo quota) | Một hosted connection chứa một VIF |
| LAG, MACsec | Hỗ trợ LAG; MACsec trên một số tốc độ/location | Không tự gộp LAG như dedicated; hỏi partner về mã hóa |
| Thời gian cung cấp | Thường lâu (đặt port, LOA-CFA, cross-connect) | Thường nhanh hơn nếu partner đã có mặt |

Dù chọn loại nào, DX **không mã hóa mặc định**. Thời gian cấp phát tính bằng tuần nên đề bài “cần kết nối trong vài ngày” thường đi với VPN trước, DX sau. [DX connections](https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithConnections.html) · [Hosted connections](https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html)

**LAG.** Các connection trong LAG phải cùng tốc độ, cùng DX endpoint, dùng LACP và chạy như một link logic. Tham số *minimum links* quyết định khi nào cả LAG chuyển trạng thái down. LAG tăng băng thông và chịu lỗi một port, **không** chịu lỗi cả location.

**VIF và giới hạn prefix.** Private VIF và transit VIF nhận một số lượng prefix BGP giới hạn từ phía khách hàng (theo docs là 100 route cho private/transit VIF); vượt ngưỡng thì phiên BGP chuyển sang idle. Cách xử lý: summarize route on-prem hoặc chuyển nhiều prefix sang một default/summary. Public VIF cho phép quảng bá nhiều prefix hơn nhưng chỉ là public IP bạn sở hữu. [DX quotas](https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html)

**Direct Connect gateway (DXGW).** Đối tượng toàn cục, gắn private VIF hoặc transit VIF ở bất kỳ DX location nào với VGW hoặc TGW ở nhiều Region (trừ phân vùng đặc thù như China). DXGW **không** cho transit giữa hai VPC gắn cùng DXGW và không cho transit giữa hai VIF trừ khi bật SiteLink. Với association tới TGW, phải khai báo *allowed prefixes* – đây là danh sách AWS quảng bá về on-prem, không phải bộ lọc từ on-prem vào. [DX gateways](https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-gateways-intro.html)

**SiteLink.** Bật trên private/transit VIF để hai văn phòng nối qua mạng toàn cầu của AWS mà không cần đi qua Region. Phí tính theo giờ VIF có SiteLink cộng data transfer. Dùng khi đề bài nói “thay MPLS giữa các chi nhánh đã có DX”. [SiteLink](https://docs.aws.amazon.com/directconnect/latest/UserGuide/sitelink.html)

**MACsec.** Mã hóa IEEE 802.1AE từ router khách hàng tới thiết bị DX, trên dedicated connection tốc độ cao tại location hỗ trợ; cần CKN/CAK lưu trong Secrets Manager. Không bảo vệ đoạn sau thiết bị DX trong mạng AWS ở lớp đó, và không thay thế TLS end-to-end.

**Mô hình resiliency (DX Resiliency Toolkit).**

| Mô hình | Cấu trúc | Khi nào chọn |
|---|---|---|
| Maximum resiliency | Hai location độc lập, mỗi location hai connection trên thiết bị riêng | Workload quan trọng, phải chịu được mất cả một location lẫn một thiết bị |
| High resiliency | Hai location, mỗi location một connection | Chịu mất một location, chấp nhận giảm dư thừa thiết bị |
| Development and test | Một location, hai connection trên thiết bị riêng | Không quan trọng, chấp nhận mất cả location |

SLA khác nhau theo mô hình và cần đúng cấu hình đã nêu trong docs. Dự phòng giá rẻ thường là **VPN backup** thay cho DX thứ hai. [Resiliency recommendations](https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html)

### 2.2 BGP: điều khiển đường đi hai chiều

| Muốn điều khiển | Công cụ | Ghi nhớ |
|---|---|---|
| Lưu lượng AWS → on-prem chọn DX nào | Prefix dài hơn trước tiên; sau đó BGP community local preference `7224:7100` (thấp), `7224:7200` (trung bình), `7224:7300` (cao) trên private/transit VIF; hoặc AS_PATH prepend | Local preference community được xét **trước** AS_PATH |
| Phạm vi quảng bá prefix public qua public VIF | Community `7224:9100` (Region cục bộ), `7224:9200` (châu lục), `7224:9300` (toàn cầu) | Không gắn thì mặc định quảng bá toàn cầu |
| Biết prefix AWS đến từ đâu | AWS gắn `7224:8100` (cùng Region), `7224:8200` (cùng châu lục) hoặc không gắn (toàn cầu) trên public VIF | Dùng để lọc trên router on-prem |
| Lưu lượng on-prem → AWS | Local preference / weight trên router khách hàng | AWS không quyết định chiều đi của bạn |

[Routing policies và BGP communities](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html)

**Thứ tự chọn route khi DX và VPN cùng quảng bá.** Với VGW: prefix dài nhất thắng; static route trong VPC route table ưu tiên hơn propagated; trong các propagated route, route BGP từ DX ưu tiên hơn VPN static, rồi tới VPN BGP. Với TGW: static ưu tiên propagated; trong propagated, thứ tự VPC → Direct Connect gateway → TGW Connect → Site-to-Site VPN. Vì vậy **VPN backup over DX** hoạt động tự nhiên khi cùng prefix: DX là chính, VPN chỉ nhận lưu lượng khi DX rút route. Nếu VPN quảng bá prefix cụ thể hơn, VPN sẽ “cướp” lưu lượng. [VPN route priority](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNRoutingTypes.html) · [TGW route evaluation](https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html)

### 2.3 Site-to-Site VPN

- Mỗi VPN connection có **hai tunnel** tới hai endpoint AWS khác nhau; mỗi tunnel có giới hạn throughput (docs nêu tối đa khoảng 1.25 Gbps cho tunnel tiêu chuẩn). Cấu hình cả hai tunnel trên customer gateway.
- **Static vs dynamic (BGP):** BGP cho phép failover tự động và ECMP; static đơn giản nhưng phải tự quản prefix.
- **ECMP trên TGW:** bật *VPN ECMP support* trên TGW, dùng BGP, tạo nhiều VPN connection – TGW chia tải theo flow qua các tunnel active để vượt trần một tunnel. VGW **không** hỗ trợ ECMP kiểu này.
- **Accelerated Site-to-Site VPN:** đưa lưu lượng vào AWS global network qua edge của AWS Global Accelerator, giảm biến động internet. Chỉ áp dụng cho VPN gắn **TGW** (hoặc Cloud WAN), không dùng với VGW; phải bật khi tạo connection.
- **Private IP VPN:** IPsec chạy trên transit VIF của DX tới TGW bằng IP riêng – dùng khi cần mã hóa IPsec trên DX mà không cần public IP.
- Throughput lớn hơn hoặc mã hóa trên DX tốc độ cao: cân nhắc MACsec thay vì nhiều tunnel IPsec. [Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html) · [Accelerated VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html) · [Private IP VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html)

### 2.4 Transit Gateway

| Khái niệm | Giải thích ngắn | Bẫy hay gặp |
|---|---|---|
| Attachment | VPC, VPN, DXGW, Connect, peering, (Cloud WAN) | VPC attachment cần một subnet mỗi AZ muốn dùng; AZ không có subnet attachment thì không đi qua TGW |
| Association | Mỗi attachment gắn với **đúng một** route table; quyết định bảng tra khi gói **vào** từ attachment đó | Nhầm với propagation |
| Propagation | Attachment “quảng bá” CIDR/route của nó vào một hoặc nhiều route table | Propagation không tự cập nhật VPC route table của subnet |
| Blackhole route | Drop lưu lượng tới prefix | Dùng để cách ly dev khỏi prod khi có route tổng quát |
| Appliance mode | Giữ một flow đi qua cùng một ENI appliance theo AZ cả hai chiều | Bật trên **VPC attachment của inspection VPC**, không phải trên VPC workload |
| TGW Connect | GRE tunnel + BGP từ SD-WAN appliance tới TGW, dùng VPC hoặc DX attachment làm transport | Mỗi Connect peer có trần băng thông; cần nhiều peer để mở rộng |
| Inter-Region peering | Nối TGW ở hai Region (hoặc cùng Region) qua mạng AWS, mã hóa | **Chỉ static route**, không propagate qua peering |
| SG referencing | Tham chiếu security group qua TGW trong cùng Region khi bật tính năng | Không áp dụng qua peering |

[TGW attachments](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html) · [Appliance mode](https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-appliance-scenario.html) · [TGW Connect](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html) · [TGW peering](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-peering.html)

### 2.5 Cloud WAN, Client VPN, PrivateLink, VPC Lattice

- **AWS Cloud WAN:** một *global network* chứa *core network*; *core network edge* (CNE) chạy ở các Region được khai báo. *Segment* là miền định tuyến tách biệt (prod, dev, shared). Toàn bộ hành vi được khai báo trong **core network policy** (JSON có version): attachment policy gán attachment vào segment theo tag, segment action `share` cho phép chia sẻ route giữa segment, `send-via`/`send-to` đưa lưu lượng qua network function group để inspection. Thay đổi policy tạo change set, xem trước rồi mới *execute*. Có thể peer với TGW sẵn có để chuyển đổi dần. [Cloud WAN policy](https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policy-change-sets.html)
- **AWS Client VPN:** endpoint OpenVPN được quản lý cho người dùng cá nhân. Xác thực bằng mutual certificate, Active Directory (qua Directory Service) hoặc SAML federation; *authorization rule* quyết định nhóm nào tới CIDR nào; *target network association* gắn endpoint vào subnet (tính phí theo giờ association). *Split tunnel* chỉ đẩy route cần thiết qua VPN. Client VPN vào VPC rồi qua TGW/peering/DX tới mạng khác nếu route và authorization cho phép. [Client VPN](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html)
- **AWS PrivateLink:** provider tạo *endpoint service* phía sau **NLB** (hoặc GWLB cho inspection), consumer tạo *interface endpoint* (ENI trong subnet consumer). Lưu lượng một chiều consumer → provider, **CIDR chồng lấn vẫn chạy**. Có thể bật acceptance, private DNS name (cần xác minh domain), và cross-Region connectivity cho endpoint service ở Region hỗ trợ. *Resource endpoint* với resource gateway/resource configuration cho phép chia sẻ một tài nguyên TCP (ví dụ database) mà không cần NLB. [PrivateLink concepts](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html)
- **Amazon VPC Lattice:** *service network* gom các *service* (listener, rule, target group: instance, IP, Lambda, ALB, ECS/EKS) và được associate với VPC hoặc chia sẻ qua RAM. *Auth policy* dùng IAM (SigV4) ở mức service network và service. Phù hợp service-to-service xuyên account/VPC, kể cả CIDR chồng lấn, không cần route IP toàn mạng. [VPC Lattice](https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html)

### 2.6 Quản trị địa chỉ và kiểm chứng

- **Amazon VPC IPAM:** pool phân cấp (top-level → Region → môi trường), allocation rule (netmask tối thiểu/tối đa, tag bắt buộc), theo dõi CIDR chồng lấn và compliance, tích hợp Organizations qua delegated admin, hỗ trợ BYOIP và public IP insights. Có tier Free và Advanced. [IPAM](https://docs.aws.amazon.com/vpc/latest/ipam/what-it-is-ipam.html)
- **Reachability Analyzer:** kiểm tra **một đường** source → destination dựa trên cấu hình, chỉ ra thành phần chặn; hỗ trợ phân tích cross-account trong Organizations khi bật trusted access.
- **Network Access Analyzer:** định nghĩa *network access scope* (ví dụ “không đường nào từ internet gateway tới subnet dữ liệu”), trả findings cho mọi đường vi phạm.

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

### Kiến trúc tham chiếu: hub mạng tập trung với inspection

```mermaid
flowchart LR
  DC1[Datacenter A] --> DXL1["DX location 1 - 2 connection"]
  DC2[Datacenter B] --> DXL2["DX location 2 - 2 connection"]
  DXL1 --> TVIF[Transit VIF]
  DXL2 --> TVIF
  TVIF --> DXGW[Direct Connect gateway]
  DC1 -. VPN backup .-> TGW
  DXGW --> TGW[Transit Gateway Region A]
  TGW --> INSP[Inspection VPC - appliance mode]
  INSP --> GWLBE[GWLB endpoint]
  GWLBE --> GWLB[Gateway Load Balancer]
  GWLB --> FW[Firewall appliance fleet]
  TGW --> PROD[VPC prod]
  TGW --> SHARED[VPC shared services - Resolver endpoints]
  TGW <-->|peering static route| TGW2[Transit Gateway Region B]
```

Luồng prod → on-prem: subnet prod → TGW (bảng *spoke*: default route tới inspection attachment) → inspection VPC → GWLB endpoint → GWLB (GENEVE UDP 6081) → appliance → quay lại TGW (bảng *firewall*: route tới DXGW và các VPC) → DXGW → transit VIF. Appliance mode trên attachment inspection đảm bảo chiều về đi cùng AZ/appliance. [Centralized inspection](https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-appliance-scenario.html) · [GWLB](https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html)

### Hands-on tìm một chiều bị mất route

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

### Lab CLI: dựng lại bài trên bằng lệnh và dọn sạch

> **Cảnh báo chi phí:** TGW tính phí theo giờ cho **mỗi attachment** và phí xử lý dữ liệu theo GB; VPC/subnet không tính phí. Chạy xong trong một buổi rồi dọn ngay. Kiểm tra giá tại [TGW pricing](https://aws.amazon.com/transit-gateway/pricing/).

```bash
REGION=us-east-1
VA=$(aws ec2 create-vpc --cidr-block 10.81.0.0/16 --query Vpc.VpcId --output text --region $REGION)
VB=$(aws ec2 create-vpc --cidr-block 10.82.0.0/16 --query Vpc.VpcId --output text --region $REGION)
SA=$(aws ec2 create-subnet --vpc-id $VA --cidr-block 10.81.1.0/24 --availability-zone ${REGION}a --query Subnet.SubnetId --output text)
SB=$(aws ec2 create-subnet --vpc-id $VB --cidr-block 10.82.1.0/24 --availability-zone ${REGION}a --query Subnet.SubnetId --output text)
TGW=$(aws ec2 create-transit-gateway --description lab-tgw \
  --options DefaultRouteTableAssociation=disable,DefaultRouteTablePropagation=disable,ApplianceModeSupport=disable \
  --query TransitGateway.TransitGatewayId --output text)
aws ec2 wait transit-gateway-available --transit-gateway-ids $TGW 2>/dev/null || sleep 120
ATA=$(aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id $TGW --vpc-id $VA --subnet-ids $SA --query TransitGatewayVpcAttachment.TransitGatewayAttachmentId --output text)
ATB=$(aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id $TGW --vpc-id $VB --subnet-ids $SB --query TransitGatewayVpcAttachment.TransitGatewayAttachmentId --output text)
RTA=$(aws ec2 create-transit-gateway-route-table --transit-gateway-id $TGW --query TransitGatewayRouteTable.TransitGatewayRouteTableId --output text)
RTB=$(aws ec2 create-transit-gateway-route-table --transit-gateway-id $TGW --query TransitGatewayRouteTable.TransitGatewayRouteTableId --output text)
# đợi attachment available rồi:
aws ec2 associate-transit-gateway-route-table --transit-gateway-route-table-id $RTA --transit-gateway-attachment-id $ATA
aws ec2 associate-transit-gateway-route-table --transit-gateway-route-table-id $RTB --transit-gateway-attachment-id $ATB
aws ec2 enable-transit-gateway-route-table-propagation --transit-gateway-route-table-id $RTA --transit-gateway-attachment-id $ATB
# Thử blackhole: chặn dải con của B trong bảng From-A
aws ec2 create-transit-gateway-route --transit-gateway-route-table-id $RTA --destination-cidr-block 10.82.1.0/24 --blackhole
aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id $RTA \
  --filters Name=state,Values=active,blackhole --query 'Routes[].[DestinationCidrBlock,Type,State]' --output table
```

**Nghiệm thu thêm:** bảng From-A có `10.82.0.0/16 propagated active` và `10.82.1.0/24 static blackhole`; giải thích vì sao gói tới `10.82.1.10` bị drop (longest prefix match).

**Dọn tài nguyên (đúng thứ tự):**

```bash
aws ec2 delete-transit-gateway-route --transit-gateway-route-table-id $RTA --destination-cidr-block 10.82.1.0/24
aws ec2 disable-transit-gateway-route-table-propagation --transit-gateway-route-table-id $RTA --transit-gateway-attachment-id $ATB
aws ec2 disassociate-transit-gateway-route-table --transit-gateway-route-table-id $RTA --transit-gateway-attachment-id $ATA
aws ec2 disassociate-transit-gateway-route-table --transit-gateway-route-table-id $RTB --transit-gateway-attachment-id $ATB
aws ec2 delete-transit-gateway-vpc-attachment --transit-gateway-attachment-id $ATA
aws ec2 delete-transit-gateway-vpc-attachment --transit-gateway-attachment-id $ATB
# đợi attachment ở trạng thái deleted
aws ec2 delete-transit-gateway-route-table --transit-gateway-route-table-id $RTA
aws ec2 delete-transit-gateway-route-table --transit-gateway-route-table-id $RTB
aws ec2 delete-transit-gateway --transit-gateway-id $TGW
aws ec2 delete-subnet --subnet-id $SA; aws ec2 delete-subnet --subnet-id $SB
aws ec2 delete-vpc --vpc-id $VA; aws ec2 delete-vpc --vpc-id $VB
aws ec2 describe-transit-gateway-attachments --filters Name=transit-gateway-id,Values=$TGW --query 'TransitGatewayAttachments[].State'
```

## 4. DNS và các dịch vụ kết nối

| Tích hợp | Quyết định thiết kế | Phép thử |
|---|---|---|
| Route 53 VPC Resolver inbound endpoint | DNS on-prem forward suffix riêng của AWS tới IP inbound endpoint. Private hosted zone phải hiển thị trong VPC mà endpoint dùng để phân giải | Từ datacenter, query đúng FQDN cho một record đã biết rồi thử kết nối port ứng dụng |
| Resolver outbound endpoint + forwarding rule | Với domain nội bộ on-prem, tạo rule theo suffix, chọn IP DNS đích và associate rule với VPC khách | Từ VPC, query record nội bộ. Kiểm tra route, TCP/UDP 53 và quyền trên security group |
| AWS RAM + TGW hoặc Resolver rule | Network account sở hữu, chia sẻ cho các account được phép. Chủ workload vẫn cần hoàn thiện association hay route phù hợp | Kiểm tra phía consumer nhìn thấy resource và đúng VPC dùng rule |
| Flow Logs + Resolver query logs + tunnel telemetry | Tách ba câu hỏi: có trả lời DNS, có luồng mạng, tunnel có hoạt động? | Đối chiếu timestamp, địa chỉ và port. Mã hóa đích log và giới hạn quyền đọc |

Nếu cả hai phía cùng forward một suffix về cho nhau, truy vấn có thể lặp tới timeout. Chỉ định rõ hệ thống authoritative cho mỗi suffix và tránh forward vòng. [Hybrid DNS với Route 53 Resolver](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html)

### Tích hợp mở rộng

| Tích hợp | Cách làm đúng | Ghi chú thi |
|---|---|---|
| Chia sẻ Resolver forwarding rule qua AWS RAM | Network account tạo outbound endpoint + rule, share cho OU; account consumer **associate rule với VPC của mình** | Consumer không cần tạo endpoint riêng: Resolver của VPC consumer chuyển truy vấn qua outbound endpoint của network account (cùng Region). Chỉ VPC chứa outbound endpoint cần route tới DNS on-prem |
| Route 53 Profiles | Gom private hosted zone association, Resolver rule, DNS Firewall rule group, cấu hình interface endpoint vào một Profile; share qua RAM, associate Profile với VPC | Thay cho việc associate từng PHZ/rule vào hàng trăm VPC; mỗi VPC gắn một Profile |
| Private hosted zone xuyên account | Associate PHZ với VPC account khác qua authorization + associate (CLI/API) hoặc dùng Profiles | Console không làm được bước authorization cross-account cổ điển |
| Interface endpoint tập trung | Đặt endpoint (ví dụ STS, SSM) trong shared services VPC, tạo PHZ trùng tên dịch vụ và chia sẻ cho spoke VPC | Tiết kiệm số endpoint, nhưng thêm phí TGW data processing – cần tính |
| GWLB + Network Firewall/appliance bên thứ ba | GWLB endpoint trong route table (kể cả ingress routing gắn IGW) | GWLB trong suốt, giữ nguyên IP nguồn/đích; NLB thì không làm “bump-in-the-wire” |
| AWS Network Firewall với TGW native attachment | Gắn firewall trực tiếp làm attachment TGW khi Region hỗ trợ | Giảm việc tự quản inspection VPC |
| CloudWatch Network Monitor / TGW Flow Logs | Đo latency/packet loss hybrid và log tại TGW | Bằng chứng cho troubleshooting |

[Route 53 Profiles](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/profiles.html) · [Resolver rule sharing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-rules-managing.html) · [Network Firewall](https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html). Xem thêm [Network Security, WAF, Firewall](../Security/Network_Security_WAF_Shield_Firewall.md).

## 5. Ma trận quyết định kiến trúc

| Yêu cầu thực tế | Chọn hướng thiết kế | Đánh đổi cần nêu |
|---|---|---|
| Ít VPC, kết nối trực tiếp theo cặp | VPC peering | Mỗi cặp tự quản route, peering không tự cho phép transit qua VPC thứ ba |
| Nhiều VPC và đường on-prem trong một Region, cần tách prod/dev | Transit Gateway, route table theo trust zone | Theo dõi cả association, propagation và route table trong từng VPC |
| Nhiều chi nhánh/Region cần chính sách segment thống nhất | AWS Cloud WAN với core network policy | Đánh giá thay đổi policy và route xuất hiện trong từng segment trước khi triển khai |
| Nhóm ứng dụng cần truy cập dịch vụ theo tên, chính sách truy cập ở mức service | VPC Lattice service network, associations và auth policies phù hợp | Đánh giá giao thức, chính sách danh tính và tài nguyên ứng dụng cần công bố |
| Cần công bố một dịch vụ hẹp qua private endpoint | AWS PrivateLink | Xác định phía provider, consumer, DNS và điểm phát sinh phí endpoint |

**Bẫy thi.** Câu hỏi yêu cầu dịch vụ A gọi đúng dịch vụ B ở account khác chưa đủ để suy ra cần nối toàn bộ CIDR của hai VPC. Nếu ứng dụng cần định tuyến IP xuyên nhiều mạng và giao thức, hãy vẽ đường đi hai chiều. Nếu cần công bố một API riêng, hãy phân tích ranh giới dịch vụ cùng yêu cầu danh tính. [Cloud WAN](https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html) · [VPC Lattice](https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html)

### Ma trận quyết định mở rộng

| Yêu cầu đề bài | Chọn | Vì sao không chọn phương án kia |
|---|---|---|
| Kết nối riêng, băng thông ổn định, cần trong vài tuần | DX dedicated (hoặc hosted qua partner) | VPN qua internet không cam kết latency ổn định |
| Cần kết nối **ngay**, sau này chuyển sang DX | Site-to-Site VPN ngay, DX sau, VPN giữ làm backup | Chờ DX mất nhiều tuần |
| Mã hóa trên DX 100 Gbps ở tốc độ đường truyền | MACsec | Nhiều tunnel IPsec bị trần throughput mỗi tunnel |
| Mã hóa IPsec trên DX, không có public IP | Private IP VPN qua transit VIF tới TGW | Public VIF + VPN cần IP public |
| Chịu mất một DX location, chi phí thấp | Một DX + VPN backup | DX thứ hai đắt hơn; nhưng nếu cần đủ băng thông khi lỗi thì phải hai DX |
| Workload quan trọng, SLA cao nhất | Maximum resiliency: 2 location × 2 connection | LAG trong một location vẫn chết theo location |
| VPN cần nhiều hơn băng thông một tunnel | Nhiều VPN + ECMP trên TGW | VGW không ECMP |
| Chi nhánh xa, internet kém ổn định | Accelerated Site-to-Site VPN trên TGW | Không áp dụng với VGW |
| SD-WAN appliance cần BGP với AWS | TGW Connect (GRE + BGP) | IPsec VPN thêm overhead, mỗi tunnel bị trần |
| Hai chi nhánh có DX nói chuyện với nhau | DX SiteLink | Đi vòng qua Region tốn latency và data transfer |
| Hàng chục Region, chính sách segment toàn cầu | Cloud WAN | TGW peering mesh nhiều Region phải tự quản static route |
| Dịch vụ SaaS cho nhiều khách có CIDR chồng lấn | PrivateLink endpoint service | Peering/TGW không chạy khi CIDR trùng |
| Microservice xuyên account, cần authz IAM theo service | VPC Lattice | PrivateLink từng service một, không có auth policy theo request |
| Nhân viên làm việc từ xa vào VPC | Client VPN | Site-to-Site là site-to-site, không cho từng laptop |
| Hàng trăm VPC cần cùng PHZ + Resolver rule | Route 53 Profiles qua RAM | Associate thủ công từng VPC khó vận hành |
| Ngăn cấp phát CIDR trùng trong toàn tổ chức | VPC IPAM với pool và allocation rule | Bảng tính Excel không thực thi được |
| Inspection tập trung đông-tây và bắc-nam | TGW + inspection VPC + GWLB + appliance mode | Thiếu appliance mode gây bất đối xứng, session bị drop |

### Bẫy thi

1. **“Kết nối DX phải có mã hóa”** → MACsec (L2) hoặc VPN over DX (IPsec). Distractor: “DX vốn là kết nối riêng nên đã mã hóa” – sai, DX không mã hóa mặc định.
2. **“Hai VPC cùng gắn một Direct Connect gateway cần nói chuyện với nhau”** → dùng peering/TGW. Distractor: “DXGW định tuyến giữa các VPC” – sai, DXGW không cho VPC-to-VPC transit.
3. **“BGP trên private VIF liên tục idle sau khi on-prem thêm route”** → vượt giới hạn prefix, cần summarize. Distractor: “tăng MTU/jumbo frame” – không liên quan.
4. **“Muốn AWS ưu tiên DX ở location A khi gửi về on-prem”** → gắn community `7224:7300` trên VIF A (hoặc prepend AS_PATH trên B). Distractor: “đặt local preference trên router on-prem” – chỉ ảnh hưởng chiều on-prem → AWS.
5. **“VPN backup nhưng lưu lượng luôn đi VPN dù DX đang lên”** → VPN đang quảng bá prefix cụ thể hơn hoặc static route ở VPC route table. Distractor: “DX luôn được ưu tiên bất kể prefix” – longest prefix thắng trước.
6. **“Tăng throughput VPN vượt một tunnel”** → nhiều VPN + ECMP trên TGW với BGP. Distractor: “bật ECMP trên VGW” hoặc “dùng static routing” – không đạt.
7. **“Accelerated VPN cho VGW”** → không hỗ trợ; phải dùng TGW. Distractor: “bật acceleration trên VPN hiện có gắn VGW” – sai, acceleration bật lúc tạo và chỉ với TGW/Cloud WAN.
8. **“Inspection qua firewall tập trung, session TCP bị reset ngẫu nhiên”** → bật appliance mode trên attachment của inspection VPC. Distractor: “thêm route trong VPC workload” – không giải quyết bất đối xứng AZ.
9. **“TGW peering giữa hai Region nhưng route không xuất hiện”** → thêm static route trỏ tới peering attachment. Distractor: “bật propagation cho peering attachment” – peering không hỗ trợ propagation.
10. **“Dịch vụ cho khách hàng có CIDR trùng nhau, chỉ mở một port”** → PrivateLink sau NLB. Distractor: “VPC peering + NAT” – phức tạp, peering không chấp nhận CIDR trùng.
11. **“On-prem cần phân giải private hosted zone”** → Resolver **inbound** endpoint + conditional forwarder on-prem. Distractor: “outbound endpoint” – đó là chiều AWS → on-prem.
12. **“Chia sẻ forwarding rule cho 200 account”** → RAM share rule (hoặc Route 53 Profiles). Distractor: “tạo outbound endpoint ở mỗi VPC” – tốn phí và không cần thiết.
13. **“Tìm tất cả đường từ internet tới subnet DB trong mọi VPC”** → Network Access Analyzer. Distractor: “Reachability Analyzer” – chỉ phân tích một cặp source/destination.
14. **“Một DX + LAG 4 cổng là đủ resiliency”** → sai nếu yêu cầu chịu mất location; cần location thứ hai hoặc VPN backup.

## 6. Ước lượng chi phí theo luồng

Tách phần cố định theo giờ và phần thay đổi theo lưu lượng. Một luồng từ chi nhánh qua VPN/TGW tới VPC có chi phí tunnel/attachment và xử lý hoặc chuyển dữ liệu tùy loại attachment, Region và hướng truyền. DX bổ sung phí port, data transfer out và phí nhà cung cấp last mile. Resolver endpoint có chi phí theo số IP và truy vấn. Inspection tập trung có thể đưa gói qua nhiều lần xử lý hoặc qua AZ. Vẽ từng hop, ghi số GB mỗi chiều và yêu cầu dự phòng trước khi so sánh. Một thiết kế dự phòng phải đủ băng thông cho tải thực khi tuyến chính mất.

### Bảng động lực chi phí và cách tối ưu

| Thành phần | Đơn vị tính (định tính) | Tối ưu |
|---|---|---|
| DX port | Theo giờ port, theo tốc độ; hosted do partner tính | Chọn đúng tốc độ, dùng hosted cho nhu cầu nhỏ |
| DX data transfer out | Theo GB ra khỏi AWS qua DX, thấp hơn qua internet | Dồn lưu lượng egress lớn sang DX |
| Site-to-Site VPN | Theo giờ connection + data transfer out; accelerated thêm phí Global Accelerator | Chỉ bật acceleration khi đo được lợi ích |
| TGW | Theo giờ attachment + theo GB data processing | Tránh hairpin không cần thiết qua TGW; VPC peering cùng AZ/Region có thể rẻ hơn cho cặp lưu lượng lớn |
| Cloud WAN | Theo giờ CNE, attachment và GB xử lý | Chỉ đặt CNE ở Region cần dùng |
| PrivateLink | Theo giờ endpoint mỗi AZ + GB xử lý | Tập trung endpoint ở shared VPC khi tổng phí TGW thấp hơn |
| NAT gateway | Theo giờ + GB xử lý | Dùng gateway endpoint S3/DynamoDB (miễn phí) thay NAT cho lưu lượng tới hai dịch vụ này |
| Inter-AZ | Theo GB mỗi chiều | Thiết kế AZ-aware, appliance cùng AZ |
| Resolver endpoint | Theo giờ mỗi ENI + theo truy vấn | Chia sẻ rule/endpoint tập trung qua RAM |

Giá chính xác thay đổi theo Region; tham khảo [AWS Pricing Calculator](https://calculator.aws/) và trang giá từng dịch vụ.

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

### Triệu chứng bổ sung

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| BGP trên VIF ở trạng thái idle/flapping | Sai ASN, MD5 key, VLAN, hoặc vượt giới hạn prefix | Đối chiếu cấu hình VIF, giảm/summarize prefix, xem CloudWatch metric `VirtualInterfaceBpsEgress` và trạng thái BGP |
| DX up nhưng không tới VPC qua DXGW | Chưa associate DXGW với VGW/TGW hoặc allowed prefixes thiếu | Kiểm tra association và allowed prefixes, route propagation trong VPC route table |
| Một tunnel VPN down liên tục | DPD timeout, IKE mismatch, NAT-T | Xem tunnel log trong CloudWatch Logs, đồng bộ tham số phase 1/2 |
| VPN ECMP không chia tải | Dùng static routing hoặc chưa bật ECMP trên TGW, AS_PATH khác nhau | Chuyển sang BGP, quảng bá cùng AS_PATH độ dài |
| Client VPN kết nối được nhưng không vào subnet | Thiếu authorization rule hoặc route trong route table của endpoint | Thêm authorization rule cho CIDR, route tới target subnet |
| Interface endpoint phân giải ra public IP | Chưa bật private DNS hoặc VPC thiếu `enableDnsHostnames/enableDnsSupport` | Bật thuộc tính DNS VPC và private DNS |
| VPC Lattice trả 403 | Auth policy chưa cho phép principal hoặc request chưa ký SigV4 | Sửa auth policy, ký request |
| PrivateLink consumer timeout | Security group endpoint chưa mở port, NLB target unhealthy, hoặc chưa accept connection | Kiểm tra SG, target health, trạng thái endpoint connection |
| DNS hybrid trả SERVFAIL | Rule forward vòng, outbound endpoint không có route tới DNS on-prem | Kiểm tra Resolver query logs, route và SG port 53 TCP/UDP |
| IPAM báo CIDR overlapping | VPC tạo ngoài pool | Gán VPC mới qua pool, đánh giá re-IP hoặc NAT |

## 8. IPAM và các ranh giới kết nối từ SAP

**Nguồn:** SAP · Section 15 · Lectures 172, 174–175, 178–179; Section 07 · Lecture 099.

### 8.1 Quy hoạch CIDR nhiều account/Region với VPC IPAM

IPAM **scope** tách không gian địa chỉ, **pool** giữ CIDR và phân bổ cho child pools/resource; pool regional cần locale phù hợp. Ví dụ trong private scope, dành `10.0.0.0/8` cho tổ chức, chia pool theo Region rồi môi trường, cuối cùng allocate VPC CIDR từ pool được chia sẻ qua RAM. Đặt allocation rules (netmask/tag) và theo dõi utilization/compliance; kiểm soát quyền tạo VPC ngoài pool để quy hoạch có hiệu lực.

IPAM giúp phát hiện overlap/không tuân thủ, không tự renumber VPC đã có. Scope riêng có thể chứa không gian trùng cho mạng không nối nhau; khi merger/hybrid muốn kết nối, vẫn phải xử lý overlap bằng renumber hoặc mô hình dịch vụ/NAT thích hợp. Discovery/import allocation không tương đương triển khai route.

### 8.2 Transit Gateway: association khác propagation

Attachment **associate** với route table dùng tra cứu traffic **đi vào TGW từ attachment đó**; **propagate** quảng bá route của attachment vào các bảng được chọn. Muốn prod và nonprod cùng đi inspection mà không đi trực tiếp nhau, vẽ bảng route cho từng ingress và cả đường về; propagation tất cả vào một bảng dễ phá segmentation. Blackhole route dùng loại đường đã xác định, không thay firewall kiểm tra payload.

TGW peering có route tĩnh cho đường qua peer, không tự truyền mọi route transitively giữa TGW. Multicast dùng multicast domain và điều kiện instance/attachment/Region riêng; không đồng nhất với unicast routing và không suy rộng qua DX/VPN/peering. Centralized inspection cần đối xứng, appliance mode khi phù hợp và capacity/cost của mỗi hop. [TGW route tables](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html) · [Multicast](https://docs.aws.amazon.com/vpc/latest/tgw/how-multicast-works.html)

### 8.3 PrivateLink, Lattice và xử lý extreme rates

PrivateLink cung cấp truy cập **dịch vụ cụ thể** qua endpoint, không mở routing mọi mạng của producer; hữu ích khi CIDR trùng. VPC Lattice cung cấp service network, discovery/routing, auth policy và observability cho nhiều compute/account; không phải VPN hay full network connectivity. PrivateLink cross-Region đã có theo [bản cập nhật](../../KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md), nên không giữ mệnh đề cũ “chỉ cùng Region” như giới hạn tuyệt đối.

Handling Extreme Rates: cache phía client/CloudFront cho nội dung hợp lệ để cache; ElastiCache/DAX giảm read pressure theo workload; SQS buffer burst khi chấp nhận xử lý async. Rate limit/backpressure bảo vệ downstream. Buffer không tăng tốc độ xử lý vô hạn: đo age/backlog và scale consumer theo bottleneck; cache key phải chứa tenant/auth context khi cần để tránh lộ dữ liệu. Quota API Gateway/ALB/DB phải được kiểm chứng theo account/Region, không dùng số trong lecture làm cam kết capacity.

## 9. Checklist tự kiểm tra

- [ ] Dự đoán bảng nào sẽ thay đổi nếu bật propagation A vào From-A thay vì From-B.
- [ ] Phác thảo failover khi cả điểm DX chính mất điện và chỉ ra một giả định cần đo trong thử nghiệm.
- [ ] Chọn đúng hướng inbound/outbound cho hai truy vấn DNS ngược chiều. [VPC cơ bản](../VPC_Networking.md) · [Route 53](../Route53_DNS.md)
- [ ] Phân biệt dedicated và hosted connection, nêu khi nào hosted đủ dùng.
- [ ] Vẽ mô hình maximum resiliency và chỉ ra điểm khác high resiliency.
- [ ] Giải thích private VIF, public VIF, transit VIF; VIF nào đi tới TGW.
- [ ] Nêu ba BGP community local preference và vì sao chúng thắng AS_PATH.
- [ ] Giải thích thứ tự ưu tiên route khi DX và VPN cùng quảng bá một prefix.
- [ ] Biết khi nào dùng accelerated VPN, ECMP, private IP VPN, MACsec.
- [ ] Phân biệt association và propagation trong TGW; vì sao peering cần static route.
- [ ] Chỉ ra attachment cần bật appliance mode trong kiến trúc inspection.
- [ ] Mô tả segment, attachment policy và `send-via` trong Cloud WAN.
- [ ] So sánh PrivateLink và VPC Lattice khi CIDR chồng lấn và cần authz IAM.
- [ ] Biết inbound vs outbound Resolver endpoint, chia sẻ rule qua RAM và Route 53 Profiles.
- [ ] Phân biệt Reachability Analyzer và Network Access Analyzer.
- [ ] Liệt kê ít nhất năm động lực chi phí mạng hybrid và cách giảm.
- [ ] Đã chạy và dọn sạch lab TGW (không còn attachment nào).

Đọc thêm: [Quản trị nhiều account](Multi_Account_Governance_ControlTower.md) · [Chiến lược di chuyển](Migration_Modernization_Strategy.md) · [Disaster Recovery](../Disaster_Recovery_Migration.md)
