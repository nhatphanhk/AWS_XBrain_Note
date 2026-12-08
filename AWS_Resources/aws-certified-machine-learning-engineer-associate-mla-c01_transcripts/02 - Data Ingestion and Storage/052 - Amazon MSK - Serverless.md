# Amazon MSK - Serverless

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 02 - Data Ingestion and Storage  
> **Bài giảng (Lecture):** 052  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/45356765)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So, here is another very short lecture called MSK Serverless. And MSK, as we know, we provision a Kafka cluster, and we pay per hour. But with MSK Serverless, we run Apache Kafka on MSK without managing the capacity. And MSK will automatically provision resources, and will scale the compute and storage. So, it makes it very easy for us to understand what's happening. And so, therefore, from a user perspective, all you have to do is to define what topics you want and how many partitions per topic, and you're good to go. In terms of security, you get IAM access control for all clusters. And here's an example pricing. So, you're going to pay 75 cents per cluster per hour, which gives you 558 monthly dollars per cluster.

### ⏱️ [00:45 - 01:04]

Then, you're going to pay a pricing per partition per hour, which is about $1 per partition per month. Then, you're going to pay per storage, per data in and per data out. And that is a different way of seeing pricing on MSK, and maybe a model that works better for you. Okay, that's it, I hope you liked it, and I will see you in the next lecture.
