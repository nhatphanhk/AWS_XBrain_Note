# Auto Scaling Update Strategies

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 057  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376746)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So this lecture I love because, it really shows you what kind of decisions you have to make as a solution architect. And what kind of implication it has on a very simple thing. Such as how to update an application in an Auto Scaling group. You may think this is simple. So we have our client connected to an Application Load Balancer, and that application balancer redirects traffic to our Auto Scaling group. Which currently is running all our EC2 instances on the same launch template. What we'd like to do is to update our Auto Scaling group and for now what we'd like to do is to have a new launch configuration. This is the way we want to update it. So let's see all the options we have and what they mean in terms of architecture and implications for the way you're rolling out your application.

### ⏱️ [00:42 - 01:29]

As a game, if you want to stop the video right now, just pause it and then draw something on a sheet of paper. I ask you to find how many ways you can update this Auto Scaling group. What kind of strategies you have and what kind of architectures are coming through with it. If you don't, that's okay. Let's get started. So the first thing is that we may want to keep that Auto Scaling group. So we keep the Auto Scaling group but we're going to create a new launch template. And what this will do is that, it will go ahead and create new EC2 instances that are launched using this new launch template. And we may need to double the capacity of our Auto Scaling group for these instances to be created. And so in the meantime because they belong to the same Auto Scaling group, they will belong to the same target group. And so the Application Load Balancer will redirect requests to all the EC2 instances at the same time.

### ⏱️ [01:29 - 02:14]

So we'll have both versions of our application sending data and responding to our ALB requests. And this is fine and then when we're done, we can terminate the EC2 instances of our launch template number one if we are confident enough that our version number two is working great. So this is one way of doing things and I think it works great. But here you have to realize that you have the same target group. And traffic is going to be spread across all your versions. That's number one. Number two is, okay we have the same architecture. We have the first Auto Scaling group but now we decide to create a new Auto Scaling group. And alongside creating this new Auto Scaling group, we are creating a second target group. And so now we have our EC2 instances with a launch template on V2.

### ⏱️ [02:14 - 02:58]

And we are able to do at the ALB level, a traffic split between the different two target groups. So it's possible for us in this case to just send a small amount of traffic to the Auto Scaling group 2, just to test it out from the ALB side and see if our new application is working fine. And if it is, then we can slowly shift traffic between the two target groups. And then eventually retire the first target group. The beautiful thing here is that the clients still access the only one ALB. And so there's no caching issue on the client side. Really the ALB is the one thing that is splitting traffic, shifting traffic from your first Auto Scaling group to your second Auto Scaling group. So it is a different solution architecture.

### ⏱️ [02:59 - 03:48]

Number three, there is a more complex one. So we have our ALB number one, that is linked to our Auto Scaling group with our EC2 instances and launch template V1. And what we'll do is that we'll create an entirely new auto application balancer and an entirely new ASG with the launch template number two. The idea is now we have two very independent type of architectures. And so what we need to do is to make sure the clients can talk to our second ALB and for this we can use Route 53. So we'll define a CNAME and we can use weighted records. And so when the client makes a DNS query it's going to get both ALBs based on the weights. And so the client will be doing some load balancing so part of our clients will be sending traffic to ALB number one and parts of our clients will be sending traffic to ALB number two.

### ⏱️ [03:48 - 04:36]

And that would allow us to have a small amount of traffic going onto ALB number two. The problem here is that we are relying on the client being well behaved and making DNS queries and respecting the TTL. And so we have to do a slow migration slowly, slowly, slowly. So there's some risk here, that bad behaving clients will still be talking to our ALB number one even though we have told them to switch to ALB number two with Route 53. The advantage though of this architecture is that we are able to independently test the ALB number 2 before we put it in service at the Route 53 level. So it's possible for us to set up test clients to do some manual testing, to do some load testing on our architecture making sure everything is great before we have our client do some load balancing and switch from ALB1 slowly transition to ALB2.

### ⏱️ [04:37 - 05:26]

So what I want to show you as part of this lecture is that there's not only one way of doing things in AWS. And the kind of architectures you are going to choose depends on how you feel about complexity or the requirements of your solution architecture. How you want to update your applications and how many components do you want to involve in it. So through this one example I want to show you that in the exam it is very likely that you have multiple answers that are going to be good. Multiple answers will be correct at the exam. But one of those will be the most appropriate based on what you're trying to achieve. And this is what you have to identify and this is what makes this solution architect professional exam very tricky. But I hope that was helpful for this lecture, I hope all of it makes sense and you're thinking more like a solutions architect now and I will see you in the next lecture.
