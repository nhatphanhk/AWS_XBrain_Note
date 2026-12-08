# AWS Abuse Report

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 04 - Domain 2 - Incident Response  
> **Bài giảng (Lecture):** 061  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35751456)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's talk about the AWS abuse reports. So if you suspect that some AWS resources are used for abusive or illegal purposes, then you can create an abuse report. So that could be for anything such as spam, port scanning, DDoS attacks, intrusion attempts, hosting prohibited content, or distributing malware. In that case, you just contact the AWS Trust and Safety Team with all the details and they will take care of it. So for example, you notice that a hacker as part of an account is sending you spam emails and you detect it's coming from AWS because the IP range belongs to AWS. Therefore, you can create an abuse report with a Trust and Safety Team. And if your AWS resources are used for illegal activity, you will receive an email and you will be notified by the AWS Health Dashboard.

### ⏱️ [00:49 - 01:45]

So there, you can respond and explain how you're preventing this. And if you don't respond within 24 hours, AWS might suspend your AWS account. So let's go through an example. So we have the Trust and Safety Team that is creating an abuse alert because some resources within your account have been declared as abusive. Therefore, you're going to get a notification in the AWS Health Dashboard and an event is going to be generated in EventBridge. For example, this one is a DOS report, so it's called AWS_ABUSE_DOS_REPORT. Then for example, from EventBridge, for any kind of health dashboard types of notification, you can send data into an SNS topic, which will then send an email to an administrator. The types of notifications your account can receive are, for example, for DDoS abuse report, for spam or email abuse reports, for other type of abuse, for exposed AWS credentials detected, or for scheduled account changes.

### ⏱️ [01:45 - 01:54]

All these can come from the health dashboard and will be in Amazon EventBridge. Alright, so that's it for this lecture. I hope you liked it and I will see you in the next lecture.
