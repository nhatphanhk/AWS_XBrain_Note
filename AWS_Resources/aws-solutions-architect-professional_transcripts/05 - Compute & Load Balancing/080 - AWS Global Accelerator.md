# AWS Global Accelerator

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 080  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30990950)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

Now let's talk about AWS Global Accelerator. So this is a way for you to leverage the internal network of AWS to route to your application. And for this, it will use what's called an Anycast IP, and two of them will be created for your application. Now the Anycast IP is going to be used to send traffic directly to the edge locations all around the world. And then from the edge location, the traffic will be sent to your application, but using the internal traffic of AWS. So how does that work? Well say all your applications wants to access a public ALB in India, but your clients are in Australia, America, and Europe, well, the way it's going to work is that they're going to use the Anycast IP, which is going to redirect them to an edge location. And from that edge location, the traffic will go privately on the AWS network from the edge location into your desired endpoints.

### ⏱️ [00:51 - 01:39]

So this Global Accelerator really gives you some of course, accelerations. So, the targets can be Elastic IP, EC2 instances, ALB, NLB, whether it be public or private. It supports client IP address preservation, except for Elastic IP endpoints. And you get consistent performance. So, lowest latency routing over the AWS network. And no client cache issue because we have static IPs. You also get health checks. So, in case there's an unhealthy endpoint, you get a failover in less than one minute, which is going to be great for disaster recovery. And failover also works when there is original impairment. So you don't have to wait for DNS TTL because again, the routing is based on the two IPs that you are given when you create a Global Accelerator.

### ⏱️ [01:39 - 02:24]

For security, again, because we have two IPs, we only need to allow these ones in your firewalls. And you also get thanks to the Global Accelerator, DDoS protection with AWS Shield. So let's talk about Global Accelerator and the way to shift traffic. For this we have traffic dials and endpoint weights. And the idea is that thanks to accelerator we're going to be able to shift these things but without any DNS caching delay because this is not the same methodology. So the idea is that you rely on two static anycast IPs from the accelerator and then you use the internal network of AWS to route two different regions. So you can say and dial which region is going to receive what share of the traffic.

### ⏱️ [02:24 - 03:07]

For example, in this example right now, I'm saying that us-east-1 has a 100% dial and eu-west-1 has a 0% dial. And you can set of course any what you want and how many regions you want. Now within each region, you have endpoints. And these endpoints also have a weight. So for example, my ALB blue has a 90% weight and my ALB green has a 10% weight. And so you can set up different weights. And what it allows you to do, for example, is that within the region, you can do blue-green tests, you can do canary deployments, you can do, thanks to these patterns as well, region migration by switching the dials. So if you want to also remove any traffic from a region, of course, you would set the traffic to 0%.

### ⏱️ [03:07 - 03:56]

While they both use the global network of AWS, and they both leverage the edge locations around the world. They all have integration with Shield for DDoS protection, but CloudFront is here by giving you cached content at the edge, such as images or videos, or dynamic content such as API acceleration and dynamic site delivery. But for CloudFront, all the content is going to be delivered at the edge, whereas Global Accelerator is here to improve performance overall. And it could be not only for HTTP but also for TCP or UDP. And it's going to proxy packets directly from an edge location into your application running, wherever it's running in the AWS network. And therefore it's going to be a good fit for non-HTTP use cases such as gaming for UDP, IoT using MQTT, or voice over IP.

### ⏱️ [03:56 - 04:11]

And it's also going to be great if you have an HTTP use case that requires to use a static IP address, or if you have a use case that requires deterministic fast regional failover. Okay, that's it. I hope you liked it, and I will see you in the next lecture.
