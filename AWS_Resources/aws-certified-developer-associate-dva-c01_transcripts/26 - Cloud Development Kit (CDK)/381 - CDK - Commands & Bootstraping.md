# CDK - Commands & Bootstraping

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 26 - Cloud Development Kit (CDK)  
> **Bài giảng (Lecture):** 381  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/36525910)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so what are the important commands to know for the CDK? So you have all of these and I will walk you through them and they should make sense to you right away. So the first one is to install the CDK CLI and libraries so you can start writing your CDK stacks. The second one, CDK init initializes an app from a specified template. And so you can choose Python, JavaScript and so on. CDK synth synthesizes and prints the CloudFormation template. So this is the transformation between your CDK stack as code into a CloudFormation template. CDK bootstrap is something we'll see in the next slide, so I will just skip it for now. CDK deploy is to deploy the stack.

### ⏱️ [00:44 - 01:37]

So once you have a CloudFormation template, of course, you want to deploy it. CDK diff is to look at the difference of the local CDK. So whatever you have changed and what is actually deployed on the CloudFormation. And CDK destroy is to destroy the stacks. So the last little thing that we haven't discussed in depth is CDK bootstrap. So what is bootstrapping in CDK? Well, bootstrapping is the process of provisioning resources for CDK before you can deploy CDK apps into an AWS environment. So what is an environment in AWS? Well, for CDK, it's the combination of an account and a region. So the idea is that before you are able to deploy to an account and a region, you must deploy a CloudFormation stack called the CDKToolkit that will contain an S3 bucket and it will contain an IAM role.

### ⏱️ [01:37 - 02:29]

And these are necessary prerequisites to deploying any CDK stack in that specified environment. So when you are deploying to a new account and region combination, so a new environment, you do CDK bootstrap and then AWS colon slash slash AWS accounts slash AWS region. So here is what happens. We have the account and the region, and the user runs the bootstrap. A CloudFormation stack called CDKToolkit is going to be created with what we need. Now, if you try to deploy a CDK stack after this, everything is going to work but if you didn't bootstrap into your environment, you will have an error when trying to deploy your CDK stack, which will say policy contains a statement with one or more invalid principal.

### ⏱️ [02:29 - 02:41]

That's because you're missing the IAM role. So that should make sense. Hopefully now you understand what bootstrapping is and all the necessary commands to make CDK work. I hope you liked it and I will see you in the next lecture.
