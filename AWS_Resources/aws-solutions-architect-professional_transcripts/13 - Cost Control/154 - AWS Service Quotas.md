# AWS Service Quotas

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 13 - Cost Control  
> **Bài giảng (Lecture):** 154  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34783426)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So here comes a brief lecture about AWS Service Quotas. So it's a service that helps you get notifications when you're close to using a service quota value threshold. The idea is that you cannot abuse AWS services and so there are safety quotas. And when you approach them, so that you don't get throttled, you can get notified. For this, you can create CloudWatch alarms directly on top of the Service Quotas console. For example, you're looking for Lambda concurrent executions and you want to get alerted if you are about to approach a threshold, say of 100. So it helps you know as well if you need to request a quota increase or shut down resources before the limit is reached. So from the Service Quotas console, you can create an alarm and it looks like this.

### ⏱️ [00:47 - 01:36]

So the service quota is going to monitor the AWS Lambda quota for concurrent executions in this example. And in case we arrive at 9,000, which is the threshold we set, then we're going to trigger a CloudWatch alarm and can get notified. So here is a way to get usage alarms before you hit a service limit. So the idea is that within a service, it's going to publish usage metrics to the CloudWatch UI. And so you can create a metrics math where you say, hey, you take the usage and you divide it by the service quota of this metric and times 100, which is going to give you a percentage of the quota being used. So this is a capability within CloudWatch. And so if you reach 80% of that, that means you've consumed 80% of your quota and therefore you get an alarm and send it to SNS.

### ⏱️ [01:36 - 01:52]

And then from this, you can request a quota increase. So this is one click. You just click on create CloudWatch alarm in the Service Quotas console and you will have this capability. So that's it, very simple architecture, but one you should know. I hope you liked it and I will see you in the next lecture.
