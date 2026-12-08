# Trusted Advisor

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 19 - Security and Compliance for CloudOps  
> **Bài giảng (Lecture):** 261  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27516318)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Trusted Advisor. So it's a service in which you do not need to install anything. It gives you a high level assessment of your AWS account. So on the UI, you will see checks, for example, if you have Amazon EBS public snapshots, RDS public snapshots if you use IAM correctly and so on. And it allows you to analyze your AWS accounts and provides you recommendations on six categories, cost optimization, performance, security, fault tolerance, service limits, and operational excellence. So it's available for free, but if you have the business or enterprise support plan, then you get the full set of checks and on top of it, you get programmatic access to Trusted Advisor using the AWS Support API.

### ⏱️ [00:44 - 01:29]

It also has integration with Security Hub, Config and Compute Optimizer. So if you wanted to automate notifications coming out of Trusted Advisor, for example, if you wanted to get notifications on metrics such as service limit usage, then you could integrate it directly with a CloudWatch alarm and then invoke SNS to get yourself emails as an administrator. You also have the option to use Trusted Advisor with AWS Organizations to get an aggregated view across all your accounts. For this, your organization must have enabled all the features and also have a business enterprise on-ramp or enterprise support plan. So here we have multiple member accounts and each Trusted Advisor will report to the management account.

### ⏱️ [01:29 - 01:46]

Finally, in Trusted Advisor, you need to enable trusted access with AWS Organization in the management account, or whichever account has been named as the delegated administrator account. So that's it for this lecture. I hope you liked it and I will see you in the next lecture.
