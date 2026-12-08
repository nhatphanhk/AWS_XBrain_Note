# Auto Scaling Groups - Termination Policies

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 159  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37904522)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

Now let's talk about termination policies in your auto-scaling group. So this allows you to decide which instances get terminated in case of a scale-in event or an instance refresh or an AZ rebalancing, that means when you have too many instances in one Availability Zone and they get terminated to rebalance it. So there is the default termination policy, which is quite simple to explain. You select the Availability Zone with the more instances and then you terminate the instance with the oldest launch template or launch configuration. And then if they were launched with the same launch template, then the instance that gets terminated is the one that is the closest to its billing hour. So let's take an example.

### ⏱️ [00:41 - 01:25]

We have the Auto Scaling group with two EC2 instances started with an old launch template and then the new launch template allows us to keep on scaling out and having now five EC2 instances. Now, there is a scale in events because we don't need as much capacity. So we first evaluate the AZ with the most amount of instances, so that's going to be AZ-A. And then we look at the launch templates and we choose the one with the oldest launch templates, so the first one, and we terminate it. If we had two with the same old launch templates, we would choose the one with the closest next billing hour, and that's it. Now you can customize these termination policies to either have the default one, which is the one I just explained, or to have different ones.

### ⏱️ [01:25 - 02:15]

For example, this one is called AllocationStrategy. And so it will terminate instances to remain in line with your allocation strategy. So for example, if you're using Spot Instances and you choose lowest-price, it will choose to remain in line with the lowest-price allocation for your Spot Instances. Or if you're using On-Demand Instances with a wide variety of instances, then you would choose the one with the lower priority. Also, you have OldestLaunchTemplate to terminate instances that have the oldest launch templates. Or OldestLaunchConfiguration for the oldest launch configuration. ClosestToNextInstanceHour to terminate the instances are going to be closest to the next billing hour. NewestInstance to actually terminate the newest instance, which is very helpful if you're testing a new launch template, but then you're scaling back in and it will automatically terminate these new instances you've created.

### ⏱️ [02:16 - 02:59]

OldestLaunchTemplate is very helpful to terminate your old instances. So this is very helpful and this is different from the launch configuration or launch template, because if you're upgrading the instance size, for example, you go from m5.large to m5.4xlarge, then you're not changing the launch template, but you're changing the instance size. In this case, you want to delete your oldest instances. And you can choose one or more policies and actually specify the evaluation order. So you can say, you can combine OldestInstance with ClosestToNextInstanceHour, and then AllocationStrategy. Whatever you want. And you could define your own custom termination policy if you wanted to, backed by a Lambda function. So that's it for termination policies.

### ⏱️ [02:59 - 03:02]

I hope you liked it, and I will see you in the next lecture.
