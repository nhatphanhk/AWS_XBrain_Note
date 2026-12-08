# Direct Connect

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 183  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18387234)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So now, let's talk about Direct Connect. So Direct Connect provides you a dedicated, private connection from a remote network into your VPC, and the dedicated connection must be set up between data center and the AWS Direct Connect locations. So it's really a private connection, and therefore, because it's private, it's going to be more expensive than running your own VPN solution. And then, when you want to access the services of AWS, you're going to access them through a private VIF. Now, it's going to bypass completely your internet service provider, so that means it goes over private networks. So therefore, it's going to reduce your public network cost. It's going to increase the bandwidth that you have into AWS and increase the stability of your connection. By default, Direct Connect is not redundant, and so you must set up a failover Direct Connect connection, so a second one, or use a VPN as a failover, which is a very common setup as well.

### ⏱️ [00:51 - 01:43]

So let's talk about the virtual interfaces or VIF. You have two kinds of VIF for Direct Connect. You have the public VIF, which allows you to connect to public AWS endpoints. For example, your S3 buckets, your EC2 services, or anything AWS. And then, you have a private VIF to connect to resources within your VPC that are gonna be private. So your EC2 instances, your ALB, and so on. Then, you have a transit virtual interface, which allows you to connect your resources in a VPC through a Transit Gateway. And if you had a VPC interface endpoint, they can be accessed through your private VIF. So if you look at Direct Connect, how does that work? Well, we have a region that we want to connect to corporate data center we run our customer network, and then we have a Direct Connect location that has an AWS cage with a Direct Connect endpoint and has also a customer or partner cage with a customer or a partner router.

### ⏱️ [01:43 - 02:28]

Then, on your own data center, you're going to run your customer router or firewall. And so, in blue is a private VIF, and in green is a public VIF. So blue is a private VIF that we connect from the customer router to the customer or partner router, to the Direct Connect endpoint into a virtual private gateway, which allows us, because it's a private VIF, to connect to the private subnet and our EC2 instances within it. But if you wanted to connect to the public AWS services, for example, Amazon Glacier or Amazon S3, then you would require to use a public virtual interface. So for this, you would also connect the same way, okay, all the way to your Direct Connect endpoint, but then the public VIF directly goes into the AWS services and you're good to go.

### ⏱️ [02:28 - 03:11]

We have the option of dedicated connections that range from 1 gigabits per second up to different options, up to 400 gigabits per second. You get a physical Ethernet port that's dedicated to a customer, and the request is made to AWS first, and then it's completed by an AWS direct partner. And then, we have a hosted connection from 50 megabits per second to 25 gigabits per second. Here, we make the connection request directly via the AWS Direct Connect partners as well, and the capacity can then be added or removed on demand. Oftentimes, to build these connections, it takes over a month, so you need to be mindful of this. So what about encryption on Direct Connect?

### ⏱️ [03:11 - 03:58]

Well, by default, data in transit is not encrypted on Direct Connect, but it is private to you because it's using a private connection. So if you wanted to also encrypt your data, then you would need to use Direct Connect in combination with a VPN to get IPsec-encrypted private connection. Then, if you were to use the VPN over direct connection, it will leverage the public VIF, and you would use the setup to get an extra level of security, but it's slightly more complex to put in place and may not be as beneficial as encrypting a public connection. So let's take an example. So we have our corporate data center and our VPC, and then we have the Direct Connect connection in the middle. So we establish the connection and then we would establish a VPN connection over it to encrypt all the data on your Direct Connect connection.

### ⏱️ [03:59 - 04:48]

Now, we also have lag, or link aggregation groups, on Direct Connect, and this is to increase the speed of your Direct Connect connection and also allow failover by summing up existing Direct Connect connections into one logical bigger one. So you can aggregate up to four connections in an active-active mode. And obviously, you can add connections to the lag over time. So if you wanna start by one, then two, all the way up to four, you can. So the way it works that we have our Direct Connect location connected to our corporate data center, and we'll have one connection setup. We'll also have a second connection setup. And then we can create a lag, so a link aggregation group, by adding connection one and connection two together. And similarly, if we have a different Direct Connect location, connection B, then we can also sum up these connections together to get a second link aggregation group.

### ⏱️ [04:48 - 05:34]

So all the connections in the lag must be dedicated connections, they must have the same bandwidth, and they must terminate at the same AWS Direct Connect connection endpoint. You can also set, if you wanted to, a minimum number of connections for the lag to function. But, by default, it's going to be one. So next, we have the Direct Connect gateway. And the use case is that you wanna set up a Direct Connect connection into one or more VPC in many different regions within the same or across accounts. In that case, you must set up a Direct Connect gateway because otherwise it would not be scalable for you to set up a Direct Connect connection into each and every region. So we have two regions here and you have the customer network. Now, you're going to establish a Direct Connect connection into one specific region, but then, you're going to connect the private VIF into a Direct Connect gateway.

### ⏱️ [05:34 - 06:12]

And this gateway is going to talk to the private VIF of each VPC you're trying to connect to, and the role of the gateway is going to distribute, I mean, to allow your Direct Connect connection to be directly connected to multiple regions, multiple VPCs in AWS. Finally, you can also leverage the Direct Connect gateway with a Transit Gateway. So the Transit Gateway allows you to link up together many VPCs, VPN connections, and Direct Connect connections. And at the very top, for you to connect your Transit Gateway to Direct Connect, you must go through a Direct Connect gateway. All right, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
