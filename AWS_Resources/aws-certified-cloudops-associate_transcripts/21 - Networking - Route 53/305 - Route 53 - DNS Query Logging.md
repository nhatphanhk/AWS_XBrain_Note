# Route 53 - DNS Query Logging

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 21 - Networking - Route 53  
> **Bài giảng (Lecture):** 305  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218801)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So for security and logging purposes, it is possible to log the DNS queries made to Route 53. So the DNS query logging is going to be a feature to log information about all the public DNS queries that your Route 53 Resolver receives. So this is only applicable to the public hosted zones. And these can be sent to CloudWatch Logs, for example, and then from CloudWatch Logs, you can export them into Amazon S3. So this is what would happen in your CloudWatch log, and we have the log format version, we'll have the timestamp, we'll have the hosted zone ID that received this query, the query name, then the query type, the response code, the protocol, the edge location, the Resolver IP address, and the EDNS client subnets.

### ⏱️ [00:49 - 01:37]

So this is the DNS query logging feature for public hosted zone, and they go directly into CloudWatch Logs. Now, the second kind we have is the Resolver query logging. So this is to log all DNS queries made by resources within your VPC. So we have private hosted zones, or the Resolver inbound and outbound endpoints, or the Resolver DNS Firewall. So let's take an example, we have an EC2 instance within a VPC. It's going to send an example.com query into your Route 53 Resolver. Then thanks to the Resolver query logging. So this is for private resources, then this is going to be sent to either your S3 buckets or CloudWatch Logs, or even Kinesis Data Firehose.

### ⏱️ [01:38 - 02:14]

Remember this? And then, this configuration can be shared with other AWS accounts using, again, and the AWS Resource Access Manager service, or the RAM, AWS RAM service. What is logged within a Resolver query logging? Well, this is a JSON document that looks like this, which again, contains a lot of queries and answers, versions, account IDs, and so on, okay? So that's it for this lecture now you know the two ways Route 53 can do logging, either using DNS query logging or Resolver query logging. I hope you liked it and I will see you in the next lecture.
