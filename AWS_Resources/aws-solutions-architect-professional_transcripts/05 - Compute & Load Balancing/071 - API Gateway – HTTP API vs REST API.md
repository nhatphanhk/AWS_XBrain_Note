# API Gateway – HTTP API vs REST API

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 071  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881841)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Okay, so now let's talk about the different API we can set up in the API Gateway. So far in this course, we've been using the REST API, but there's two other kinds. There's the HTTP API, and the WebSocket. And I will just describe at a high level what they are. I don't think they come up in the exam just yet, maybe WebSocket, but just, again, at a high level. So, the first is HTTP API, and they're low latency, cost effective AWS Lambda proxy, HTTP proxy API, and private integration. So, as you can see, it's all proxy. There is no data mapping available to us. And it supports only a few kinds of authorizations. So, OIDC, and OAuth 2.0. And there's also built-in support for CORS, but you won't find any usage plan, or API keys.

### ⏱️ [00:43 - 01:22]

So, they're a very low cost alternative to the API Gateway. They're newer, they're horribly named, they're just more simple. And the REST API has all the features we've seen in this course, except that native OpenID Connect, OAuth 2.0. And so, you can find a link highlighting the differences between HTTP and REST API. But what you have to remember at a high level for the exam, is that HTTP APIs are going to be much cheaper than REST APIs. And they have a slight difference in terms of support. For example, REST API supports resource policies, whereas HTTP APIs don't. All right, so that's it. I hope you liked it, and I will see you in the next lecture.
