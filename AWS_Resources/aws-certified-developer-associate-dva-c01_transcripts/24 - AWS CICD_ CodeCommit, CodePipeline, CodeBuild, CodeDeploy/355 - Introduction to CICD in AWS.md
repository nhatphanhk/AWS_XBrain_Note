# Introduction to CICD in AWS

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 24 - AWS CICD: CodeCommit, CodePipeline, CodeBuild, CodeDeploy  
> **Bài giảng (Lecture):** 355  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/11851318)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

Okay, welcome to one of my favorite sections on AWS, which is the CI/CD section. Why? Because as a developer, CI/CD is so important, and that section is actually really key at the exam. So using before all the course resources, we've learned how to create those resources, manually we show the fundamentals, we learn how to interact with AWS programmatically, so that was using the CLI, and we learned how to deploy code to AWS using Beanstalk. But all the steps that were done here were very manual and it's very likely for us to do mistakes if we keep on doing things manually. So what we want to do end of the day is to push our code in a target repository, and then from that code, we want it to be deployed in an automatic way onto AWS. So automatically, the right way, making sure that our code is going to be tested before it's being deployed with the possibility to go into different stages.

### ⏱️ [00:50 - 01:39]

For example, our development environment, our test environment, our staging, which is pre-prod and prod environments. And sometimes even when you want to deploy to prod, maybe you want to have manual approvals. And so we want all these things. So we need to learn AWS CI/CD, and these are very important steps because we're going to automate all these steps and this is super important. So what is CI/CD? So first, CI/CD is about Continuous Integration, and that means that the developers are going to push the code very often into a central code repository. And so that could be GitHub, which is a third party service from AWS, or CodeCommit, which is an AWS service, or Bitbucket, which is also a third party service. So developers push the code to a code repo, and then there's going to be a test or build server that will check if the code is correct and working as soon as it's pushed into the code repository.

### ⏱️ [01:39 - 02:25]

So this could be CodeBuild if it's AWS or Jenkins, if you want an open source tool, for example. So the build server is going to fetch the code and test it, and then as a developer, we're going to get feedback as to whether or not the test or checks will have passed or failed. And so we get the build and test results, but we've saved time. So with this, we find bugs early and we fix them early because we are testing the code as soon as it is pushed in a code repository. So the developer doesn't need to test the code on their machine, they can just push the code and wait for the build server to do it while they do some other tasks. Therefore, the code is going to be delivered faster because it's going to be tested. Thanks to this, we're gonna be able to deploy often because as soon as it's tested and ready, we can deploy it. And then happier developers, because developers have a healthier cycle for development.

### ⏱️ [02:26 - 03:10]

So we saw CI and now there is CD, so it could be Continuous Delivery, for example. And so let's give you this example. So here we have application servers of version 1, and we want our code as a developer to be pushed all the way to these application servers. So the way we do it is that with Continuous Delivery. Anytime we push the code onto the code repo, it's going to be deployed if it's tested appropriately onto our application servers. So the developer pushes the code. The code is going to be tested by the build server. So this is the Continuous Integration part, and then after the build is passed, so it's green, so it's fully tested, then there's going to be a deployment server. And this deployment server is going to deploy our application onto our application servers. So version 1 at first.

### ⏱️ [03:10 - 03:58]

But then if we push again, a new version of our code into our code repo, then we're going to have Application Server version 2. So with Continuous Delivery, we ensure that deployments happen often and that they're very quick and we shift away from a mentality of let's do one release every three months, which is very long to do, you know, error prone because it doesn't happen very often, to let's automate, you know, up to five releases a day. Because every time we push the code into the code repo, the code is going to be live onto some application servers. So to do Continuous Delivery, we need automated deployment tools such as CodeDeploy, which is an AWS service or Jenkins CD or Spinnaker or other tools. So if you look at the tech stack for CI/CD on AWS, we have the code, and the code can live in CodeCommit or GitHub or Bitbucket or any third party code repository.

### ⏱️ [03:59 - 04:42]

Then we have build phase, the build phase, and the test phase could be done by CodeBuild on AWS, but there's a competitor to CodeBuild, which is open source called Jenkins CI, or any third party CI server will do as well. Then we go to the deploy phase, then we can use CodeDeploy, and CodeDeploy will see you can deploy to EC2 instances, on-premises servers, Lambda functions, and ECS. Or if you wanted to also provision the infrastructure, we could use Elastic Beanstalk as an alternative to CodeDeploy, to do the deployment and the provision of the infrastructure. And then to orchestrate all these things, to define exactly what happens in our CI/CD process, then we can orchestrate everything using AWS CodePipeline. So that's it for an overview of CI/CD.

### ⏱️ [04:42 - 04:52]

Now in this section, we're going to do a deep dive, obviously on the AWS services, but hopefully you know the context of what we're trying to do. Now let's go ahead and do a deep dive on all these services. So I will see you in the next lecture.
