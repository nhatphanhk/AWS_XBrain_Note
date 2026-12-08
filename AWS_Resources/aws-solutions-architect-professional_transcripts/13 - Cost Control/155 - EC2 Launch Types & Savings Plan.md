# EC2 Launch Types & Savings Plan

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 13 - Cost Control  
> **Bài giảng (Lecture):** 155  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376648)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:57]

Now let's discuss EC2 launch types and savings plans. So we have on-demand instances and they're here for when you have short workloads with predictable pricing and they're going to be very reliable. They're the kind of instances that you launch when you first start on the console. Spot instances are going to be great when you have very short workloads. They're going to be cheap, but you run the risk of losing these instances because AWS can reclaim capacity and therefore using spot instances is not considered reliable. So they're great when you need to have a huge cost savings and when your workload is resilient to failures. Now if you go for long workloads, you can go for the reserved instances. And it's minimum one year that you need to commit. And so you have different kinds; you have the reserved instances for long workloads, you have the convertible reserved instances for long workloads where you have flexible instance types, and then we'll see in the next slide, we have something better called savings plan.

### ⏱️ [00:57 - 01:42]

Then we have dedicated instances. So, we have the guarantee with these instances that no other customers will share your hardware or we have dedicated hosts where you book an entire physical server and you also control instance placement within the server. So these dedicated hosts have a use case. This is great for software licenses that will operate at the core or socket level because you do have access to the core or sockets, and then you can also define host affinity so that the instance reboots are kept on the same host. Okay, so that's for the EC2 instance launch types. Then next we have the AWS savings plan. The idea is that you're going to commit to a dollar amount per hour, for example $10 per hour, for one or three years.

### ⏱️ [01:42 - 02:26]

So instead of committing to specific stuff, you commit to a dollar spent. So the payment can be all upfront, which gives you the biggest discount or partial upfront or no upfront. So now if you happen to spend for example $11 per hour then the rest of the usage beyond the commitment is going to be billed at the on-demand price. So if you use EC2 instance savings plan you get up to 72% discount which is the same discount as the standard reserved instances. But you're going to be locked to an instance family for example M5 and a region but you can choose any size within M5, any operating system and any tenancy mode. Then you have the compute savings plan.

### ⏱️ [02:26 - 03:09]

So this is up to 66% discount which is the same discount as the convertible RIs and here we have any instance family, region, operating system, tenancy and compute type. That means you can even use EC2, Fargate and Lambda. So this is very flexible. You also have access to the SageMaker AI savings plan which are going to give you up to 64% discount. So this is for training, inference, notebooks, this is for any instance family, size or region. This also works for batch and asynchronous inference and managed spot training is another option which gives you up to 90% off by using spot instances.

### ⏱️ [03:09 - 03:53]

And then we have database savings plan which I'm going to explain right now. So database savings plan is a way for you to get one discount for all your databases even when you change engine or region. So you commit again to a dollar amount per hour and you have one year term, no upfront only and up to 35% off. So this covers pretty much almost every AWS database such as Aurora, RDS, DynamoDB, ElastiCache, Neptune, and so on. This covers any engine within these services, any instance family, size, region. So if you switch from RDS to DynamoDB, you're going to keep the discount again. This is a commitment of dollar amount per hour.

### ⏱️ [03:53 - 04:04]

So this is much more flexible than reserved instances in RDS or DynamoDB reserved capacity. All right, that's it for this lecture, I hope you liked it and I will see you in the next lecture.
