# Sample Question 9

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 18 - Exam Preparation  
> **Bài giảng (Lecture):** 222  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/19143870)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So question nine now. A company has built an online ticketing web application on AWS. The application runs as containers on Amazon ECS with the AWS Fargate launch type behind an application balancer and uses images that are stored in Amazon ECR repository. The application will store data in an Amazon Aurora MySQL DB cluster, and the company has set up a domain name in Amazon Route 53. And now we want to deploy the application across two regions with an active-active configuration, which means both of them will receive traffic. So we need to have a combination of steps to make this work with the least amount of change to the architecture. So let's have a look. So this is our current architecture right now.

### ⏱️ [00:42 - 01:29]

We have Route 53 that is directing traffic to our ALB. We have behind our ALB the ECS Fargate service connected to an Aurora MySQL database. The ECS Fargate service receives all the images from ECR. And so everything is in one region right now. So for this question, we have actually three option groups. So let's compare A to B, C to D, and E to F. A is set up cross-region replication to the second region for the ECR images. So that means we have a second region and ECR has a replication feature. Okay, this sounds plausible. What is the second option? Create a VPC endpoint from the ECR repository in the second region. So here we create a VPC endpoint. And one thing we should know is that if an option seems very plausible, the other one doesn't.

### ⏱️ [01:29 - 02:20]

So the first one seems plausible. Cross-region replication of ECR images is a feature of ECR, so it is the right answer. But on top of it, B is the wrong answer because VPC endpoints do not work to get images from ECR across regions. Here, the reason why we have this cross-region replication is that because the images need to be local to the region where they're getting pulled. So the correct answer here is answer A. Then we have edit the ECS service configuration by adding a second deployment target to the second region. So here we have one ECS Fargate service managing two regions, a multi-region deploy. And then the second one is to deploy the ECS cluster, Fargate service, and ALB to the second region and set up Route 53 latency-based routing.

### ⏱️ [02:20 - 03:09]

So if there was a multi-region deploy for Fargate, this could be a possibility, but still it wouldn't be fully correct, but there is no such feature for Fargate. Here, as we've seen for any active-active type of deployment, it is the best thing to redeploy the entire solution into another region and use indeed a DNS feature of Route 53 to redirect to the region that is the closest to the user, for example, based on latency. So here redeploying the architecture is the correct choice. This is answer D. And finally, change the database by using Amazon DynamoDB global tables in the two desired regions. So we have active-active replication and we know that DynamoDB is definitely has a global database feature with this active-active replication.

### ⏱️ [03:09 - 04:01]

Or to use an Aurora global database with write forwarding enabled in the second region. So we also know that Aurora is a global database. So both these answers could be correct, but the question specifically asked how to do this with the least amount of changes, and we're already using Aurora and this is a feature of Aurora to be able to be replicated and active across regions. So therefore the correct answer here is going to be answer F. So here is our final architecture and this is a classic for AWS. So we have one region with a web application has been deployed, a second region with this exact same deployment, and we enable cross-region replication for whatever is needed to be replicated such as the ECR registry and images, and also make sure that we have a database that is replicated and also accepts the writes.

### ⏱️ [04:01 - 04:20]

At least here the write requests are forwarded to a main Aurora database. And how to distribute the load between these two regions? Well for this, we use Route 53 with a record name, with latency endpoints, which is going to redirect us to the closest ALB. So that's it for this lecture, I hope you liked it, and I will see you in the next lecture.
