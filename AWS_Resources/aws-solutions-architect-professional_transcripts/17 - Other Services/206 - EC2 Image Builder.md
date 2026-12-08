# EC2 Image Builder

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 17 - Other Services  
> **Bài giảng (Lecture):** 206  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34782972)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's talk about the EC2 Image Builder service. So it's a service used to create and automate the creation of virtual machines or container images. So basically you want to automate the creation, maintain, and validate and test your EC2 AMIs. So you can run the Image Builder on a schedule. For example, build an AMI every week or whenever packages are updated, etc. It's a free service so you only pay for the underlying resources created and these are EC2 instances that I will show you right now. On top of it, once you create an AMI from the EC2 Image Builder service, you can publish that AMI to multiple regions and multiple accounts. Which is going to help with your distribution. So the EC2 Image Builder service, once you set it up and you set up your build instructions, is going to create a builder EC2 instance.

### ⏱️ [00:49 - 01:33]

It's an instance that comes with almost nothing on it. And then the Image Builder service is going to run what's called the build components to customize the software on your instance, based on the instructions you gave it. So it's going to build your AMI as it goes. Then when the build instructions are done, the AMI is going to be created from it, and this AMI is going to be tested. So a new EC2 instance, from that AMI is going to be created. All the tests are going to be run on the AMI, for example to test if the AMI is working, if it's secure and so on. And then the image, itself, so the AMI, is going to be distributed, of course in the region it was created, but also to other regions if you wanted to, and to multiple accounts if you need to.

### ⏱️ [01:33 - 01:42]

Which really gives you a central way to build your AMIs on AWS. So that's it for this lecture, I hope you liked it, and I will see you in the next lecture.
