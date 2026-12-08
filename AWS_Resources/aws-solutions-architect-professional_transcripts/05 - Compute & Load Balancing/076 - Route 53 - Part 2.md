# Route 53 - Part 2

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 076  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376764)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So next, the second part of this Route 53 lecture ...so we have hosted zones and this is a container of records to define how to route traffic to a domain and its subdomains and we have two kinds. We have the public hosted zone, to allow the internet to resolve them for public domains, but also we get the private hosted zone and these can only be resolved from within your VPC and you can define private URLs. So, only the VPCs associated with the zone can resolve its records. These VPCs can also be in other accounts and you can use a public name for your private hosted zone, which means that you can use example.com or whatever domain you have to register it, which may be confusing, but this is called split-view DNS and it's an actual feature.

### ⏱️ [00:43 - 01:28]

So, the difference is that the public hosted zone is accessible publicly and you can have the target being the public IP of an EC2 instance, the public IP of an application balancer or a CloudFront distribution or an S3 bucket website for example. But then the private hosted zone, is used from within your VPC and it's very helpful to link to the private IP of your EC2 instances or the private IP of your database instances and so on. So now let's talk about some solution architecture around DNS, and one of them is called a split-view DNS or split-horizon. This is when you want to use the same domain name for internal and external uses, and that means that the public and the private hosted zones will have the exact same name.

### ⏱️ [01:28 - 02:11]

For example, example.com. So imagine a VPC, we have a public hosted zone example.com, and we also have a private hosted zone associated with a VPC for example.com as well. Now, if we enter some records in the public hosted zone and we enter other records in the private hosted zone with different values, obviously, then what's going to happen? Well, if a client is outside of your VPC and issues a DNS query for app.example.com, It's going to be sent automatically, of course, to the public hosted zone because it doesn't have access to the private hosted zone, because it's outside of the VPC. Therefore the IP returned by this record is going to be a public IP. And maybe this is the public IP of an EC2 instance in a public subnet and so the client knows how to get to this EC2 instance.

### ⏱️ [02:11 - 02:59]

If the client is trying for db.example.com, of course, that record does not exist in the public hosted zone, and it's not going to be forwarded to the private hosted zone either. Okay, so the records in the private hosted zone are not going to be accessible from the internet, so there will just be an empty response from the DNS query. Now, if we consider instances or systems in our VPC, for example, EC2 instance in the WorkSpaces. Now, if WorkSpaces is going to ask for app.example.com, it is within your VPC, the VPC is associated with a private hosted zone, and so therefore, what's going to happen is that this workspace is going to get a reply from the private hosted zone with a private IP, and is going to be redirected for example, to another EC2 instance in a private subnet.

### ⏱️ [02:59 - 03:40]

So you can see, the same DNS query made from two different places is going to return two different IPs, and therefore send us to two different EC2 instances. So, why do we do this? Well, maybe because sometimes we want to serve different content, or we want to require different authentication for internal and external users or whatever. There are tons of uses for this, but as you can see, it is doable in AWS. It is completely fine to have a public hosted zone and a private hosted zone for the same domain, and this can come up again in the exam. Other good things to know for Route 53 is that if you have a private hosted zone with a private DNS then in your VPC you must enable two settings called the enableDnsHostnames and enableDnsSupport.

### ⏱️ [03:41 - 04:23]

Also, on Route 53, you get support for the DNS Security Extensions, the DNSSEC, and it's a protocol for securing DNS traffic to verify the DNS data integrity and origin. It helps you to be protected against man-in-the-middle attacks on the DNS side. And Route 53 has support for both DNSSEC for domain registration and also DNSSEC signing. It only works with public hosted zones. Finally, you can use Route 53 with a third registrar in which case you buy the domain outside of AWS but you still use Route 53 as your DNS provider. For this, you just update the NS record on the registrar and you're pointing them to AWS.

### ⏱️ [04:24 - 05:08]

Next, let's have a look at DNS query logging and resolver query logging. So we want to see which domain names are queried and from where. So we have the public DNS query logging and this is to understand which internet queries are done to your public hosted zones. And you can log these into CloudWatch Logs only in us-east-1. So remember this is for the public hosted zone. Now internally you have the resolver query logging. This is queries made from your VPC and your resolver endpoints. And these can be logged to CloudWatch Logs, to Amazon S3 or Amazon Data Firehose. And you can share the configuration with other accounts using AWS RAM.

### ⏱️ [05:08 - 05:51]

So this is when your EC2 in private subnets, for example, would reach your internal services using the resolver query logging. In terms of health checks, so you get public health checks on Route 53. That means that for example, if you have two ALBs in two distinct regions then you can set up two health checks to check the health of these ALB. And you use the health check, to link them to a specific DNS record and this gives you automatic DNS failover. So, you have three kinds of health checks. You get health checks that will monitor an endpoint health so: application, server or maybe another AWS resource. You get health checks that will monitor other health checks and they're called calculated health checks.

### ⏱️ [05:51 - 06:14]

And you get health checks that monitor directly CloudWatch alarms, which gives you full control because you do whatever you want with a CloudWatch alarm. So you can monitor, for example, for thresholds of DynamoDB alarms on RDS or any custom metrics which is very helpful for private resources. Now all these health checks will publish also CloudWatch metrics if you ever need to. Well, I hope you liked this lecture. And I will see you in the next lecture.
