# Amazon Inspector - EC2 Setup

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 229  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37936042)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:55]

So now let's have a detailed look at how we can enable Amazon Inspector for your EC2 instances. So it turns out that, first you must have the SSM Agent for your EC2 instance. That's because the Amazon Inspector service actually leverages behind the scene the Systems Manager service and for your EC2 instance to be managed by the Systems Manager service, of course, step one is to have the SSM agent. But step two is also to have either an IAM role that has SSM or Systems Manager permissions or enable default host management configuration. So that your EC2 instance can become a managed instance of Systems Manager. Once this is done and that your instance is capable of communicating with a Systems Manager endpoint, either the public one or a private one using a PrivateLink, then Amazon Inspector can analyze the inventory results of the SSM Agent, and give you recommendations on your EC2 instance.

### ⏱️ [00:55 - 01:00]

So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
