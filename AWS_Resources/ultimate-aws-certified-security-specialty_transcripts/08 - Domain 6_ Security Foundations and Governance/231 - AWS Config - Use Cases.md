# AWS Config - Use Cases

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 08 - Domain 6: Security Foundations and Governance  
> **Bài giảng (Lecture):** 231  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35792758)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

So let's talk about a few use cases for Config that can appear in the exam. The first one is to audit IAM policies, and making sure that they are fully compliant, and that they don't give, for example, too much permissions to your users. The second one is to detect whether or not CloudTrail has been disabled, it's very important. You can also detect if EC2 instances are created with unapproved AMIs. You can detect if security groups are open to the public. You can detect if internet gateways are added to unauthorized VPC, so that your VPC that are supposed to remain private will remain private. You can detect if your EBS volumes are encrypted or not, and if your RDS databases are made public.

### ⏱️ [00:42 - 01:28]

So, let's talk about some automation for AWS Config. So, let's talk about expired IAM keys. So with Config, for example, you can define a rule to detect whether or not IAM keys are expired, it's called access-keys-rotated. And in case something is non-compliant, this will trigger Amazon EventBridge, which can in turn invoke a Lambda function to actually do rotate these access keys, or an SNS topic to notify the users, or even to rotate access keys if you wanted to hook your Lambda function to that SNS topic. Another option, as you know for Config, is to use Automated Remediations through SSM Automation. So in case Config is detected to be non-compliant, we can automatically trigger an SSM Automation, which will, for example, rotate our access keys.

### ⏱️ [01:29 - 01:33]

Alright, that's it for Config, I hope you liked it. And I will see you in the next lecture.
