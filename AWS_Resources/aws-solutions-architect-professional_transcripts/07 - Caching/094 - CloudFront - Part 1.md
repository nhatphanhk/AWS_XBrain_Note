# CloudFront - Part 1

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 07 - Caching  
> **Bài giảng (Lecture):** 094  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376518)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about Amazon CloudFront. CloudFront is a content delivery network, CDN, and it improves the read performance of whatever you have in the backend because the content is going to be cached at the edge. You have over 200 points of presence globally and it protects you against DDoS attacks because it is distributed at the edge. It has integration with Shield, WAF, and Route 53. Any application on CloudFront is going to be exposed through HTTPS, and then internally you can talk to HTTP or HTTPS to access any kind of internal applications. There's also support for the WebSocket protocol. So how does that look? Well, we have an application, say for example, we deploy a website or files onto an S3 bucket.

### ⏱️ [00:42 - 01:27]

We want global users to access them. Then a user in America can access a cache in America, which is going to make a request to the S3 bucket. And then after it is going to cache the result of that request in America so that subsequent requests do not have to go back to the S3 bucket. And similarly, for a user in China will go through a point of presence in Asia to access your S3 bucket. So what are the origins of CloudFront? Well, we have an S3 bucket, and this is used for distributing files from S3 to the web or back from the web to S3 to upload them using CloudFront as an ingress. And the security is maintained and guaranteed through the use of the CloudFront Origin Access Control or OAC feature.

### ⏱️ [01:27 - 02:10]

You can also use CloudFront as a MediaPackage endpoint. This is used to deliver video on demand, VOD, or live streaming videos using AWS Media Services. You also have VPC Origin for application hosted in VPC private subnets, and this is to distribute content hosted through an application balancer, a network balancer, or directly on EC2 instances, but all of that in private networks. You can also use a custom origin, which is HTTP based. So this is for anything that's public, so you could use it on top of an API Gateway if you wanted more control. Otherwise, you can use straight from API Gateway, the API Gateway edge feature, or you can use it for example, on an S3 bucket that's configured as a website.

### ⏱️ [02:10 - 02:56]

First, you need to enable static website hosting or finally any HTTP backend you want that is public hosted in or outside of AWS. So what if you use S3 as an origin? Well, we have an origin S3 bucket, and again, I told you there is tight integration between CloudFront and your S3 bucket by using OAC. So the origin access control. So this ensures that then the content of your S3 bucket is going to be cached at the edge in various locations. For example, Los Angeles, for example, Sao Paulo, Mumbai, and then Melbourne and the idea is that all the requests made to these edge locations if they have cached content, will be served from the edge, not from the S3 bucket in the origin.

### ⏱️ [02:56 - 03:45]

Therefore it improves to you the latency and also the number of requests made on your S3 buckets. So what is the difference between CloudFront and S3 cross-region replication? Well, with CloudFront you get a global edge network and files are cached for a time to live maybe a day, and it's great for static content that must be available everywhere. If you use S3 cross region replication, you must set up it for every region you want to replicate to, and the files are going to be updated in near real time. It's read only. And so it's great if you have dynamic content that needs to be available at low latency in a few regions. So they have very different use cases. So if you want to use the VPC origin functionality, you can actually get content directly from your private subnets into CloudFront using what's called a private origin.

### ⏱️ [03:45 - 04:39]

So that means that you can deliver traffic to private application balancers, network balancers, and EC2 instances. So CloudFront will connect through something called the VPC origin that we must set up, and then we have optimal security and an optimal setup for this. So this is to me the best way of doing things, but you may want to know how to do it also using public IPs and public ALBs and EC2 as origins. So this is what I'm going to show you is just the old way of doing things, but good to know from an exam perspective because the exam might be tricky. You can also use CloudFront with an origin of HTTP types, for example, an EC2 instance or an application balancer. So in this case, the EC2 instance must be public so that the edge locations can access your EC2 instance, and it's possible for you to customize a security group so that you only allow the public IPs of the edge locations.

### ⏱️ [04:39 - 05:29]

It's also possible for you to expose your application through an application balancer. Again, the ALB must be public. The EC2 instances can be private, and therefore on the security group of the ALB, you allow the public IPs of the edge locations and then you have normal security between your EC2 instances and your ALB. Okay, finally, we have origin groups. So this is to increase high availability and do failover. So an origin group has one primary and one secondary origin so that if the primary origin fails, then the second one is being used. And the beautiful thing is that the origins can be cross AWS region, which is good for disaster recovery. So we have CloudFront and say we have one origin group in us-east-1 that's our primary origin, and then a second origin origin B in eu-west-1.

### ⏱️ [05:29 - 06:17]

Therefore, we have cross region high availability. So the request will be made to the primary origin, but in case there is an error status code, then the same request is going to be sent to our second origin and hopefully we get an OK back. It's also possible to do this with S3 buckets so that you have region level high availability for S3 buckets. So again, you would have a primary origin and a secondary origin for your S3 buckets, but you would set up replication between the two buckets so that if one bucket is down, then CloudFront can try the same request on the second bucket in another region that hopefully should have data up to date thanks to replication. And that should be up thanks to availability. Okay, so that's it for CloudFront, the first part, I hope you liked it, and I will see you in the next lecture.
