# API Gateway - Architecture

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 23 - AWS Serverless: API Gateway  
> **Bài giảng (Lecture):** 353  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26101852)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So just a quick lecture on a Microservice Architecture you can implement with API Gateway. So thanks to API Gateway, you can have a single interface for all the microservices in your company, and you can use API endpoints with various resources in the backend. So, you can hide the complexity for your clients. So let's say, we have an API Gateway and we have a /service1 route, which sends it to a elastic load balancer, which is backing an actual ECS cluster of microservices. Or we can have /docs to send to an S3 bucket that contains some static content. For example, the documentation of your service, or /service2 to have an ELB connected to an Amazon EC2 Auto Scaling group fleet. Okay? So all these things allow you to define these routes and use the API Gateway as a single URL to connect to these services.

### ⏱️ [00:48 - 01:37]

Then we can use Route 53 to register a domain, and set up the DNS for API Gateway, which also allows us to give us some custom addresses based on the client we have to. So, customer1.example.com for one of the clients, or customer2.example.com for a second client. And we can apply SSL certificates based on these domains. And we can also within the API Gateway, apply forwarding and transformation rules, to modify the incoming data before sending into the backends. So I'm showing you this slide, to just show you the kind of architectures that you can implement with API Gateway. The idea is that you want to unify your microservices and give an external unified URL, while hiding all the complexity of routing to a service, transforming the data and specifying SSL certificates.

### ⏱️ [01:37 - 01:43]

All of this is done at the API Gateway level. So I hope that is helpful. And I will see you in the next lecture
