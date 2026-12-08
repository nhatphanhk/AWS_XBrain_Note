# S3 Replication Time Control (RTC)

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 10 - Amazon S3 Introduction  
> **Bài giảng (Lecture):** 142  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218291)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Let's also talk about Amazon S3 Replication Time Control or RTC. So it's a feature of Amazon S3 replication that guarantees replication speed. So the guarantee is that if you enable this option, 99.99% of the new objects will be replicated within 15 minutes. That provides you predictable, and auditable replication time. So it's for companies that require this kind of precision, it will publish CloudWatch metrics for you to monitor and give you alerts if your replication falls behind. You can also replicate to the same or different AWS region, and this most likely helps you meet compliance or business requirements.

### ⏱️ [00:44 - 01:01]

To enable this option, you have an extra cost and it's going to be one extra cost per gigabyte for the replication. But in case you need a Replication Time Control, then you know this option exists and you can propose it at the exam. Alright, that's it. I hope you liked it and I will see you in the next lecture.
