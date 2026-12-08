# EC2 Instance Connect

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 047  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34783352)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:52]

So let's take a look at the inner workings of the EC2 Instance Connect service and feature that uses the SendSSHPublicKey API. So we have an EC2 instance and its own security group. And on the inbound rules, we're going to allow SSH on port 22 from a particular source and that source contains the prefixes, the IP ranges that works for the EC2 Instance Connect service. So that's how you get it from this URL. But the idea is that we open up port 22 so that we can actually SSH into the instance. Now, a user will access the EC2 Instance Connect API and then what's going to happen is that whenever we initiate an EC2 Instance Connect, behind the scene, it's going to upload push as a one-time thing an SSH public key onto the EC2 instance.

### ⏱️ [00:52 - 01:42]

That key is valid for 60 seconds and that is the SendSSHPublicKey API. So this API allows the EC2 Instance Connect service, but really you could use it as well yourself, to upload a specified SSH key on the EC2 instance. That means that for 60 seconds, you have the opportunity to connect using the private corresponding key into your EC2 instance. And this is how the EC2 Instance Connect service works. It's by uploading very shortly an SSH public key that allows you privately to connect to it within 60 seconds. So just something you need to know. And any connection then, because it's going to be using this SendSSHPublicKey API and also if you use the EC2 Instance Connect API, it will be logged in CloudTrail so you have full audit and visibility.

### ⏱️ [01:43 - 01:46]

Okay, that's it, I hope you liked it and I will see you in the next lecture.
