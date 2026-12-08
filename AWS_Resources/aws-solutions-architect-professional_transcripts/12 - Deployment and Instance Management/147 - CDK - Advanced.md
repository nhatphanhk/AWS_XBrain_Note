# CDK - Advanced

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 12 - Deployment and Instance Management  
> **Bài giảng (Lecture):** 147  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881895)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's talk about CDK pipelines. The idea is how do you deploy a CDK app to many accounts and regions and not maintain CodePipeline codes but you still want to have the benefits of a pipeline. So you have a construct in CDK that will build a CodePipeline for your CDK app in the same code. That means that your code is going to be checked from, for example, your repo GitHub and then it's going to be built using CodeBuild and CodeBuild is going to create a CloudFormation template for you. But within this CloudFormation template, you will have a way to update its own pipeline, so self-mutation, and then restart. And so that means that the CodePipeline code and the CodePipeline online on AWS are going to be maintained this way and automatically updated.

### ⏱️ [00:45 - 01:30]

Then your code is going to be checked and then deployed, for example, to Amazon S3 or Docker images on ECR. And then a CloudFormation stack may deploy the rest of your components. The benefit of this is that you can deploy to several accounts and regions in parallel and that everything is maintained within your code. And then you can have whatever you want in this pipeline. You can have your tests and manual approvals. But again, all the definition of your CodePipeline is done within CDK. So you have one source of truth and only one thing to maintain. Then you can deploy to multiple accounts. So you can deploy the same app to dev, then prod and several accounts in the region. So how does that work? Again, we have one tool account that runs the pipeline. And then I'll show you in the graph, we'll have a manual approval before going to prod.

### ⏱️ [01:31 - 02:16]

So each target must trust the CDK pipeline. So we need to run a trust command with CDK to make sure that we're good to go. So the tools account is going to be trusted. And now the stage is going to be the app deployed in one account and region. So one of the stages is going to deploy to the dev account to CloudFormation in the dev stage. And then we can test everything. And then upon manual approval for how many we want and how many stages first we want to deploy and test we want to run, then we may have a manual approval and then to deploy as a wave in parallel to different production accounts. And again, all of this would be defined as part of one pipeline in the tools account and all of this is defined only through code with the CDK pipeline.

### ⏱️ [02:17 - 02:58]

Now, before even deploying CDK, how can we make sure that resources are going to be compliant with what we need around, for example, encryption, tracings, or tags? Well, for this, we define what's called a CDK aspect. A CDK aspect is a code that will visit every construct in the scope within your app, your stack, or so on, and it can fix them. For example, it can add tags or turn on encryptions or just validate them. And in case there are issues, then the whole CDK synthesizing is going to fail. And therefore, you won't even get to deploy the code. You'll get to fix it before that. So the ways are to protect CDK from creating CloudFormation templates that will even reach CloudFormation.

### ⏱️ [02:58 - 03:41]

But then once the CloudFormation template is good to go, again, you have several protections in place. We have CloudFormation hooks to verify if the template itself is compliant. And then in case the resources are deployed, we can still set config rules with SSM remediation in case we needed to find non-compliant resources. And if you want to simply deny everything org-wide, we can set up SCP to deny the API calls. So that shows you the different ways of protecting your account and making sure everything is compliant based on where you are in the deployment timeline. Okay, so that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
