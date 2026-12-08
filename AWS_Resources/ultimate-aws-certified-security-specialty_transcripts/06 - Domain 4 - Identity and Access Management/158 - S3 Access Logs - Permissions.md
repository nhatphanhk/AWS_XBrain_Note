# S3 Access Logs - Permissions

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 06 - Domain 4 - Identity and Access Management  
> **Bài giảng (Lecture):** 158  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503399)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So here is a quick lecture around the permissions to enable the S3 access logs. So we have a source bucket, and the logs are sent into a destination bucket. The destination bucket must have a bucket policy. And it looks like this. The important thing to note here is that the resource this bucket applies to should be the destination-bucket/*, saying that any path on this bucket should be allowed the operation s3:PutObject as long as the source ARN, so that means the source bucket, the source origin of this request is the ARN of the source bucket on the left-hand side. If you understand this, then you're good to go. It's a simple policy, but you need to see it once. All right, that's it. I hope you liked it.

### ⏱️ [00:44 - 00:46]

And I will see you in the next lecture.
