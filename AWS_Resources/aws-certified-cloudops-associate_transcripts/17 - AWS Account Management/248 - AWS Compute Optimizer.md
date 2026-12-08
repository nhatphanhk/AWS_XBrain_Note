# AWS Compute Optimizer

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 17 - AWS Account Management  
> **Bài giảng (Lecture):** 248  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53217967)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about the AWS Compute Optimizer. So the goal of it is to reduce costs and improve performance by recommending optimal AWS resources for your workloads. So here's what the dashboard may look like, here we have EC2 instances, we have 13 of them, actually four of them are under-provisioned, one is optimized, and eight of them are over-provisioned. And your ASG is not optimized. So it's nice because it gives you these kind of recommendations. So it helps you choose optimal configurations and right-size your workload. Either because it's over or under provisioned. It's going to use machine learning to analyze your resources' configuration, and look at the utilization thanks to CloudWatch metrics. So it supports resources and that's important for you to know.

### ⏱️ [00:43 - 01:29]

EC2 instances, EC2 auto-scaling groups, EBS volumes, Lambda functions, ECS on Fargate, Aurora, and RDS databases, as well as commercial software licenses. Using Compute Optimizer can help you lower your cost by up to 25%. And the recommendations can be exported into Amazon S3. So what else you need to know? Well, if you want to be able to view the recommendations made by Compute Optimizer, your users need access to one IAM AWS-managed policy called ComputeOptimizerReadOnlyAccess. Also, if your EC2 instances do not appear in Compute Optimizer, that may mean that your EC2 instance is actually new and has insufficient metrics data.

### ⏱️ [01:29 - 01:43]

The solution is to keep the instance running for at least 30 hours to allow Compute Optimizer to collect enough metrics data to generate recommendations, and that can come up in the exam. All right, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
