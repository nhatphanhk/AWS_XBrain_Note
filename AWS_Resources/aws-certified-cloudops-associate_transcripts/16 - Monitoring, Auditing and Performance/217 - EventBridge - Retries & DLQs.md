# EventBridge - Retries & DLQs

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 16 - Monitoring, Auditing and Performance  
> **Bài giảng (Lecture):** 217  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218059)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's talk about retries and DLQs in EventBridge. So sometimes events cannot be delivered to a target due to several problems, for example, the target is not available or you have network issues. In that case, you can define a retry policy on EventBridge by configuring either a period of time, for example, 24 hours as a default and how many retry attempts you want, the default is 185. So that means that 185 times the event will be tried to be redelivered to the target. Then in case all of this doesn't work, so within the lifetime and within the retry attempts, then the undelivered events will be sent to a Dead Letter Queue using SQS for later processing and you have access to that place to reprocess your events if you need to.

### ⏱️ [00:46 - 00:53]

And that's it, that's what you need to know for EventBridge for retries and Dead Letter Queues. I hope you liked it and I will see you in the next lecture.
