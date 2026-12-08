# VM Migrations Services

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 14 - Migration  
> **Bài giảng (Lecture):** 168  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376668)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's talk about server migration in AWS. And this is less of a topic than it used to be, so I'm just going to give you an overview. But the idea is that you have many servers on-premises and you want to move them to AWS. So the first thing you have to do is to use AWS Transform, which are AI agents that is going to discover your servers, assess them and plan migration ways. So it's all about discovery and assessments. There were other tools such as Application Discovery Service or Migration Hub. These are closed to new customers. Now the way is AWS Transform. And then you have AWS Transform MGN, which used to be called Application Migration Service for those who knew it. So it's where you re-host your servers on EC2.

### ⏱️ [00:45 - 01:34]

Re-hosting means that you take the server, you take the image and you run it as is to EC2. So how does that work? It will continuously replicate your machine, your image. You test it and then you cut over in minutes. So now this is a new stack in AWS with AWS Transform and AWS Transform MGN to discover, assess, replicate and test to migrate from on-premises to Amazon EC2. Now let's talk about AWS Elastic Disaster Recovery or DRS. This is a way to recover your servers in AWS within minutes after a disaster. So say you have your source servers that live in a data center or another cloud, and using Elastic Disaster Recovery, you have continuous block level replication into a low-cost staging area in AWS.

### ⏱️ [01:34 - 02:19]

So low-cost EC2 instances and EBS volumes. And then when you failover, because these things are already ready in AWS, you recover these instances in minutes. So your RPO is seconds and your RTO is minutes. You should be able to run drills, so you launch test instances anytime and you make sure that production is not affected. And of course, there is a failback so you can return to the original site once everything is restored. But this allows you to make AWS your disaster recovery strategy. So to summarize the on-premises strategy with AWS. First of all, you are able to download Amazon Linux 2023 as a VM image, which allows you to load it on other software such as VMware, KVM, or Microsoft Hyper-V.

### ⏱️ [02:20 - 03:06]

You will use AWS Transform to discover, assess, and plan your migration from on-premises. And you will use AWS Transform MGN to migrate your VMs to AWS by using replication. You can use AWS Elastic Disaster Recovery to plan a disaster recovery strategy by having a copy of your servers and your data on AWS. You can also migrate your databases to AWS using the AWS Database Migration Service, or DMS, which allows you to do pretty much any direction you want, such as on-premises to AWS, AWS to AWS, or AWS to on-premises. And this would work with any database technology supported by DMS. Of course, check the fine print for which one can be the source and the target.

### ⏱️ [03:06 - 03:14]

But this supports, for example, Oracle, MySQL, DynamoDB, and so on. All right, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
