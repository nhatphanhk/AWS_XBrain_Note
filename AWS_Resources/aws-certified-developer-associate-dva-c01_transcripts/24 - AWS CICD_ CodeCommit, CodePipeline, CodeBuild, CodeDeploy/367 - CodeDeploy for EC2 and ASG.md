# CodeDeploy for EC2 and ASG

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 24 - AWS CICD: CodeCommit, CodePipeline, CodeBuild, CodeDeploy  
> **Bài giảng (Lecture):** 367  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730004)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's have a look at a few more concepts for, CodeDeploy. So when we deploy to an EC2 instance, we're going to have the appspec.yml file at the root of your code and then a deployment strategy. So we can do, for example, in place updates to your fleet of EC2 instances, and then we can use hooks. So we set them in the appspec.yml, to verify the deployment after each deployment phase. So here we have a half at a time. So half of them is going to be taken down, then upgraded to version two. The other half is going to be taken down, upgraded to version two, and this is an in-place deployment. Now for ASG deployments of CodeDeploy, it's a little bit more complicated. So we have two options. We have in-place deployments and blue/green. So in-place will be doing the exact same thing we saw before.

### ⏱️ [00:42 - 01:27]

It will update existing EC2 instances. And in case you create a new EC2 instances in your ASG automatically, it's going to get a deployment by CodeDeploy, which is very nice. So this is why CodeDeploy with ASG is very powerful. So this is for in-place deployment, but we also have blue/green deployments. And in this case, a new auto-scaling group is going to be created and settings are going to be copied. Then we need to choose how long to keep the old EC2 instances, the old ASG. And then the ELB, that redirects from one target group to the other, is going to fail over. So let's have an example. So this is our blue/green deployment of the ALB. We have our EC2 instances on launch template V1 within the ASG, and then CodeDeploy is going to deploy the V1 application to these EC2 instances.

### ⏱️ [01:27 - 02:13]

Now, in case we want to upgrade to version 2, then new EC2 instances are going to be created. And then with launch template V2, CodeDeploy is going to deploy the application to these EC2 instances. Then the ALB is going to receive traffic from both the V1 and the V2 EC2 instances for a bit, then, if everything is healthy, the version one will be taken down and we will have done a blue/green deployment. Finally, around redeploys and rollbacks. So a rollback is when you want to redeploy a previously deployed revision of your application, so you want to go back in time, and deployments can be rolled back in two ways: either automatically, for example, when we have a failure of the deployment or when we have a CloudWatch Alarm that is being triggered and say, Hey the deployment has failed, or manually.

### ⏱️ [02:14 - 02:45]

If we disable rollbacks, then there will be no rollbacks performed for this deployment. Okay? And when the rollback happens, what happens is that CodeDeploy actually redeploys the last known good revision as a new deployment, okay, it doesn't go back in time. It actually performs a new deployment with a last known good version that was known to do a good deployment. So it's not a restored version. It's definitely a new deployment, and this is something the exam may test you on. So that's it for this lecture, very theory, but I know, that it's going to be helpful for your exam. I hope you liked it and I will see you in the next lecture.
