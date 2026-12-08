# VPC, Subnets, Internet Gateway, NAT Gateway

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 09 - Security, Identity, and Compliance  
> **Bài giảng (Lecture):** 230  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53642387)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so first let's get an introduction to VPC and subnets. So VPC is a virtual private cloud, which means it's a private network that is within the AWS cloud that allows you to deploy your resources within it. And a VPC is a regional resource. So if you have two AWS regions, they will have two different VPC. So the VPC is represented like this. Inside of your VPC, which is just a logical construct, you have subnets. And subnets allow you to partition your network inside your VPC. And subnets are defined at the availability zone level. So we have one AZ, so AZA in this example. And we can have multiple subnets.

### ⏱️ [00:44 - 01:31]

So the first subnet I'm going to create is a public subnet. And as you can see, the public subnet is a subnet that is accessible from the Internet. So that subnet can access the World Wide Web and also can be accessed from the World Wide Web. Okay, so then we have another kind of subnet called a private subnet. And a private subnet is a subnet that is not accessible from the Internet. Okay, and how do we define this? We'll see this in the next slide. So to define access to the Internet and between subnets, we're going to use route tables. So within your VPC, you're going to define a bunch of route tables, which is going to define how your network flows between all the different subnets.

### ⏱️ [01:31 - 02:16]

So remember, everything is at a high level in this whole section, so we won't do any hands-on. But try to remember this concept. You'll see it should make sense to you very soon. So we have an EC2 instance in a public subnet, and that one has access to the Internet. And we have a EC2 instance in a private subnet and then one does not have access to the internet or the internet does not have access to it. The reason being we want it to be more secure, more private. So if we look at a bigger diagram for VPC, we have our cloud infrastructure and we have one region. Within the region, we have a VPC and the VPC has a set of IP ranges. So it's called a CIDR range and this is just a range of IP allowed within your VPC.

### ⏱️ [02:16 - 03:00]

And we have two AZ in this example. So in the first AZ, I'm going to have a public subnet and a private subnet. And we can launch our EC2 instances in each subnet we want. And in the AZ2, we have a public subnet and a private subnet. So this is what the VPC looks like at a high level. And this is very common. In the VPC that is created for you when you use your cloud on AWS, you only have public subnets. You don't have private subnets. But you have one public subnet per AZ. And you have one VPC in each and every region that's created for you. It's called the default VPC. Okay, next in your network, we talked about public subnet and private subnet, but we're going to go one step deeper and talk about internet gateways and NAT gateways.

### ⏱️ [03:00 - 03:46]

So if we go back to the same diagram, say we have an EC2 instance in a public subnet. What makes the subnet really public? How can it access the internet? Well, for this, we use an internet gateway. Our internet gateway will help our VPC instances in our subnets to connect to the Internet. So here's our internet gateway. It lives in your VPC. And so the public subnet will have a route to the internet gateway. So your public subnet, for example, your EC2 instance in that public subnet, has a route to your internet gateway, and your internet gateway knows how to talk to the Internet. And that's what makes a subnet a public subnet. So a public subnet will have a route, direct route, to an internet gateway.

### ⏱️ [03:46 - 04:30]

So now let's take another example. We have our EC2 instance in a private subnet, and we want it to also be able to access the internet, for example, to get updates for softwares, but we don't want it to be accessible from the internet. We don't want the internet to be able to reach a website on our private subnet, for example. So for this, we use what's called a NAT gateway or a NAT instance. They do the same thing. They provide NAT for your private subnets, but the NAT gateways are managed by AWS, so you don't need to worry about provisioning them and scaling them, whereas the NAT instances are self-managed, and they both allow your instances in your private subnets to access the internet while remaining private.

### ⏱️ [04:30 - 05:16]

So, how does it work? We are going to deploy a NAT gateway or a NAT instance in our public subnets, and then we're going to create a route from the private subnet to the NAT instance or gateway. And the NAT has a route to the Internet gateway because it's in the public subnet. And therefore, your private subnet can access through the NAT all the way to the Internet. And that's the whole point of NAT gateways. So, this is a typical infrastructure in AWS. And the NAT gateways and NAT instances will come at play later in this course when we talk about Lambda functions, okay? But try to remember this. This is a very simple diagram, and feel free again to revisit this section later in this course.

### ⏱️ [05:16 - 05:21]

Maybe it will make a lot more sense, but still I wanted to introduce concepts to you. So I will see you in the next lecture
