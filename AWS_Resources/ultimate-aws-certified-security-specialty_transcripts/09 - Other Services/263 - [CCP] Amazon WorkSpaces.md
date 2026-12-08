# [CCP] Amazon WorkSpaces

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 09 - Other Services  
> **Bài giảng (Lecture):** 263  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503283)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So let's talk about Amazon WorkSpaces. So it's a managed desktop as a service, so DaaS solution to easily provision Windows or Linux desktop. So the idea is that, it's going to be a solution that is going to allow you to eliminate what's called on-premises VDI, so, Virtual Desktop Infrastructure. So the idea is that if someone, wants to have a Windows laptop in the cloud, they can do so using WorkSpaces. It's fast and it quickly scales to thousands of users. It's secured because it's integrated with KMS, and it's pay as you go service, so you only pay for the usage of these actual desktops. So you're a user, you're maybe at home, and you want to access a secure Windows desktop from within AWS, you would provision one using WorkSpaces, and then you would get access to your cloud or your corporate data center directly from this virtual desktop that is going to be secure and maybe within your VPC.

### ⏱️ [00:49 - 01:34]

So that's the idea behind WorkSpaces. If you see anything related to virtual desktops or managed desktop as a service, think WorkSpaces. Finally, there's been some questions in the exam about, minimizing latencies for WorkSpaces. So if you have, for example, two corporate offices in California and Paris and users there, the best practice is to deploy WorkSpaces as close as possible to users, so you would deploy maybe one workspace, in the U.S. And then your California user would access that workspace directly from there and the other one would be obviously to place another workspace closer to your European users in Europe. And so the idea is here, you'd have as many workspace regions as center locations you have for your company to minimize latency.

### ⏱️ [01:34 - 01:48]

And overall, if you wanna minimize latency, always think about deploying close to users. So, not just WorkSpaces, but any other app, if you wanna minimize latency, deploy it as many times as possible across the world, close to users. That's it for this lecture. I hope you liked it. And I will see you in the next lecture.
