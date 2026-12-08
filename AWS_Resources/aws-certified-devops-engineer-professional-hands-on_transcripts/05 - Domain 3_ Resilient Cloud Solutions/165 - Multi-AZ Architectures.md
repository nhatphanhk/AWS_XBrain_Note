# Multi-AZ Architectures

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 165  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37904650)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So let's quickly do a little check on what is Multi-AZ in AWS. So there are some services where you want to use multiple availability zones for high availability purposes, for example, EFS, ELB, ASG, Beanstalk, where you choose which AZs you want to be deployed in. RDS and ElastiCache have a Multi-AZ feature, but this time it's not to distribute the service across multiple AZ and serve it from multiple AZ. It's instead to have a synchronous standby database that is going to be very helpful in case you have failovers. For Aurora, the data is automatically stored across multiple AZ by default, nothing to do, but your Aurora instances themselves must be, by yourself, spread out across multiple AZ to have the Multi-AZ feature.

### ⏱️ [00:46 - 01:33]

For OpenSearch, you have a managed cluster. You can have it across multiple AZ in a multi-master feature setting, so that means that you can accept queries into different AZs. And if you use Jenkins, for example, self-deployed, again, you have multi master, but you need to make sure you deploy across multiple AZ. And some services in AWS, a Multi-AZ is always there, for example, if you use Amazon S3, except the One Zone-Infrequent Access tier, then you will have mixed multiple AZ. DynamoDB is across multiple AZ, for example, or really all of the AWS proprietary services, managed services, are usually multiple AZ. So if we look at a three-tier architecture in a multiple AZ setting, so we have one public subnet, one private subnet for application tier, and one private subnet for our data tier.

### ⏱️ [01:33 - 02:20]

The ALB, the load balancer, is going to be spread across multiple subnets in your VPC on multiple AZ. So the requests are going to be spread out across multiple AZ. Then your target group also can extend across multiple availability zones, and your ALB will send traffic to your target group, so either on the same AZ to save some network costs, or if you've enabled cross-zone load balancing, then it's possible for your request to go across availability zones. Finally, your RDS database, for example, is Multi-AZ, but this time we have one main instance and then a standby instance, which is going to be synchronously replicated. And so, any application requests in your database are going to go into your main instance.

### ⏱️ [02:20 - 02:25]

So that's it for Multi-AZ. I hope you liked it, and I will see you in the next lecture.
