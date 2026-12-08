# CloudWatch Synthetics - in a VPC

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 16 - Monitoring, Auditing and Performance  
> **Bài giảng (Lecture):** 208  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218219)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now, let's talk about how to set up a CloudWatch Synthetic canary in a VPC, because you can deploy one privately, but first, you must have DNS Resolution and DNS Hostnames enabled in the VPC. So here is an example. Here, we have a private subnet, and it has an EC2 instance, and we're going to set up a Synthetics canary to monitor our instance in our private subnets. Now, this Synthetics canary needs to report the result to Amazon CloudWatch, and so therefore, because we want the traffic to go through the public internet, we can set up a NAT gateway in our VPC, and then the canary will report through the NAT gateway to CloudWatch to send the metrics. Good. But what if you wanted to keep everything internal within AWS?

### ⏱️ [00:44 - 01:15]

Well, the setup is the same. The Synthetics canary will monitor the EC2 instance in the private subnet, but now we want to access CloudWatch privately, and so therefore, we must create a VPC endpoint for CloudWatch, as well as any endpoint for any other services, for example, a gateway endpoint for Amazon S3. And again, similarly, this Synthetics canary is going to report things privately to CloudWatch. So it's just a, again, endpoint type of issue, but it's good for you to see it one more time. I hope you liked it, and I will see you in the next lecture.
