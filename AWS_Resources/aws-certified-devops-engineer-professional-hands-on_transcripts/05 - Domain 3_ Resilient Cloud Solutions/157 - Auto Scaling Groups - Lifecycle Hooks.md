# Auto Scaling Groups - Lifecycle Hooks

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 157  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37904508)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's talk about lifecycle hooks in autoscaling groups. So by default, when you launch an instance it's in service right away in your autoscaling group but you can use lifecycle hooks to actually make sure you perform some work before you actually go in service. So when there is a scale out event you go into a pending state and then you go into the InService state. But you can actually run a lifecycle hook so that you stay in pending until you complete some task. For example, you may want to leave some time for your instance to run some scripts. So you're going to go into the lifecycle hook named EC2 instance launching. You go into the pending wait state. And then when you're done with these scripts you notify back the autoscaling group that you're done.

### ⏱️ [00:47 - 01:34]

The instance goes into the pending proceed state and then the instance is in service. So the idea here is that by using a lifecycle hook we allow the instance to do whatever it wants and then proceed to InService. You can also perform some actions when the instance is terminated. So instead of terminating the instance right away you may want to, for example pause the logs or pause the instances for troubleshooting. So upon initiating a termination the instance goes into the terminating state and then you can run a lifecycle hook for the EC2 instance terminating. So it will go into terminating wait. You can do whatever you want, and then when you're done you notify the ASG that it can proceed with a termination upon which the instance will be terminated.

### ⏱️ [01:34 - 02:18]

So a use case for the termination lifecycle hook is to do cleanup or log extraction, or for example, the instance launching. You can do special health checks to make sure that the instance is ready to go in service. So to get access to these lifecycle hooks you can use EventBridge, SNS and SQS but EventBridge is definitely the most used. So the way it works is that any lifecycle event will trigger an event in EventBridge, and from there, for example you can invoke a Lambda function, or whatever automation you want so that you can deal with these lifecycle hooks. So let's take an example. The instance goes into terminating wait state, so it's being terminated but we want to be able to collect the logs. So this event will happen to be in EventBridge.

### ⏱️ [02:18 - 02:35]

We can from there, invoke a Systems Manager Run Command which is going to collect the logs and for example send them to Amazon S3 for analysis or send them to CloudWatch logs. And so that's it. You know what lifecycle hooks are now. I hope you liked it and I will see you in the next lecture.
