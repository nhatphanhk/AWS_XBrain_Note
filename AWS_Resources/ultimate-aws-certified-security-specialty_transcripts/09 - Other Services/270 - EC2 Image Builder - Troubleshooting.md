# EC2 Image Builder - Troubleshooting

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 09 - Other Services  
> **Bài giảng (Lecture):** 270  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36238316)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So here is a quick lecture on EC2 Image Builder troubleshooting. So in case you have an EC2 Image Builder but then you get Access Denied Status 403 on an S3 bucket, then the reasons may be that the instance profile attached to your EC2 Image Builder doesn't have the required permission, or that it's missing the missing permissions to actually perform logging into Amazon S3. So the resolution of this is to make sure you have the proper IAM role and you have some managed policies that you can come up within IAM, such as the Amazon SSM Managed Instance Core, the EC2 Instance Profile for Image Builder, and the one that's the EC2 instance profile for Image Builder with the ECR Container Builds in case you decide to create containers.

### ⏱️ [00:47 - 01:06]

Then you can also make sure that you can add a policy to your instance profile role that grants PutObject permissions to write to your S3 bucket, because this is where all the logs are going to be included and that's necessary for EC2 Image Builder to work properly. Okay, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
