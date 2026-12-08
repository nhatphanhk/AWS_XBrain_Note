# CodeDeploy - Lambda Deep Dive

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 03 - Domain 1: SDLC Automation  
> **Bài giảng (Lecture):** 024  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37858456)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's do a deep dive into the Lambda deployments for CodeDeploy. So the idea is that you create a new Lambda version and then you want to deploy it onto an alias. So for this, right now, the alias is pointing to version 1, but we want to point it to version 2. So we're going to specify the new version information in an appspec.yml file. And then this file is going to be placed in an S3 bucket. Then we're going to invoke the CodeDeploy service with this appspec.yml file. And then CodeDeploy is automatically going to update the Lambda alias to reference the new version, version 2. And then automatically traffic is going to be shifted from version 1 to version 2 and everything will be updated.

### ⏱️ [00:42 - 01:29]

So as you can see in this example the CodeDeploy agent is not required we just need to create the new version ahead of time and create this appspec.yml file. Now, if you look at the content of it, it is actually extremely simple. We just specify the name of the Lambda function to deploy, which is required, the name of the alias of the Lambda function, as well as the current version and the TargetVersion. And then CodeDeploy will do its thing. So when we deploy to Lambda in an automated fashion we can use again, CodePipeline. So we push code into CodeCommit. CodeBuild is going to build the code, deploy a new Lambda version and then create this appspec.yml file we have just seen. And then, CodeDeploy is going to take this appspec.yml file as an input artifact.

### ⏱️ [01:29 - 02:14]

And we use it to shift traffic onto the alias for your Lambda function between the current version and the TargetVersion. So we have control into how fast the traffic shifting happens for your alias. So we have the canary, linear or all at once type of deployments. So linear we've seen. So we can do, for example, Lambda Linear 10% every three minutes. It goes from 10% to 20% and so on every three minutes. Or we can do Canary, for example, 10% for 10 minutes and then shift all the traffic to V2, or Lambda All At Once to shift all traffic at once. So we also have deployment hooks for Lambda but they're very simple.

### ⏱️ [02:14 - 02:58]

So the hooks are run as Lambda functions. And we only have three hooks. So we have three steps. We have BeforeAllowTraffic, AllowTraffic, and AfterAllowTraffic. And it turns out that BeforeAllowTraffic and AfterAllowTraffic are the only place where you can run hooks and they are Lambda function. So for example, if we are using BeforeAllowTraffic, we can invoke a Lambda function named ValidateBeforeAllowTraffic, to make sure that we have some health checks in place. Or AfterAllowTraffic, to make sure that after deploying the new Lambda version everything is working as expected. And that's it. So now you know a lot more about Lambda and CodeDeploy. I hope you liked it and I will see you in the next lecture.
