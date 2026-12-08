# Auto Scaling

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 056  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376432)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Okay, so now let's talk about auto scaling groups. And the first kind of policy you're going to see is dynamic scaling policies. So you have three kinds. You have the target tracking scaling, and this is by far the most simple and easy to set up because all you have to say is take a metric. For example, the average ASG CPU and give it a target. For example, you want it to stay at around 40% across your ASG. Well, in that case, in case the CPU is too high, then the ASG will add instances and in case the CPU is too low, then the ASG will terminate instances for you. If you wanted to go back in complexity and add more complexity, so you can set up a CloudWatch alarm, and for example, that CloudWatch alarm could say, hey, if it's triggered because the CPU is more than 70%, then add two units.

### ⏱️ [00:45 - 01:29]

This is what's called step scaling. And if a CloudWatch alarm, for example, is triggered because the CPU is less than 30%, then remove one unit. This is again, step scaling. So it's a bit more involved because you need to set up these rules yourself, but it gives you more control as well into how the auto scaling group is scaling. And then finally you have scheduled actions. For example, you know that something is going to happen in advance. For example, you know that on Fridays at 5 PM, you're going to have a big increase in usage because I don't know, you're running a promotion every Friday at 5 PM and so therefore, maybe you want to know that by in advance you should increase the minimum capacity to 10 instances to sustain that load. On the opposite side you have predicted scaling. This is to continuously forecast load and schedule scaling ahead of time.

### ⏱️ [01:29 - 02:12]

So it's going to learn from daily or weekly cycles from history with 24 hours minimum data up to 14 days of data and it's going to start in forecast mode only. It's going to check the forecast before it scales. So pre-launch is going to figure out how to start n minutes before the forecast, the boot time, so it's going to figure out how many instances to start and then it's going to combine it with target tracking for unexpected spikes. The idea is that these two together are going to give you very accurate predictive scaling. This is very helpful when you have a regular pattern in your data, but still it can accommodate for unexpected spikes using target tracking. Now, a good metric to scale on for ASG is CPU utilization, RequestCountPerTarget.

### ⏱️ [02:12 - 02:58]

So to ensure that the number of requests per EC2 instances is stable and they're not overloaded in terms of network requests per port, and so this is how it goes. For example, you say, hey, I want a three requests per target maximum. So that means that the ASG will try to make sure that at any point of time each EC2 instance is replying to three requests. Now in real life, obviously this is more something like 1,000 you would set. Average network in and out. So for example, if your application takes a lot of network in or out, for example, if you upload or download video files through your EC2 instances, then you know that your EC2 instance has a limit in terms of how much networking can allow in, therefore you would use this kind of metric to scale in and out, or you can have any custom metric that you post using CloudWatch and use these metrics to scale on.

### ⏱️ [02:58 - 03:43]

Okay, some other things that are good to know for your ASG. Well, you have spot fleet support. That means that you can mix spot and on-demand instances in your auto scaling group. You have lifecycle hooks which allows you to perform action before an instance is in service or before it is terminated. For example, if you want to do cleanup of your instance or log extraction, or special health checks before an instance is in service. You also have the option to define instance scaling protection either for your whole auto scaling group or for one instance. That means that once you enable this the instance will be never chosen for scaling that means that it will never be terminated for scaling reasons. So why would you want to do this when you have an auto scaling group? Well for example you have an SQS worker that wants to protect itself during a long job.

### ⏱️ [03:43 - 04:28]

So you pull a message out of SQS, you protect, the instance protects itself from scale in, meaning it cannot be terminated while this message is being processed. And then when the message is processed, it removes the protection on itself, so the instance can be terminated if we have less messages. Just remember that if you enable, on the opposite end, EC2 termination protection, which is a protection within the EC2 console, it does not stop from the ASG scale in. It only stops from having users like your IAM users terminate your EC2 instance by mistake. And finally, if you want to upgrade an AMI you have two ways of doing it. First, obviously you must update the underlying launch template or launch configuration of your ASG, but then you have two ways of doing it.

### ⏱️ [04:28 - 05:14]

So either you go ahead and you terminate EC2 instances manually, and CloudFormation can help to automate that rolling upgrade. Or you would use something called EC2 instance refresh for auto scaling, which will terminate instances for you. What happens is that when you terminate instances in an ASG then new ones come up and they will have the new AMI by default, because well, your ASG is configured to use the new launch template or launch configuration. So talking about this feature, instance refresh, let's have a look. So the goal is to recreate all EC2 instances from the latest launch template in your ASG. And so there's a feature. So if you have an ASG, for example, like this that has a couple or many EC2 instances using the old launch template, then we're going to upload a new launch template with an updated AMI, for example, in our ASG.

### ⏱️ [05:14 - 05:57]

And then we'll use the API StartInstanceRefresh. We're going to specify a minimum healthy percentage of instances so that not all instances are destroyed at once. So for example, we can say, hey, I want 60% of my instances to be healthy at any point of time. And then the ASG natively, is going to terminate an instance and then create a new one using the new launch template and so on until all your instances have been upgraded to the new launch templates. We can also specify a warmup time, which is how long until the instance is ready to use to go and iterate over terminating the old instances. Now let's talk about all the processes that are within your auto scaling group. The first one is a launch process which will add EC2 instances to the group, increasing the capacity.

### ⏱️ [05:57 - 06:41]

The terminate process that removes an EC2 instance from the group, therefore decreasing its capacity. The health check, the process that checks the health of your instances, replace unhealthy, which is a process that will terminate unhealthy instances and recreate them. AZRebalance which is a process that looks at your ASG and making sure that there is an equal or balanced number of EC2 instances across all your availability zones. AlarmNotification which is a process that will accept notifications for CloudWatch in terms of scaling. ScheduledActions, which is a process that will perform the scheduled actions that you create for your scaling. Then you have AddToLoadBalancer, which is a process that will add instances from the ASG to your desired load balancer or the target group of that load balancer.

### ⏱️ [06:41 - 07:27]

And then instance refresh that we just saw, which is a process that performs an instance refresh in the ASG by terminating old instances and recreating new one. And the cool thing about ASG is that, all these processes can be suspended. So if you do not want, for example to replace the unhealthy instances because you want to troubleshoot them for a bit, then you can suspend the replace unhealthy process and debug while you find an instance to be unhealthy. Next for health checks, extremely important. Your ASG depends on health checks to function correctly and you have different health checks available. The first one is the EC2 status checks, health check, and we've seen this from before. And the second one, if you have an ELB in front of your auto scaling group, then it's an ELB health check and it's HTTP based.

### ⏱️ [07:27 - 08:11]

And you can define custom health checks. So this way you send the instance health to an ASG using the AWS CLI or the SDK using the API call SetInstanceHealth. The idea is that if your instance is deemed unhealthy because it has a bad EC2 status check or it has a bad ELB health check, then your ASG will launch a new instance after terminating an unhealthy one. So the idea is that if you have a bad health check then the ASG will go crazy and start terminating all your instances. You need to make sure that the health check is going to be simple and they will check the correct thing, which is the health of the instance. And you can set a grace period. This is the time before a new instance can be marked unhealthy.

### ⏱️ [08:11 - 08:55]

By default, it's 300 seconds. But in case your instance has a lot of setup or takes some time to warm up, you could increase this. Or on the opposite end, you could decrease this if you want unhealthy instances to be marked unhealthy quicker. So let's make an example. So a good health check is when an auto scaling group for example, checks a route on your EC2 instance called slash health server and the server just says, yes I'm alive and I'm functioning correctly. This is a good health check. A bad health check is where an auto scaling group will check a route that does something quite heavy. For example, if we check the slash number customers route on our EC2 instance, and our EC2 instance has to do a database call to count all the number of customers, wait for the database to respond to us, and then get the answer to the auto scaling group.

### ⏱️ [08:55 - 09:18]

In case the database fails or in case something takes too long, then the auto scaling group will think that your EC2 instance is unhealthy and will terminate it. So making sure you have the right health check is extremely important in your solution architecture. Okay, so that's it for a small reminders on auto scaling group. In the next lecture we'll see how we can properly update an auto scaling group, and what are the different solution architectures around it. So see you in the next lecture.
