# Lambda & CloudWatch Events / EventBridge

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 271  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730484)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:28]

So now let's talk about how we can integrate CloudWatch Events or EventBridge with Lambda. So two ways, number one is to do a serverless CRON or a rate. So we're going to create an EventBridge Rule, and then every, for example, one hour it's going to trigger our Lambda function to perform a task. Or we can create a CodePipeline EventBridge Rule, for example to detect every time CodePipeline State Changes, and on State Changes is going to invoke our Lambda function to perform a task. Very simple idea, but let's see how we can do it in the hands-on.
