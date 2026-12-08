# Transit Gateway

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 175  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18387210)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So if we look at a typical architecture and network topology for your VPC, your customer gateway, your VPN connections, Direct Connect and so on, it becomes very, very complicated because you allow some things to talk to one another, and anytime you need another thing to talk to another thing, then you have to create maybe a new VPN connection, maybe a new VPC peering connection, and it can become very, very complicated. And so the idea is that as we grow our architectures, the number of accounts we have, we need to have a better way of handling all the network topology in our accounts. And we saw the VPC transit, that was a possible solution, but here we have a Transit Gateway which is going to be a more modern solution brought by AWS.

### ⏱️ [00:42 - 01:27]

So the reason we introduced a Transit Gateway is that we want to have transitive peering between, I would say thousands of VPCs, even on premise data centers into a hub and spoke star connection. So why a star? Well, you can look at the diagram, it looks like a star. And so as you can see, my Transit Gateway can connect many VPCs together. They can also connect to Direct Connect gateway if we needed to, and also connect to our on premise through a VPN connection and a customer gateway. So similar to the idea of the transit VPC we had before, now we have a Transit Gateway and all the traffic will flow through the Transit Gateway and we'll have control over how that traffic is going to be rerouted to different endpoints in our star network.

### ⏱️ [01:27 - 02:15]

So the Transit Gateway is a regional resource, although you can peer together many Transit Gateways across regions. And to share a Transit Gateway into many different accounts, you use Resource Access Manager or RAM, and that is one of the primary use case for using RAM alongside Transit Gateway. You can peer Transit Gateways across regions that's what I just said, so it has cross region support. And in the route tables, you are able to limit which VPC can talk to which other VPC. So we define these route tables directly at the Transit Gateway level. It works with Direct Connect gateway, VPN connections. And one thing it supports is called IP multicast. So Transit Gateway, to my knowledge, is the only thing that supports IP multicast in your AWS network.

### ⏱️ [02:15 - 02:58]

No other services will support IP multicast. And so if your architecture and your application is relying on IP multicast, then you have to use a Transit Gateway. So what does it give us, a Transit Gateway? Well, instances in a VPC can access any other NAT gateway, network load balancer, PrivateLink, or EFS in other VPCs attached to the Transit Gateway. So here we do have edge to edge routing, we have transitivity and this is the whole purpose of the Transit Gateway. So let's go through an architecture in which we have the Transit Gateway be a central NAT gateway, and you really have to understand what's going on. So I would suggest you look at this link and open the blog, but I will walk you through this architecture as best as I can.

### ⏱️ [02:58 - 03:41]

But take your time, try to understand how that works because if you do, then you're good to go for VPCs. So the idea is that we have an egress VPC on the left hand side, and within it, we have a NAT gateway. And so we want these NAT gateways into two AZs, so AZ1 and AZ2, to take all the internet traffic from my other VPCs in my architecture. This is something I've tried to represent to you before in another slide, but I showed you it wasn't possible because of the lack of edge to edge routing for VPC peering. But here, so we have two NAT gateways and two AZ, and they're highly available. And then we have two ENIs, and these ENIs are going to allow us to connect our Transit Gateway.

### ⏱️ [03:42 - 04:26]

And so our Transit Gateway in here is going to be connected to two VPC, so the app1-VPC and the app2-VPC. And through the editing of the route tables, we are going to allow any traffic coming from the app2-VPC to go all the way through my egress VPC, and get to the internet gateway here and talk to the internet. And why would we do this? Well, because we have more control here over how the internet traffic is going to be distributed. We also have the centralization of resources, so we don't create one NAT gateway and one internet gateway per VPC, we can keep all the other VPCs private and make sure they have to access the internet through the Transit Gateway, through the egress VPC.

### ⏱️ [04:26 - 05:12]

And so for this to work, you need to edit some route tables. So here, it says 0.0.0.0/0 should go to the Transit Gateway internet and then the Transit Gateway internet is saying, okay, anything that comes from 0.0.0.0/0 should go to these ENIs, and then it goes on to the NAT gateway and so on. And you look at all the route tables and that works. But something that is happening in that diagram is that the app VPCs themselves, they cannot talk to each other. And the reason for that is that the Transit Gateway route table does not allow currently these VPCs to talk to one another, but that would be something that's very possible. So meaning that if you have a Transit Gateway, it doesn't necessarily mean that everything is going to be peered with one another.

### ⏱️ [05:12 - 05:58]

You have to define the route tables to allow things to be talking to one another. So you can also share your Transit Gateway using the Resource Access Manager service, RAM. And so you can share within other accounts or within your AWS organization. So let's say for example, we have an account A with a Transit Gateway that's being set up correctly. And an account B, well, first we can share our Transit Gateway, account B will then accept our request, and then the account B can just use the Transit Gateway for example, to create more attachments of VPC to the Transit Gateway, but VPC that belong in account B, therefore simplifying your network architecture. Also using the Transit Gateway, you can connect it to many different accounts, many different VPCs.

### ⏱️ [05:58 - 06:42]

So using the Resource Access Manager, we can go into some sort of network topology where different VPCs from different accounts are connected to the same Transit Gateway. But of course, you do not want the prod and the staging account to communicate together or the dev and the pre-prod account to communicate together. So in that case, what you can do is that you can create, for example, a prod route table which gives some CIDRs as well as the next hop, which is a special Transit Gateway attachment. And if you attach it to these one, the A and B VPC in the prod and pre-prod accounts, we only ensure that VPC A can communicate with VPC B and vice versa. But C and D are isolated from it because they do not appear in this route table.

### ⏱️ [06:43 - 07:30]

Likewise, we could create a staging route table with the correct Transit Gateway attachments to ensure that the staging and the dev accounts can communicate with each other, but not with the prod accounts. So by default, of course, everything can connect to each other, but if you were to create your own route tables and attach them to the Transit Gateway, you can specify which VPCs or which attachments can route to each other. If you have a Direct Connect gateway set up, so you have corporate data center, a Direct Connect location, and a Direct Connect gateway, you can connect to multiple regions. So if you create a Transit Gateway in us-east-1 and a Transit Gateway in us-west-2 in two different regions, it is totally possible for you to connect the gateway to the first Transit Gateway as well as the second Transit Gateway.

### ⏱️ [07:30 - 08:21]

Therefore, you have a direct connection into multiple regions through using a Transit Gateway. And of course, if the us-east-1 VPCs must talk with the us-west-2 VPCs, you can create an inter-region Transit Gateway peering to peer the two Transit Gateway together and then allow the network connectivity to go directly and stay within AWS. So which brings me to the second subject, which is around inter- and intra-region peering. So say we have a region right here, we create a Transit Gateway, we can do attachments to Site-to-Site VPN to VPCs and so on. But we can also, for example, create a second Transit Gateway or use a third party Transit Gateway and connect it to its own, of course, type of topology.

### ⏱️ [08:21 - 09:10]

And you can establish an intra-region peering mesh. So you have your own VPC Transit Gateway or TGW-1 connected to your second Transit Gateway. You can do the same thing in another region. So it's very possible for you to have the same kind of architecture. But if you wanted to connect all these regions together, you could create a third Transit Gateway which is a hub Transit Gateway, and then you connect it inter-region using an inter-region peering mesh. And then these Transit Gateways, the hub ones, can be connected to the ones within the region using intra-region peering mesh. So you go into this kind of architecture and you can extend it into a third region to have, again, a mesh of inter-region peering mesh between your hub Transit Gateways, and within each region you have intra-region peering.

### ⏱️ [09:10 - 09:59]

So you're going to be billed hourly for each peering attachment, but there are no data processing charges. But if the data, of course, grows cross region through the attachments, then you will have standard charges. So if the data goes from region A to region B, of course, you're going to pay some money. For this to work, you must of course, do all these peerings by specifying the Transit Gateway ID. So next, let's have a look at pricing and cost optimization for the Transit Gateway. So the Transit Gateway is going to bill you for every gigabyte of data that is going to process. So when does it get expensive? Well, you also have per attachment per hour cost. So if you attach your Transit Gateway to your VPC, your VPN, Direct Connect or peering with another Transit Gateway, this is going to cost you money.

### ⏱️ [09:59 - 10:40]

Of course, you're going to pay, as I said, per gigabyte of data processed sent into the Transit Gateway by an attachment. And you're also going to pay when you peer two transit gateways together. Usually it's a link and often it's cross-region. That means that the data arriving over it is not going to be charged but inter-region transfer is going to be billed. So these are the things you need to know about. So an optimization is that if you have two VPCs within your architecture that talk a lot with each other, you should add VPC peering between them because you won't have processing charge in that case. And this is a small cost optimization. So that's it for Transit Gateway, I hope you liked it. And I will see you in the next lecture.
