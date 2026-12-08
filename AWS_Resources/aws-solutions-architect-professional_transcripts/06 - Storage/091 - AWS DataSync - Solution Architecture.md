# AWS DataSync - Solution Architecture

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 06 - Storage  
> **Bài giảng (Lecture):** 091  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34783596)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So here's a quick lecture around an architecture for DataSync. So how do you access DataSync service if you have a Direct Connect connection and you want to access it privately? Well, to do it, we need to go through the VPC, so the DataSync agent connects to Direct Connect and here we have two options. If we were to use a public VIF, then we would go around the VPC and use the public URL of the DataSync service, this may not be what we want. Instead, what we have to do is to create a VPC interface endpoint and a PrivateLink, so that you can establish a private VIF between Direct Connect and the PrivateLink, so that the DataSync agent can go through Direct Connect to your VPC, to the interface VPC endpoint into the DataSync service.

### ⏱️ [00:46 - 00:50]

Okay, so that's it. I hope you liked it and I will see you in the next lecture.
