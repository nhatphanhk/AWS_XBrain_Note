# S3 - Regain Access to Locked S3 Bucket

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 06 - Domain 4 - Identity and Access Management  
> **Bài giảng (Lecture):** 149  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36174462)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So there is a chance you may get locked out of your S3 bucket. How does that work? Well say you define an S3 bucket policy and you deny access to everyone. So deny S3 star, principal star. Literally, once you attach this bucket policy, you cannot do anything. Users cannot access your data, you cannot even change the bucket policy because well, that is an API call on top of your S3 bucket. So what do you do to solve this problem? Well, what you need to do is to delete the S3 bucket policy. But the only thing that doesn't get denied in your account when everything else is being denied, is your AWS account root user, because well, deny statements do not apply to the root user, so therefore using the root user, you can go ahead, safely delete the bucket policy, and create a new one that doesn't lock you out.

### ⏱️ [00:46 - 00:56]

Okay? So just a short lecture. It should make sense but worth saying and that may gain you one point at the exam. All right, that's it. I hope you liked it and I will see you in the next lecture.
