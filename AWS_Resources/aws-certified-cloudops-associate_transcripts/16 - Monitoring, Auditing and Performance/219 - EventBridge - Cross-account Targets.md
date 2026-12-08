# EventBridge - Cross-account Targets

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 16 - Monitoring, Auditing and Performance  
> **Bài giảng (Lecture):** 219  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218041)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So now, let's talk about how we can use EventBridge to send data across different accounts. So let's take the example that we want to have an EventBridge bus as a target. So we want to send from the source account bus to the destination account bus. So here, first of all, on your source account bus, you need to have an IAM role. And this role must allow events put events to be sent to the destination account bus. So, this is from the source account. And on the destination account, you also have a resource-based policy, this time allowing the root user of the source account to do put events on our own event bus from the destination account. So it's a classic security issue, but the source account must allow, of course, to send events to target accounts and a target account must allow the receiving of the events from the source account.

### ⏱️ [00:51 - 01:29]

It's a very similar process in case you have other services as targets. So here, we have an EventBridge bus sending into an SQS queue of a destination account. Here, we're going to need an IAM role and this role must allow the send message operation into the queue of the destination accounts and the destination account queue must have a resource-based policy allowing, again, the other account to send messages into the queue. And this is valid for SQS, SNS, Lambda, API Gateway, or Kinesis Data Streams that all support resource-based policy. All right, that's it. I hope you liked it. And I will see you in the next lecture.
