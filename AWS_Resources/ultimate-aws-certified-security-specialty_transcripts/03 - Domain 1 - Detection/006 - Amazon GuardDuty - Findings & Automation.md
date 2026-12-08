# Amazon GuardDuty - Findings & Automation

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 006  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503475)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

So now let's talk about GuardDuty findings. So these findings are going to be pulled, as we said, directly from data sources, for example, CloudTrail logs, VPC Flow logs, or EKS logs. Each finding has a severity value between 1 to 10, so from low to critical. So the finding has a naming convention, which looks like this. You don't need to know it, but it's good to see it once. The ThreatPurpose is the primary purpose of the threat, for example, it's backdoor or CryptoCurrency. The ResourceAffected is which resource is the target, for example, EC2 or Amazon S3. The ThreatFamilyName, for example, NetworkPortUnusual, the DetectionMechanism, so how it was found, for example, TCP, UDP, and the Artifact, for example, a resource that is used in the malicious activity, for example, the DNS.

### ⏱️ [00:41 - 01:24]

So you can generate sample findings in GuardDuty if you wanted to test your automations. So here is an example for EC2 finding types. We have UnauthorizedAccess:EC2/SSHBruteForce, which indicates that someone is trying to access your EC2 instances by using brute force on the SSH port, or CryptoCurrency:EC2/BitcoinTool, which tells you that Bitcoin is being mined on your EC2 instance, for example. Now, for IAM, you have, for example, an IAM user that is stealth and is trying to disable CloudTrail logging, or you have an IAM user which is trying to use the root credentials, these kind of things. For EKS, you also have, for example, malicious IP caller.

### ⏱️ [01:24 - 02:09]

For malware protection finding types, you have, for example, a suspicious file on an EC2 instance that's being executed, or on ECS. For RDS, you're going to have, for example, anomalous behavior when you're trying someone is trying to log into your RDS database. And for Amazon S3, someone is trying to disable account block public access setting or is trying to do penetration testing on Amazon S3 using Kali Linux. So all these things are finding types. Obviously you don't need to know them, but it's good to see the kind of things that GuardDuty may uncover. So once you have uncovered a finding in GuardDuty, you go into the GuardDuty console, and in there you're going to be able to look at which API was invoked to generate this finding.

### ⏱️ [02:09 - 02:59]

So directly within GuardDuty, you can see, for example, we have the root credential usage for IAM user, and we can see which IP address, we can see which API call, for example, here where the SendMessage API call, was used to generate this finding. So you don't need to know anywhere else, and the exam may ask you this. So directly, the API call can be found in GuardDuty. Now, what if you wanted to reply automatically to these findings and not manually? Well, you can generate automated responses. So what's going to happen is that all the GuardDuty findings are sent automatically into EventBridge. And from there, you can build whatever automation you want, for example, send data into an SQS queue, trigger a Lambda function, or invoke an SNS topic, which is in turn going to be able to, for example, send data into Slack or into emails and so on.

### ⏱️ [02:59 - 03:39]

So these events will be published within your account where they originated, but also if you have enabled multi-accounts in GuardDuty, the events are going to be sent into the administrator account. For example, what kind of automation could you build? For example, you want to build an automation where you want to be notified for every high severity notification. Then for example, in EventBridge, you would create a rule, a filter, which says, "Okay, I want high and critical severity," and these events are going to be sent into an SNS topic, which is going to notify by email an administrator. So that's it for findings and automations in GuardDuty. I hope you liked it, and I will see you in the next lecture.
