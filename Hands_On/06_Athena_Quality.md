# 06 · Chốt doanh thu khi đối tác gửi lại cả lô

Cuối ngày, cửa hàng nhận tệp gồm mã đơn, ngày bán và số tiền VND. Hợp đồng dữ liệu quy định mỗi mã đơn ứng với một giao dịch bán có số tiền dương. Đối tác có thể gửi lại các dòng giống hệt. Bộ phận kế toán muốn giữ nguyên dữ liệu nhận được để đối soát, đồng thời báo cáo phải đếm mỗi đơn hợp lệ đúng một lần.

**Chuẩn bị.** Tạo một S3 general purpose bucket riêng cho bài 06–07. Giữ Block Public Access và SSE-S3. Trong Athena, dùng SQL workgroup chạy truy vấn theo yêu cầu (on-demand), data source **AwsDataCatalog**, cùng Region với bucket. Dùng workgroup riêng nếu workgroup hiện tại áp đặt vị trí kết quả dùng chung. Đặt query result location của buổi lab là `s3://TEN-BUCKET/results/`. Cần quyền chạy Athena, tạo và xóa database/table/view trong Glue Data Catalog, đọc/ghi S3 của lab và quyền Lake Formation tương ứng nếu tài khoản dùng dịch vụ này. Chi phí gồm dữ liệu Athena quét, lưu trữ/request S3 và Data Catalog tùy mức sử dụng.

## 1. Kiểm tra lô đầu vào

Tải đúng [orders.csv](data/orders.csv) vào key `raw/orders.csv`. Tệp có sáu dòng, không có header. Trong Athena Query Editor, chạy từng câu SQL riêng. Thay `TEN-BUCKET` bằng tên thật. Dùng database mới của riêng bạn, thay tên `lab_order_data` xuyên suốt hai bài nếu cần.

```sql
CREATE DATABASE lab_order_data;

CREATE EXTERNAL TABLE lab_order_data.raw_orders (
  order_id string,
  sale_day string,
  amount_vnd bigint
)
ROW FORMAT DELIMITED FIELDS TERMINATED BY ','
STORED AS TEXTFILE
LOCATION 's3://TEN-BUCKET/raw/';

SELECT count(*) AS raw_rows,
       count(DISTINCT order_id) AS distinct_ids,
       sum(amount_vnd) AS raw_total
FROM lab_order_data.raw_orders;
```

**Mốc kiểm tra:** 6 dòng, 5 mã đơn, tổng thô 400.000 VND. Nếu sai, kiểm tra prefix `raw/` có chứa thêm tệp, header hoặc kết quả truy vấn hay không.

## 2. Tìm nguyên nhân và tính lại

```sql
SELECT order_id, count(*) AS copies
FROM lab_order_data.raw_orders
GROUP BY order_id HAVING count(*) > 1;

SELECT order_id, amount_vnd FROM lab_order_data.raw_orders
WHERE amount_vnd IS NULL OR amount_vnd <= 0;

CREATE VIEW lab_order_data.clean_orders AS
SELECT DISTINCT order_id, sale_day, amount_vnd
FROM lab_order_data.raw_orders
WHERE amount_vnd > 0;

SELECT sale_day, count(*) AS orders, sum(amount_vnd) AS revenue_vnd
FROM lab_order_data.clean_orders
GROUP BY sale_day ORDER BY sale_day;
```

| Kiểm tra | Kết quả kỳ vọng |
|---|---|
| Đơn lặp / đơn sai số tiền | A101 xuất hiện hai lần / A104 có số tiền −5.000 |
| Ngày 2026-11-01 | 2 đơn, 200.000 VND |
| Ngày 2026-11-02 | 2 đơn, 130.000 VND |

## 3. Diễn tập nạp lại

Sao chép chính tệp nguồn thành `raw/orders-replay.csv` trong S3. Tắt **Reuse query results** cho các phép đo rồi chạy lại truy vấn đếm nguồn và báo cáo theo ngày. **Đạt** khi nguồn tăng lên 12 dòng, tổng thô 800.000 VND, còn báo cáo giữ nguyên 4 đơn, tổng cộng 330.000 VND. Nếu chỉ upload lại cùng object key, bảng vẫn đọc một object hiện tại và phép thử chưa tái hiện việc giao hai bản.

**Đổi yêu cầu.** Ngày mai, hai dòng cùng mã đơn có số tiền khác nhau. Vì `DISTINCT` xét cả ba cột, báo cáo hiện tại sẽ tính cả hai. Để phát hiện, nhóm dữ liệu hợp lệ theo `order_id` và kiểm tra `HAVING count(DISTINCT amount_vnd) > 1`. Hãy giải thích vì sao nên cách ly mã mâu thuẫn hoặc yêu cầu sequence/version từ nguồn trước khi chọn bản đúng.

**Dọn dẹp.** Xóa riêng `raw/orders-replay.csv`. Nếu làm tiếp [bài 07](07_Athena_Parquet.md), giữ bảng, view và bucket. Nếu dừng ở đây, lần lượt chạy `DROP VIEW lab_order_data.clean_orders`, `DROP TABLE lab_order_data.raw_orders`, `DROP DATABASE lab_order_data`. Xóa workgroup riêng nếu đã tạo, làm rỗng rồi xóa bucket lab. Nếu đã đổi query result location của phiên làm việc, khôi phục cấu hình cũ. [Chuyên đề Athena và Glue](../AWS_Services/Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md)
