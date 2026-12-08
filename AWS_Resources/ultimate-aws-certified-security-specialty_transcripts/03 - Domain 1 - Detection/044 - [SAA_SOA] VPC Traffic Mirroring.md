# [SAA/SOA] VPC Traffic Mirroring

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 044  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35792996)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So here is a very cool security feature called the VPC Traffic Mirroring. The idea is that we want to capture and inspect network traffic in our VPC, but to do it in a non-intrusive manner. So to do so, we want to route the traffic to security appliances that we manage. And to do so, we're going to capture the traffic, so we're going to define which are the source ENIs we want to capture the traffic from. And then the target, so where do we want to send that traffic to, our own ENIs or maybe a Network Load Balancer. So let's do an example. So we have an EC2 instance and we have an Elastic Network Interface, so an ENI attached to it and obviously, well, our EC2 instance is accessing the internet and is being accessed. And so we get a lot of inbound and outbound traffic on the ENI to the EC2 instance.

### ⏱️ [00:46 - 01:31]

But we wanted to analyze that traffic. So to do so we're going to set up a load balancer and behind it, behind this Network Load Balancer, we're going to have an auto scaling group of EC2 instances that will have some security software on it. Now we want to be able to capture all the traffic from Source A without disrupting the functioning of Source A. So to do so, we're going to set up VPC traffic mirroring, and optionally, we can have a filter, if you want to get just some information, not everything. And with this traffic mirroring feature, all the traffic sent to the ENI of Source A is also going to be sent to our Network Load Balancer. So our Source A, our EC2 instance is still working fine. It still doesn't know what's happening, but on top of it, the traffic is being mirrored. So hence the name, Traffic Mirroring, into our Network Load Balancer.

### ⏱️ [01:31 - 02:09]

And from there, we can analyze the traffic itself. And this applies not just to one source, but to multiple sources. So if you have a second EC2 instance with another ENI, yet again, we can mirror the traffic into our Network Load Balancer. So how does that work? We need to have the source and the targets to be in the same VPC, or it could be across different VPC, if we have enabled VPC Peering. So the use cases for VPC traffic mirroring is going to be around content inspection, threat monitoring, or troubleshooting from a networking perspective, okay. It's very hard to demonstrate this in a demo, but this diagram should be enough. So I hope you liked it. And I will see you in the next lecture.
