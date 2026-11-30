# 01 · Ai được đọc báo cáo doanh thu?

Nhóm BI biết chính xác đường dẫn báo cáo hằng ngày. Họ cần đọc object dưới `curated/`. Dữ liệu gốc dưới `raw/` và thao tác ghi thuộc trách nhiệm của nhóm nạp dữ liệu. Hãy kiểm tra một identity policy trước khi đề xuất gắn nó vào role.

**Chuẩn bị.** Dùng Bash trong CloudShell với quyền `iam:SimulateCustomPolicy`. Bucket trong ARN dưới đây là giả định. Simulator đánh giá policy được truyền vào, không gửi yêu cầu tới S3.

## Thực hành

1. Dự đoán kết quả khi đọc và ghi ở từng prefix. Sau đó tạo policy trong thư mục tạm của phiên shell.

```bash
lab_dir=$(mktemp -d)
cat > "$lab_dir/bi-read.json" <<'JSON'
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::lab-orders-example/curated/*"
  }]
}
JSON
```

2. Mô phỏng hai thao tác cho từng đường dẫn.

```bash
for prefix in curated raw; do
  aws iam simulate-custom-policy \
    --policy-input-list "file://$lab_dir/bi-read.json" \
    --action-names s3:GetObject s3:PutObject \
    --resource-arns "arn:aws:s3:::lab-orders-example/$prefix/day.csv" \
    --query 'EvaluationResults[].[EvalActionName,EvalResourceName,EvalDecision]' --output table
done
```

| Thao tác | curated/day.csv | raw/day.csv |
|---|---|---|
| GetObject | allowed | implicitDeny |
| PutObject | implicitDeny | implicitDeny |

3. Giả sử nhóm đổi tên thư mục thành `reports/`. Đổi riêng prefix ở lệnh mô phỏng, giữ policy ban đầu. Lần đọc mới phải trả về `implicitDeny`. Sửa prefix tương ứng trong policy và chạy lại để thấy quyền đọc được khôi phục. Trong tài khoản thật, bucket policy, SCP và quyền KMS (nếu dùng SSE-KMS) cũng có thể ảnh hưởng kết quả.

**Câu hỏi ôn thi.** Nếu công cụ BI phải liệt kê các tệp trước khi đọc, cần bổ sung gì? **Tự đối chiếu:** thêm `s3:ListBucket` trên ARN của bucket và điều kiện `s3:prefix` giới hạn vào đường dẫn báo cáo. Giữ `s3:GetObject` trên ARN của object.

**Dọn dẹp.** Xóa tệp bằng `rm -- "$lab_dir/bi-read.json"`, sau đó `rmdir -- "$lab_dir"`. Bài chỉ mô phỏng IAM, không tạo bucket hay role. [IAM trong repo](../AWS_Services/IAM_Identity_and_Access_Management.md) · [AWS CLI Policy Simulator](https://docs.aws.amazon.com/cli/latest/reference/iam/simulate-custom-policy.html)
