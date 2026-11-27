# AWS CodePipeline

> **Khóa học (Course):** AWS Certified Data Engineer Associate 2026 - Hands On!  
> **Chương (Section):** 14 - Developer Tools  
> **Bài giảng (Lecture):** 302  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-data-engineer/learn/lecture/40308560)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Instructor: So next we have CodePipeline So how do we know that CodeCommit and CodeBuild are connected? Well, we can connect them using CodePipeline. So CodePipeline is going to be a way for us to orchestrate the different steps to have the code automatically pushed to production. What does that mean? Well, maybe we want to define a pipeline that takes the code, build it, test it, provision some servers, and then deploys the application on those servers. But it could be more complicated. And so to orchestrate all these steps, you need a pipeline tool. And this is going to be CodePipeline. And so you may or may not have heard of the term CICD, which may stand for continuous integration and continuous delivery. It is the whole concept that every time a developer pushes the code into a repository, it is being built, tested, and deployed onto some servers.

### ⏱️ [00:46 - 01:33]

So if we look at CodePipeline, say we have as an orchestration layer, it will take its code from CodeCommit, build it with CodeBuild, then decide to deploy with CodeDeploy and maybe deploy it into Elastic Beanstalk environment, as one example. But it's just one way of building a pipeline, okay? There are so many different ways. So why would you use CodePipeline? Well, the benefit is that it's fully managed. It's compatible with so many services such as CodeCommit, CodeBuild, CodeDeploy, Elastic Beanstalk, CloudFormation, GitHub, and other third party services and custom plugins. And it gives you fast delivery and rapid updates. So it is at the core of the CICD services within AWS. And so anytime you see orchestration of pipeline in your exam, you have to think AWS CodePipeline.

### ⏱️ [01:33 - 01:37]

So that's it. I hope you liked it and I will see you in the next lecture.
