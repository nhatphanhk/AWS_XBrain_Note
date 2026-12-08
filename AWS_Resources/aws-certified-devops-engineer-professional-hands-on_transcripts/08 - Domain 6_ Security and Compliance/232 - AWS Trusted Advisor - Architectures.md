# AWS Trusted Advisor - Architectures

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 232  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37936070)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So let me show you a few architectures for Trusted Manager. So for example, we have events that happen whenever we have low utilization of our EC2 instances. That means that the 14-day average CPU utilization is extremely low. So this means that probably the EC2 instance is not using anything and that it's probably costing us some money for no purpose. In that case, of course, an event will be happening in EventBridge and we can send a message into an SNS topic, or we could trigger a Lambda function for some automation. Another way we can use Trusted Advisor is to monitor service quotas. So around 50 plus service quotas are supported in Trusted Advisor, but not all of them. There is for that the Service Quotas console.

### ⏱️ [00:44 - 01:08]

But nonetheless, for example, you have the EC2 on-demand instances limits and you're going to get different notifications if you reach, say 80% of the limit or 100% of the limit. But nonetheless, this will trigger, again, a message in Amazon EventBridge and from there you can do whatever you want. So that's it, just to give you a couple of ideas of how Trusted Advisor can be used. I hope you liked it, and I will see you in the next lecture.
