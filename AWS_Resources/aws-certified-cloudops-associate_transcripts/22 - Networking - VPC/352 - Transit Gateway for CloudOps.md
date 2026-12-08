# Transit Gateway for CloudOps

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 22 - Networking - VPC  
> **Bài giảng (Lecture):** 352  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53217687)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

Okay, so now let's talk about other facts for the Transit Gateway. First of all is how to enable inter-region communication. Well, it's fairly easy. Each region will have several VPCs, and the solution is to have one Transit Gateway per region. And then once you have this, you can peer them together. And once you do so, then you get inter-region communication and connectivity between the VPCs of different regions. This follows AWS best practices. We can also reference security groups, thanks to Transit Gateway. What do I mean? Well say, you have a VPC-A, which contains a security group, which is a database instance, and you want to allow a web server from another VPC with its own security group. Then it would be nice to do so, but they're not in the same VPC, so you can't reference it unless you are using a Transit Gateway.

### ⏱️ [00:47 - 01:08]

So again, you use Transit Gateway peering, and then you can reference the security groups from one VPC to another. For this, you must enable a setting in your Transit Gateway called the security group referencing support when you create the Transit Gateway attachment and you have this possibility and connection. Alright, that's it. I hope you liked it and I will see you in the next lecture.
