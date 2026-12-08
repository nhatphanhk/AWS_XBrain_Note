# Config - Remediation Examples

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 16 - Monitoring, Auditing and Performance  
> **Bài giảng (Lecture):** 229  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218019)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Okay, so now let's see some examples of how to use Config and remediations. So let's say we want to disable incoming SSH traffic on all our EC2 instances. Say we have an EC2 instance with port 22 open. We define a Config rule and then the resource itself, the security group will be marked as non-compliant. From then, we know we can invoke an SSM automation. So we're going to trigger it from Config and we're going to use the one provided by AWS out of the box called the AWS-DisableIncomingSSHOnPort22, which is going to disable the port on the security group. And this is done all out of the box from Config. Here's another example. We can enable logging on an S3 bucket. So again, Config will have a rule to monitor the non-compliant S3 buckets.

### ⏱️ [00:45 - 01:01]

And if one is non-compliant, we'll trigger an SSM automation again out of the box named AWS-ConfigureS3BucketLogging, in which we're going to enable logging on the bucket and we'll be good to go. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
