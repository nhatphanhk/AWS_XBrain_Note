# ARC Routing Controls & Failover Options

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 078  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881845)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:52]

Now let's have a look at the Amazon Application Recovery Controller or ARC. So the idea is that you want to recover fast when an AZ or a region fails. So we have first the zonal shift. It's a way for you to move traffic away from a broken AZ. And we have the auto shift feature where AWS is going to do this for you. So this is a way for you to move traffic whenever there is a disaster because you want to recover an AZ and put it in another one. So you shift, of course you were Multi-AZ before, but you shift traffic within a region. You also have the option to have routing control. These are on-off switches that will fail the DNS over to another region entirely. So say you have a region and it's going to be off, then you're going to have a region switch and you're going to move over stuff from your active region to your standby region, from region A to region B.

### ⏱️ [00:52 - 01:36]

And that's the whole idea behind the application recovery controller. This is done by AWS for you. Now you may say, what's the difference between Route 53, Global Accelerator, and ARC? And which service should I use to move users to the healthy region? Well, you have different options, right? A Route 53 failover is automatic. It's made thanks to health checks. And Global Accelerator is going to be automatic. It's going to be made thanks to the endpoint health. And for ARC, you decide whenever you want to do it. How is Route 53 going to do the failover? Well, thanks to a DNS answer change, it's going to have a TTL. So we need to wait for the TTL to expire for the routing to happen.

### ⏱️ [01:36 - 02:19]

For Global Accelerator, you don't need to do anything. It's the same to anycast IP. So the rerouting happens at the edge. So no DNS changes needed. And then for ARC, you need to flip an on a switch. And then it's going to be again Route 53 that's going to send users to the new region that will be on. And so again, it's a DNS change. Now, you will pick the first failover for simple DNS failover. Global Accelerator, when you want fast failover, when you want to have static IPs and you want to leverage the AWS network. And you're going to pick ARC for controller, reliable region switch and recovery plans. This is more on the disaster recovery side and a bit more, I would say, fully featured.

### ⏱️ [02:20 - 02:24]

All right, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
