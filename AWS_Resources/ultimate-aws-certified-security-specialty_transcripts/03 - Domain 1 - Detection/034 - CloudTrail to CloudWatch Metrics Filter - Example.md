# CloudTrail to CloudWatch Metrics Filter - Example

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 034  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35792836)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So let's say we have the use case of detecting whether or not we start too many EC2 instances at a time. The best way to actually implement this architecture is to use CloudTrail and CloudWatch metrics filter, how? Well, from CloudTrail, we know we can stream all the API calls being made into CloudWatch Logs, and from CloudWatch Logs, we can define a metrics filter and we can set a threshold, for example, and look for the EC2 StartInstances API call and say that we want to trigger a CloudWatch alarm when we detect that metric to be above 30, and from there, maybe go into an SNS topic, and we can alert the security team because too many instances are started at a time.

### ⏱️ [00:43 - 01:01]

So the advantage of using CloudTrail with metrics filter is that you have the ability to be able to set thresholds on a specific period for detection of API calls, and that really enhances the CloudTrail feature, so that's it. It was a quick lecture, but hopefully that makes sense, and I will see you in the next lecture.
