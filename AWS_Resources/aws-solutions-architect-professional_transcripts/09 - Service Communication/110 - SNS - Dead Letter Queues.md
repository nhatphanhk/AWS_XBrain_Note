# SNS - Dead Letter Queues

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 09 - Service Communication  
> **Bài giảng (Lecture):** 110  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34783322)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Next, we have dead letter queues. So, in case you have exhausted the delivery policy, then the messages that haven't been delivered are going to be discarded, unless we set a dead letter queue. And the DLQ is similar to what we have for SQS. So, DLQ are again, SQS queues or SQS FIFO queues, in case you use SNS FIFO. And they're attached to a subscription, not to a topic. So, let me make it clear. The SNS topic receives messages and we have two subscriptions. We have an email subscription and an HTTP subscription and we can see how these could have issues. For example, if my email server has issues, then you may have a problem or if your HTTP subscription has issue, again, you can have problems.

### ⏱️ [00:45 - 01:04]

So, you can set up a dead letter queue for your email subscription and you can set up another dead letter queue for your HTTP subscription, thus guaranteeing that you can process these messages that were not successful, in case that happens. Okay, so that's it for this lecture. I hope you liked it and I will see you in the next lecture.
