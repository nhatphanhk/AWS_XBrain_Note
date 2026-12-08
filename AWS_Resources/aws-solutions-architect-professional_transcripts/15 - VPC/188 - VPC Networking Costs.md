# VPC Networking Costs

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 188  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881925)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:57]

So now let's talk about networking cost in AWS per gigabyte. And this is a simplified version to make things as easy as possible and to explain to you a few important concepts. Now, networking cost in AWS can get very complicated, but here is a high-level overview and that should help you going into the exam. So we have a region and I've drawn two availability zones in this region. Let's assume we have an EC2 instance in the first AZ. And so the first thing you should know is that any traffic going into your EC2 instances is going to be free. So any incoming traffic onto EC2 is free. Now let's assume we have a second EC2 instance and it is in the same availability zone, then in that case, because an availability zone represents a set of multiple data centers that are geographically located within one another, then any traffic between your two EC2 instances will be free assuming that they are using their private IP to communicate, by using the private IP they will go over

### ⏱️ [00:57 - 01:47]

the network that they are connected with. So this is great. So far everything is free. But now let's include an EC2 instance in another AZ. And this time we want to have these two EC2 instances across two different AZ within the same region to communicate with one another. One approach would be to use a public IP or an Elastic IP. And if we do so, we're going to pay two cents per gigabyte if using a public IP or Elastic IP. Why? Well, because the traffic has to leave the AWS network and go back in for our two instances to communicate and so AWS will charge us for that. Instead, if we are using a private IP, then we're going to be charged half as less, because we're now using the internal AWS network to link between these two availability zones.

### ⏱️ [01:47 - 02:35]

So a takeaway here is that if you want to make your instances communicate one, faster and two, at a lesser price, then use as much as possible the private IP versus using the public IP. Next, let's consider another region with another availability zone. In which case the traffic to go from one region to another is going to be $0.02 dollar on the gigabytes. So that means that the inter-region traffic can be quite expensive. So what do we get as a takeaway from this very simplified slide? The first thing is that you should use a private IP instead of a public IP, if you want to have good savings, okay, and better network performance, because you will automatically be onto the private network.

### ⏱️ [02:35 - 03:24]

So one reason is do not use the public IP to communicate between two instances in the same region into AZ. The second thing is that if you have a cluster that does some computation and does require a lot of communication between your EC2 instances from one another, then you may want to use the same availability zones for a maximum amount of savings, but obviously these cost savings come at a cost and the cost is that you're not highly available anymore. That means that if your AZ goes down, then you don't have any failover available. So here you have to balance between high availability and cost. And based on the question you will be asked at the exam, you have to choose the right balance. So typical example of that would be, hey, we have an RDS database and we want to create a read replica and do some analytics on top of this read replica.

### ⏱️ [03:24 - 04:11]

How do we create a read replica for the cheapest amount of money? Well, if you create that read replica in the same AZ, then you're not going to be charged anything to replicate one database to another in terms of network costs. But if you create that read replica in another AZ, then you're going to pay one cent per gigabyte of data transfer between the two databases. Another analysis of cost is to use a NAT gateway versus a gateway VPC endpoint. So we have a VPC in the region and we have two private subnets with two different types of EC2 instances. And they both want to access data into an Amazon S3 bucket. So one way to do so is to use the public internet and so to do so, we set up a public subnet, which has a NAT gateway. For the subnet to be public, we need to have a route into an Internet gateway.

### ⏱️ [04:11 - 04:59]

And so we're going to establish a route using the route table. And then we have a direct connectivity from the EC2 instance through the NAT gateway and through the Internet gateway into the internet. Then from the internet, we access the data in your Amazon S3 buckets. And so the cost associated with this is $0.045 per hour for your NAT Gateway, $0.045 per gigabyte of data processed through your NAT Gateway, and then $0.09 per hour for data transfer out to S3 cross-region or $0 if it's same region, but if we were to set up a VPC endpoint, to access our data into our Amazon S3 bucket privately, then we set up a different route table.

### ⏱️ [04:59 - 05:33]

So in this case, to access the VPC endpoint we just set up a route to it. And so the data flows directly from the private subnet into the VPC endpoint and the S3 bucket. And we have no cost for using the gateway endpoint. And we pay one cent per gigabyte of data transferred in and out of the S3 bucket for the same region. So this can be a significantly lower cost to use a VPC endpoint instead of your NAT gateway. And this is again, something that the exam can test you on. So I hope you like this lecture and I will see you in the next lecture.
