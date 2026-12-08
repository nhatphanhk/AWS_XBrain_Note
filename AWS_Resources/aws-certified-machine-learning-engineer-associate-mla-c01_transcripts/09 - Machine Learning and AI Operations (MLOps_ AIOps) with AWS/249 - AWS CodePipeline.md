# AWS CodePipeline

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 09 - Machine Learning and AI Operations (MLOps/ AIOps) with AWS  
> **Bài giảng (Lecture):** 249  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/45356979)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So next we have CodePipeline. So how do we know that CodeCommit and CodeBuild are connected? Well, we can connect them using CodePipeline. So CodePipeline is going to be a way for us to orchestrate the different steps to have the code automatically pushed to production. What does that mean? Well, maybe we want to define a pipeline that takes the code builds it, tests it, provision some servers and then deploys the application on those servers but it could be more complicated. And so to orchestrate all these steps you need a pipeline tool and this is going to be CodePipeline. And so you may or may not have heard of the term CI/CD, which may stand for Continuous Integration and Continuous Delivery. It is the whole concept that every time a developer pushes the code into a repository, it is being built, tested and deployed on to some servers.

### ⏱️ [00:46 - 01:33]

So if we look at CodePipeline, say we have code as an orchestration layer, it will take its code from CodeCommit build it with CodeBuild, then decide to deploy it with CodeDeploy, and maybe deploy it into an Elastic Beanstalk environment as one example. But it's just one way of building a pipeline, okay, there are so many different ways. So why would you use CodePipeline? Well, the benefit is that it's fully managed. It's compatible with so many services such as CodeCommit, CodeBuild CodeDeploy, Elastic Beanstalk, CloudFormation, GitHub and other third party services and custom plugins. And it gives you fast delivery and rapid updates. So it is at the core of the CI/CD services within AWS. And so anytime you see orchestration of pipeline in your exam, you have to think AWS CodePipeline.

### ⏱️ [01:33 - 01:36]

So that's it, I hope you liked it. And I will see you in the next lecture.
