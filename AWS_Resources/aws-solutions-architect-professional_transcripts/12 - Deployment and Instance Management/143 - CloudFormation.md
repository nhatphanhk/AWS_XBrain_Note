# CloudFormation

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 12 - Deployment and Instance Management  
> **Bài giảng (Lecture):** 143  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376632)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Okay. So next we're getting into CloudFormation. And CloudFormation is not a service you have to know in depth but you need to understand how it works and a few features. So this is what I'm going to do in this lecture. So as we know, CloudFormation is to bring the concept of infrastructure as code IaC into AWS. The idea is that by writing your infrastructure as code you can port it across multiple accounts and multiple regions so you can reuse and quickly redeploy your infrastructure anywhere you want. This is the backbone of the Elastic Beanstalk service but also the Service Catalog service and the Serverless application model framework. So the idea is that it's a low level tool that other services in AWS may rely on to perform their actions.

### ⏱️ [00:44 - 01:27]

Overall, it's a must know service when you're a developer, a sysops or a devops. But for the SA PRO exam you still need to understand a few quirks. So let's go ahead and learn them. Next, how to retain data when your CloudFormation stack is deleted. So sometimes you don't want your resources in CloudFormation to be deleted because you want to retain the data. And by default everything gets deleted in CloudFormation. But you can define a deletion policy on any resource to control what happens when the CloudFormation template is deleted. So the first one that is extremely obvious is called deletion policy equals retain. In this case, you are specifying which resources you want to preserve or backup in case CloudFormation deletes the stack.

### ⏱️ [01:27 - 02:14]

To keep a resource, you just specify retain and it works on any resource or any nested stack. The second one applies only to less resources which is called deletion policy equals snapshot. So in this case we're saying, okay, you can delete the underlying resource but please make a snapshot before you do. So this applies to all the things that can be snapshotted. So EBS volumes, ElastiCache cluster for Redis ElastiCache replication group, etc. etc. It could be RDS DBInstance RDS DBCluster or Redshift cluster. So anything that can be snapshotted usually is supported with deletion policy equals snapshot for CloudFormation. And then finally, the default behavior for most resources is delete policy equals delete. And that means that everything is deleted when you delete your CloudFormation stack.

### ⏱️ [02:14 - 03:00]

But there is an exception if you're using an RDS DBCluster resources the default policy is to snapshot, and if you want to delete an S3 bucket through CloudFormation you need to make sure the bucket is going to be first entirely empty of all its content, otherwise you're going to get a failure. But from an exam perspective remember you can set a deletion policy to control how CloudFormation deletes or not resources. So now let's talk about CloudFormation rollbacks. So the idea is that a failed deployment must never leave a half-built stack. So when do rollbacks happen in CloudFormation? First of all, if you have a creation fail, then all the resources are going to be deleted. This is when you create a stack and so you have the option to disable rollback to debug in case you have any issues.

### ⏱️ [03:00 - 03:45]

Then you have the update fails. So this is to have an update on a working stack already. You apply an update with CloudFormation. What's going to happen is that if the update is failing, you're going to go back to the last working state and all the errors are going to be shown in the stack events. Then you have triggered rollbacks. So in case there's a CloudWatch alarm that you link to your update that is triggered, then you will have an automatic rollback. And again, your CloudFormation will roll back to the last known good state. Nested stack. So of course, they roll back as soon as they have an issue and they will roll back as one unit with the root or the parent stack. And in case of rollback failures, you need to fix the resources by hand.

### ⏱️ [03:45 - 04:36]

So sometimes CloudFormation is having issues to restore your previous known state. So you need to actually do it manually. And then there's an API called continue update rollback, which will allow you to keep on rolling back your resources. So it's important for you to know in which cases the rollback happens and the fact that on the stack creation, you can disable rollbacks altogether. CloudFormation can do custom resources using Lambda. So the custom resources help you address any of the following use cases. For example, AWS just released this new service but it is not yet supported by CloudFormation. Or you have an on-premise resource that you would like to manage through CloudFormation or you would like to empty an S3 bucket before deleting it, or you would like to get an AMI ID before applying it in your CloudFormation templates or really anything you want.

### ⏱️ [04:36 - 05:20]

So the idea is that these custom resources in CloudFormation is going to be backed by a Lambda function that you can create and that Lambda function is going to be responsible for doing whatever you want. Will it be creating a new resource or managing your on-premise resource or emptying your S3 bucket? All these kind of things. And so anytime you create update or delete your CloudFormation stack then the Lambda function will be invoked and that Lambda function will do based on what CloudFormation tell it, it just happened, the Lambda function you have to program will do API calls to whatever you want to manage properly your custom resources. So the idea is as soon as you need to go a little bit crazy out of the box usage of CloudFormation you have to use custom resources. Let's formalize it.

### ⏱️ [05:20 - 06:11]

So when you update the stack you need to know what changes will happen before they happen to apply them with greater confidence. The change sets will not tell you if the update will be successful or a failure, but at least they will tell you what should happen. So you have a stack. You're going to create a change set by applying a new template on top of it. You can view the change set and make sure that the changes are okay and then execute them. If you wanted, you could also iterate on the change set to create additional change sets and apply the one that makes sense for your templates. Okay? So for nested stacks, the changes you see will be across all the stacks in the nested stack. So this is something we've seen as well when we were dealing with nested stack in that section. So, nested stacks are stacks within other stacks, and they allow you to isolate repeated patterns and common components in a separate stack and then call them from other stacks.

### ⏱️ [06:11 - 06:55]

For example, if you have a load balancer configuration that is reused, you can do it as a nested stack, or a security group that is reused and so on. And the nested stacks are considered best practice because, well, you let the knowledge of one component in one stack, and this is very good for reusability. So if you wanted to update a nested stack, you always update the parent, the root stacks. And the nested stacks can also have nested stacks within themselves. So you can go very, very deep. So this is very helpful, but we've seen also cross stacks. So what is the difference between cross stacks and nested stacks? So cross stacks are very helpful when stacks have a different lifecycle.

### ⏱️ [06:55 - 07:38]

Remember we had the VPC stack and it was exporting some variables as an output. And then we have the application stacks referencing the output of that VPC stack. And then we use the function ImportValue to actually import the exported value into our application stacks. So this is very handy when you need to pass values between stacks. Nested stacks are a little bit different. It's when you have components that must be reused, for example, how to properly configure an application load balancer. And it's only important to the higher level stack, so it's not shared. So, your app stack may have an RDS stack, an ASG stack, an ELB stack with other things in it.

### ⏱️ [07:38 - 08:28]

And if you spin up another instance of your application stack, you will have another RDS stack, another ASG stack, another ELB stack. And so that is the difference between cross stack and nested stacks, and obviously from the context, you will know which one to use. Next we have StackSets. So using StackSets, you can create, update or delete stacks across multiple accounts and regions within a single operation. And you can create stack sets only from the management account or a delegated administrator. And then the stack instances, part of the stack sets, are going to be created, updated and deleted in all the trusted accounts in your organization. So when you update a stack set and that's the whole power of StackSets, then every associated stack instances is going to be updated through all the accounts and all the regions.

### ⏱️ [08:28 - 09:13]

So this gives you one way to manage stacks across multiple accounts and multiple regions. There is also one last feature you need to know about which is called automatic deployments. So in case you're using AWS organization, then you can automatically deploy a stack set to new accounts and it is extremely powerful to provision whatever you want as a minimal configuration of a new account. So CloudFormation StackSets, again is an admin account and then the same stack can be deployed either in account A in two different regions or account B, a separate account. And remember the automatic deployment feature. Now let's look at the ways you can set options on your StackSet deployment. So the idea is that how do you roll out 200 accounts without breaking them all at once.

### ⏱️ [09:13 - 09:56]

So first of all there's a setting called maximum concurrence. For example you set it to three. It controls how many accounts you deploy at once. So you set it to three. For example you have a wave one of three accounts, a wave two of again three accounts and then a final wave and then everything is deployed. And you can also set a way to have a fault tolerance. So after how many faults do you stop the deployment altogether. So it could be a percentage or it could be a number. You can also set a region order and again a concurrency for regions. So do want one region after the other or do you want them to be done in parallel? And then within regions again the concurrency happens. So I deploy region 2 after region 1 and then again my accounts are going to be deployed in wave within that region.

### ⏱️ [09:56 - 10:41]

So the result is that a bad change only hits a few accounts before the rollout stops and you can have a look at what the failures are but you don't affect your whole stack set deployment. Next we have Drift. So what is Drift? Well, we know that we can create infrastructure using CloudFormation but it doesn't protect against manual configuration changes of your CloudFormation resources. And therefore your resources, if they change configuration, we call them drift. So how to know whether or not they have drifted? Well, you can use CloudFormation Drift. CloudFormation Drift is going to evaluate all your resources and have a look at the configuration provided by CloudFormation and maybe the actual configuration after someone modified it manually.

### ⏱️ [10:41 - 11:29]

And then there's going to be a comparison algorithm. And then automatically it will tell you, "well, these resources have drifted." So this can be detected on an entire stack or individual resources within a stack. And this works on stack sets too including every stack instance deployed as part of it. If you wanted to automate the drift detection you could deploy an AWS Config rule called CloudFormationStackDriftDetectionCheck. Okay, so there's just one template you need to know about it's the integration of Secrets Manager in CloudFormation. So here's what the template is. So in the first part of the template we generate a secret from Secrets Manager. In the second part of the template, you use a reference, a subfunction to find the secret and pass it in into your RDS database instance.

### ⏱️ [11:29 - 11:51]

Okay? So this is how you inject the secret. The password just created into the instance of RDS. And then finally, the last part is to create a secret target attachment to link the secret to the RDS database instance. And therefore when the secret rotates so will the password in the RDS database. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
