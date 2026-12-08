# Beanstalk & CloudFormation

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 17 - AWS Elastic Beanstalk  
> **Bài giảng (Lecture):** 189  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19729930)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:53]

Okay so let's have a look under the hood at how Elastic Beanstalk works. So under the hood, Beanstalk relies on something called CloudFormation, and we'll see CloudFormation in this course later on, but as a sneak peek, CloudFormation is used to provision other AWS services so we have our infrastructure as code. So Elastic Beanstalk is using CloudFormation as its basis to do a lot of its operations. So why would I tell you this? Well the use case is that using the CloudFormation resources in your ".ebextensions" folder that we just saw before, you can provision anything you want. So you can provision an ElastiCache, an S3 bucket, a DynamoDB table, whatever you want and that you'll see in this course. So the beautiful thing is that Elastic Beanstalk, even though the UI only allows you to configure a few things, with ".ebextensions" and CloudFormation, you can configure anything you want in your AWS.

### ⏱️ [00:53 - 01:37]

So let's have a sneak peek into it to see how CloudFormation was used during this section. So I'm here in Beanstalk and we have our application with two environments. So now I'm going to go to CloudFormation and show you what happens behind the scene. So in CloudFormation I can see I have two stacks, don't worry about this one, I have two stacks called eb-e stack and eb-e stacks and so they are different. So the first stack is actually, we can have a look here, for env and this one is for prod. So let's make it very simple. We'll take a look at the env one. So if I click on this stack, it corresponds to a CloudFormation template and you can have a look by clicking on template and this would show you the entire template.

### ⏱️ [01:37 - 02:24]

Now you don't need to know how to read this right now, don't worry we'll learn about it in later in this course. But the cool thing is that if you go to resources it shows you everything this CloudFormation stack has created for us. So as can see, it has created an autoscaling group, an autoscaling group launch configuration, there was a Elastic IP, so EIP. There was as well a EC2 security group, and there was wait conditions that we can simply ignore for now. And then if I go to the other stack, so the prod stack, this time it created 16 resources. So we have an autoscaling group, a launch configuration, a scaling policy, right here, another scaling policy, we can simply ignore this. So CloudFormation, CloudWatch alarms, another CloudWatch alarm, this is used for the scaling policies.

### ⏱️ [02:24 - 02:57]

And then EC2 security group, another security group. And finally an elastic load balancer alongside listener rules and a target group. So CloudFormation was used behind the scenes to provision our Elastic Beanstalks. Now we don't need to touch anything in CloudFormation, but just so you know using CloudFormation you could deploy ElastiCache, or DynamoDB, or S3 buckets. And so that would allow us to extend our Elastic Beanstalk applications to include anything we wanted. That's it for this high-level overview, I hope you liked it, and I will see you in the next lecture.
