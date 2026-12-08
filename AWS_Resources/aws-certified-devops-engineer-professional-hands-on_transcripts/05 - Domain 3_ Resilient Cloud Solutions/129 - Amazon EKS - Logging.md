# Amazon EKS - Logging

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 129  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37903988)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So a little bit of extra information on Amazon EKS regarding logging and metrics. So there is the option to have logging enabled for your control plane. And the control plane gives you information around for example, the API server, the audit, the authenticator, the controller manager and the scheduler. So these are all the logs of EKS itself which tells you how EKS is doing. And so there is a native integration between Amazon EKS and CloudWatch Logs for that purpose. And you can also select which type of logs you want into CloudWatch Logs. But if you wanted to get nodes and containers logging, it is a little bit different. So let's say you have EKS node running several containers, and you wanna be able to send the logs to CloudWatch Logs.

### ⏱️ [00:48 - 01:27]

So if you install the CloudWatch agent, it's actually going to give you metrics information into CloudWatch. Instead, to get the logs, you must use Fluent Bit or Fluentd log drivers to send the logs into CloudWatch Logs. And these container logs will be streamed into CloudWatch automatically. Now, once you have the logs in CloudWatch and the metrics in CloudWatch metrics, then you can use the CloudWatch Container Insights to get a dashboarding facility to have monitoring for your nodes, your pods, your tasks and your services. And that can be really helpful. Okay, so that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
