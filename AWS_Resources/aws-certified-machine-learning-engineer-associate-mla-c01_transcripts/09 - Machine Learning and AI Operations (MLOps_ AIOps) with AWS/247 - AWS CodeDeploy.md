# AWS CodeDeploy

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 09 - Machine Learning and AI Operations (MLOps/ AIOps) with AWS  
> **Bài giảng (Lecture):** 247  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/45356971)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So we have seen CloudFormation and Beanstalk, but now let's talk about CodeDeploy. So CodeDeploy is also a way for us to deploy our application automatically. Now the difference that CodeDeploy is a bit more permissive. It doesn't need to be using Beanstalk or CloudFormation. This is completely independent. So with CodeDeploy, we have our application, it's in version 1, and we want to upgrade it into version 2. So CodeDeploy will find a way for us to do this. So CodeDeploy works with two things. It works with EC2 instances. And so you can have many EC2 instances being upgraded from V1 to V2, but it also works with on-premises servers. So if you have servers on-premises, and you want to help them upgrade from version 1 to version 2 for your applications, it is possible to do it with CodeDeploy.

### ⏱️ [00:45 - 01:37]

So CodeDeploy, if you look at it, it is what's called a hybrid service because it works both for on-premises, and for EC2 instances. So CodeDeploy really allows you to work with any kind of servers, but you must provision the servers ahead of time. It's up to you. And you must configure them to install the CodeDeploy agent that will be assisting you to do these upgrades. So CodeDeploy is quite a handy service on AWS. It really allows people to do the transition from on-premises to AWS by using the same way to deploy the application either with your on-premises servers, or your EC2 instances. And it is an advanced service, so I can't really demo it for you, but what you need to remember is that it allows you to upgrade both your EC2 instances, applications, and your on-premises services servers applications from version 1 to version 2, automatically from a single interface.

### ⏱️ [01:37 - 01:40]

So I hope that was helpful. And I will see you in the next lecture.
