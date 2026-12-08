# Lambda - Cross-Account File Systems Mounting

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 111  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37903826)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's do a deep dive on how you can mount an EFS file system on a Lambda function when you have a cross-account EFS mounting. So let's assume that the EFS file system and an access point to that file system is in VPC B of account B. So we have our Lambda function in VPC A of account A. And so first of all, to be able to give access to the Lambda function, we need to establish VPC peering. Once VPC peering is established, we need to make sure that the Lambda function has enough permissions to be able to describe the EFS file system, to find the access points, the mount targets, and so on. Then we have the EFS file system policy on the EFS file system in account B which allows the client to mount and to write from another account.

### ⏱️ [00:49 - 01:00]

So the principal has to be the account A, and that's it. That's just a setup. You need to see it once to understand it, but it should make sense. Okay, that's it. I hope you liked it and I will see you in the next lecture.
