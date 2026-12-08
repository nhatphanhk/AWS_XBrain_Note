# Amazon Macie

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 10 - Security, Identity, and Compliance  
> **Bài giảng (Lecture):** 279  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/45357057)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Now let's talk about Macie. Macie is a fully managed data security and data privacy service that will use machine learning and pattern matching to discover and protect your sensitive data in AWS. More specifically, it will alert you around sensitive data such as personally identifiable information, which is named PII. So very simply, your PII data will be in your S3 buckets and it will be analyzed by Macie which will discover what data can be classified as PII. And then will notify you through EventBridge of the discoveries. Then you can have integrations into an SNS topic, a Lambda functions and so on.

### ⏱️ [00:42 - 01:02]

So Macie in this instance will be used to find the sensitive data in your S3 buckets and that's the only thing it will do. It's just one click to enable it. You just specify the S3 buckets you want to have and that will be it. So that's it for this lecture, very, very short, but that's enough on Macie. I hope you liked it, and I will see you in the next lecture.
