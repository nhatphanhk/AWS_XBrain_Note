# CodeDeploy

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 12 - Deployment and Instance Management  
> **Bài giảng (Lecture):** 141  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376630)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so let's get into AWS CodeDeploy. CodeDeploy is obviously going to be a better focus on the DevOps Pro exam, but for the SA Pro, you absolutely need to know how CodeDeploy works for deploying to EC2, ASG, ECS and Lambda. And this is what this lecture is going to cover. So CodeDeploy is going to help us deploy our applications to, for example, many EC2 instances. The idea is that they're all on the V1 version and we want to somehow migrate them to a V2 version by deploying new versions of the code. These instances are not managed by Elastic Beanstalk. They are running the CodeDeploy agent, and this CodeDeploy agent is going to be the one helping these instances move on to the next version.

### ⏱️ [00:44 - 01:28]

So there are several ways to do deployments on AWS. There's Ansible, Terraform, Chef, Puppet, etc. and even Beanstalk. But we can use the managed service AWS CodeDeploy to do this specifically on AWS. Why? Because CodeDeploy has integrations with EC2 autoscaling groups ECS and Lambda. So let's have a deeper look as to how CodeDeploy works for each and every one of these functions. So the first one is EC2. We define how we want to deploy the application in a file named appspec.yaml plus a deployment strategy and deployment strategy could be how fast we want the rollout to be. Is it all at once? Is it gradual? And this is not the focus of this. We just need to understand how it happens at a high level.

### ⏱️ [01:28 - 02:11]

It will do in place updates to your fleet of EC2 instances. So it doesn't create new EC2 instances. And we can define hooks on the EC2 instance to verify the deployment is working great after each deployment phase. So the idea for one example is called half at a time. We have four EC2 instances, they're V1 and half of them are going to be taken offline. So we have two of them gone. Then two of them are kept on v1. So right now we're serving half the traffic. Okay? So we may have more load onto these two remaining EC2 instances, but because the other ones have been taken offline then they can be upgraded into a V2 version. So now we're running half of the EC2 instances on V2 and half of the instances on V1.

### ⏱️ [02:11 - 02:59]

Then we'll take the other half, we'll take it down. I mean, CodeDeploy will do this for you obviously. And then the instances will be upgraded to v2. And we have successfully performed a half at a time CodeDeploy deployment into EC2. There are different strategies that CodeDeploy can do for EC2, but just remember this one. It is very simple and it gives you an idea of the process. In this example, this is in place updates. So the EC2 instance is going to be changed to take down the V1 application in some way and make the V2 application appear right after. Okay, let's step it up a little bit and talk about CodeDeploy to your auto scaling groups. So you have two kinds of updates to your auto scaling group. The first one is in place updates where you update the current existing EC2 instances in your auto scaling group.

### ⏱️ [02:59 - 03:43]

So this is very, very similar to what we've seen from the past slide. And the instances that get created by an ASG will also get automated deployment. So if your ASG does a scale out so it creates a new EC2 instance during a CodeDeploy deployment that CodeDeploy will also deploy to that new EC2 instance. So this is one way, and I'm not representing it because we've seen it in the past slide. But then, there is a blue green deployment. And in that case, a new auto scaling group is created. The settings are copied. And then, the instances will be transferred from one auto scaling group to another. And we can choose how long to keep the old instances and we must be using an elastic load balancer for this kind of deployment. So I've simplified it, but here is the example.

### ⏱️ [03:43 - 04:28]

So, our ALB is serving traffic, and we currently have an auto scaling group that has EC2 instances that are launched using the launch template V1. And CodeDeploy will deploy your application into these instances in case your auto scaling group starts adding more EC2 instance. So as we scale out for our auto scaling group, CodeDeploy is smart enough to start deploying the application to the instances. But as soon as we initiate a deployment for getting into a v2, we're getting into a blue-green deployment and EC2 instances are going to be created in another auto scaling group. But in this example I just put it under the same, it doesn't really matter and they get transferred over to the old auto scaling group. And so now we have both EC2 instances running the V2 and the V1.

### ⏱️ [04:28 - 05:14]

And so CodeDeploy has to deploy the application to these new EC2 instances running the V2 version. And then our ALB is going to be serving both versions at the same time. And if everything looks fine, then at some point CodeDeploy is going to remove the old EC2 instances and the deployment will have happened. So what we can remember out of this deployment is that if we're doing blue/green deployment with an ASG new EC2 instances are created and so they're clean. And then we just create the application V2 on these new EC2 instances. And that may be easier than shutting down the V1 application and creating the V2 application on the same instance. So it's up to you. It's up to your requirements, but at least you've seen the blue/green deployment on the ASG.

### ⏱️ [05:15 - 05:59]

Next, let's talk about Lambda. So CodeDeploy can deploy to AWS Lambda and you need to know this. And what it will do is that it will use the traffic shifting feature of your Lambda alias. You can also define a pre- and post-traffic hook Lambda functions that will help you validate the deployment itself. I'll show you this in a diagram right now and you can also get easy and automated rollbacks using a CloudWatch alarm that you would set up. And finally, if you're using the serverless application model framework SAM, then in case you deploy new Lambda versions through SAM, it will natively use CodeDeploy for doing the deployment. And that is very important to remember. So let's go through a concrete example. We have our Lambda alias and it's running a V1 Lambda function.

### ⏱️ [05:59 - 06:46]

And so we're going to trigger CodeDeploy, maybe it's our CI/CD that's going to trigger CodeDeploy. And CodeDeploy needs to create the V2 function of our Lambda. And right now it's going to be in the alias, but with 0%, so no traffic is going to go to our V2. CodeDeploy will then run if we have specified it a Lambda function, which is another Lambda function. And that Lambda function is called a pre-traffic hook Lambda function. And its role is to run some tests on your V2 Lambda function to make sure that it behaves properly. If it does behave properly and it passes the test then CodeDeploy will start using the Lambda alias traffic shifting feature to start shifting traffic between your V1 function and your V2 function. And so now your V2 function is going to start receiving traffic.

### ⏱️ [06:46 - 07:32]

You can also set up a CloudWatch alarm that is going to monitor maybe some metrics around your Lambda functions or other things such as if the CloudWatch alarm takes off, then CodeDeploy will automatically roll back your deployment and then you'll be back with just the V1 function. Finally, once the traffic fix shifting has done and is finished, we can run a post traffic hook. This is one more Lambda function that we have to define optionally that will run some tests. After all the traffic has been shifted onto our V2 Lambda function. And if everything passes, then our V1 Lambda function is gone and the Lambda alias only serves the V2 Lambda function. And that's it, fairly simple. It looks like the same from before, but here you have to remember we're using the traffic shifting feature of the Lambda alias.

### ⏱️ [07:32 - 08:18]

And also we have Lambda functions for pre-traffic hook and post-traffic hook to run some tests during our deployment. Next we have CodeDeploy to ECS. So it's a way for you to do blue-green deployments for Amazon ECS and AWS Fargate. The way it works is that you set a service setting on ECS, you set the deployment control to be CodeDeploy and what's going to happen is that there will be a new task set that is going to get the traffic and the old one will be kept for X number of minutes, which gives you instant rollback capability. So you have the traffic shift options, you have all at once or linear or canary. Canary for example would be that for 10% of the traffic gets redirected for five minutes to the new settings and then everything shifts.

### ⏱️ [08:18 - 09:02]

You also get the auto rollback capability when the CloudWatch alarms that you set fire. For example, if you have too many errors, you get automatic rollback. And you should know that now there's also a feature of ECS to do blue-green itself, but this is the CodeDeploy way. So we have the ALB. The ECS service is going to get a task definition 1, which is deployed by CodeDeploy initially. Now we're going to enable blue-green deployment traffic shifting. So we're going to get a second set of task definitions, so a second version deployed through CodeDeploy. And then, as you can see in the screenshot, CodeDeploy is going to make sure to move the traffic away from task one into task two over time. And this is through the settings that you set for how many percent you want and the type of strategy.

### ⏱️ [09:02 - 09:21]

And then, as you see, the blue green deployment will be set over time. And then, at some point, of course, the task definition 1, when it's fully done, the task definition one will be fully gone and you will be only left with ECS task of task definition two. All right, that's it. I will see you in the next lecture.
