# [SAA] Internet Gateways & Route Tables

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 22 - Networking - VPC  
> **Bài giảng (Lecture):** 320  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/13221972)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay so now we're going to see how we can give internet access into our subnets because right now we don't know what a public subnet is and what a private subnet is, and currently, both our subnets do not have internet access. So an Internet Gateway will allow resources in a VPC to connect to the internet, and it could be EC2 instances or Lambda functions and so on. It will scale horizontally and it's highly available and redundant. So it's a really nice managed resource and it must be created separately from a VPC. Now one VPC can only be attached to one Internet Gateway and vice versa and Internet Gateways on their own do not allow internet access. We must also edit the route tables to make it work. So we'll see this in a second. So currently we have a VPC. We have two subnets in one AZ, so I didn't represent the other two subnets to make this diagram as simple as possible.

### ⏱️ [00:46 - 01:12]

We're going to create an Internet Gateway in this VPC, and this enough will not give internet access to our subnets. What we need to do is to also edit the route tables. So we'll create a public EC2 instance in our public subnet and then we will have to edit a route table so that the EC2 instance can connect to the router, then connect to the Internet Gateway, and then from the Internet Gateway connect to the internet. So let's have a look at how we can do this in the next lecture.
