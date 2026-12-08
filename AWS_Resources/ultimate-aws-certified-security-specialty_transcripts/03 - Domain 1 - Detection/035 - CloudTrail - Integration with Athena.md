# CloudTrail - Integration with Athena

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 035  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/39027740)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So here's a quick lecture, but it is possible to integrate CloudTrail with Athena. So the idea is that you're going to use Athena directly to query CloudTrail logs stored in Amazon S3, for example, to analyze activity for security and compliance. So the idea is that the Athena table you want can be directly created from the CloudTrail console, and then you specify in which S3 bucket location you want your logs to be stored. So once you have the event history, you create the filter you want, then you click on Create Athena Table, and then you specify the S3 bucket and you will be able to query all your CloudTrail data within Athena. So that's it, that was short, but I hope you liked it, and I will see you in the next lecture.
