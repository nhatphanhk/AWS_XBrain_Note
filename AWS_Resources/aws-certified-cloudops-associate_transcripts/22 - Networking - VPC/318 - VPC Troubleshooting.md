# VPC Troubleshooting

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 22 - Networking - VPC  
> **Bài giảng (Lecture):** 318  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53217745)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So some quick troubleshooting wisdom. You cannot change or modify the IPv4 CIDR block of an existing VPC. You can remove and add a new IPv4 CIDR block instead or add a secondary IPv4 CIDR block. Or you can create a new VPC with a different IPv4 CIDR block. For example, this would be the case when your VPC CIDR conflicts with another VPC or with on-premises CIDR block. You cannot also change or modify the IPv4 CIDR block of an existing subnet. What you can do is that you can create a new subnet with a new IPv4 CIDR block. So for example, this is when you would not have enough IPv4 addresses in your subnet. Then you create a new subnet with a larger CIDR block.

### ⏱️ [00:44 - 00:54]

So these are common networking questions that can come up in the exam, you should know by then, but it's good to get a refresher. All right, that's it. I hope you liked it, and I will see you in the next lecture.
