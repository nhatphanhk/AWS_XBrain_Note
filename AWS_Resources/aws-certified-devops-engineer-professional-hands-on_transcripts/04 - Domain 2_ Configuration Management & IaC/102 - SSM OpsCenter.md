# SSM OpsCenter

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 04 - Domain 2: Configuration Management & IaC  
> **Bài giảng (Lecture):** 102  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37869586)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Now let's talk about OpsCenter in Systems Manager. So OpsCenter allows you to view, investigate and remediate issues in one place. So all the issues will be centralized into Systems Manager. So you can have your security issues from Security Hub, your performance issues, for example, when your DynamoDB table is being throttled or your failures, for example, when an instance has failed to be launched from an auto-scaling group. So the goal of having OpsCenter is to reduce the mean time to resolve issues. So you have OpsItems in the OpsCenter and they represent operational issues or interruption that need investigation and remediation. So it could be an event, a resource, a Config change, a CloudTrail logs, EventBridge and so on.

### ⏱️ [00:44 - 01:35]

And then out of this there are recommendations as to which Runbooks and which automations can help you resolve the issue. So this supports both your EC2 instances and your on-premises managed nodes. So all this data from, for example, CloudWatch and Application Insights, EventBridge, Config, Security Hub, DevOps Guru, and the SSM Incident Manager is going to be aggregated into OpsCenter. We can get notifications and build automations. So here is an example where we are scanning for EBS volumes that are orphaned, so not used for a long time, and then we're going to flag them in OpsCenter as an OpsItem and then delete them. So EventBridge, for example, can everyday invoke a Lambda function, which is going to scan the EC2 service and look for EBS volumes that are over, for example, 45 days old.

### ⏱️ [01:35 - 01:57]

And then if they are over 45 days old, then we create OpsItems directly in OpsCenter. And then from OpsCenter, we can have recommendations such as running a document to either create a snapshot or delete a volume. And these will be run as SSM automations. Okay, so that's it, I hope you liked it and I will see you in the next lecture.
