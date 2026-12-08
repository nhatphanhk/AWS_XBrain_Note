# Elastic Load Balancers - Part 2

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 070  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30990920)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

Now let's talk about cross-zone balancing. So let's take an example of a very imbalanced situation but it will illustrate the point. So we have two availability zones and the first one has a load balancer with two EC2 instances and the second one also has a load balancer. So, a load balancer instance, obviously, with eight EC2 instances. The load balancers instances are part of the same, more general load balancer. So, the client is accessing these load balancers. And so with cross-zone load balancing, each load balancer instance will distribute evenly across all registered instances in all availability zones. So the client itself is sending 50% of the traffic to the first ALB instance and 50% of traffic to the other ALB instance.

### ⏱️ [00:48 - 01:31]

But each ALB is going to redirect that traffic across all 10 EC2 instances regardless of which availability zones they're in. This is why it's called cross-zone load balancing. So, if we take a look at the second ALB instance, it's going to send 10% of the traffic it receives, to all these instances because we have 10 instances, so each of them gets 10% of the traffic. And same story with this first ALB instance It's going to send also 10% of traffic to all these instances. So in this example, with cross-zone balancing, we are distributing the traffic evenly across all EC2 instances.

### ⏱️ [01:31 - 02:16]

And that may be something you want to have or not, who knows, but at least this behavior is available to you. The second behavior that's available to you is to not have cross-zone balancing. So we take the same example, but without cross-zone balancing, the requests are distributed in the instances of the node of the Elastic Load Balancer. So in this example, what we have is that the client sends 50% of the traffic to the first AZ and the 50% of traffic to the second AZ. Okay. But the first ALB instance is going to send the traffic to only the EC2 instances in its region. So that means that each EC2 instance in this, sorry, availability zone is going to get 25% of the traffic overall.

### ⏱️ [02:16 - 03:05]

Okay. So half and half. And the one on the right hand side will again divide up the traffic it receives into the EC2 instances that are registered within its AZ. So AZ2. So we can see here without cross load balancing the traffic is contained within each AZ. But if there are an imbalanced number of EC2 instances in each AZ, then some EC2 instances of a specific AZ will receive more traffic than others. It's just an option to know about. There's no right or wrong answer. It depends on the use case, obviously. So let's talk about cross-zone load balancing for each load balancer. So for the CLB, it's disabled by default and you have no charges for inter AZ data, if enabled. For the application load balancer, it's always on, it cannot be disabled and you have no charges for inter AZ data as well.

### ⏱️ [03:05 - 03:52]

For the network load balancer it's disabled by default. You're going to pay charges if you do enable this feature. And finally for the gateway load balancer it's disabled by default and you are going to pay charges for inter AZ data if you enable this feature. Let's talk about sticky sessions or so-called session affinity, for your Elastic Load Balancer. So it's possible to implement what's called stickiness or sticky sessions. And the idea is that the client doing two requests to the load balancer will have the same instance in the backend to respond to the request. So the idea is that for example, you have an ALB with two EC2 instances and you have three clients, if the client one makes a request and it goes to the first EC2 instance, that means that when it does a second request to the load balancer, it will go to the same instance.

### ⏱️ [03:52 - 04:37]

Which is a different behavior where usually the application balancer will do a spread of all the requests across all the EC2 instances. Now for client two, if it goes to the ALB and talks to the second instance, then all the requests will go there. And same for client three, okay. So this is a behavior that can be enabled for the classic load balancer and the application load balancer. And how it works, well there is a cookie that is sent as part of the request from the clients to the load balancer and it has stickiness and it has an expiration date. That means that when the cookie expires, then the client may be redirected to another EC2 instance. The use case for this is to make sure that the user is connected to the same backend instance, in order not to lose his session data.

### ⏱️ [04:37 - 05:26]

Which can take some important information such as the login of the user, for example. But if you enable stickiness, it may bring imbalance to the load over the backend EC2 instances. In case some instances have a very, very sticky user. So we know we can integrate Cognito with the API Gateway to authenticate users, but we can actually do the very same thing with an application load balancer. So your ALB can securely authenticate user, and this allows you to remove the work away from your application, and have this responsibility put on your load balancer so that your applications can only focus on their business logic. So you can authenticate in multiple ways for your application balancer. The first one is to use an identity provider that is OpenID Connect, so OIDC-compliant.

### ⏱️ [05:27 - 06:20]

The second option is to use Cognito user pools and this is for social identity providers such as Amazon login, Facebook login, or Google login or if you have corporate identities that are compatible with SAML, LDAP, or Microsoft AD. So the first option is to integrate directly without Cognito user pools and the second option is to use Cognito user pools, and I will show you them both in this lecture. Now to make it work, you must set up an HTTPS listener, S for secure, and then you can set either the authenticate-oidc or the authenticate-cognito rules. So when you go and you configure your load balancer, you will see something like this where as you can see for this listener detail on HTTPS, the first default action is to authenticate and then to forward to your backend.

### ⏱️ [06:21 - 07:03]

Now in case your user is unauthenticated, what do we do? We have the option, we have three options. The first one is to naturally say please authenticate. That's the default one. But you can also just deny the request altogether or allow the request altogether, and allow would be very helpful, for example, for your login page because people would access your login page without first being authenticated. So how does that work? Well, our users are going to go to our application balancer and we'll have an HTTPS listener with an action authenticate Cognito. So we're going to authenticate to Amazon Cognito, which is also going to be linked to IAM Identity Center because we're going to have a SAML 2.0 federation.

### ⏱️ [07:03 - 07:38]

And we can create a custom SAML 2.0 application. And the groups will be passed as an attribute. Basically what this means around this integration is that we can define who are the users that will be allowed to access our application load balancer. And then once they're authenticated and authorized, then they will be able to access our backend API on Amazon ECS. And of course, because the users are authenticated, the Amazon ECS is able to know who they are and return the information based on who the user is. So I hope you liked it and I will see you in the next lecture.
