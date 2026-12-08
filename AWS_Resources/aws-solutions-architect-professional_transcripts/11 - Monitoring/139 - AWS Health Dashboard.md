# AWS Health Dashboard

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 139  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881883)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So let's talk about how we can get events out of AWS Health. So the Health Dashboard, which used to be called Personal Health Dashboards, show you all your events for your account, and you can also get an organization web view using AWS Organizations. And what's going to happen is that anything happening in the Health Service is going to go into EventBridge. So we can react to any of these events. For example, when an EC2 instance is scheduled for maintenance, it will originate from the AWS Health Service, go into EventBridge. So we get different types of events. We get the account events, for example, around your resources, such as your EC2 instances that are impaired and so on, or public events, such as, for example, a regional service status because a region is down or a service in a region is not working as well as it should.

### ⏱️ [00:47 - 01:08]

So the use cases, of course, is to send notifications, to capture event information, to take corrective action. So out of EventBridge, we can run any kind of automations because we can send data into Lambda, SNS, SQS, or you can use the data stream. And through Lambda, we can get as many integrations as we want as well. So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
