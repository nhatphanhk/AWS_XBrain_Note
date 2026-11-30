# Tài Liệu Học Tập Chuyên Sâu: Amazon S3 & Amazon CloudFront (Lưu Trữ Đối Tượng, Bảo Mật & Mạng Phân Phối Nội Dung Toàn Cầu)

> **Tài liệu chuẩn hóa kiến trúc đám mây**: Hướng dẫn toàn diện theo tiêu chuẩn Principal AWS Solutions Architect & Senior Cloud DevOps Engineer (Cập nhật phiên bản kiến trúc mới nhất 2026).  
> **Ngôn ngữ**: Tiếng Việt chuyên ngành (Bảo lưu toàn bộ thuật ngữ chuyên ngành tiếng Anh chuẩn AWS).  
> **Mục tiêu**: Phục vụ thi chứng chỉ cấp độ Professional/Specialty (**SAA-C03, SAP-C02, DOP-C02**) và vận hành hệ thống cấp độ doanh nghiệp (**Production-grade**).  
> **Các bài giảng liên quan**: Chương 12 (S3 Intro), Chương 13 (Advanced S3), Chương 14 (S3 Security), Chương 15 (CloudFront & Global Accelerator).

---

## 1. Tổng Quan Dịch Vụ (Service Overview)

### 1. Định nghĩa chuẩn xác và Phân nhóm dịch vụ
Hệ sinh thái lưu trữ đối tượng và phân phối nội dung đám mây của AWS bao gồm 3 trụ cột kiến trúc cốt lõi:

```mermaid
flowchart TD
    EdgeGlobal[Hạ Tầng Lưu Trữ & Tăng Tốc Toàn Cầu AWS] --> S3[Amazon S3\nObject Storage bền vững 11 số 9, mở rộng vô hạn]
    EdgeGlobal --> CF[Amazon CloudFront\nEdge CDN Caching: Tăng tốc Web, Media, API Layer 7]
    EdgeGlobal --> AGA[AWS Global Accelerator\nAnycast IP Network Accelerator: Tối ưu Layer 4 TCP/UDP]

    S3 --> S3Standard[S3 Standard / Intelligent-Tiering / IA / Glacier]
    S3 --> S3Express[S3 Express One Zone\nSingle-digit Millisecond Latency cho AI/ML]
```

1. **Amazon Simple Storage Service (Amazon S3)**: Dịch vụ lưu trữ đối tượng (**Object Storage**) được quản lý toàn diện trên quy mô đám mây toàn cầu, cung cấp khả năng lưu trữ không giới hạn dung lượng với độ bền dữ liệu (**Durability**) đạt tiêu chuẩn công nghiệp **99.999999999% (11 số 9)**.
2. **Amazon CloudFront**: Mạng lưới phân phối nội dung toàn cầu (**Content Delivery Network - CDN**), lưu trữ tạm thời (**Edge Caching**) dữ liệu tại hàng trăm điểm biên (**Points of Presence - PoPs / Edge Locations**) trên khắp thế giới để tăng tốc độ phân phối nội dung tĩnh, video streaming, API động với độ trễ tối thiểu và tích hợp phòng thủ chu vi mạng với **AWS WAF**.
3. **AWS Global Accelerator**: Dịch vụ mạng tầng truyền vận (Layer 4) giúp tăng tốc độ truyền tải gói tin của ứng dụng toàn cầu bằng cách cung cấp **2 địa chỉ Anycast IP tĩnh** cố định, dẫn hướng lưu lượng người dùng đi thẳng vào mạng cáp quang riêng tốc độ cao của AWS (**AWS Global Backbone**) tại điểm biên gần nhất.

---

### 2. Bài toán cốt lõi mà S3 & CloudFront giải quyết

1. **Lưu trữ dữ liệu phi cấu trúc vô hạn (Unstructured Big Data)**: Lưu trữ từ vài Kilobyte đến hàng chục Petabyte các tệp tài liệu, hình ảnh, video, dữ liệu phân tích Data Lake mà không bao giờ phải lo lắng về việc cạn ổ đĩa hay mở rộng phân vùng.
2. **Loại bỏ hiện tượng thắt cổ chai băng thông (Origin Offload)**: CloudFront lưu cache nội dung tại điểm biên, hấp thụ tới **80% - 95%** lưu lượng truy cập từ người dùng cuối, giải phóng hoàn toàn áp lực tải cho các máy chủ gốc (S3, EC2, ALB).
3. **Bảo vệ an ninh tại biên (Edge Security)**: Kết hợp CloudFront với **AWS WAF**, **AWS Shield** và **Origin Access Control (OAC)** để chặn đứng các cuộc tấn công DDoS, quét lỗ hổng SQLi, XSS trước khi chúng kịp chạm tới hạ tầng VPC.

---

### 3. Khi nào KHÔNG nên dùng S3 (Anti-patterns & Giải pháp thay thế)

* ❌ **Lưu trữ dữ liệu thay đổi liên tục theo từng block nhỏ (Frequent Random Read/Write Updates)**: S3 là lưu trữ đối tượng, mỗi lần sửa đổi 1 byte thì toàn bộ đối tượng phải được ghi đè hoàn toàn (Overwrite). Tuyệt đối không dùng S3 làm ổ cứng cài đặt hệ điều hành hoặc cơ sở dữ liệu giao dịch.  
  👉 *Giải pháp thay thế*: Sử dụng **Amazon EBS** (`gp3` / `io2 Block Express`).
* ❌ **Ứng dụng yêu cầu hệ thống tệp chia sẻ tương thích chuẩn POSIX (File Locking, Directory Hierarchy)**: S3 không có cấu trúc thư mục thật sự và không hỗ trợ các lệnh POSIX như file locking, append data.  
  👉 *Giải pháp thay thế*: Sử dụng **Amazon EFS** (cho Linux) hoặc **Amazon FSx**.
* ❌ **Truy vấn phân tích thời gian thực yêu cầu độ trễ dưới 1 mili-giây**: Truy vấn S3 thông thường có độ trễ First-byte từ 100ms – 200ms.  
  👉 *Giải pháp thay thế*: Sử dụng **Amazon ElastiCache for Valkey/Redis** hoặc **Amazon S3 Express One Zone** (độ trễ single-digit millisecond).

---

## 2. Các Khái Niệm, Kiến Trúc & Vận Hành Cốt Lõi (Core Concepts, Security & Day-2 Operations)

### 1. Cấu trúc đối tượng & Định dạng truy cập (S3 Object Anatomy)

* **Buckets (Thùng chứa)**: Vùng chứa gốc cấp cao nhất. Tên S3 Bucket mang tính **duy nhất trên toàn cầu (Globally Unique)** xuyên suốt mọi tài khoản AWS trên thế giới.
* **Objects (Đối tượng)**: Bao gồm:
  - **Key (Khóa)**: Chuỗi ký tự định danh đường dẫn đầy đủ của tệp tin (ví dụ: `data/2026/reports/q1.parquet`). Dấu gạch chéo `/` chỉ là tiền tố (**Prefix**) logic, S3 bên dưới là không gian phẳng (**Flat namespace**).
  - **Value**: Nội dung dữ liệu (kích thước từ 0 byte tới **tối đa 50 TB** cho một object đơn lẻ — tăng từ 5 TB vào 12/2025, đề cũ ghi 5 TB; bắt buộc phải dùng **Multi-part Upload** cho tệp tin > 5 GB).
  - **Version ID**: Định danh phiên bản khi bật **S3 Versioning**.
  - **Metadata**: Thông tin mô tả hệ thống (`Content-Type`, `Cache-Control`) hoặc do người dùng tự định nghĩa (`x-amz-meta-*`).
* **Strong Read-After-Write Consistency**: S3 cung cấp **Strong Consistency** tức thì cho mọi thao tác `PUT` (cả tạo mới lẫn ghi đè), `DELETE` và `LIST` trên tất cả các Region ngay sau khi nhận phản hồi HTTP 200 thành công. Mỗi prefix hỗ trợ tối thiểu **3,500 PUT/COPY/POST/DELETE** và **5,500 GET/HEAD requests/giây** (không cần random hóa tên prefix như kiến trúc cũ).
* ⚠️ **LƯU Ý THI CỬ & KIẾN TRÚC 2026 - ĐỊNH DẠNG URL**:
  - **S3 Path-Style Access `[Deprecated]`**: `https://s3.amazonaws.com/bucket-name/key` hiện đã bị AWS ngừng khuyến nghị và không hỗ trợ cho các bucket tạo mới.
  - **Virtual-Hosted Style Access (Bắt buộc chuẩn)**: `https://bucket-name.s3.region.amazonaws.com/key`.

---

### 2. Bảng phân tích chi tiết các tầng lưu trữ S3 (S3 Storage Classes 2026)

| Tầng lưu trữ (Storage Class) | Độ bền (Durability) | Độ sẵn sàng (SLA) | Phạm vi địa lý | Thời gian lưu tối thiểu | Phí truy xuất dữ liệu | Kịch bản sử dụng chuẩn mực |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **S3 Standard** | 99.999999999% (11 số 9) | 99.99% | Đa AZs ($\ge$ 3 AZ) | Không áp dụng | **0$ (Miễn phí)** | Dữ liệu nóng truy cập thường xuyên, website tĩnh, CDN origin. |
| **S3 Express One Zone** | 99.999999999% | 99.95% | **Duy nhất 1 AZ** | Không áp dụng | **0$ (Miễn phí)** | **Nhanh hơn gấp 10 lần**, độ trễ mili-giây một chữ số; dành cho AI/ML Training, Apache Spark, truy vấn tài chính cao tần. |
| **S3 Intelligent-Tiering** | 99.999999999% | 99.9% | Đa AZs ($\ge$ 3 AZ) | Không áp dụng | **0$ (Miễn phí)** | **Không rõ quy luật truy cập**: Tự động chuyển tầng giữa Frequent, Infrequent, Archive Instant mà không lo phí truy xuất phạt. |
| **S3 Standard-IA** | 99.999999999% | 99.9% | Đa AZs ($\ge$ 3 AZ) | **30 ngày** | **\$0.01 / GiB** | Dữ liệu ít truy cập nhưng khi cần phải tải về ngay lập tức (Sao lưu Disaster Recovery). |
| **S3 One Zone-IA** | 99.999999999% | 99.5% | **Duy nhất 1 AZ** | **30 ngày** | **\$0.01 / GiB** | Bản sao lưu phụ có thể tái tạo lại được; rủi ro mất dữ liệu nếu AZ đó gặp thảm họa. |
| **S3 Glacier Instant Retrieval** | 99.999999999% | 99.9% | Đa AZs ($\ge$ 3 AZ) | **90 ngày** | **\$0.03 / GiB** | Dữ liệu lưu trữ y tế, hồ sơ khách hàng chỉ truy cập 1 lần mỗi quý nhưng cần lấy lại trong **mili-giây**. |
| **S3 Glacier Flexible Retrieval** | 99.999999999% | 99.99% | Đa AZs ($\ge$ 3 AZ) | **90 ngày** | Có phí (Trừ Bulk) | Lưu trữ dài hạn: Expedited (1–5 phút), Standard (3–5 giờ), Bulk (5–12 giờ miễn phí). |
| **S3 Glacier Deep Archive** | 99.999999999% | 99.99% | Đa AZs ($\ge$ 3 AZ) | **180 ngày** | Có phí | Lưu trữ tuân thủ pháp lý 7–10 năm; giá rẻ nhất thế giới (< \$1/TB/tháng). Thời gian rút dữ liệu từ 12 đến 48 giờ. |

### Chuyên Sâu: Amazon S3 Express One Zone (Directory Buckets)
- **Bản chất:** Phân lớp lưu trữ đám mây tốc độ cao nhất của S3, được thiết kế chuyên biệt cho các ứng dụng nhạy cảm về độ trễ yêu cầu truy xuất dữ liệu ở mức **single-digit millisecond (dưới 10ms)**.
- **Đặc điểm kỹ thuật cốt lõi:**
  - Sử dụng loại bucket đặc biệt gọi là **S3 Directory Bucket** (cấu trúc phân cấp thư mục thực sự thay vì flat namespace như General Purpose Bucket), hỗ trợ tới **200,000 TPS đọc / 100,000 TPS ghi** mặc định và mở rộng tới hàng triệu requests/giây.
  - Dữ liệu được lưu trữ trong **1 Availability Zone (AZ) duy nhất** do người dùng chỉ định, cho phép đặt chung (co-locate) S3 Express One Zone cùng một AZ với các cụm compute (EC2, EKS, EMR, SageMaker) để tối ưu độ trễ mạng và giảm chi phí compute.
  - Tốc độ truy xuất nhanh gấp **10 lần** và chi phí mỗi request thấp hơn **50%** so với S3 Standard.
- **Bẫy thi SAA-C03:** Khi đề bài yêu cầu *"Object storage cho Machine Learning training, phân tích tài chính thời gian thực hoặc Apache Spark cần độ trễ vài mili-giây và hàng trăm nghìn requests/giây trong cùng 1 AZ"* -> Chọn **S3 Express One Zone**.

### Mountpoint for Amazon S3 (Mount S3 Thành Local File System)
- **Bản chất:** File client mã nguồn mở của AWS cho phép gắn (mount) trực tiếp một S3 bucket lên Linux EC2/Container dưới dạng hệ thống tệp cục bộ (local file system) và tự động dịch các lệnh gọi file API sang S3 REST API với băng thông đọc cực cao.
- **Đặc điểm & Giới hạn:**
  - Hỗ trợ đọc tuần tự/ngẫu nhiên tốc độ cao (Terabytes tới Petabytes) và ghi tuần tự tạo file mới.
  - **Không** hỗ trợ đầy đủ các thao tác POSIX phức tạp như sửa đổi giữa file hiện có (in-place file modification), đổi tên thư mục, hoặc khóa file (POSIX file locking).
- **Bẫy thi SAA-C03:** Nếu ứng dụng ML/Rendering trên Linux chỉ cần đọc/ghi tuần tự dữ liệu trên S3 qua giao diện file cục bộ với chi phí thấp nhất -> Chọn **Mountpoint for Amazon S3**. Nếu ứng dụng yêu cầu **đầy đủ POSIX-compliant file system kèm file locking** liên kết với S3 -> Chọn **Amazon FSx for Lustre**.

### Phân Biệt S3 Object Lock và S3 Glacier Vault Lock
- **S3 Object Lock:** Áp dụng mô hình WORM (Write-Once-Read-Many) ở cấp độ từng **S3 Object** (yêu cầu bật S3 Versioning). Gồm 2 chế độ: **Governance Mode** (user có quyền `s3:BypassGovernanceRetention` có thể ghi đè/xóa) và **Compliance Mode** (bất khả xâm phạm, ngay cả Root User cũng không thể xóa trước hạn) cùng tính năng **Legal Hold** (khóa vô thời hạn phục vụ điều tra pháp lý).
- **S3 Glacier Vault Lock:** Áp dụng mô hình WORM ở cấp độ **Glacier Vault** bằng một **Vault Lock Policy**. Quy trình gồm 2 bước: khởi tạo khóa (`InitiateVaultLock`) và xác nhận khóa (`CompleteVaultLock`) trong vòng **24 giờ**. Một khi đã khóa hoàn tất, chính sách này không thể thay đổi hay xóa bỏ.

---

### 3. Vòng đời dữ liệu & Bảo vệ dữ liệu (Lifecycle Rules, Versioning & Object Lock)

#### A. S3 Lifecycle Rules
* **Transition Actions**: Tự động chuyển đổi tầng lưu trữ rẻ hơn theo thời gian (ví dụ: tạo file $\rightarrow$ sau 30 ngày sang Standard-IA $\rightarrow$ sau 90 ngày sang Glacier Flexible $\rightarrow$ sau 365 ngày sang Deep Archive).
* **Expiration Actions**: Tự động xóa vĩnh viễn các đối tượng cũ hoặc các phiên bản cũ (**Noncurrent Versions**) sau số ngày chỉ định.
* **Quy tắc dọn dẹp phân đoạn dở dang**: Bắt buộc cấu hình hành động `AbortIncompleteMultipartUpload` sau 7 ngày để thu hồi dung lượng rác tích tụ.

#### B. S3 Versioning & MFA Delete
* Khi bật **S3 Versioning**: Mọi thao tác ghi đè sẽ tạo phiên bản mới (**Version ID** mới). Khi xóa tệp tin, S3 không xóa dữ liệu mà chỉ chèn thêm một thẻ đánh dấu xóa (**Delete Marker**). Muốn khôi phục tệp, chỉ cần xóa thẻ Delete Marker.
* **MFA Delete**: Bắt buộc phải cung cấp mã OTP từ thiết bị phần cứng MFA của tài khoản **AWS Root Account** khi muốn **Xóa vĩnh viễn một Version** hoặc **Tắt tính năng Versioning**. Chống lại hành vi phá hoại dữ liệu từ tin tặc chiếm quyền admin.

#### C. S3 Object Lock (Mô hình WORM - Write Once, Read Many)
* **Compliance Mode (Chế độ tuân thủ pháp lý tuyệt đối)**: Không một ai (kể cả tài khoản AWS Root Account hay quản trị viên cao cấp nhất) có thể xóa hay ghi đè đối tượng trong suốt khoảng thời gian Retention đã thiết lập (*TD-Set1 Q54, TD-Set2 Q65, TD-Set4 Q19*).
* **Governance Mode (Chế độ quản trị)**: Người dùng thông thường không thể xóa file, nhưng các tài khoản có quyền IAM đặc biệt (`s3:BypassGovernanceRetention`) có thể gỡ bỏ khóa hoặc xóa đối tượng khi cần thiết.
* **Legal Hold**: Khóa tệp tin **vô thời hạn (indefinitely)** phục vụ công tác điều tra tư pháp cho đến khi được gỡ bỏ thủ công bằng cờ `OFF`, hoàn toàn độc lập với Retention Period (*TD-Set1 Q49*).

#### D. S3 Multi-Region Access Points (MRAP) & Global Accelerator
* **Bản chất**: Cung cấp một Endpoint toàn cầu duy nhất (`arn:aws:s3::account-id:accesspoint/mrap-alias`) để định tuyến lưu lượng truy cập tới nhiều S3 buckets nằm ở các AWS Regions khác nhau (*TD-Set1 Q49*).
* **Tích hợp AWS Global Accelerator**: Sử dụng mạng trục toàn cầu của AWS để tự động định tuyến các yêu cầu đọc/ghi của client tới S3 bucket gần nhất có độ trễ thấp nhất.
* **Failover Controls**: Cho phép chuyển đổi dự phòng lưu lượng giữa các Region trong vài phút khi một Region gặp sự cố mà không cần thay đổi cấu hình ứng dụng client.

#### E. S3 Batch Operations & S3 Inventory
* **S3 Batch Operations**: Cho phép thực thi một hành động duy nhất lên **hàng triệu hoặc hàng tỷ đối tượng** trong S3 một cách tự động (*TD-Set4 Q48*).
  - Hỗ trợ các hành động: Sao chép đối tượng (Copy), Kích hoạt hàm AWS Lambda, Thay thế thẻ (Replace tags), Thay đổi ACLs, Khôi phục từ Glacier (Restore), Thiết lập S3 Object Lock (Retention & Legal Hold).
  - Đầu vào công việc: Nhận danh sách đối tượng từ báo cáo **S3 Inventory (file CSV)** hoặc file manifest CSV tùy chỉnh.
* **S3 Inventory**: Cung cấp báo cáo định kỳ hàng ngày hoặc hàng tuần liệt kê toàn bộ danh sách đối tượng và metadata (kích thước, encryption status, storage class) trong bucket để thay thế cho câu lệnh `ListObjects` API vốn rất chậm và tốn kém khi bucket có hàng chục triệu tệp tin.

#### F. S3 Replication Time Control (RTC)
* Tính năng mở rộng của S3 Replication (áp dụng cho cả Cross-Region Replication - CRR và Same-Region Replication - SRR).
* **Cam kết SLA 99.9%**: Đảm bảo nhân bản **99.99% các đối tượng mới tải lên trong vòng 15 phút**, đi kèm hệ thống giám sát thời gian thực CloudWatch Metrics theo dõi độ trễ nhân bản.

---

### 4. An ninh & Mã hóa dữ liệu chuyên sâu (Security & Encryption)

```mermaid
flowchart TD
    S3Sec[An Ninh & Mã Hóa Amazon S3] --> Encrypt[Mã Hóa Lưu Trữ - Encryption at Rest]
    S3Sec --> Access[Kiểm Soát Truy Cập - Access Control]

    Encrypt --> SSES3[SSE-S3: Mặc định miễn phí / Khóa AES-256 do AWS quản lý]
    Encrypt --> SSEKMS[SSE-KMS: Quản lý khóa bằng KMS CMK / Audit CloudTrail]
    Encrypt --> S3BucketKey[S3 Bucket Keys: Giảm 99% chi phí KMS API calls]
    Encrypt --> DSSE[DSSE-KMS: Mã hóa 2 lớp độc lập chuẩn quốc phòng]
    Encrypt --> SSEC[SSE-C: Khách hàng tự truyền khóa qua HTTPS Header]

    Access --> BPA[Block Public Access: Chốt chặn an toàn cấp tài khoản/bucket]
    Access --> BucketPolicy[S3 Bucket Policy: JSON Policy cấp resource]
    Access --> Presigned[Pre-signed URLs: Cấp quyền tạm thời có thời hạn]
    Access --> ACLs[S3 ACLs [Deprecated]: Khuyến nghị tắt hoàn toàn Bucket Owner Enforced]
```

* ⚠️ **S3 ACLs `[Deprecated]`**: Access Control Lists là cơ chế phân quyền kế thừa cũ. Chuẩn mực bảo mật hiện nay yêu cầu kích hoạt tùy chọn **Bucket Owner Enforced** để vô hiệu hóa hoàn toàn ACLs và tập trung kiểm soát quyền qua **IAM Policies** và **S3 Bucket Policies**.
* **S3 Block Public Access (BPA)**: Chốt chặn bảo vệ an toàn 4 lớp tập trung, ngăn ngừa triệt để việc vô tình để lộ dữ liệu nhạy cảm ra Internet do cấu hình sai Bucket Policy hoặc ACLs.
* **Amazon S3 Default Encryption**: Mọi S3 bucket mới và mọi object tải lên S3 đều **mặc định được mã hóa tự động bằng SSE-S3 (AES-256)** miễn phí mà không cần cấu hình thêm. Chỉ chuyển sang **SSE-KMS** khi cần quản lý Key Policy riêng, xoay vòng khóa (Key Rotation) hoặc kiểm toán lời gọi `Decrypt`/`GenerateDataKey` trên CloudTrail, và luôn bật **S3 Bucket Keys** để giảm tới 99% lưu lượng gọi KMS API.
* **S3 Bucket Keys**: Tính năng cốt lõi khi dùng `SSE-KMS`. Giúp S3 tự sinh khóa tạm thời cấp bucket, giảm số lượng cuộc gọi API tới AWS KMS tới **99%**, tiết kiệm hàng ngàn USD cho các kho dữ liệu lớn.

### Chuyên Sâu: Amazon S3 Tables (Apache Iceberg Table Buckets), S3 Vectors & S3 Storage Lens *(DEA-C01 / 2025–2026)*
* **Amazon S3 Tables (Table Buckets)**: Loại bucket chuyên dụng lưu dữ liệu dạng bảng theo chuẩn **Apache Iceberg** (hình thành nền tảng cho **Amazon SageMaker Lakehouse**), giúp tăng hiệu năng truy vấn tới **3x** và transaction rate tới **10x** so với lưu CSV/Parquet thông thường, hỗ trợ đầy đủ **ACID**, **Schema Evolution**, **Time Travel** và **Iceberg REST endpoint** (cho Spark, Flink, Trino, Athena, Redshift, Glue, Firehose).
  * **Cấu trúc phân cấp**: `Table Bucket` (chỉ cần unique trong phạm vi AWS Account, không cần globally unique!) $\rightarrow$ `Namespace` (tương đương Database) $\rightarrow$ `Table`.
  * **Quy tắc đặt tên bắt buộc**: Tên Table Bucket và Namespace **phải viết thường toàn bộ (lowercase)** và không đổi được sau khi tạo; nếu có chữ hoa sẽ gặp lỗi khi tích hợp với AWS Glue / Lake Formation!
  * **Managed Table Optimization**: Tự động thực hiện **Data Compaction** (gộp file nhỏ), **Snapshot Management**, và **Unreferenced File Removal** (xóa file mồ côi sau số ngày cấu hình).
  * **S3 Tables Intelligent-Tiering**: Gồm 3 tầng: **Frequent Access** (mặc định) $\rightarrow$ **Infrequent Access** (sau 30 ngày không chạm tới) $\rightarrow$ **Archive Instant Access** (sau 90 ngày không chạm tới). *Lưu ý: Compaction chỉ chạy ở tầng Frequent Access!*
  * **Replicas & Bảo mật (`s3tables` namespace)**: Hỗ trợ **Read-Only Table Replicas** xuyên Region / xuyên Account (giảm độ trễ đọc cục bộ, gom analytics về 1 Region, tuân thủ data residency, môi trường dev/test); dùng IAM service namespace riêng **`s3tables`** (`arn:aws:s3tables:<region>:<account>:bucket/...`), tích hợp Lake Formation (row/column security), SSE-S3/SSE-KMS, VPC Gateway/Interface Endpoints; **cấm hoàn toàn Public Access và HTTP** (bắt buộc HTTPS).
* **Amazon S3 Vectors *(GA 12/2025)***: Lưu trữ và truy vấn trực tiếp **vector embeddings** ngay trên S3 (Vector Buckets & Vector Indexes) với chi phí thấp cho các ứng dụng RAG, tích hợp trực tiếp với Bedrock Knowledge Bases và Amazon OpenSearch.
* **Amazon S3 Storage Lens**: Bảng điều khiển phân tích toàn tổ chức (AWS Organizations) cung cấp 60+ metrics về dung lượng lưu trữ, tăng trưởng, hiệu quả chi phí, tỷ lệ incomplete multipart uploads và bảo mật mã hóa across hàng trăm buckets.
* **S3 Object Size Limit *(Cập nhật 12/2025)***: Kích thước tối đa của 1 object tăng từ 5 TB lên **50 TB** (1 PUT đơn vẫn $\le$ 5 GB; object lớn hơn dùng Multipart Upload).

---

### 5. Amazon CloudFront vs AWS Global Accelerator

| Tiêu chuẩn kỹ thuật | Amazon CloudFront | AWS Global Accelerator |
| :--- | :--- | :--- |
| **Bản chất kiến trúc** | Mạng phân phối nội dung (**Content Delivery Network - CDN**). | Bộ tăng tốc lưu lượng mạng tầng truyền vận (**Network Accelerator**). |
| **Cơ chế hoạt động** | **Lưu bộ nhớ đệm (Edge Caching)** cho dữ liệu tĩnh tại hơn 600+ điểm biên. | **Không lưu Caching**. Định tuyến gói tin trực tiếp qua mạng trục cáp quang riêng của AWS. |
| **Tầng mạng (OSI Layers)** | Tầng ứng dụng: **Layer 7 (HTTP, HTTPS, WebSockets)**. | Tầng truyền vận: **Layer 4 (TCP và UDP)**. |
| **Địa chỉ IP** | Sử dụng tên miền DNS phân giải động của CloudFront. | Cung cấp **2 địa chỉ Anycast IP tĩnh cố định** toàn cầu. |
| **Bảo vệ an ninh** | Tích hợp **AWS WAF** trực tiếp tại điểm biên; chống DDoS bằng AWS Shield. | Tích hợp AWS Shield; giấu kín địa chỉ IP thật của máy chủ backend. |
| **Kịch bản sử dụng chuẩn** | Website tĩnh, tệp tin media, video streaming, REST API có thể cache. | Game đa người chơi thời gian thực, VoIP, IoT, ứng dụng tài chính yêu cầu IP tĩnh và độ trễ raw network cực thấp. |

---

### 6. CloudFront Origin Groups & Tự Động Chuyển Đổi Dự Phòng (Origin Failover)

* **Bản chất**: Cho phép cấu hình tính năng dự phòng sẵn sàng cao (**High Availability**) cho nguồn dữ liệu gốc của CloudFront bằng cách thiết lập một **Origin Group** chứa:
  - **Primary Origin**: Máy chủ gốc chính (ví dụ: S3 Bucket ở `us-east-1` hoặc ALB chính).
  - **Secondary Origin**: Máy chủ gốc phụ dự phòng (ví dụ: S3 Bucket ở `us-west-2` hoặc ALB phụ).
* **Cơ chế Failover tự động** (*TD-Set1 Q60*):
  - Khi người dùng gửi request, CloudFront luôn thử kết nối tới **Primary Origin** trước.
  - Nếu Primary Origin trả về một trong các mã lỗi HTTP cấu hình trước: **`500 Internal Server Error`**, **`502 Bad Gateway`**, **`503 Service Unavailable`**, **`504 Gateway Timeout`**, hoặc bị timeout kết nối, CloudFront sẽ **tự động chuyển hướng request sang Secondary Origin** ngay lập tức.
  - Người dùng cuối nhận được nội dung nguyên vẹn mà không bao giờ nhìn thấy trang báo lỗi sập server.

---

### 7. Tối Ưu Hóa Chi Phí Phân Phối CDN Toàn Cầu: CloudFront Price Classes

```mermaid
flowchart TD
    CF[Amazon CloudFront Distribution] --> PC{Chọn Price Class để cân bằng Chi Phí & Độ Trễ}
    
    PC --> All["PriceClass_All (Mặc định - Đắt nhất)\n- Bao gồm TẤT CẢ các Edge Locations trên toàn cầu\n- Độ trễ tối ưu nhất cho người dùng ở mọi quốc gia\n- Chi phí cao nhất vì bao gồm các vùng đắt đỏ (Nam Mỹ, Úc)"]
    
    PC --> PC200["PriceClass_200 (Cân bằng tốt)\n- Bao gồm: Bắc Mỹ, Châu Âu, Châu Á, Trung Đông, Nam Phi\n- LOẠI TRỪ các điểm Edge có chi phí cao nhất: Nam Mỹ & Úc\n- Yêu cầu từ Nam Mỹ/Úc vẫn được phục vụ nhưng định tuyến qua Edge khác"]
    
    PC --> PC100["PriceClass_100 (Chi phí thấp nhất)\n- CHỈ bao gồm các Edge Locations tại Bắc Mỹ & Châu Âu\n- Phù hợp khi tệp khách hàng mục tiêu 95% nằm ở Mỹ & EU\n- Tiết kiệm chi phí tối đa cho doanh nghiệp"]
```

* **Bản chất**: Chi phí truyền tải dữ liệu (Data Out) của CloudFront thay đổi đáng kể tùy theo khu vực địa lý (ví dụ: cước tại Nam Mỹ hay Úc đắt gấp đôi so với Bắc Mỹ và Châu Âu). **CloudFront Price Classes** cho phép doanh nghiệp chủ động lựa chọn phạm vi các điểm Edge tham gia phục vụ nội dung để cắt giảm hóa đơn CDN (*CM-PT1 Q39*).
* **⚠️ BẪY THI KINH ĐIỂN: Price Classes vs Georestrictions (CM-PT1 Q39)**:
  - **CloudFront Price Classes**: Dùng để **TỐI ƯU CHI PHÍ**. Nó **KHÔNG CHẶN** người dùng ở các khu vực bị loại trừ. Người dùng tại Úc hay Brazil vẫn xem được trang web, chỉ là gói tin của họ được định tuyến tới một Edge Location ở khu vực rẻ hơn (độ trễ tăng nhẹ).
  - **CloudFront Geo-restrictions**: Dùng để **TUÂN THỦ BẢN QUYỀN/PHÁP LÝ**. Nó **CHẶN HOÀN TOÀN** người dùng ở các quốc gia không được phép (trả về mã lỗi `HTTP 403 Forbidden`).

---

### 🏛️ I. Các Kịch Bản Kiến Trúc Chuẩn (Best Practice Scenarios)

#### 1. Tải Lên Tệp Lớn Siêu Tốc Xuyên Lục Địa: S3 Transfer Acceleration + Multipart Uploads
- **Tình huống thi**: Đội ngũ quay phim và phòng thí nghiệm tại Châu Âu và Châu Á cần tải các tệp video và dữ liệu khoa học dung lượng lớn (hàng Gigabytes tới Terabytes) lên một S3 bucket trung tâm tại Mỹ. Tốc độ tải lên qua Internet thông thường bị trễ và hay rớt kết nối.
- **Giải pháp tối ưu chuẩn AWS**:
  - Bật tính năng **Amazon S3 Transfer Acceleration (S3TA)** trên bucket: Tận dụng hơn 400+ Edge Locations toàn cầu của Amazon CloudFront. Dữ liệu từ client được định tuyến vào Edge gần nhất qua Internet ngắn, sau đó đi thẳng tới S3 bucket qua mạng trục cáp quang riêng tốc độ cao của AWS.
  - Kết hợp sử dụng **Multipart Upload**: Chia nhỏ tệp tin thành nhiều phần (parts) và tải lên song song đồng thời. Bắt buộc đối với tệp tin $> 5 \text{ GB}$ và khuyến nghị sử dụng cho bất kỳ tệp tin nào $> 100 \text{ MB}$.
  - **Quy tắc tính cước đặc biệt của S3TA**: Nếu tính năng S3TA không giúp tăng tốc độ truyền tải nhanh hơn so với Internet công cộng thông thường cho lượt truyền đó, **AWS sẽ hoàn toàn MIỄN PHÍ (\$0.00)** cước phí Transfer Acceleration!

#### 2. Vượt Qua Giới Hạn Tốc Độ API (Throttling 503 SlowDown) Bằng Tiền Tố (Custom Prefixes)
- **Tình huống thi**: Ứng dụng phân tích dữ liệu lớn đọc/ghi hàng chục ngàn yêu cầu mỗi giây vào cùng một S3 bucket và liên tục bị lỗi `HTTP 503 SlowDown`.
- **Nguyên lý phân vùng của S3**:
  - AWS tự động mở rộng quy mô lưu trữ S3 dựa trên **Prefix** (tiền tố - đường dẫn thư mục ảo giữa tên bucket và tên tệp: `s3://bucket/prefix/object`).
  - Mỗi Prefix hỗ trợ tối đa:
    - **3,500 yêu cầu PUT / COPY / POST / DELETE mỗi giây**.
    - **5,500 yêu cầu GET / HEAD mỗi giây**.
  - **Giải pháp chuẩn**: Phân chia dữ liệu vào **nhiều Prefixes khác nhau** (ví dụ: chia theo `/folder1/`, `/folder2/`, hoặc băm hash MD5). Nếu chia dữ liệu ra 10 prefixes, throughput tổng thể của bucket sẽ tăng lên \$10 \times 5,500 = 55,000 \text{ GET requests/s}$!

#### 3. Chống Ghi Đè & Chống Xóa Vĩnh Viễn Bằng S3 Object Lock Legal Hold
- **Tình huống thi**: Doanh nghiệp cần chuyển dữ liệu từ On-Premises lên S3 và phải đảm bảo dữ liệu không thể bị sửa đổi hoặc ghi đè vô thời hạn (indefinitely) để phục vụ điều tra pháp lý hoặc kiểm toán.
- **Giải pháp chuẩn**:
  - Bắt buộc **kích hoạt tính năng Versioning** trên S3 bucket trước (điều kiện tiên quyết để bật Object Lock).
  - Cấu hình **S3 Object Lock** với chế độ **Legal Hold**.
  - **Đặc tính**: Legal Hold không có ngày hết hạn cố định (no expiration date), duy trì tính bất biến vô thời hạn cho đến khi người có quyền hạn `s3:PutObjectLegalHold` chủ động gỡ bỏ.
  - *So sánh*: Chế độ Retention Period (kể cả Compliance mode) luôn có mốc thời gian hết hạn cụ thể, không đáp ứng trọn vẹn yêu cầu "vô thời hạn" (indefinitely).

#### 4. Khóa Chặt S3 Bucket Chỉ Cho Phép Phân Phối Qua Amazon CloudFront (OAC)
- **Tình huống thi**: Trang web tĩnh hoặc nội dung đa phương tiện lưu trữ trong S3 được phân phối toàn cầu qua CloudFront. Yêu cầu ngăn chặn người dùng bypass CloudFront để truy cập trực tiếp vào link S3 URL.
- **Giải pháp chuẩn**:
  - Giữ nguyên S3 bucket ở trạng thái **Private** (Block all public access).
  - Cấu hình **Origin Access Control (OAC)** (chuẩn khuyến nghị mới nhất, thay thế cho OAI cũ) trên CloudFront Distribution.
  - Cập nhật S3 Bucket Policy: Chỉ cấp quyền `s3:GetObject` cho Principal `cloudfront.amazonaws.com` với điều kiện `aws:SourceArn` trỏ chính xác về ARN của CloudFront Distribution.

#### 5. Tự Động Chuyển Đổi Dự Phòng Origin Bằng CloudFront Origin Groups — (TD-Set1 Q60)
- **Tình huống thi**: Website mạng xã hội phân phối nội dung tĩnh tới hàng triệu người dùng qua Amazon CloudFront. Thời gian gần đây, máy chủ gốc (Primary Origin) thỉnh thoảng gặp sự cố trả về mã lỗi `HTTP 500` hoặc `504 Gateway Timeout`. Cần giải pháp tự động chuyển hướng lưu lượng sang máy chủ gốc dự phòng (Secondary Origin) ngay lập tức mà không làm gián đoạn trải nghiệm người dùng.
- **Giải pháp chuẩn**:
  - Tạo một **Origin Group** trong CloudFront Distribution gồm: Primary Origin (chính) và Secondary Origin (dự phòng).
  - Cấu hình tiêu chí chuyển đổi dự phòng (**Criteria for failover**): Chọn các mã lỗi HTTP 500, 502, 503, 504.
  - Khi Primary Origin phản hồi mã lỗi trên, CloudFront tự động định tuyến lại truy vấn sang Secondary Origin trong tích tắc mà người dùng không nhìn thấy lỗi.

#### 6. Xử Lý Quy Mô Hàng Tỷ Đối Tượng Bằng S3 Batch Operations — (TD-Set4 Q48)
- **Tình huống thi**: Doanh nghiệp cần cập nhật cấu hình bảo mật hoặc gắn thẻ (Tagging) cho hơn 500 triệu đối tượng hiện có trong S3 bucket. Việc viết script duyệt qua từng object bằng API `ListObjects` và gọi lệnh update tuần tự mất nhiều tuần lễ và hay bị gián đoạn mạng.
- **Giải pháp chuẩn**:
  - Sử dụng báo cáo **S3 Inventory** để xuất ra danh sách tệp CSV chứa toàn bộ objects trong bucket.
  - Tạo một tác vụ **S3 Batch Operations** nạp file manifest CSV này làm đầu vào.
  - S3 Batch Operations tự động điều phối hàng ngàn luồng xử lý song song trên hạ tầng AWS để thực hiện hành động gắn thẻ hoặc thay đổi Object Lock cho 500 triệu đối tượng chỉ trong vài giờ với báo cáo kiểm toán chi tiết.

#### 7. Bảo Vệ Thùng Chứa Khỏi Hành Vi Phá Hoại Bằng S3 Versioning & MFA Delete — (TD-Set1 Q56)
- **Tình huống thi**: Nhóm kỹ sư DevOps quản trị cơ sở hạ tầng đám mây. Ban an ninh thông tin yêu cầu thiết lập cơ chế bảo vệ tối cao: ngay cả khi tài khoản quản trị viên bị lộ Access Keys thì kẻ tấn công cũng **hoàn toàn không thể xóa vĩnh viễn các phiên bản tệp tin** hoặc tắt tính năng phiên bản trên S3.
- **Giải pháp chuẩn**:
  - Bật tính năng **S3 Versioning** trên bucket.
  - Kích hoạt tính năng **MFA Delete** thông qua AWS CLI/API sử dụng thông tin định danh của tài khoản **AWS Root Account**.
  - Khi MFA Delete được bật, bất kỳ thao tác xóa vĩnh viễn một object version hoặc thao tác đổi trạng thái Versioning đều bắt buộc phải cung cấp mã OTP từ thiết bị phần cứng MFA của tài khoản Root.

---

### 🪤 II. Các Bẫy Thi Tinh Vi & Phân Tích Phương Án Sai (Exam Traps & Distractors)

#### 🪤 Bẫy 1: S3 Glacier Instant Retrieval — Lưu Trữ Ít Truy Cập Với Độ Trễ Millisecond — (CM-PT1 Q46)
- **Tình huống đề thi**: *"Doanh nghiệp cần lưu trữ dữ liệu y tế sau 30 ngày để tối ưu chi phí. Dữ liệu hiếm khi được đọc (vài tháng một lần), nhưng khi có ca cấp cứu thì bác sĩ bắt buộc phải truy xuất được tệp tin NGAY LẬP TỨC TRONG VÀI MILI-GIÂY (millisecond retrieval). Chọn tầng lưu trữ nào?"*
- **Các phương án bẫy**:
  - ❌ *Chọn S3 Glacier Flexible Retrieval*: Thời gian lấy dữ liệu mất từ 1 đến 5 phút (Expedited) hoặc 3 đến 5 giờ (Standard) -> Bác sĩ không thể chờ đợi.
  - ❌ *Chọn S3 Standard-IA*: Chi phí lưu trữ đắt hơn Glacier Instant Retrieval gần 3 lần (\$0.0125/GB so với \$0.004/GB).
- **Giải pháp ĐÚNG**: **S3 Glacier Instant Retrieval**.
  - Cung cấp tốc độ truy xuất mili-giây giống như S3 Standard.
  - Tiết kiệm tới 68% chi phí lưu trữ so với S3 Standard-IA.
  - Lưu ý quy định: Minimum storage duration là **90 ngày**.

#### 🪤 Bẫy 2: Sao Chép Đa Vùng S3 CRR Bắt Buộc Dùng AWS KMS Multi-Region Key — (U-PT2 Q46)
- **Tình huống đề thi**: *"S3 Bucket ở Region A được mã hóa bằng SSE-KMS. Cấu hình S3 Cross-Region Replication sang Region B bị lỗi giải mã."*
- **Nguyên nhân**: Khóa KMS tiêu chuẩn là tài nguyên Single-Region. Không thể giải mã ở Region B bằng khóa của Region A.
- **Giải pháp ĐÚNG**: Khởi tạo **AWS KMS Multi-Region Key** (`mrk-xxxx`) để chia sẻ chung key material xuyên các AWS Regions.

#### 🪤 Bẫy 3: Quy Tắc Chuyển Tầng Lifecycle Chỉ Đi Một Chiều Xuống (One-Way Downward) — (U-PT1 Q41)
- **Bẫy bất biến**: Lifecycle Transition Rules chỉ hỗ trợ chuyển object từ tầng nóng xuống tầng lạnh hơn theo một chiều duy nhất:
  $$\text{Standard} \rightarrow \text{Standard-IA} \rightarrow \text{One Zone-IA} \rightarrow \text{Glacier Instant} \rightarrow \text{Glacier Flexible} \rightarrow \text{Deep Archive}$$
- **TUYỆT ĐỐI KHÔNG THỂ**:
  - **Không thể chuyển ngược từ `S3 One Zone-IA` lên `S3 Standard-IA`** (`U-PT1 Q41`): Đề thi thường bẫy tình huống dữ liệu đang ở One Zone-IA muốn nâng cấp lên Standard-IA để tăng độ bền (Resilience) bằng Lifecycle rule $\rightarrow$ **AWS không hỗ trợ chuyển đổi ngược lên giữa các tầng IA**.
  - Không thể cấu hình Lifecycle rule chuyển ngược từ `Intelligent-Tiering` hoặc `Standard-IA` lên `Standard`.
  - Không thể chuyển ngược từ `Glacier` lên các tầng trên bằng Lifecycle rule (chỉ có thể khôi phục bản sao tạm thời - temporary restore copy hoặc dùng lệnh Copy ghi đè sang object mới).

#### 🪤 Bẫy 4: Mô Hình Vòng Đời Dữ Liệu Cho Raw Data Lake Zone — (U-PT2 Q58)
- **Mẫu kiến trúc chuẩn 3 giai đoạn**:
  1. **Giai đoạn 1 (0 – 30 ngày)**: **S3 Standard** (dữ liệu được các Glue ETL Jobs đọc/ghi hàng ngày với hiệu năng cao nhất).
  2. **Giai đoạn 2 (30 ngày – 5 năm)**: **S3 Standard-IA** (dữ liệu thô ít khi truy vấn, tiết kiệm chi phí, đáp ứng truy xuất nhanh khi kiểm toán đột xuất).
  3. **Giai đoạn 3 (Sau 5 năm)**: **S3 Glacier Flexible / Deep Archive** (lưu trữ tuân thủ pháp lý với chi phí rẻ nhất \$0.00099/GB).

#### 🪤 Bẫy 5: S3 Object Lock Compliance Mode với Retention Period Cố Định — (CM-PT2 Q22, CM-PT1 Q01)
- **Tình huống đề thi**: *"Doanh nghiệp tài chính cần lưu trữ hồ sơ giao dịch trong đúng thời hạn 1 năm. Quy định pháp lý yêu cầu hồ sơ TUYỆT ĐỐI KHÔNG ĐƯỢC XÓA HOẶC GHI ĐÈ trong 1 năm này, kể cả bởi quản trị viên cấp cao nhất hay tài khoản Root, nhưng hồ sơ vẫn phải đọc được bình thường."*
- **Phân biệt rạch ròi 3 chế độ Object Lock**:
  - **Legal Hold**: Giữ vô thời hạn (indefinitely) cho các vụ kiện, không có ngày hết hạn; chỉ gỡ khi chủ động bỏ cờ.
  - **Governance Mode**: Vẫn có thể bị xóa bởi user có quyền IAM đặc biệt (`s3:BypassGovernanceRetention`).
  - **Compliance Mode**: **Không ai có thể xóa trước hạn (kể cả Root account)**. Không thể rút ngắn thời hạn retention period.
- **Giải pháp ĐÚNG**: Bật S3 Versioning $\rightarrow$ Cấu hình **S3 Object Lock ở Compliance Mode** với retention period 365 ngày.

#### 🪤 Bẫy 6: Chi Phí S3 Tăng Ẩn Do Tải Lên Đứt Quãng (Incomplete Multipart Uploads) — (CM-PT5 Q27)
- **Tình huống đề thi**: *"Doanh nghiệp duy trì 300 TB trong S3 Standard. Đội FinOps phát hiện hóa đơn lưu trữ S3 liên tục tăng hàng tháng mặc dù số lượng object và dung lượng thực tế không hề thay đổi. Đâu là nguyên nhân và giải pháp ít công vận hành nhất?"*
- **Nguyên nhân cốt lõi**:
  - Khi tải file lớn qua **Multipart Upload**, file được chia nhỏ thành nhiều parts. Nếu quá trình tải bị lỗi mạng hoặc đứt quãng giữa chừng mà client không gửi lệnh abort, **các parts dở dang vẫn nằm trong S3 và tiếp tục bị tính tiền lưu trữ ngầm hàng tháng**!
- **Giải pháp ĐÚNG**:
  - Cấu hình một **S3 Lifecycle Rule** với hành động **Abort incomplete multipart uploads**.
  - Thiết lập tự động dọn dẹp và xóa sạch các parts dở dang sau 7 ngày kể từ khi bắt đầu upload.

#### 🪤 Bẫy 7: Xử Lý Đợt Tăng Tải Tải File Đột Biến Bằng S3 Presigned URLs — (CM-PT6 Q33)
- **Tình huống đề thi**: *"Ứng dụng tổ chức sự kiện trực tiếp với hàng triệu người dùng đồng loạt upload ảnh/video tự sướng lên hệ thống. Cụm máy chủ EC2 backend bị nghẽn mạng và sập do không chịu nổi băng thông tải file trung gian. Cần giải pháp co giãn tốt với ít công vận hành nhất."*
- **Các phương án bẫy**:
  - ❌ *Tăng quy mô EC2 Auto Scaling lên hàng trăm máy*: Tốn kém chi phí, máy chủ vẫn phải nhận dữ liệu trung gian rồi mới đẩy lên S3.
  - ❌ *Cấp IAM Access Keys cho ứng dụng di động của người dùng*: Rủi ro bảo mật nghiêm trọng (rò rỉ IAM keys).
- **Giải pháp ĐÚNG**: Sử dụng **Amazon S3 Presigned URLs**.
  - Máy chủ backend chỉ xác thực người dùng và sinh nhanh một đường dẫn **Presigned URL** (hạn dùng vài phút) trả về cho ứng dụng client.
  - Client trực tiếp đẩy HTTP PUT file thẳng vào S3 bucket. Tận dụng băng thông không giới hạn và khả năng co giãn tự động của Amazon S3, giảm tải 100% cho cụm máy chủ backend.

#### 🪤 Bẫy 8: Tối Ưu Tải File Lớn Hàng Chục Gigabytes Bằng Multipart Upload và Parallel Byte-Ranges — (CM-PT6 Q05)
- **Tình huống đề thi**: *"Cần truyền tải các tệp tin hình ảnh vệ tinh có kích thước hàng chục Gigabytes từ On-Premises lên S3 với thông lượng tối đa và khả năng chịu lỗi mạng tốt nhất."*
- **Giải pháp ĐÚNG**:
  - Bắt buộc sử dụng **S3 Multipart Upload** (bắt buộc cho file > 5 GB, khuyến nghị cho file > 100 MB).
  - Kết hợp đọc/ghi song song theo dải byte (**Parallel Byte-Range Fetches**). Nếu một part bị lỗi mạng, chỉ cần tải lại duy nhất part đó mà không phải tải lại toàn bộ file từ đầu.

#### 🪤 Bẫy 9: Khắc Phục Lỗi `HTTP 503 Slow Down` Bằng Phân Bổ Tiền Tố (Custom Prefixes) — (U-PT1 Q15)
- **Tình huống đề thi**: *"Ứng dụng phân tích dữ liệu lớn đẩy liên tục hơn 15,000 yêu cầu PUT/GET mỗi giây vào một S3 Bucket duy nhất. Hệ thống bắt đầu nhận về hàng loạt mã lỗi `HTTP 503 Slow Down`. Làm thế nào để tăng quy mô hiệu năng đọc/ghi của S3 mà không bị bóp nghẽn?"*
- **Giới hạn cứng của S3 trên mỗi tiền tố (Prefix)**:
  - **3,500 yêu cầu PUT/COPY/POST/DELETE mỗi giây trên mỗi Prefix**.
  - **5,500 yêu cầu GET/HEAD mỗi giây trên mỗi Prefix**.
- **Các phương án bẫy**:
  - ❌ *Gửi yêu cầu tăng Service Quota cho S3*: Giới hạn RPS trên mỗi prefix là đặc tính kiến trúc phân vùng vật lý của S3, không phải soft quota tài khoản có thể xin tăng!
  - ❌ *Tạo thêm nhiều S3 Buckets độc lập*: Không cần thiết và gây xáo trộn tổ chức dữ liệu.
- **Giải pháp ĐÚNG**: **Phân bổ khóa đối tượng trên nhiều tiền tố (Custom Prefixes)**.
  - S3 tự động mở rộng phân vùng vật lý độc lập theo từng Prefix.
  - Ví dụ: Thay vì lưu toàn bộ tệp vào `bucket/data/file1`, `bucket/data/file2` (chung prefix `bucket/data/`), hãy phân tán sang các prefix ngẫu nhiên: `bucket/data/a1/file1`, `bucket/data/b2/file2`, `bucket/data/c3/file3` (mỗi prefix chịu được 3,500 PUT / 5,500 GET).
  - Với 10 prefixes độc lập, thông lượng hệ thống đạt tới **35,000 PUT/s và 55,000 GET/s**!

#### 🪤 Bẫy 10: Tăng Tốc Ứng Dụng Chơi Game UDP Bằng CloudFront — (TD-Set2 Q02)
- **Tình huống đề thi**: *"Công ty trò chơi điện tử phát triển game trực tuyến đa nền tảng (PS5, Xbox, Switch). Trò chơi giao tiếp qua các gói tin UDP thời gian thực và yêu cầu bảo toàn địa chỉ Client IP của người chơi để tính toán vị trí và ghép trận (Matchmaking). Đâu là giải pháp tối ưu mạng toàn cầu?"*
- **Các phương án bẫy**:
  - ❌ *Dùng Amazon CloudFront*: CloudFront là mạng CDN hoạt động ở Layer 7 (HTTP/HTTPS/WebSocket). Hoàn toàn **KHÔNG HỖ TRỢ giao thức UDP** và không phục vụ được ứng dụng game UDP!
  - ❌ *Dùng Route 53 Geolocation Routing*: Bản ghi DNS bị cache bởi ISP, không thể chuyển đổi tức thì khi có sự cố và không tối ưu hóa đường truyền mạng trục.
- **Giải pháp ĐÚNG**: Sử dụng **AWS Global Accelerator**.
  - Hoạt động ở Layer 4, hỗ trợ đầy đủ cả **TCP và UDP**.
  - Cung cấp 2 Anycast IP tĩnh toàn cầu và định tuyến qua mạng trục cáp quang riêng của AWS.
  - Hỗ trợ tính năng **Client IP Preservation** giúp backend nhận biết chính xác IP thật của người chơi.

#### 🪤 Bẫy 11: Bảo Vệ Dữ Liệu Bất Biến Vô Thời Hạn Cho Điều Tra: Legal Hold vs Retention Period — (TD-Set1 Q49)
- **Tình huống đề thi**: *"Cơ quan thuế lưu trữ hồ sơ tài liệu nhạy cảm trên S3. Do đang trong quá trình thanh tra tư pháp, tài liệu phải được bảo vệ chống ghi đè hoặc xóa BẤT BIẾN VÔ THỜI HẠN (indefinitely) cho đến khi có phán quyết của tòa án."*
- **Các phương án bẫy**:
  - ❌ *Dùng S3 Object Lock ở Compliance Mode với thời hạn 10 năm*: Mặc dù Compliance Mode ngăn chặn mọi người kể cả root xóa file, nhưng nó vẫn gắn với một khoảng thời gian hữu hạn cụ thể. Hết 10 năm file sẽ bị xóa được, không thỏa mãn tiêu chí "vô thời hạn" (indefinitely).
  - ❌ *Chỉ bật S3 Versioning*: User có quyền `s3:DeleteObjectVersion` vẫn có thể xóa vĩnh viễn các version cũ.
- **Giải pháp ĐÚNG**: Kích hoạt **S3 Object Lock** và thiết lập chế độ **Legal Hold**. Legal Hold không có ngày hết hạn; chỉ bị hủy bỏ khi người có quyền hạn chủ động gỡ cờ.

#### 🪤 Bẫy 12: Giới Hạn Cứng 30 Ngày Tối Thiểu Khi Chuyển Sang S3 Standard-IA Bằng Lifecycle vs Quy Tắc 0-Day Glacier — (U-PT4 Q24, TD-Set5 Q01, TD-Set8 Q10, CM-PT6 Q22)
- **Tình huống đề thi 1**: *"Bộ phận xuất bản nội dung số lưu trữ hàng triệu tệp tin âm thanh/hình ảnh trên Amazon S3 Standard. Đội ngũ muốn thiết lập một S3 Lifecycle Rule để chuyển tệp sang S3 Standard-IA ngay sau khi tạo 10 ngày nhằm cắt giảm chi phí, sau đó xóa tệp sau 5 năm. Quy tắc này có hợp lệ không?" (`U-PT4 Q24`)*
- **Tình huống đề thi 2**: *"Hệ thống tạo file backup hàng ngày trên S3 Standard. Đề bài yêu cầu: Chuyển sang S3 Glacier Flexible Retrieval ngay sau 0 ngày (hoặc 7 ngày, 10 ngày), sau đó chuyển sang S3 Glacier Deep Archive sau 180 ngày và xóa sau 365 ngày để tối ưu chi phí tối đa. Cấu hình này có hợp lệ không?" (`TD-Set5 Q01`, `TD-Set8 Q10`, `CM-PT6 Q22`, `U-PT2 Q48`, `U-PT2 Q58`)*
- **Quy tắc phân biệt sống còn trong đề thi**:
  - **Quy tắc 30 ngày tối thiểu cho Standard-IA / One Zone-IA**: AWS quy định bắt buộc đối tượng phải lưu trữ tối thiểu **30 ngày** trong `S3 Standard` trước khi đủ điều kiện chuyển tiếp sang `S3 Standard-IA` hoặc `S3 One Zone-IA`. Cấu hình $< 30$ ngày sẽ bị AWS Console/API chặn hoặc vẫn tính phí đủ 30 ngày.
  - **NGOẠI LỆ ĐẶC BIỆT: Quy tắc 0-Day của Glacier**: Chuyển đổi trực tiếp từ `S3 Standard` sang **`S3 Glacier Flexible Retrieval`** hoặc **`S3 Glacier Deep Archive`** **HOÀN TOÀN KHÔNG BỊ GIỚI HẠN 30 NGÀY NÀY**! Bạn có thể đặt số ngày chuyển đổi là **0 ngày** (ngay khi tạo), **7 ngày**, hoặc **10 ngày**.
  - **Khác biệt cốt lõi**: Giới hạn 30 ngày chỉ áp dụng cho việc chuyển sang *Infrequent Access tiers* (Standard-IA, One Zone-IA). Các tầng *Archive tiers* (Glacier Flexible, Deep Archive) cho phép chuyển từ ngày đầu tiên (Day 0). Tuy nhiên lưu ý: Một khi đã vào Glacier Flexible, đối tượng phải lưu tối thiểu 90 ngày; vào Deep Archive phải lưu tối thiểu 180 ngày (nếu xóa trước thời hạn sẽ chịu phí prorated early deletion).

#### 🪤 Bẫy 13: Cắt Giảm Tới 99% Chi Phí Gọi API KMS Khi Mã Hóa S3 Bằng S3 Bucket Keys — (U-PT4 Q65)
- **Tình huống đề thi**: *"Nền tảng xuất bản kỹ thuật số lưu trữ hàng chục triệu tệp tin truyền thông trong S3 Bucket được mã hóa bằng SSE-KMS. Mặc dù chi phí lưu trữ S3 rất thấp, doanh nghiệp choáng váng khi thấy hóa đơn AWS phát sinh hàng ngàn USD chi phí gọi API KMS (`kms:GenerateDataKey` và `kms:Decrypt`) cho mỗi lần upload/download tệp. Làm thế nào để giảm thiểu tối đa chi phí mã hóa này mà không làm giảm mức độ bảo mật KMS?"*
- **Các phương án bẫy**:
  - ❌ *Chuyển sang mã hóa SSE-S3*: Tiết kiệm chi phí KMS nhưng mất quyền kiểm soát khóa, không đáp ứng được yêu cầu kiểm toán tuân thủ của doanh nghiệp đối với Customer Managed Key (CMK).
- **Giải pháp ĐÚNG**: Kích hoạt tính năng **S3 Bucket Keys cho SSE-KMS** trên bucket.
  - Bình thường, mỗi một object trong S3 tạo ra một lệnh gọi API trực tiếp tới AWS KMS để sinh Data Key riêng lẻ.
  - Khi bật **S3 Bucket Keys**, AWS KMS chỉ sinh một khóa cấp bucket (bucket-level key) ngắn hạn. S3 sẽ sử dụng khóa này để mã hóa cục bộ cho hàng ngàn object mới trong cùng bucket.
  - **Kết quả**: Cắt giảm số lượng request gọi sang KMS và giảm tới **99% chi phí KMS** trên hóa đơn hàng tháng!

#### 🪤 Bẫy 14: Chứng Chỉ SSL/TLS Công Khai Cho CloudFront Bắt Buộc Tạo Tại Region `us-east-1` — (U-PT4 Q10)
- **Tình huống đề thi**: *"Một công ty truyền thông tại London (eu-west-2) vận hành ứng dụng tải ảnh qua CloudFront với tên miền riêng (ví dụ `cdn.mycompany.com`). Kỹ sư yêu cầu chứng chỉ SSL/TLS công khai miễn phí từ AWS Certificate Manager (ACM) tại Region eu-west-2 nhưng không thể gắn chứng chỉ này vào CloudFront distribution. Nguyên nhân là gì?"*
- **Quy tắc cốt lõi của AWS Certificate Manager và CloudFront**:
  - Amazon CloudFront là dịch vụ biên toàn cầu (Global Edge Network).
  - Mọi chứng chỉ SSL/TLS tùy chỉnh dùng cho CloudFront **BẮT BUỘC PHẢI ĐƯỢC YÊU CẦU HOẶC IMPORT TẠI REGION `us-east-1` (US East - N. Virginia)**!
  - Chứng chỉ cấp tại bất kỳ Region nào khác (kể cả eu-west-2, ap-southeast-1) đều hoàn toàn vô hình đối với CloudFront Console.
  - Đồng thời, để bảo mật tầng origin S3, phải kích hoạt **Origin Access Control (OAC)** để chỉ CloudFront mới được phép đọc/ghi dữ liệu vào S3 bucket.

#### 🪤 Bẫy 15: Khóa Bất Biến Kho Lưu Trữ Dài Hạn Y Tế Bằng S3 Glacier Vault Lock Policy — (U-PT4 Q03)
- **Tình huống đề thi**: *"Startup y tế tại thung lũng Silicon lưu trữ hồ sơ bệnh án nhạy cảm của bệnh nhân trên AWS Cloud để tuân thủ quy định HIPAA và luật lưu trữ 10 năm. Yêu cầu hồ sơ sau khi lưu trữ KHÔNG ĐƯỢC PHÉP CHỈNH SỬA HOẶC XÓA DƯỚI BẤT KỲ HÌNH THỨC NÀO trong 10 năm, kể cả khi kẻ tấn công chiếm được quyền tài khoản AWS cao nhất."*
- **Các phương án bẫy**:
  - ❌ *Dùng Amazon S3 Access Control List (ACL)*: ACL chỉ là cơ chế phân quyền truy cập thô sơ (Read/Write), hoàn toàn không thể khóa dữ liệu chống xóa hoặc thực thi chính sách WORM.
  - ❌ *Dùng S3 Bucket Policy*: Quản trị viên cấp cao hoặc Root User vẫn có thể xóa hoặc sửa Bucket Policy để xóa file.
- **Giải pháp ĐÚNG**: Sử dụng **Amazon S3 Glacier Vault** và áp dụng chính sách **Vault Lock Policy**.
  - Sau khi kiểm thử trong 24 giờ, quản trị viên thực hiện thao tác **Lock** (khóa vĩnh viễn chính sách).
  - Khi đã khóa, Vault Lock Policy trở thành **bất biến (Immutable)**: Không một ai (kể cả chính tài khoản Root của AWS) có thể sửa đổi hoặc xóa bỏ chính sách này cho đến khi hết thời hạn quy định!

#### 🪤 Bẫy 16: Kết Hợp AWS WAF Geo Match Với IP Set Statement Để Mở Đường Ngoại Lệ — (U-PT4 Q15)
- **Tình huống đề thi**: *"Công ty game trực tuyến muốn chặn toàn bộ quyền truy cập vào ứng dụng từ một số quốc gia cụ thể để phòng chống gian lận. Tuy nhiên, công ty có một nhóm các đối tác kiểm thử (beta testers) đang sinh sống tại các quốc gia bị chặn này và bắt buộc phải được cấp quyền truy cập qua các địa chỉ IP cố định của họ."*
- **Giải pháp ĐÚNG**: Sử dụng **AWS WAF** kết hợp 2 câu lệnh quy tắc (Rule Statements):
  - Quy tắc 1: Sử dụng **AWS WAF IP Set Statement** liệt kê các địa chỉ IP của beta testers với Action là **ALLOW** và độ ưu tiên (Priority) cao hơn.
  - Quy tắc 2: Sử dụng **AWS WAF Geo Match Statement** liệt kê danh sách các quốc gia cần chặn với Action là **BLOCK**.
  - WAF sẽ đánh giá từ trên xuống dưới: IP của đối tác sẽ khớp với IP Set và được Allow ngay lập tức; toàn bộ traffic còn lại từ các quốc gia trong danh sách sẽ bị chặn bởi Geo match rule!

#### 🪤 Bẫy 17: Tối Ưu Chi Phí Lưu Trữ Dự Án Lưu Kho Không Dự Đoán Trước — (U-PT4 Q62)
- **Tình huống đề thi**: *"Công ty thiết kế đồ họa chuyển nền tảng lưu kho dự án cũ lên AWS. Các nhà thiết kế thỉnh thoảng mở lại các dự án cũ từ nhiều năm trước nhưng mô hình truy cập hoàn toàn không theo quy luật và không dự đoán trước được. Hiện hệ thống đang mount Amazon EFS gây chi phí lưu trữ hàng tháng rất cao. Đề xuất phương án tối ưu chi phí nhất."*
- **Các phương án bẫy**:
  - ❌ *Thay thế EFS bằng Amazon FSx for Lustre*: Lustre dành cho tính toán HPC tốc độ cao, chi phí lưu trữ thậm chí còn đắt hơn EFS và lãng phí cho việc lưu trữ kho tĩnh.
- **Giải pháp ĐÚNG**: Tạo một **Amazon S3 Bucket kích hoạt S3 Intelligent-Tiering** và cập nhật ứng dụng lưu/đọc tệp qua **Amazon S3 API**.
  - S3 Intelligent-Tiering tự động di chuyển tệp giữa các tầng (Frequent, Infrequent, Archive Instant) dựa trên tần suất đọc mà không có phụ phí truy xuất (retrieval fees) và không gây độ trễ truy cập.
  - Chi phí lưu trữ S3 rẻ hơn từ 85% đến 95% so với việc duy trì ổ đĩa chia sẻ tệp EFS/Lustre chạy 24/7.

#### 🪤 Bẫy 18: Tối Ưu Chi Phí Phân Phối CDN Bằng CloudFront Price Classes vs Chặn Địa Lý Geo-Restrictions — (CM-PT1 Q39)
- **Tình huống đề thi**: *"Doanh nghiệp SaaS toàn cầu cung cấp nội dung truyền thông cho người dùng trên toàn thế giới qua Amazon CloudFront. Giám đốc tài chính (CFO) yêu cầu cắt giảm chi phí phân phối nội dung của CloudFront ở mức tối đa mà không được chặn hoặc từ chối truy cập đối với bất kỳ khách hàng nào ở các khu vực ngoài phạm vi ưu tiên. Đâu là giải pháp chuẩn xác?"*
- **Các phương án bẫy**:
  - ❌ *Cấu hình CloudFront Geo-restrictions (Geoblocking)*: Sai hoàn toàn vì Geo-restrictions sẽ CHẶN NGĂN người dùng tại các quốc gia bị cấm xem nội dung (trả về lỗi HTTP 403 Forbidden). Đề bài yêu cầu không được chặn người dùng!
  - ❌ *Tạo nhiều S3 bucket tại từng Region cục bộ*: Gây tốn kém chi phí nhân đôi dữ liệu và vận hành phức tạp.
- **Giải pháp ĐÚNG**: Điều chỉnh **CloudFront Price Classes** (chuyển từ `PriceClass_All` sang `PriceClass_200` hoặc `PriceClass_100`).
  - `PriceClass_100` loại bỏ các Edge Locations đắt đỏ nhất (Nam Mỹ, Úc, Châu Á).
  - Yêu cầu từ người dùng ở các vùng này vẫn được phục vụ bình thường (không bị chặn) thông qua các Edge Locations ở khu vực rẻ hơn gần đó, giúp cắt giảm đáng kể chi phí Data Out của CloudFront.

#### 🪤 Bẫy 19: Lựa Chọn Lớp Lưu Trữ Cho Tệp Tin Tạm Thời Dưới 30 Ngày (S3 Standard vs Standard-IA) — (CM-PT1 Q55)
- **Tình huống đề thi**: *"Hệ thống xử lý ảnh tạo ra hàng triệu tệp tin tạm thời (temporary staging files) trong quá trình render. Thời gian tồn tại của các tệp tin này biến động thất thường từ vài ngày đến 25 ngày và chắc chắn sẽ bị xóa trước ngày thứ 30. Lớp lưu trữ nào mang lại CHI PHÍ THẤP NHẤT?"*
- **Các phương án bẫy**:
  - ❌ *Sử dụng S3 Standard-IA hoặc S3 One Zone-IA*: Mặc dù đơn giá lưu trữ/GB/tháng của Standard-IA rẻ hơn S3 Standard (~\$0.0125 vs \$0.023), nhưng các lớp lưu trữ Infrequent Access áp dụng **Quy tắc thời hạn lưu trữ tối thiểu 30 ngày (30-day minimum storage commitment)**! Nếu bạn xóa tệp ở ngày thứ 10, AWS vẫn tính phí lưu trữ đủ 30 ngày cộng thêm phí truy xuất dữ liệu (Data Retrieval fee).
- **Giải pháp ĐÚNG**: Giữ nguyên các tệp tin tạm thời trên **Amazon S3 Standard** và thiết lập Lifecycle Rule xóa tệp sau khi hoàn tất.
  - S3 Standard tính phí chính xác theo từng ngày và từng giờ lưu trữ thực tế mà KHÔNG có hạn mức thời gian lưu trữ tối thiểu và KHÔNG có phí truy xuất. Với tệp có vòng đời $< 30$ ngày, S3 Standard luôn rẻ hơn Standard-IA!

#### 🪤 Bẫy 20: Tăng Tốc Tải Lên Tập Tin Lớn Đa Vùng: S3 Multipart Upload + S3 Transfer Acceleration — (U-PT1 Q10, U-PT1 Q13)
- **Tình huống đề thi**: *"Người dùng từ khắp nơi trên thế giới cần tải các tập tin video và dữ liệu khoa học có dung lượng từ 50 GB đến hàng Terabytes lên một Amazon S3 bucket đặt tại us-east-1. Đường truyền Internet công cộng thường xuyên bị rớt gói và mất nhiều giờ. Giải pháp kết hợp nào giúp tối đa hóa tốc độ tải lên và đảm bảo độ tin cậy cao nhất?"*
- **Giải pháp ĐÚNG**: Kết hợp **S3 Multipart Upload** và **Amazon S3 Transfer Acceleration (S3TA)**.
  - S3TA sử dụng hơn 400+ Edge Locations của CloudFront để đưa dữ liệu vào mạng cáp quang riêng của AWS ngay tại điểm gần client nhất.
  - Multipart Upload chia nhỏ tệp lớn thành các phần từ 5 MB đến 5 GB, cho phép tải lên song song đồng thời nhiều luồng và tự động tải lại chỉ phần bị lỗi nếu kết nối mạng gặp sự cố.

#### 🪤 Bẫy 21: Phân Biệt 3 Cơ Chế Cấp Quyền Tạm Thời: CloudFront Signed URLs vs CloudFront Signed Cookies vs S3 Presigned URLs — (TD-Set1 Q22, TD-Set1 Q27, TD-Set2 Q62, TD-Set3 Q30, CM-PT3 Q34, CM-PT5 Q29, U-PT6 Q17)
- **Bảng đối chiếu kỹ thuật cốt lõi trong đề thi**:
  - **CloudFront Signed URL**: Dùng để bảo vệ **1 file đơn lẻ** qua CDN (chống hotlink, chia sẻ video trả phí tải về). Cấu hình sử dụng **Trusted Key Groups** (chứa Public Key của ứng dụng - khuyến nghị chuẩn mới thay cho Origin Key Groups cũ) (`TD-Set1 Q22`, `CM-PT5 Q29`).
  - **CloudFront Signed Cookies**: Dùng để cấp quyền truy cập vào **nhiều file cùng lúc** hoặc toàn bộ luồng video streaming (HLS/DASH gồm hàng trăm phân đoạn `.ts` nhỏ) **mà không muốn thay đổi URL** trên trình duyệt của người dùng (`TD-Set1 Q27`, `U-PT6 Q17`).
  - **S3 Presigned URL**: Cấp quyền truy cập trực tiếp vào S3 **không qua CDN**, do IAM Identity ký số bằng AWS SigV4. Hỗ trợ cả **HTTP PUT** (người dùng tự upload trực tiếp lên S3 không qua server backend) và **HTTP GET** (`TD-Set3 Q30`, `CM-PT3 Q34`).
- **Các bẫy đề thi**:
  - ❌ *Dùng S3 Presigned URL khi nội dung được phân phối qua CloudFront*: Người dùng sẽ bypass CDN để tải thẳng từ S3 Origin, gây tăng độ trễ và mất hiệu quả của CDN Caching!
  - ❌ *Dùng CloudFront Signed URL cho video streaming nhiều file nhỏ*: Client phải liên tục xin URL mới cho từng file `.ts` 5 giây $\rightarrow$ Bắt buộc dùng **CloudFront Signed Cookies**.

#### 🪤 Bẫy 22: Amazon S3 Object Lambda — Biến Đổi Dữ Liệu Hoặc Ẩn Danh PII Động Khi Đọc File — (TD-Set3 Q36, CM-PT5 Q04)
- **Tình huống đề thi**: *"Doanh nghiệp y tế/tài chính lưu trữ dữ liệu hồ sơ khách hàng dạng JSON/CSV trên S3. Đội ngũ tiếp thị (Marketing) và phân tích cần truy vấn dữ liệu này nhưng các trường thông tin nhận dạng cá nhân (PII như Số CMND, Số thẻ tín dụng, Tên) phải được che giấu/ẩn danh (redacted). Đội ngũ Tuân thủ (Compliance) thì cần đọc dữ liệu gốc đầy đủ. Làm thế nào để đáp ứng yêu cầu mà không phải nhân đôi dữ liệu ra nhiều S3 bucket?"*
- **Các phương án bẫy**:
  - ❌ *Tạo cron job chạy Lambda copy dữ liệu đã ẩn danh sang một S3 bucket thứ hai*: Gây tốn chi phí lưu trữ gấp đôi và phát sinh rủi ro lệch đồng bộ dữ liệu giữa 2 bucket.
- **Giải pháp ĐÚNG**: Sử dụng **Amazon S3 Object Lambda** (đáp án theo bộ đề; ⚠️ S3 Object Lambda **không nhận khách hàng mới từ 07/11/2025** — khách mới thường xử lý/biến đổi dữ liệu ở tầng ứng dụng, Lambda + pre-signed URL, hoặc lưu bản đã ẩn danh riêng).
  - S3 Object Lambda tích hợp hàm AWS Lambda can thiệp trực tiếp vào luồng xử lý của lệnh gọi `GetObject`.
  - Khi đội ngũ Marketing gọi S3 API qua **Object Lambda Access Point**, hàm Lambda tự động lọc bỏ các trường PII theo thời gian thực và trả về kết quả đã biên soạn (redacted payload).
  - Đội ngũ Compliance truy cập qua Standard Access Point để đọc nguyên bản dữ liệu gốc. Không cần nhân bản dữ liệu, bảo mật tuyệt đối!

#### 🪤 Bẫy 23: Amazon S3 Storage Lens Dashboard — Quản Trị & Phát Hiện Bucket Rủi Ro Toàn Doanh Nghiệp — (TD-Set8 Q12, CM-PT3 Q01, U-PT6 Q08)
- **Tình huống đề thi**: *"Trưởng bộ phận bảo mật (CISO) của tập đoàn quản lý hàng trăm tài khoản AWS trong AWS Organizations. CISO yêu cầu một công cụ tập trung để kiểm tra toàn bộ tổ chức xem có những S3 bucket nào chưa kích hoạt S3 Versioning, đồng thời phân tích xu hướng tăng trưởng dung lượng lưu trữ theo từng prefix/tài khoản."*
- **Giải pháp ĐÚNG**: Triển khai **Amazon S3 Storage Lens Dashboard** ở cấp độ **AWS Organizations**.
  - S3 Storage Lens cung cấp hơn 30+ số liệu (metrics) phân tích chi tiết dung lượng, bảo mật và chi phí cho toàn bộ bucket trong tổ chức.
  - Cung cấp sẵn các cảnh báo bảo mật quan trọng: Liệt kê tức thì các bucket không bật Versioning, không bật Default Encryption, hoặc các bucket đang chứa tỷ lệ lớn các bản sao phiên bản cũ không được dọn dẹp.

#### 🪤 Bẫy 24: Giới Hạn Của S3 Storage Class Analysis (S3 Analytics) — (U-PT6 Q09)
- **Tình huống đề thi**: *"Doanh nghiệp muốn sử dụng tính năng S3 Storage Class Analysis để phân tích hành vi truy cập của một bucket chứa 10 TB ảnh và tự động đưa ra khuyến nghị chuyển tầng tối ưu sang S3 Glacier Deep Archive hoặc One Zone-IA."*
- **Cạm bẫy kỹ thuật của S3 Analytics**:
  - **S3 Storage Class Analysis CHỈ phân tích mẫu truy cập để khuyến nghị chuyển từ `S3 Standard` sang `S3 Standard-IA`**!
  - Nó **KHÔNG** đưa ra khuyến nghị cho `S3 One Zone-IA`, `S3 Glacier Instant Retrieval`, hay `S3 Glacier Deep Archive`.
  - Nếu muốn tự động tối ưu hóa chi phí đa tầng mà không cần phân tích thủ công $\rightarrow$ Giải pháp đúng là kích hoạt **S3 Intelligent-Tiering**.

#### 🪤 Bẫy 25: S3 Requester Pays — Đối Tác Bên Ngoài Tự Trả Chi Phí Request & Data Transfer — (TD-Set4 Q33)
- **Tình huống đề thi**: *"Viện nghiên cứu gen di truyền lưu trữ bộ dữ liệu khổng lồ 100 TB trên Amazon S3 và muốn chia sẻ công khai dữ liệu này cho các trường đại học và đối tác nghiên cứu trên toàn cầu. Tuy nhiên, ngân sách của viện rất hạn hẹp và không thể chi trả khoản phí Data Transfer Out cũng như phí API GET requests khổng lồ phát sinh khi các đối tác tải dữ liệu."*
- **Giải pháp ĐÚNG**: Kích hoạt tính năng **S3 Requester Pays** trên bucket.
  - Khi bật Requester Pays: Người tải (Requester) bắt buộc phải đăng nhập bằng tài khoản AWS của họ và thêm header `x-amz-request-payer = requester` trong mọi yêu cầu API.
  - Toàn bộ chi phí truyền tải mạng (**Data Transfer-Out**) và chi phí thực hiện yêu cầu (**Request Fees**) sẽ được tính trực tiếp vào hóa đơn AWS của bên tải dữ liệu. Viện nghiên cứu chỉ phải trả duy nhất chi phí lưu trữ dung lượng đĩa (Storage Cost).

#### 🪤 Bẫy 26: S3 Access Points & S3 Access Grants Quản Trị Phân Quyền Quy Mô Lớn — (TD-Set1 Q36, TD-Set1 Q49, U-PT2 Q13)
- **Tình huống đề thi**: *"Kho dữ liệu S3 Data Lake dùng chung cho 50 ứng dụng và phòng ban khác nhau. Bucket Policy ngày càng phình to vượt quá giới hạn dung lượng tối đa 20 KB của JSON policy. Đội DevOps liên tục gặp sự cố quyền truy cập chéo giữa các nhóm."*
- **Giải pháp ĐÚNG**:
  - Sử dụng **Amazon S3 Access Points**: Tạo các điểm truy cập riêng biệt cho từng nhóm/ứng dụng (ví dụ: `finance-ap`, `hr-ap`, `analytics-ap`), mỗi Access Point sở hữu một Access Point Policy riêng biệt gắn với một tiền tố (Prefix) cụ thể trong bucket.
  - **VPC-Only Access Points**: Giới hạn Access Point chỉ có thể truy cập thông qua một **VPC Endpoint** cụ thể trong mạng nội bộ, ngăn chặn hoàn toàn truy cập từ Internet.
  - **S3 Access Grants** (`U-PT2 Q13`): Đồng bộ danh tính người dùng doanh nghiệp từ **IAM Identity Center** (Corporate AD/Okta) trực tiếp vào S3 permissions theo phân cấp tổ chức.

#### 🪤 Bẫy 27: Toàn Bộ Các Mô Hình Mã Hóa S3 & S3 Batch Operations — (TD-Set1 Q06, TD-Set2 Q11, TD-Set2 Q45, TD-Set3 Q25, TD-Set3 Q51, TD-Set4 Q36, CM-PT2 Q23, CM-PT3 Q28, CM-PT4 Q24, CM-PT5 Q19, U-PT2 Q28, U-PT6 Q31)
- **Phân biệt 4 mô hình mã hóa S3**:
  1. **SSE-S3 (Server-Side Encryption with S3 Managed Keys)**: Khóa AES-256 do AWS tự sinh và quản lý hoàn toàn, miễn phí, mặc định áp dụng cho mọi bucket mới.
  2. **SSE-KMS (Server-Side Encryption with KMS CMK)**: Cung cấp audit trail chi tiết qua AWS CloudTrail và quyền kiểm soát phân quyền truy cập theo từng IAM Role. Bắt buộc bật **S3 Bucket Keys** để giảm 99% chi phí gọi KMS API.
  3. **SSE-C (Server-Side Encryption with Customer-Provided Keys)**: Khách hàng tự truyền khóa mã hóa trong mỗi request HTTPS header (`x-amz-server-side-encryption-customer-key`). AWS mã hóa file, lưu ciphertext vào đĩa rồi lập tức xóa bỏ khóa khỏi bộ nhớ RAM (AWS không bao giờ lưu khóa này).
  4. **Client-Side Encryption (CSE)**: Dữ liệu được mã hóa ngay tại ứng dụng client (bằng AWS Encryption SDK) TRƯỚC KHI gửi qua mạng tới S3. S3 chỉ nhận được ciphertext mù và hoàn toàn không có khả năng giải mã dữ liệu (`TD-Set1 Q06`, `TD-Set3 Q25`, `CM-PT4 Q24`).
- **Ép buộc mã hóa khi upload**: Tạo S3 Bucket Policy từ chối (`Deny`) hành động `s3:PutObject` nếu request không có header `s3:x-amz-server-side-encryption` (`TD-Set2 Q45`, `TD-Set4 Q36`).
- **Mã hóa hàng triệu file cũ trong bucket** (`CM-PT5 Q19`): Sử dụng **S3 Inventory** để trích xuất danh sách metadata toàn bộ object $\rightarrow$ Truyền bản kê này vào **S3 Batch Operations** để thực thi tác vụ `PUT Object Copy` ghi đè lên chính nó kèm cấu hình mã hóa KMS.

#### 🪤 Bẫy 28: S3 Glacier Expedited Retrieval & Provisioned Retrieval Capacity — (TD-Set3 Q49)
- **Tình huống đề thi**: *"Doanh nghiệp lưu trữ dữ liệu y tế trên S3 Glacier Flexible Retrieval. Khi xảy ra sự cố khẩn cấp, bệnh viện cần truy xuất hồ sơ bệnh nhân trong vòng 1 đến 5 phút (Expedited Retrieval). Tuy nhiên trong một đợt thiên tai, yêu cầu Expedited bị hệ thống từ chối do quá tải năng lực truy xuất của vùng AWS. Giải pháp nào đảm bảo 100% khả năng truy xuất Expedited luôn thành công?"*
- **Giải pháp ĐÚNG**: Đăng ký mua **Provisioned Retrieval Capacity** cho S3 Glacier Flexible Retrieval.
  - Expedited Retrieval (1–5 phút) chỉ khả dụng trên cơ sở "nỗ lực tốt nhất" (on-demand best-effort) và có thể bị từ chối nếu có quá nhiều khách hàng cùng truy xuất trong giờ cao điểm.
  - **Provisioned Retrieval Capacity** đảm bảo cung cấp băng thông chuyên dụng với tối thiểu 3 giao dịch Expedited mỗi 5 phút hoặc 150 MB/s thấu lượng khôi phục dữ liệu liên tục trong mọi hoàn cảnh.

#### 🪤 Bẫy 29: Kiểm Soát Bộ Đệm CloudFront & Invalidation — (TD-Set6 Q34, CM-PT3 Q09, CM-PT6 Q04, TD-Set8 Q13, U-PT1 Q08)
- **Tối ưu hóa Cache Revalidation**:
  - Header `Cache-Control: max-age=0` hoặc `no-cache`: Yêu cầu CloudFront Edge Location trước khi phục vụ cache phải gửi conditional request (`If-Modified-Since` / `If-None-Match`) về Origin. Nếu file tại Origin chưa đổi, Origin trả về `304 Not Modified` $\rightarrow$ CloudFront phục vụ tiếp cache, tiết kiệm băng thông Origin (`TD-Set6 Q34`, `CM-PT6 Q04`).
- **Cache Invalidation vs File Versioning**:
  - Khi cần cập nhật nội dung gấp (ví dụ sửa lỗi code JS khẩn cấp): Chạy **CloudFront Cache Invalidation** (ví dụ `/index.html` hoặc `/*`). AWS miễn phí 1,000 paths invalidation đầu tiên mỗi tháng; vượt quá sẽ tính phí \$0.005 cho mỗi path (`CM-PT3 Q09`, `TD-Set8 Q13`).
  - **Best Practice trong môi trường DevOps Production**: Sử dụng **File Versioning / Hash Naming** (ví dụ `main.8f3a2b.js`) trong tên file. Mỗi khi release code mới, URL file tự động thay đổi, không bao giờ cần chạy Invalidation và hưởng lợi 100% từ Edge Caching.

#### 🪤 Bẫy 30: Quy Tắc Đặt Tên S3 Static Website Trùng Khít FQDN Route 53 Alias & CORS — (TD-Set1 Q53, TD-Set2 Q21, TD-Set2 Q22)
- **Quy tắc vàng của Route 53 Alias tới S3 Website Endpoint**:
  - Khi trỏ một Route 53 Alias Record (hoặc Subdomain) tới một S3 Static Website, **TÊN S3 BUCKET BẮT BUỘC PHẢI TRÙNG KHỚP HOÀN TOÀN TỪNG KÝ TỰ VỚI TÊN MIỀN FQDN** (`TD-Set2 Q22`)!
  - *Ví dụ*: Muốn host website tại `portal.example.com`, tên S3 Bucket bắt buộc phải là `portal.example.com`. Nếu đặt tên bucket là `portal-bucket`, Route 53 Alias sẽ không thể định tuyến được!
- **Khắc phục lỗi CORS (Cross-Origin Resource Sharing)** (`TD-Set1 Q53`, `TD-Set2 Q21`):
  - Khi người dùng tải web từ domain `web.company.com`, nhưng code JavaScript/CSS/Font trên trang web đó tải tài nguyên từ S3 bucket `assets.company.com`, trình duyệt sẽ chặn request do vi phạm chính sách Same-Origin Policy.
  - **Khắc phục**: Cấu hình **CORS Configuration trên S3 bucket `assets.company.com`**, khai báo thẻ `<CORSRule>` với `<AllowedOrigin>https://web.company.com</AllowedOrigin>` và `<AllowedMethod>GET</AllowedMethod>`.

#### 🪤 Bẫy 31: Quyền Sở Hữu Object Khi Upload Xuyên Tài Khoản & S3 Event Fan-Out — (TD-Set1 Q15, TD-Set3 Q10, TD-Set3 Q65, TD-Set6 Q16, TD-Set8 Q07, CM-PT2 Q33, U-PT2 Q40)
- **Quyền sở hữu Object đa tài khoản (Cross-Account Ownership)**:
  - Khi Tài khoản A tải file lên S3 Bucket của Tài khoản B: Mặc định tài khoản A sở hữu object đó và Bucket Owner (Tài khoản B) không thể đọc được file nếu không được cấp ACL!
  - **Giải pháp chuẩn hiện đại**: Bật thuộc tính **S3 Object Ownership = Bucket Owner Enforced** trên bucket của Tài khoản B. Toàn bộ ACLs bị vô hiệu hóa hoàn toàn và Tài khoản B tự động sở hữu 100% tất cả các object tải vào bucket (`TD-Set3 Q65`, `TD-Set6 Q16`, `CM-PT2 Q33`). Nếu dùng chuẩn cũ: Yêu cầu client truyền header `x-amz-acl: bucket-owner-full-control`.
- **S3 Event Notifications Fan-Out**:
  - Một S3 bucket không thể cấu hình gửi trực tiếp một loại sự kiện (như `s3:ObjectCreated:*`) tới nhiều hơn 1 đích đến thông qua cấu hình Event Notification tiêu chuẩn.
  - **Kiến trúc Fan-Out chuẩn**: Cấu hình **S3 Event Notification đẩy vào Amazon SNS Topic** hoặc kích hoạt **Amazon EventBridge integration**, từ đó phân phối song song tới hàng loạt hàng đợi SQS, hàm Lambda, hoặc Step Functions (`TD-Set1 Q15`, `TD-Set8 Q07`, `U-PT2 Q40`).
  - **Bắt sự kiện xóa vĩnh viễn**: Để ghi nhận thao tác xóa tệp tin, cần bắt sự kiện `s3:ObjectRemoved:Delete` (xóa version ID vĩnh viễn) phân biệt với `s3:ObjectRemoved:DeleteMarkerCreated` (xóa mềm không chỉ định version ID).

#### 🪤 Bẫy 32: S3 Byte-Range Fetches — Đọc Từng Phân Đoạn Nhỏ Tiết Kiệm Băng Thông Khổng Lồ — (U-PT6 Q57)
- **Tình huống đề thi**: *"Công ty dữ liệu sở hữu hơn 100,000 tệp tin dữ liệu lớn trên S3 (mỗi file dung lượng 500 MB, tổng dung lượng 50 TB). Ứng dụng phân tích chỉ cần đọc đúng 250 byte đầu tiên của mỗi tệp tin (chứa metadata header) để lập chỉ mục tìm kiếm. Làm thế nào để thực hiện tác vụ này với chi phí băng thông thấp nhất và thời gian xử lý nhanh nhất?"*
- **Các phương án bẫy**:
  - ❌ *Tải toàn bộ file về EC2 rồi đọc header bằng script*: Tải toàn bộ 50 TB dữ liệu gây tốn kém hàng ngàn USD chi phí truyền tải mạng và thời gian xử lý mất nhiều giờ.
  - ❌ *Dùng S3 Select*: S3 Select dùng cho câu lệnh truy vấn lọc cột trong file CSV/JSON/Parquet, không tối ưu cho việc đọc byte header nhị phân (ngoài ra S3 Select đã không còn mở cho khách hàng mới).
- **Giải pháp ĐÚNG**: Sử dụng **S3 Byte-Range Fetches** (truyền header `Range: bytes=0-249` trong lệnh gọi HTTP GET API).
  - AWS S3 chỉ trả về đúng 250 byte đầu tiên của đối tượng qua mạng internet.
  - Tổng lưu lượng tải về giảm từ 50 TB xuống chỉ còn **~25 Megabytes**, tiết kiệm 99.99% chi phí và thời gian chạy tính bằng giây!

---

### 📊 III. Ma Trận Quyết Định Lớp Lưu Trữ S3 Nhanh (Exam Decision Matrix)

| Tình huống / Yêu cầu trong đề thi | Lớp lưu trữ / Dịch vụ S3 chuẩn | Lớp bị loại & Lý do | Đề thi thực chứng |
|:---|:---|:---|:---:|
| **Tối ưu chi phí CDN toàn cầu mà không chặn người dùng** | **CloudFront Price Classes (`PriceClass_100 / 200`)** | Geo-restrictions (chặn hoàn toàn người dùng các nước bị cấm) | `CM-PT1 Q39` |
| **Tệp tin tạm thời có vòng đời $< 30$ ngày (xóa sau 10-25 ngày)** | **Amazon S3 Standard** | S3 Standard-IA / Glacier (phạt phí lưu trữ tối thiểu 30-90 ngày) | `CM-PT1 Q55` |
| **Tải tệp lớn $> 50$ GB xuyên lục địa nhanh nhất và tin cậy nhất** | **S3 Multipart Upload + S3 Transfer Acceleration** | Tải đơn luồng qua Internet công cộng thông thường | `U-PT1 Q10`, `U-PT1 Q13` |
| **Dữ liệu đọc/ghi thường xuyên, độ trễ millisecond** | **S3 Standard** | Các lớp IA/Glacier (tốn phí per-request) | CM-PT1 Q55 |
| **Khắc phục lỗi S3 HTTP 503 Slow Down khi tải cao** | **Phân tán Key trên nhiều Custom Prefixes** | Tăng Service Quota (S3 prefix limit là kiến trúc cố định) | U-PT1 Q15 |
| **Mẫu truy cập không rõ hoặc biến động liên tục** | **S3 Intelligent-Tiering** | S3 Standard (bỏ lỡ cơ hội tự động giảm giá) | TD-Set1 Q31, U-PT4 Q26 |
| **Dữ liệu ít đọc, cần lấy ngay tức thì (< 1s)** | **S3 Glacier Instant Retrieval** | Glacier Flexible (mất từ vài phút đến vài giờ) | CM-PT1 Q46 |
| **Dữ liệu sao lưu lâu năm, chấp nhận chờ 3-5 giờ** | **S3 Glacier Flexible Retrieval** | Glacier Deep Archive (chờ 12 giờ) | TD-Set1 Q40 |
| **Lưu trữ tuân thủ 7-10 năm, rẻ nhất thị trường** | **S3 Glacier Deep Archive** | Glacier Flexible (đắt hơn gấp 3 lần) | TD-Set3 Q32, TD-Set2 Q28 |
| **Dữ liệu phụ tái tạo được, tiết kiệm chi phí** | **S3 One Zone-IA** | Standard-IA (One Zone-IA rẻ hơn 20%) | CM-PT2 Q01 |
| **Thời gian lưu trữ tối thiểu trước khi sang Standard-IA** | **Bắt buộc tối thiểu 30 ngày trong S3 Standard** | Cấu hình < 30 ngày (bị AWS từ chối/tính phạt) | U-PT4 Q24 |
| **Chuyển trực tiếp từ S3 Standard sang Glacier sau 0, 7 hoặc 10 ngày** | **Cho phép 0-Day transition sang Glacier Flexible/Deep Archive** | Áp dụng nhầm quy tắc 30 ngày của Standard-IA | TD-Set5 Q01, TD-Set8 Q10 |
| **Cắt giảm tới 99% chi phí gọi API KMS cho S3** | **Kích hoạt S3 Bucket Keys (SSE-KMS)** | Chuyển SSE-S3 (mất kiểm soát audit khóa KMS) | U-PT4 Q65 |
| **Chứng chỉ ACM dùng cho CloudFront Distribution** | **Bắt buộc tạo tại Region `us-east-1`** | Tạo ở Region khác (CloudFront không thấy được) | U-PT4 Q10 |
| **Khóa bất biến kho lưu trữ y tế WORM không ai xóa được** | **S3 Glacier Vault Lock Policy** | Dùng S3 ACLs (không hỗ trợ cơ chế khóa WORM) | U-PT4 Q03 |
| **Chặn theo quốc gia nhưng cho phép IP đối tác ngoại lệ** | **AWS WAF Geo Match + IP Set (Allow)** | Dùng ALB IP Set (ALB không có IP set statement) | U-PT4 Q15 |
| **Lưu trữ dự án cũ không rõ quy luật truy cập rẻ nhất** | **S3 Intelligent-Tiering qua S3 API** | Duy trì Amazon EFS / FSx (chi phí đắt gấp 10 lần) | U-PT4 Q62 |
| **Chống ghi đè vô thời hạn phục vụ pháp lý điều tra** | **S3 Object Lock (Legal Hold)** | Retention Period (có ngày hết hạn) | TD-Set1 Q49 |
| **Bảo vệ bất biến cố định không ai xóa được kể cả root** | **S3 Object Lock (Compliance Mode)** | Governance Mode (admin có thể bypass xóa) | TD-Set1 Q54, U-PT4 Q43 |
| **Ngăn chặn xóa vĩnh viễn version tệp kể cả khi lộ key** | **S3 Versioning + MFA Delete (Root MFA)** | Chỉ bật Versioning (vẫn xóa được version ID) | TD-Set1 Q56 |
| **Tự động chuyển dự phòng khi Origin lỗi 500/504** | **CloudFront Origin Groups & Origin Failover** | Tự viết script đổi DNS (chậm và gián đoạn) | TD-Set1 Q60 |
| **Thực hiện thao tác hàng loạt trên hàng trăm triệu file** | **S3 Batch Operations (kèm S3 Inventory)** | Viết script gọi SDK tuần tự (quá chậm, dễ đứt) | TD-Set4 Q48 |
| **Tăng tốc UDP game online và bảo toàn Client IP** | **AWS Global Accelerator** | Amazon CloudFront (chỉ hỗ trợ HTTP/HTTPS) | TD-Set2 Q02 |
| **Tải file lớn > 100 MB xuyên lục địa nhanh nhất** | **S3 Transfer Acceleration + Multipart** | Direct Connect / VPN (tốn kém và chậm triển khai) | TD-Set1 Q31 |
| **Bảo vệ nội dung S3 chỉ phát qua CloudFront** | **CloudFront Origin Access Control (OAC)** | CNAME / S3 Public Website Endpoint | TD-Set2 Q39, U-PT4 Q10 |
| **Hàng triệu user upload ảnh sự kiện không sập web tier** | **Amazon S3 Presigned URLs** | Scale EC2 hàng trăm máy (tốn kém & nghẽn I/O) | CM-PT6 Q33 |
| **Bảo vệ nhiều video streaming HLS không đổi URL** | **CloudFront Signed Cookies** | S3 Presigned URLs / Signed URLs đơn lẻ | TD-Set1 Q27, U-PT6 Q17 |
| **Bảo vệ 1 file tải về riêng lẻ qua CDN** | **CloudFront Signed URLs (Trusted Key Groups)** | Signed Cookies / S3 Presigned URLs | TD-Set1 Q22, CM-PT5 Q29 |
| **Ẩn danh dữ liệu PII động không nhân đôi bucket** | **Amazon S3 Object Lambda** | Chạy Batch copy sang bucket mới (tốn dung lượng) | TD-Set3 Q36, CM-PT5 Q04 |
| **Dashboard quản trị S3 toàn AWS Organizations** | **Amazon S3 Storage Lens Dashboard** | CloudWatch metrics thủ công từng bucket | TD-Set8 Q12, CM-PT3 Q01 |
| **Đối tác tự trả phí truyền tải Data Transfer-Out** | **S3 Requester Pays** | Bucket Owner tự gánh toàn bộ cước phí mạng | TD-Set4 Q33 |
| **Phân quyền Data Lake không phình to Bucket Policy** | **S3 Access Points (VPC-only) & S3 Access Grants** | Dồn 50 permissions vào 1 Bucket Policy 20 KB | TD-Set1 Q36, U-PT2 Q13 |
| **Khắc phục lỗi CORS tải font/JS từ S3 khác domain** | **S3 CORS Configuration (`AllowedOrigins`)** | Mở Public Access S3 bucket (lỗ hổng bảo mật) | TD-Set1 Q53, TD-Set2 Q21 |
| **Tên miền S3 Static Web trỏ bằng Route 53 Alias** | **Tên Bucket trùng hoàn toàn FQDN domain** | Đặt tên bucket bất kỳ (Route 53 không match) | TD-Set2 Q22 |
| **Chỉ đọc 250 byte header thay vì tải cả 50 TB file** | **S3 Byte-Range Fetches (`Range: bytes=0-249`)** | Tải toàn bộ 50 TB qua Internet (chậm & tốn phí) | U-PT6 Q57 |
| **Chuyển quyền sở hữu khi upload object chéo tài khoản** | **S3 Object Ownership = Bucket Owner Enforced** | Dùng ACLs thủ công (dễ lỗi không có quyền đọc) | TD-Set3 Q65, CM-PT2 Q33 |
| **Đảm bảo khôi phục Glacier Flexible 1-5 phút trong cao điểm** | **Provisioned Retrieval Capacity (3 Units/5 min)** | Dùng Expedited on-demand (có nguy cơ bị throttle) | TD-Set3 Q49 |
| **Ngăn chặn chi phí ẩn do upload file lớn đứt quãng** | **S3 Lifecycle (Abort Incomplete Multipart Uploads)** | Quét script thủ công (dễ bỏ sót parts dở dang) | CM-PT5 Q27 |
| **Xử lý ảnh tự động khi người dùng vừa upload** | **S3 Event Notifications kích hoạt AWS Lambda** | EC2 cron job quét S3 định kỳ (trễ và tốn compute) | U-PT4 Q49 |
| **Tải file vệ tinh/video hàng chục GB lên S3 tối ưu** | **S3 Multipart Upload + Parallel Byte-Ranges** | Tải đơn luồng (dễ rớt mạng, chậm chạp) | Chuẩn AWS |
| **Chỉ cho phép tài khoản trong cùng Organization đọc S3** | **S3 Bucket Policy điều kiện `aws:PrincipalOrgID`** | Cấp quyền theo từng IAM Role lẻ tẻ | Chuẩn AWS |

---

## 3. Kiến Trúc Thực Tế và Luồng Vận Hành (Production Architecture & Workflow)

### 1. Sơ đồ bảo vệ S3 Origin an toàn tuyệt đối với CloudFront Origin Access Control (OAC)

```mermaid
sequenceDiagram
    autonumber
    actor User as Người dùng Internet
    participant CF as Amazon CloudFront (Edge Locations)
    participant OAC as Origin Access Control (OAC)
    participant S3 as Amazon S3 Bucket (Private / Block Public Access = ON)

    User->>CF: 1. Gửi HTTPS GET "/media/video.mp4"
    alt Tệp tin đã có trong Edge Cache (Cache Hit)
        CF-->>User: 2. Phản hồi video ngay lập tức từ RAM/SSD của Edge (< 15ms)
    else Chưa có trong Cache (Cache Miss)
        CF->>OAC: 3. Ký số request bằng AWS SigV4
        OAC->>S3: 4. Chuyển tiếp request có chữ ký tới S3 qua mạng nội bộ AWS
        Note over S3: Bucket Policy xác thực điều kiện:<br/>aws:SourceArn == CloudFront Distribution ARN
        S3-->>CF: 5. Trả về dữ liệu tệp tin an toàn
        CF->>CF: 6. Ghi bản sao vào Edge Cache theo thiết lập TTL
        CF-->>User: 7. Phản hồi video cho người dùng cuối
    end

    Note over User,S3: Trường hợp người dùng cố tình truy cập trực tiếp URL của S3 Bucket:
    User->>S3: 8. GET https://my-bucket.s3.amazonaws.com/media/video.mp4
    S3-->>User: 9. TỪ CHỐI TRUY CẬP TỨC THÌ! (HTTP 403 Forbidden)
```

* **Origin Access Identity (OAI) `[Deprecated]` vs Origin Access Control (OAC)**:  
  OAI là công cụ cũ với nhiều hạn chế (không hỗ trợ mã hóa SSE-KMS, không hỗ trợ các Region mới sau năm 2022, không hỗ trợ HTTP PUT/DELETE). **Origin Access Control (OAC)** là chuẩn mực bảo mật mới 2026, hỗ trợ 100% các phương thức HTTP, hỗ trợ mã hóa KMS với CMK và áp dụng chữ ký số bảo mật **AWS Signature Version 4 (SigV4)**.

---

### 2. So sánh CloudFront Functions vs Lambda@Edge

```mermaid
flowchart TD
    EdgeCompute[Điện Toán Tại Điểm Biên - CloudFront Edge Compute] --> CFF[CloudFront Functions\nSiêu nhẹ, Siêu tốc tại hơn 600+ PoPs]
    EdgeCompute --> LEdge[Lambda@Edge\nĐầy đủ tính năng tại Regional Edge Caches]

    CFF --> CFF_Props[Ngôn ngữ: JavaScript\nThời gian chạy: < 1 mili-giây\nRAM: 2 MB\nChi phí: Cực rẻ \$0.10/1M reqs\nUse case: URL Rewrite, Header Manipulation, Token Validation]
    LEdge --> LEdge_Props[Ngôn ngữ: Node.js, Python\nThời gian chạy: Lên tới 30 giây\nRAM: Lên tới 10,000 MB\nTruy cập mạng: Được phép gọi API ngoài/DB\nUse case: Server-Side Rendering, Image Resizing, Auth phức tạp]
```

---

## 4. Bảng Tích Hợp với Các Dịch Vụ AWS Khác (Integration Table)

| Related AWS Service | Purpose (Mục đích tích hợp) | Integration Method (Phương thức kỹ thuật chính xác) | Practical Example (Ví dụ thực tiễn) |
| :--- | :--- | :--- | :--- |
| **AWS Lambda** | Xử lý dữ liệu hướng sự kiện hoặc biến đổi dữ liệu theo thời gian thực | **S3 Event Notifications** & **S3 Object Lambda** | Khi người dùng tải ảnh lên S3, Lambda tự động được kích hoạt để nén ảnh và tạo ảnh đại diện (Thumbnail). |
| **Amazon Athena** | Chạy truy vấn SQL phân tích trực tiếp trên các tệp tin dữ liệu lớn lưu trong S3 | **Serverless SQL Query Engine** kết hợp AWS Glue Data Catalog | Phân tích 500 GiB file log VPC Flow Logs dạng Parquet lưu trên S3 bằng câu lệnh `SELECT * FROM logs WHERE status = 'REJECT'`. |
| **AWS KMS** | Quản lý khóa mã hóa dữ liệu lưu trữ (HSM đạt FIPS 140-3 Level 3) | Tích hợp **SSE-KMS** kết hợp **S3 Bucket Keys** | Mã hóa toàn bộ dữ liệu giao dịch tài chính bằng Customer Managed Key; tự động ghi nhật ký kiểm toán vào CloudTrail. |
| **AWS WAF** | Lọc và ngăn chặn các cuộc tấn công web Layer 7 ngay tại điểm biên | Gắn trực tiếp **Web ACL** vào CloudFront Distribution | Chặn đứng các đợt tấn công khai thác lỗ hổng SQL Injection và giới hạn tần suất request (Rate-based rules) trước khi chạm tới S3. |
| **Amazon SQS / SNS** | Phân phối thông báo sự kiện S3 tới nhiều dịch vụ hạ nguồn | Cấu hình **S3 Event Destination** (hỗ trợ lọc theo Prefix/Suffix) | Đẩy thông báo vào hàng đợi SQS mỗi khi có tệp tin hóa đơn định dạng `.pdf` mới được đẩy vào bucket. |
| **AWS Certificate Manager (ACM)** | Cung cấp chứng chỉ số SSL/TLS tùy chỉnh cho tên miền riêng trên CloudFront | Cấp phát chứng chỉ SSL/TLS miễn phí tại **Region `us-east-1`** | Gắn chứng chỉ `https://cdn.mycompany.com` vào CloudFront để phục vụ người dùng qua kết nối HTTPS an toàn. |

---

## 5. Bảng So Sánh Toàn Bộ Các Giải Pháp Lưu Trữ Đối Tượng & Tăng Tốc (Ecosystem Comparison)

| Dịch vụ AWS | Loại hình kiến trúc | Phạm vi địa lý | Độ trễ truy vấn | Khả năng Caching | Kịch bản sử dụng chuẩn mực |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Amazon S3 Standard** | Object Storage phân tán | Toàn Region ($\ge$ 3 AZs) | 100 – 200 mili-giây | Không | Kho lưu trữ dữ liệu trung tâm, Data Lake, backup, website tĩnh. |
| **S3 Express One Zone** | Object Storage hiệu năng cao | **1 Availability Zone** | **Mili-giây 1 chữ số** | Không | Tác vụ huấn luyện Machine Learning/AI, phân tích Big Data thời gian thực. |
| **Amazon CloudFront** | Content Delivery Network (CDN) | **Toàn cầu (600+ PoPs)** | **< 15 mili-giây (Cache Hit)** |  **Có (Edge Caching)** | Tăng tốc phân phối website tĩnh, video streaming, bảo vệ chống DDoS Layer 7. |
| **AWS Global Accelerator** | Network Layer 4 Accelerator | Toàn cầu qua 2 Anycast IPs | Cực thấp (Raw Network) | ❌ **Không Caching** | Game trực tuyến thời gian thực, IoT, VoIP, ứng dụng tài chính yêu cầu IP tĩnh. |
| **Amazon EBS** | Block Storage ảo hóa qua mạng | 1 Availability Zone | Sub-millisecond | Không | Boot volume cho OS, cơ sở dữ liệu quan hệ (PostgreSQL, Oracle) trên EC2. |
| **Amazon EFS** | Shared File Storage (POSIX) | Toàn Region (Đa AZs) | Millisecond | Không | Thư mục chia sẻ mã nguồn Web Farm, container shared persistent volume. |

---

## 6. Mô Hình Tính Phí & Chiến Lược Tối Ưu Chi Phí (FinOps & Cost Optimization)

### 6.1. Bảng Phân Tích Cơ Chế Tính Phí Chi Tiết Của Amazon S3 & CloudFront

| Thành phần tính phí | Cơ chế tính phí (Pricing Dimensions) | Mức phí tham chiếu điển hình (US-East-1) | Bẫy chi phí nghiêm trọng (Cost Pitfalls) |
| :--- | :--- | :--- | :--- |
| **S3 Standard Storage** | • **\$0.023 / GiB / tháng** (\$23 / TB).<br>• Miễn phí truy xuất dữ liệu (Data Retrieval = \$0.00). | PUT/POST: \$0.005 / 1,000 reqs.<br>GET: \$0.0004 / 1,000 reqs. | Lưu trữ dữ liệu lịch sử ít truy cập trên S3 Standard qua nhiều năm. |
| **S3 Intelligent-Tiering** | • Tự động chuyển tầng (\$0.023 $\rightarrow$ \$0.0125 $\rightarrow$ \$0.004 $\rightarrow$ \$0.00099).<br>• Phí giám sát: **\$0.0025 / 1,000 objects / tháng**. | Miễn phí truy xuất 100%. | Áp dụng Intelligent-Tiering cho hàng chục triệu tệp tin có kích thước siêu nhỏ (< 128 KB). |
| **S3 Standard-IA** | • **\$0.0125 / GiB / tháng** (Giảm 45%).<br>• **Phí truy xuất: \$0.01 / GiB**. | Yêu cầu lưu tối thiểu **30 ngày** và tính dung lượng tối thiểu **128 KB/file**. | Chuyển các file 5–10 KB sang IA khiến dung lượng tính tiền bị thổi phồng lên 128 KB! |
| **S3 Glacier Deep Archive** | • **\$0.00099 / GiB / tháng** (< \$1 / TB / tháng - Rẻ nhất thế giới). | Tối thiểu lưu **180 ngày**.<br>Rút dữ liệu: 12 – 48 giờ. | Xóa file trước 180 ngày vẫn bị tính đủ tiền lưu trữ 180 ngày. |
| **Dữ liệu Multipart dở dang** | • **Tính nguyên giá S3 Standard (\$0.023/GiB)** cho các phần dở dang (Incomplete Parts). | Ẩn hoàn toàn trong danh sách file thông thường! | Không cài đặt Lifecycle Rule `AbortIncompleteMultipartUpload`, mất hàng ngàn USD tiền rác! |
| **Amazon CloudFront DTO** | • Phí truyền tải ra Internet: ~\$0.085/GB.<br>• **Truy xuất dữ liệu từ AWS Origin (S3/ALB) tới CloudFront: HOÀN TOÀN MIỄN PHÍ (\$0.00)**. | 1 TB DTO đầu tiên mỗi tháng miễn phí vĩnh viễn. | Người dùng tải file trực tiếp từ S3 ra Internet thay vì đi qua CloudFront (S3 DTO đắt hơn). |
| **CloudFront Invalidation** | • **1,000 paths đầu tiên mỗi tháng miễn phí**.<br>• Sau đó: **\$0.005 cho mỗi path**. | Invalidate `/*` chỉ tính là 1 path duy nhất. | CI/CD script invalidate từng file riêng lẻ (10,000 files = \$45/lần deploy!). |

---

### 6.2. Chiến Lược Tối Ưu Hóa Chi Phí Theo 5 Kịch Bản Thực Tế (Use Cases Optimization)

#### Kịch bản 1: Tiêu Hủy Dữ Liệu Phân Đoạn Dở Dang Bằng S3 Lifecycle Rule
* **Bối cảnh thực tế**:
  Một ứng dụng chia sẻ video cho phép người dùng tải lên các file video dung lượng từ 500 MB đến 5 GB bằng cơ chế Multi-part Upload. Do sự cố mạng di động chập chờn, có tới 30% các phiên tải lên bị hủy giữa chừng. Sau 2 năm hoạt động, có tới **40 TB** dữ liệu phân đoạn dở dang nằm ẩn trong S3 Bucket.
  $$\text{Chi phí S3 Standard lãng phí} = 40,000 \text{ GiB} \times 0.023\$ = \mathbf{920.00\$/\text{tháng}}$$
* **Chiến lược tối ưu hóa**:
  - Tạo một quy tắc **S3 Lifecycle Rule** trên toàn bộ bucket:
    - Bật tùy chọn: `Abort incomplete multipart uploads`.
    - Thiết lập thời gian chờ: **7 ngày** kể từ ngày khởi tạo tải lên.
* **Kết quả tiết kiệm**:
  $$\text{Số tiền tiết kiệm} = \mathbf{920.00\$/\text{tháng}} \quad (\approx \mathbf{11,040\$/\text{năm}})$$
  **Thu hồi 100% dung lượng rác và tiết kiệm toàn bộ chi phí lãng phí**.

---

#### Kịch bản 2: Tối Ưu Chi Phí Data Lake 200 TB Bằng S3 Intelligent-Tiering
* **Bối cảnh thực tế**:
  Một kho dữ liệu Data Lake phân tích hành vi khách hàng lưu trữ **200 TB (200,000 GiB)** dữ liệu trên S3 Standard. Tần suất truy vấn dữ liệu giảm dần theo độ tuổi tệp tin nhưng không thể dự đoán chính xác tệp nào sẽ được truy vấn lại.
  $$\text{Chi phí S3 Standard ban đầu} = 200,000 \text{ GiB} \times 0.023\$ = \mathbf{4,600.00\$/\text{tháng}}$$
* **Chiến lược tối ưu hóa**:
  - Áp dụng **S3 Intelligent-Tiering** cho toàn bộ bucket. Phân bổ dữ liệu thực tế sau 90 ngày:
    - 40 TB ở tầng Frequent Access: \$40,000 \times 0.023\$ = 920.00\$$
    - 60 TB ở tầng Infrequent Access (sau 30 ngày): \$60,000 \times 0.0125\$ = 750.00\$$
    - 100 TB ở tầng Archive Instant Access (sau 90 ngày): \$100,000 \times 0.004\$ = 400.00\$$
    - Phí giám sát tự động cho 10 triệu objects: \$10,000 \times 0.0025\$ = 25.00\$$
  $$\text{Tổng chi phí sau tối ưu} = 920\$ + 750\$ + 400\$ + 25\$ = \mathbf{2,095.00\$/\text{tháng}}$$
* **Kết quả tiết kiệm**:
  $$\text{Số tiền tiết kiệm} = 4,600.00\$ - 2,095.00\$ = \mathbf{2,505.00\$/\text{tháng}} \quad (\approx \mathbf{30,060\$/\text{năm}})$$
  **Tỷ lệ tiết kiệm đạt ~54.5%**, hoàn toàn tự động và không có bất kỳ khoản phí phạt truy xuất nào.

---

#### Kịch bản 3: Kích Hoạt S3 Bucket Keys Giảm Phí Gọi KMS API Trên Data Lake
* **Bối cảnh thực tế**:
  Một kho lưu trữ hồ sơ tài chính chứa 80 triệu tệp tin Parquet được mã hóa bằng Customer Managed Key (`SSE-KMS`). Mỗi ngày các tác vụ Amazon Athena và AWS EMR quét dữ liệu, phát sinh **120 triệu lượt gọi API `kms:Decrypt` mỗi tháng**.
  $$\text{Chi phí KMS API ban đầu} = \frac{120,000,000}{10,000} \times 0.03\$ = \mathbf{360.00\$/\text{tháng}}$$
* **Chiến lược tối ưu hóa**:
  - Bật tính năng **S3 Bucket Keys** trên cấu hình mã hóa mặc định của S3 Bucket:
    ```bash
    aws s3api put-bucket-encryption --bucket my-finance-lake --server-side-encryption-configuration '{
      "Rules": [{"ApplyServerSideEncryptionByDefault": {"SSEAlgorithm": "aws:kms", "KMSMasterKeyId": "arn:aws:kms:..."}, "BucketKeyEnabled": true}]
    }'
    ```
  - Khi bật S3 Bucket Key, S3 sẽ sinh khóa tạm thời cấp bucket; số lượng cuộc gọi KMS API giảm tới **99%** (từ 120 triệu xuống còn ~1.2 triệu calls).
  $$\text{Chi phí KMS API sau tối ưu} = \frac{1,200,000}{10,000} \times 0.03\$ = \mathbf{3.60\$/\text{tháng}}$$
* **Kết quả tiết kiệm**:
  $$\text{Số tiền tiết kiệm} = 360.00\$ - 3.60\$ = \mathbf{356.40\$/\text{tháng}} \quad (\approx \mathbf{4,276\$/\text{năm}})$$
  **Tiết kiệm ngay 99% chi phí KMS API calls** mà không cần thay đổi bất kỳ dòng mã nguồn nào.

---

#### Kịch bản 4: Giảm Tải Băng Thông Internet Bằng CloudFront Edge Caching
* **Bối cảnh thực tế**:
  Trang web phân phối tài liệu hình ảnh trực tiếp từ S3 ra Internet với lưu lượng **60 TB/tháng**.
  $$\text{Phí S3 Data Transfer Out} = 60,000 \text{ GiB} \times 0.09\$ = \mathbf{5,400.00\$/\text{tháng}}$$
  $$\text{Phí S3 GET Requests (150 triệu lượt)} = 150,000 \times 0.0004\$ = 60.00\$$$
  $$\text{Tổng chi phí ban đầu} = \mathbf{5,460.00\$/\text{tháng}}$$
* **Chiến lược tối ưu hóa**:
  - Triển khai **Amazon CloudFront** đứng trước S3 kết hợp **Origin Access Control (OAC)**:
    1. Lưu lượng truyền từ S3 sang CloudFront là **\$0.00 (Hoàn toàn miễn phí)**.
    2. Tỷ lệ trúng bộ nhớ đệm (Cache Hit Ratio) đạt 85%, chỉ 9 TB phải quay về S3.
    3. Đăng ký **CloudFront Security Savings Bundle** nhận chiết khấu 30% trên đơn giá DTO ra Internet (\$0.085 $\rightarrow$ \$0.0595/GiB).
  $$\text{Phí CloudFront DTO (60 TB)} = 60,000 \times 0.0595\$ = 3,570.00\$$$
  $$\text{Phí S3 GET Requests sau giảm tải 85%} = 22,500 \times 0.0004\$ = 9.00\$$$
  $$\text{Tổng chi phí sau tối ưu} = 3,570.00\$ + 9.00\$ = \mathbf{3,579.00\$/\text{tháng}}$$
* **Kết quả tiết kiệm**:
  $$\text{Số tiền tiết kiệm} = 5,460.00\$ - 3,579.00\$ = \mathbf{1,881.00\$/\text{tháng}} \quad (\approx \mathbf{22,572\$/\text{năm}})$$
  **Tỷ lệ tiết kiệm đạt ~34.5%**, trong khi tốc độ mở trang của người dùng nhanh hơn gấp 6 lần.

---

#### Kịch bản 5: Chuyển Đổi Chiến Lược Xóa Cache CloudFront (Invalidation vs Hash Naming)
* **Bối cảnh thực tế**:
  Hệ thống CI/CD tự động deploy frontend trung bình 5 lần/ngày. Mỗi lần deploy, script gọi invalidation từng file riêng lẻ cho 8,000 tệp tin tài nguyên:
  $$\text{Số lượng path tính phí mỗi lần} = 8,000 - 1,000 \text{ (free)} = 7,000 \text{ paths}$$
  $$\text{Chi phí 1 lần deploy} = 7,000 \times 0.005\$ = 35.00\$$$
  $$\text{Tổng chi phí 1 tháng (150 lần deploy)} = 150 \times 35.00\$ = \mathbf{5,250.00\$/\text{tháng}}$$
* **Chiến lược tối ưu hóa**:
  - Áp dụng kỹ thuật **Content-based Hash Naming** trong Webpack/Vite (ví dụ: `main.d41d8c.js`). Khi có code mới, tên file tự thay đổi, CloudFront tự động kéo file mới.
  - Script deploy CI/CD chỉ gửi duy nhất 1 lệnh invalidate cho file HTML gốc: `aws cloudfront create-invalidation --distribution-id XXX --paths /index.html`.
  - Toàn bộ 150 lần deploy chỉ tiêu tốn 150 paths, nằm trọn vẹn trong **1,000 paths miễn phí hàng tháng của AWS (\$0.00)**.
* **Kết quả tiết kiệm**:
  $$\text{Số tiền tiết kiệm} = \mathbf{5,250.00\$/\text{tháng}} \quad (\approx \mathbf{63,000\$/\text{năm}})$$
  **Loại bỏ 100% chi phí phát sinh xóa cache lãng phí**.

---

## 7. Khắc Phục Sự Cố Thực Tế (Troubleshooting Guide)

| Vấn đề (Problem) | Nguyên nhân khả dĩ (Possible Causes) | Các bước điều tra (Investigation Steps - Metrics/Logs) | Giải pháp xử lý (Solution) | Biện pháp phòng ngừa (Prevention) |
| :--- | :--- | :--- | :--- | :--- |
| **Lỗi `HTTP 403 Forbidden` khi truy cập tệp tin trên S3** | 1. Bật tính năng S3 Block Public Access.<br>2. S3 Bucket Policy thiếu quyền cho phép.<br>3. File mã hóa bằng KMS nhưng caller thiếu quyền `kms:Decrypt`. | 1. Kiểm tra tab Permissions -> Block Public Access.<br>2. Xem Bucket Policy.<br>3. Xem CloudTrail log sự kiện `AccessDenied`. | Thêm quyền đọc trong Bucket Policy và cấp quyền giải mã KMS CMK cho IAM Principal. | Kiểm tra quyền truy cập bằng công cụ **IAM Policy Simulator** trước khi release. |
| **Lỗi `CORS (Cross-Origin Resource Sharing)` trên trình duyệt** | S3 bucket chưa cấu hình chính sách CORS cho phép domain của trang web gọi chéo tài nguyên. | Mở Developer Tools trên trình duyệt xem thông báo lỗi `No 'Access-Control-Allow-Origin' header is present`. | Vào S3 Bucket -> Permissions -> Thêm cấu hình CORS JSON cho phép Origin của website và phương thức `GET/PUT`. | Khai báo CORS chuẩn trong Terraform/CloudFormation khi tạo bucket. |
| **Người dùng qua CloudFront vẫn thấy nội dung cũ sau khi cập nhật S3** | Bản sao cũ vẫn đang được lưu trong bộ nhớ đệm **Edge Cache** của CloudFront do chưa hết thời hạn TTL. | Kiểm tra thông số Cache Behavior (Min TTL, Max TTL, Default TTL) trên CloudFront. | Tạo lệnh **Cache Invalidation** cho đường dẫn `/index.html` hoặc `/*` để xóa cache tức thì. | Đặt tên file kèm mã băm phiên bản (Hash Naming) thay vì ghi đè tệp tin cũ. |
| **Lỗi `CloudFront 502 Bad Gateway` hoặc `504 Gateway Timeout`** | • Chứng chỉ SSL/TLS trên Origin (ALB/EC2) đã hết hạn hoặc không khớp tên miền.<br>• Máy chủ Origin bị quá tải hoặc Security Group chặn dải IP của CloudFront. | 1. Xem CloudWatch Metric **`5xxErrorRate`** trên CloudFront.<br>2. Kiểm tra log web server trên Origin (Nginx/Apache error log). | Cập nhật chứng chỉ SSL hợp lệ trên Origin và tăng tham số `Origin Response Timeout` trên CloudFront. | Sử dụng **AWS Certificate Manager (ACM)** để chứng chỉ tự động gia hạn trước khi hết hạn. |
| **Lỗi `SlowDown / HTTP 503` khi tải dữ liệu S3 với lưu lượng khổng lồ** | Tốc độ request vượt quá giới hạn phân vùng prefix của S3 (**3,500 PUT/POST/DELETE và 5,500 GET requests/giây trên mỗi prefix**). | Xem CloudWatch Metric **`5xxErrors`** trên S3 bucket. | 1. Phân tán các tệp tin sang nhiều prefix khác nhau (ví dụ dùng hash prefix `bucket/a1b2/...`).<br>2. Đặt CloudFront phía trước để hứng tải. | Thiết kế cấu trúc thư mục phân tán prefix ngay từ ban đầu cho các hệ thống Big Data. |
| **Tốc độ upload tệp tin lớn lên S3 bị chậm hoặc rớt kết nối** | Đang tải file lớn đơn luồng thông thường qua khoảng cách địa lý xa. | Kiểm tra kích thước tệp tin (> 100 MB). | Bật tính năng **Multi-part Upload** đa luồng và kích hoạt **S3 Transfer Acceleration**. | Cấu hình AWS CLI với tham số tối ưu `max_concurrent_requests = 20`. |

---

## 8. Tóm Tắt và Danh Mục Kiểm Tra Kiến Thức (Summary & Learning Checklist)

### 7 Nguyên Tắc Kiến Trúc "Sống Còn" Của Amazon S3 & CloudFront (Golden Rules)
1. **Bảo mật Origin bằng CloudFront OAC**:  
   Tuyệt đối không mở S3 Bucket ra Public Internet; luôn bật tính năng **Block Public Access** và khóa chặt truy cập vào bucket chỉ cho phép duy nhất CloudFront thông qua **Origin Access Control (OAC)**.
2. **Quy tắc dọn dẹp Multipart dở dang**:  
   Luôn luôn kích hoạt quy tắc S3 Lifecycle Rule `AbortIncompleteMultipartUpload` (thời hạn 7 ngày) trên mọi bucket để ngăn ngừa rò rỉ ngân sách cho dữ liệu rác.
3. **Tiết kiệm 99% phí KMS với S3 Bucket Keys**:  
   Bất kỳ khi nào sử dụng mã hóa **SSE-KMS** trên S3, bắt buộc phải tích chọn bật tính năng **S3 Bucket Keys** để giảm 99% chi phí gọi KMS API.
4. **Phân tầng lưu trữ thông minh**:  
   Với dữ liệu Data Lake có mô hình truy cập ngẫu nhiên, luôn ưu tiên sử dụng **S3 Intelligent-Tiering** để tối ưu chi phí mà không lo bị tính phí phạt truy xuất dữ liệu.
5. **Cạm bẫy kích thước 128 KB trên S3 IA**:  
   Không chuyển đổi các tệp tin nhỏ hơn 128 KB sang **S3 Standard-IA** hoặc **One Zone-IA** vì AWS sẽ tự động làm tròn dung lượng tính tiền lên 128 KB cho mỗi file.
6. **Lựa chọn đúng công cụ Edge Compute**:  
   - Cần URL Rewrite, Header Manipulation, kiểm tra token đơn giản dưới 1ms $\rightarrow$ Chọn **CloudFront Functions**.  
   - Cần Server-Side Rendering (SSR), thay đổi kích thước ảnh, gọi API bên thứ ba $\rightarrow$ Chọn **Lambda@Edge**.
7. **Chiến lược Invalidation không tốn phí**:  
   Sử dụng mã băm phiên bản (Hash Naming) cho các file tĩnh và chỉ thực hiện Invalidate file gốc `/index.html` để nằm trọn trong hạn mức 1,000 paths miễn phí mỗi tháng.

---

### Danh Mục Kiểm Tra Kiến Thức Cốt Lõi (Learning Checklist)
- [ ] Phân biệt 8 lớp lưu trữ S3: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive, và S3 Express One Zone.
- [ ] Nắm vững quy tắc chuyển tầng Lifecycle: Tối thiểu 30 ngày đối với Standard-IA / One Zone-IA, nhưng được phép 0-day đối với Glacier Flexible / Deep Archive; chuyển tầng chỉ đi một chiều đi xuống (không thể chuyển từ One Zone-IA ngược lên Standard-IA).
- [ ] Hiểu rõ thời gian lưu trữ tối thiểu (Minimum Storage Duration): Standard (0s), Standard-IA & One Zone-IA (30 ngày), Glacier Instant (90 ngày), Glacier Flexible (90 ngày), Glacier Deep Archive (180 ngày).
- [ ] Nắm vững cấu hình S3 Lifecycle Abort Incomplete Multipart Uploads (7 ngày) để tránh rò rỉ chi phí ẩn cho các part dở dang.
- [ ] Phân biệt 3 cơ chế cấp quyền truy cập tạm thời: CloudFront Signed URLs (1 file đơn lẻ/Trusted Key Groups), CloudFront Signed Cookies (nhiều file streaming không đổi URL), S3 Presigned URLs (truy cập trực tiếp S3 GET/PUT).
- [ ] Nắm vững S3 Object Lambda: Biến đổi dữ liệu hoặc ẩn danh PII động theo thời gian thực mà không nhân đôi dung lượng bucket.
- [ ] Phân biệt các mô hình bảo mật: S3 Object Lock (Compliance vs Governance vs Legal Hold), S3 Glacier Vault Lock Policy (khóa bất biến WORM 24h).
- [ ] Hiểu rõ 4 mô hình mã hóa S3: SSE-S3 (AES-256), SSE-KMS (KMS CMK + S3 Bucket Keys tiết kiệm 99%), SSE-C (Customer keys), và Client-Side Encryption (CSE).
- [ ] Nắm vững S3 Storage Lens Dashboard cấp Organizations để rà soát bucket rủi ro không bật Versioning.
- [ ] Hiểu rõ giới hạn của S3 Storage Class Analysis: Chỉ khuyến nghị chuyển Standard sang Standard-IA.
- [ ] Nắm vững S3 Requester Pays: Bên yêu cầu tự trả phí request và phí Data Transfer Out.
- [ ] Hiểu cách phân quyền mở rộng: S3 Access Points (VPC-only endpoint) và S3 Access Grants tích hợp IAM Identity Center.
- [ ] Nắm vững S3 Glacier Expedited Retrieval (1–5 phút) và Provisioned Retrieval Capacity đảm bảo băng thông lúc khẩn cấp.
- [ ] Hiểu cơ chế cache CloudFront: Cache-Control: max-age=0/no-cache, Cache Invalidation vs File Versioning (Hash Naming), và Georestriction.
- [ ] Nắm vững quy tắc Route 53 Alias trỏ S3 Website: Tên bucket BẮT BUỘC trùng khít FQDN domain, và cấu hình CORS khi tải assets chéo domain.
- [ ] Nắm vững quyền sở hữu Object: `Bucket Owner Enforced` (vô hiệu hóa ACLs), và kiến trúc S3 Event Fan-Out qua SNS/EventBridge.
- [ ] Nắm vững S3 Byte-Range Fetches: Chỉ đọc một đoạn byte đầu (ví dụ 250 byte) thay vì tải toàn bộ file 50 TB.

---

### Liên Kết Nội Bộ và Tài Liệu Tham Khảo (Internal Links)
- 📖 [Ghi Chú Bài Học Chương 12-14: Amazon S3 Toàn Tập](../Lesson_Notes/12_13_14_Amazon_S3_Comprehensive.md)
- 📖 [Ghi Chú Bài Học Chương 15: CloudFront & Global Accelerator](../Lesson_Notes/15_CloudFront_Global_Accelerator.md)
- 📖 [Tài Liệu Chuyên Sâu: Amazon EBS, EFS & Lưu Trữ Đám Mây](./EBS_EFS_Storage.md)
- 📖 [Tài Liệu Chuyên Sâu: AWS KMS, Secrets Manager & Bảo Mật Dữ Liệu](./KMS_Security_Encryption.md)
- 📖 [Tài Liệu Chuyên Sâu: Amazon Route 53 & Hệ Thống DNS Đám Mây](./Route53_DNS.md)
- 📖 [Bảng Thuật Ngữ Kỹ Thuật Đám Mây Toàn Diện](../GLOSSARY.md)
- ⏭️ **Chuyên đề tiếp theo**: [Cân Bằng Tải & Tự Động Co Giãn: Elastic Load Balancing (ELB) & Auto Scaling Group (ASG)](./ELB_and_ASG_High_Availability.md)
