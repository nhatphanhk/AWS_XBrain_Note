# CloudWatch Application Signals & SLOs

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 130  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881869)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about CloudWatch Application Signals. The idea is you want to answer the question which service or API call is slow and failing and why. So this is what's called APM or Application Performance Monitoring directly built into CloudWatch. So first of all, your services run on different services such as EKS, ECS, EC2, Lambda, and you're going to auto instrument your app using OpenTelemetry. So no code change. And then it's going to send data into the CloudWatch Application Signals service, which is going to draw what's called a service map with all the requests, latency, errors per service, and API. And it's built on top of X-Ray. So it's one level up. Here you have a service map.

### ⏱️ [00:44 - 01:28]

So you can set SLO on them. So for example, you want to say that the P99 latency is going to be under 500 milliseconds for the other service. And you're going to see how many errors you get on this. So remember, X-Ray is going to give you the request level of analysis. You can really drill down into a specific request. It's trace and understand what went wrong or why a specific service failed. So this is the drill down. But Application Signals is one level up. It answers the question, is my service or my API healthy? And is it meeting its target of errors, of uptime, of everything? So these two things are very complementary, but they're different. And I hope you understand the difference now.

### ⏱️ [01:29 - 02:14]

So again, it's a dashboard. It looks like X-Ray, but it's a little bit different. And it's going to be service-centric. We're going to be able to see your SLOs. So what is an SLO? Well, what you're going to do is you're going to agree on what is a good enough reliability and get alerted before the user suffers. So first, we define a service level indicator, SLI. This is what you measure. For example, the percentage of requests that are faster than 300 milliseconds. And then the SLO is your service level objective. And this is the target for the SLI indicator. So you want to say, for example, that I want 99.9% of my requests over 30 days to be under 300 milliseconds.

### ⏱️ [02:14 - 03:02]

And this is you define your service level objective. And now your error budget is how many times the SLO is, how long is the SLO allowed to fail? For example, 0.1% means that 43 minutes in 30 days, you're allowed to be in the error state. And so the alarm you can set is how fast the budget is spent. And so the idea is that now you can set CloudWatch alarms. And so thanks to Application Signals, you can say, okay, here's the uptime I want for my applications. And in case it looks like the trend is not going well for you, you're going to get alerted. So remember, Application Signals do give you a service-level centric type of monitoring, which is going to be very helpful whenever you have SLIs and SLO objectives, especially when you announce those to your customers.

### ⏱️ [03:02 - 03:06]

So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
