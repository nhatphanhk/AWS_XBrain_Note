# VPC - Lattice

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 179  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881917)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

All right, so now let's talk about Amazon VPC Lattice. So it's a way for you to connect services across VPCs and accounts on any compute. So how does that work? Say you run different services. For example, you have an ECS service in an account A. You have an EKS service in an account B. Or maybe you run Lambda functions, wherever you want. You're going to create within VPC Lattice what's called a service network. It's a central hub and it's going to be linked to all the services you have. So first of all, this central hub is created and you have to share it with the other accounts using AWS RAM. Then the service owners, so the people who own the apps in the other accounts, they're going to associate their service to the service network.

### ⏱️ [00:46 - 01:33]

So they're going to be registered. So the targets could be anything you want. It could be EC2 instances, IPs, Lambda, application load balancers, ECS or EKS. So now within the service network, we have a bunch of services associated and we want the caller applications to reach these services. So we have a client VPC with an app, for example, it's running on EC2 and it's going to associate its VPC with the service network. By the way, the service network can run in its own account, for example, a networking account. And so now the app on EC2 is able to call each of the services that were registered in the service network by DNS name. Just like that, a bit magically. But because they've been registered, the routing is done behind the scenes.

### ⏱️ [01:34 - 02:23]

And the cool thing is that at no point of time was the client VPC, the caller VPC, and the service VPCs, the other accounts VPC, connected. So they're not connected. Remember, the other VPCs registered the services within the service network, and the service network was connected to the client VPC. So that means that you don't need to set up any VPC peering or Transit Gateway needed between your client VPC and your other accounts. And if it happened that your VPCs had overlapping CIDRs, this is fine, again, because it doesn't leverage IPs. So this is pretty cool. VPC Lattice is a way to really register all your applications, all your services in one place. Now, for security purposes, you can set up IAM auth policies on the network, on the service network, and on each service to decide who can call what.

### ⏱️ [02:23 - 03:07]

So it looks like ECS Service Connect, but this was only for ECS. This is for any kind of compute, any VPC, any account. So it's a generalization of this. Now you have a feature within VPC Lattice to do path-based routing. So the idea is that you set up listener rules and based on conditions you send to different target group. And each target group can be a different compute type, for example an ECS service or a Lambda function. And then you can also have, for example, EC2 instances. So again, based on the rules, for example, slash orders, slash payments or slash inventories, you would send to a different place. The rules are checked by priority. Then you have the default action.

### ⏱️ [03:07 - 03:49]

So it looks a little bit like the listener rules on an application load balancer. You also have the way to do weighted routing and logs. So you can shift traffic to a different version of your application with weights. For example, 90% on the V1 and 10% on the V2. And as you can see, my V1 used to be ECS services, but my V2 is a Lambda function. So this is fine and it works. So therefore you can do canary or blue green and you can test across compute types. So this gives you one place to see all the calls between all the compute types you have, for example, EKS, ECS, Lambda, and EC2. So hopefully that makes sense. This was VPC Lattice. I hope you liked it. And I will see you in the next lecture.
