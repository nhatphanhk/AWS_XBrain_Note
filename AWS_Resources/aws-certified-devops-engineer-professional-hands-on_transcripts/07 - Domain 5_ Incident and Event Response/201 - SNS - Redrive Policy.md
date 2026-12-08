# SNS - Redrive Policy

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 07 - Domain 5: Incident and Event Response  
> **Bài giảng (Lecture):** 201  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37933070)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Now, let's talk about Amazon SNS and the dead letter queues. So the idea is that you may have multiple subscribers to an SNS topic, for example, an HTTP endpoint or a Lambda function. And sometimes the delivery is not successful. That means that the messages are being retried, retried, retried, but then it doesn't work still. So the delivery retries have been exhausted. And what's going to happen is that the message is discarded, unless you set a dead letter queue, or DLQ. So for this, you set a redrive policy, and you say, "Hey, if the message is discarded, instead please send it to a dead letter queue. So it turns out that you define one dead letter queue, one redrive policy per subscription on your SNS topic.

### ⏱️ [00:45 - 01:02]

So it's not one DLQ for your SNS topic, it's per subscription. So that means that your HTTP endpoint subscription will have its own DLQ, and then your Lambda subscription is also going to have its own DLQ. And that's it. I hope you liked it, and I will see you in the next lecture.
