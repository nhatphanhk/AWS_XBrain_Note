# 07 · Giảm dữ liệu cần đọc cho báo cáo một ngày

Kế toán chỉ mở báo cáo của một ngày. Dữ liệu nguồn là CSV chung nhiều ngày, còn view làm sạch ở bài 06 phải đọc lại nguồn mỗi lần chạy. Hãy tạo một bản Parquet chia theo ngày, rồi kiểm tra Athena chọn những partition nào cho báo cáo.

**Điều kiện đầu vào.** Hoàn thành [bài 06](06_Athena_Quality.md) và giữ tài nguyên. View `lab_order_data.clean_orders` phải cho 4 đơn hợp lệ, tổng 330.000 VND. Dùng cùng SQL workgroup, quyền Glue/Athena/S3 và nơi lưu kết quả trong bucket riêng. Tắt **Reuse query results**. CTAS phát sinh một lượt quét nguồn và ghi bản sao dữ liệu vào S3.

1. Chạy truy vấn gốc. Ghi `revenue_vnd` và **Data scanned** trong thống kê của lần chạy.

```sql
SELECT sum(amount_vnd) AS revenue_vnd
FROM lab_order_data.clean_orders
WHERE sale_day = '2026-11-02';
```

2. Tạo bảng vật lý bằng **CREATE TABLE AS SELECT (CTAS)**. Đặt cột partition cuối danh sách SELECT. Khi để Athena chọn vị trí đích, có thể tìm đường dẫn thực tế trong thuộc tính **Location** của bảng ở Glue. Ghi lại đường dẫn để dọn sau bài.

```sql
CREATE TABLE lab_order_data.daily_orders
WITH (format = 'PARQUET', partitioned_by = ARRAY['sale_day']) AS
SELECT order_id, amount_vnd, sale_day
FROM lab_order_data.clean_orders;

SHOW PARTITIONS lab_order_data.daily_orders;
```

3. Kiểm tra kế hoạch đọc và kết quả bằng hai câu SQL riêng.

```sql
EXPLAIN
SELECT sum(amount_vnd) AS revenue_vnd
FROM lab_order_data.daily_orders
WHERE sale_day = '2026-11-02';

SELECT sum(amount_vnd) AS revenue_vnd
FROM lab_order_data.daily_orders
WHERE sale_day = '2026-11-02';
```

**Đạt** khi bảng có hai partition ngày, kế hoạch lọc `sale_day` xuống `2026-11-02` và cả hai phiên bản báo cáo ngày này đều trả 130.000 VND. Bỏ điều kiện `WHERE` trong cả EXPLAIN và truy vấn, rồi đối chiếu kế hoạch và tổng 330.000 VND. So sánh **Data scanned** của các lần chạy thật. Với bốn giao dịch, metadata của Parquet có thể lớn hơn CSV. Dùng kế hoạch và số tiền để nghiệm thu, ghi số byte thực đo để thảo luận chi phí trên dữ liệu lớn.

**Đổi yêu cầu.** Khi có đơn mới trong `raw/`, view ở bài 06 sẽ đọc dữ liệu mới. Bảng CTAS giữ ảnh chụp tại thời điểm chạy. Nếu pipeline phải xử lý lại một ngày đến muộn, cần thay dữ liệu của đúng ngày hoặc dùng cơ chế cập nhật theo khóa. Chạy `INSERT INTO` lặp lại cùng lô có thể nhân đôi doanh thu.

**Dọn dẹp.** Chạy riêng từng lệnh trong Athena theo thứ tự bên dưới. Xác nhận **Location** đã ghi nằm trong bucket lab. DROP TABLE của bảng external xóa metadata, các file Parquet và query result vẫn nằm trên S3. Xóa workgroup riêng nếu đã tạo, làm rỗng và xóa bucket lab để dọn cả `raw/`, kết quả truy vấn và dữ liệu CTAS. Khôi phục query result location nếu đã đổi.

```sql
DROP TABLE lab_order_data.daily_orders;
DROP VIEW lab_order_data.clean_orders;
DROP TABLE lab_order_data.raw_orders;
DROP DATABASE lab_order_data;
```

[AWS về CTAS và partition](https://docs.aws.amazon.com/athena/latest/ug/create-table-as.html) · [Các lưu ý khi chạy lại CTAS](https://docs.aws.amazon.com/athena/latest/ug/ctas-considerations-limitations.html)
