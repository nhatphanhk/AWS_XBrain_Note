# AWS Managed Logs

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 044  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376420)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

Now let's talk about AWS Managed Logs. So this is the kind of logs that can be produced by the AWS services that can be helpful for your solution architecture. The first one is the load balancer access logs to get details of all the requests meant to your load balancers. And so it's for the ALB, the NLB and the CLB. And you can export these logs into S3. CloudTrail logs which are the logs of all the API calls made within your accounts, and these can be exported to S3 and CloudWatch Logs. VPC flow logs, which is going to give you information about all the IP traffic going to and from your network interfaces, in your VPC. And this can be sent to S3, to CloudWatch Logs and to Kinesis Data Firehose. You have Route 53 access logs and these can be sent and streamed directly into CloudWatch Logs and they will log information about all the queries that Route 53 is receiving.

### ⏱️ [00:50 - 01:23]

S3 access logs where you can send this to another S3 bucket which is giving you some information about all these access logging that happens for the request made within your buckets. CloudFront access logs to S3 which is going to give you detailed information about every user request that CloudFront will receive. And finally, all the AWS Config information can be exported into S3, so you can get all your configuration exported as a backup and do some analysis on them. Okay, so that's it for all you to know just a very small informational lecture. I hope you liked it and I will see you in the next lecture.
