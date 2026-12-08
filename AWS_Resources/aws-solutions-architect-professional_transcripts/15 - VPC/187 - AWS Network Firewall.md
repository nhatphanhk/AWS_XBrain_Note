# AWS Network Firewall

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 187  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34783010)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

So let's summarize the kind of ways you can protect your network on AWS that we know about so far. So we've seen network access control list, we've seen Amazon VPC security groups, we've seen AWS WAF to protect against malicious requests made through HTTP on specific services that we have we've seen AWS Shield and Shield Advanced, to protect against DDoS, and we've seen AWS Firewall Manager to manage them all your rules for WAF and Shield and so on across multiple accounts. Okay, so we know about this, but what if we want to protect our entire VPC in a sophisticated way? Introducing the AWS Network Firewall.

### ⏱️ [00:41 - 01:22]

So this is used to protect your entire VPC with a firewall. So here's my VPC and the firewall is going to be all around it. And so this AWS Network Firewall protects it from the layer 3 to the layer seven protection. So you can inspect any kind of traffic in any direction. So you can inspect VPC to VPC traffic. Outbound to internet, inbound from internet, and to and from Direct Connect and Site-to-Site VPN connections. So I've represented them there. So here we protect anything coming in and out of the internet, in and out of a peer VPC and in and out of Direct Connect or a Site-to-Site VPN connection. So we define rules and then we can control anything that happens.

### ⏱️ [01:22 - 02:08]

So internally, the network firewall uses the AWS Gateway Load Balancer, but instead of us setting up a third party appliance to inspect the traffic, we just have AWS manage it with its own appliances and so therefore we have our own rules on the network firewall. And these rules can be centrally managed as well across multiple accounts and many VPCs on the AWS Firewall Manager service. So with the network firewall, we have fine grained controls over all kinds of network traffic. So we support thousands of rules at our VPC level. We can filter by IP and by port with tens of thousands of IPs. We can filter by protocol. For example, we can disable the SMB protocol for outbound communication.

### ⏱️ [02:08 - 02:52]

We can filter at the domain level. So we say, "hey, you only allow outbound traffic from our VPC into our MyCorp domain or any third party software repository that we only allow." We can do general pattern matching with Regex and so on, and we can choose to allow, drop, or get alerted on the traffic that will match the rules that we've set up. And we also have active flow inspections, so we can actually have an intrusion prevention capability just like we have with the gateway load balancer, but all managed by AWS. So here is an example. You can have a stateful rule called drop SSH any any to any any and that's going to block SSH the protocol itself on any port.

### ⏱️ [02:52 - 03:48]

So even if someone tries to SSH not on port 22 but on port 23 or 4000 or whatever, it's still going to block the SSH protocol which makes Network Firewall a super powerful tool. Finally you can send all the logs of it to Amazon S3, CloudWatch Logs, and also Amazon Data Firehose. So let's have a look at architectures using the AWS Network Firewall. So let's assume we have multiple VPCs with instances in them, and we want to have all traffic go through an inspection VPC. This is where we're going to analyze all our traffic. On top of it, we have requirements to access the internet. So we're going to create an egress VPC with a NAT gateway. An internet gateway, which gives us access to the internet and we may have also an on-premises data center or corporate data center and therefore we need to have a VPN connection, a site-to-site VPN connection and an AWS Direct Connect gateway.

### ⏱️ [03:48 - 04:47]

So we want to have everything go through the inspection VPC and in the inspection VPC, we're going to have the AWS Network Firewall Service. So to interconnect everything and make sure your traffic is going to be properly routed, when you see something this complicated you have to think directly about the AWS Transit Gateway at the center, which enables you to do tons of cool patterns. So let's have a look at North South VPC egress to the internet. That means from the VPC to the internet, but through the inspection VPC. So you can just pause right now and map it out on here to see how this would work, but hopefully you get it right. So first the traffic goes from the VPC instances to the Transit Gateway, and then you create routing within the Transit Gateway to send everything to the inspection VPC, which sends back the traffic to the Transit Gateway which then forwards traffic to the egress VPC.

### ⏱️ [04:47 - 05:37]

And then from there it goes to the internet through the internet gateway. So that makes sense and so with this, we send to the Transit Gateway and the Transit Gateway is responsible for sending all traffic into the inspection VPC. So this is similar if you want to inspect traffic before it goes to your on-premises data center. Again, we need to set the Transit Gateway so the traffic goes from the instances into the Transit Gateway, which goes into the network firewall back and forth. And then the Transit Gateway will send it to your VPN connection or to your Direct Connect gateway. And if you want to have East West VPC to VPC, so that means from your VPC to another VPC but through the inspection VPC, again it goes from your instances into the Transit Gateway, through the network firewall, and then finally into your instances.

### ⏱️ [05:37 - 05:51]

So it's a pretty easy architecture once you've seen it once, but everything goes from the Transit Gateway to the network firewall to get inspected and then back to the Transit Gateway to go to its final destination. Okay, that's it. I hope you liked it and I will see you in the next lecture.
