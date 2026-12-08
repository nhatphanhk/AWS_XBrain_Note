# [CCP/SOA] EC2 Image Builder

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 09 - Other Services  
> **Bài giảng (Lecture):** 268  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36238296)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:57]

Okay, so let's talk about a new service that I really like and that does come up in the exam now. It is called EC2 Image Builder. It is used to automate the creation of virtual machines or container images. Quickly, what does that mean for the exam? That means that you're gonna be able with EC2 Image Builder to automate the creation, maintain, validate and test AMIs for EC2 instances. So let's have a look at a diagram to see how that works in detail. So we have the EC2 Image Builder service and it is automatically, when it's going to run, it is going to create an EC2 instance called a Builder EC2 instance, and that EC2 instance is going to build components and customize the software, for example, install Java, update the CLI, update the software system, maybe install firewalls, whatever you define to happen on that EC2 instance, maybe install your application.

### ⏱️ [00:57 - 01:38]

And then once this is done, then an AMI is going to be created out of that EC2 instance, but all of this is obviously automated. Then the AMI is created, but we want to validate it. So EC2 Image Builder will automatically create a test EC2 instance from that AMI and going to run a bunch of tests that you are defining in advance. And if you don't wanna run any tests, obviously you can just skip that test, but the test can be asking, is the AMI working, is it secure? Is my application running correctly? All these kind of things. And then once the AMI is tested, then the AMI is going to be distributed.

### ⏱️ [01:38 - 02:32]

So while EC2 Image Builder is a regional service, it is possible for you to take that AMI and distribute it to multiple regions, therefore allowing your application and your workflow to be truly global. Next, EC2 Image Builder can be run on a schedule. So you can define a weekly schedule or you can say you can run whenever packages are updated or you can run it manually, et cetera, et cetera. And it is a free service, so you're only going to pay for the underlying resources. What does that mean? Well, that means that if you create an EC2 instance during this process and EC2 Image Builder will create these EC2 instances, then you're going to pay for these EC2 instances and when the AMI is created and distributed, you're going to pay for the storage of that AMI wherever it has been created and wherever it has been distributed, but that should make sense, right?

### ⏱️ [02:32 - 02:33]

So I will see you in the next lecture.
