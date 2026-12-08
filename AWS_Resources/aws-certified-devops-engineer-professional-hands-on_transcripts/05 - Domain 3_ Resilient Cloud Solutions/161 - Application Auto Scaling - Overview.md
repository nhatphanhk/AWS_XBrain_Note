# Application Auto Scaling - Overview

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 161  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37904556)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Now let's talk about AWS Application Auto Scaling. So that's a service and its role is to actually manage your auto scaling. So you adjust capacity to get predictable performance at the lowest cost. The idea is that from a single place though, you can manage the scaling for multiple resources across multiple services. So you just point to your app, you select the services you want and how you want to scale them, and auto scaling takes care of the rest. So to find these resources, you can use your CloudFormation stack, your tags, or your EC2 auto scaling groups. So you build these scaling plans. And then these scaling plans can be using a target tracking step or scheduled scaling policies and be applied to several different kind of resources.

### ⏱️ [00:42 - 01:26]

So for example, in your scaling plan, you can have your auto-scaling group policies but also your DynamoDB policies regarding, for example, your provisioned capacity. So here is the list of some of the services that are supported by AWS Application Auto Scaling, and you do not need to remember this entire list, but remember, for example, the most important ones. For example, Aurora replicas can be managed using this service, or DynamoDB table capacity, as well as the global secondary indexes, can be managed. The ECS service auto scaling can be managed too. Lambda provisioned concurrency as well. Of course, your auto scaling groups, your spot fleets, and also custom resources. So that's it for this lecture.

### ⏱️ [01:26 - 01:29]

I hope you liked it, and I will see you in the next lecture.
