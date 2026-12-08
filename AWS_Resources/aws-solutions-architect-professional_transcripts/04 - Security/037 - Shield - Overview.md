# Shield - Overview

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 037  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881823)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So now let's talk about AWS Shield. And Shield is a service to protect yourself from DDoS attacks. What is DDoS? Well, it's a distributed denial of service. And the idea is that your infrastructure is going to suddenly receive many, many requests at the same time from a lot of computers all around the world. And so the goal of it is to overwhelm and overload your infrastructure. And this way your infrastructure cannot serve your real users and this is what is called a distributed denial of service. So we can protect against it, so we have the AWS Shield standard service. It's a free service. It's already activated for every customer of AWS and it's going to give you protection from attacks such as the SYN or UDP floods or any reflection attack or other layer three or layer four attacks.

### ⏱️ [00:51 - 01:34]

And if you want to get advanced protection, you can use the AWS Shield Advanced service. So this is an optional DDoS mitigation service. It costs around $3,000 per month per organization. And the idea is that you're going to get protected against more sophisticated DDoS attacks on Amazon EC2, Elastic Load Balancing, Amazon CloudFront, the Global Accelerator and Route 53. It also gives you access, 24/7 access to the AWS DDoS response team. So in case you get attacked, you will have someone to help you and guide you along the way. In case you are incurring higher fees because you are also being attacked, this Shield Advanced protects you from these higher fees.

### ⏱️ [01:34 - 02:03]

And this Shield Advanced has an automatic application layer, DDoS mitigation, and it's going to mean that it's automatically going to create and evaluate and deploy WAF rules to mitigate layer 7 attacks. So automatically your web application firewall will have rules to help you mitigate these attacks, DDoS attacks if they happen at the layer 7, which is great. Okay, so that's it for this lecture, I hope you liked it, and I will see you in the next lecture.
