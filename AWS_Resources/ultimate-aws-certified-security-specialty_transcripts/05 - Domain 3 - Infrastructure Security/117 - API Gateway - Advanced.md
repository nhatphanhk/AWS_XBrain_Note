# API Gateway - Advanced

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 05 - Domain 3 - Infrastructure Security  
> **Bài giảng (Lecture):** 117  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36154134)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So let's look at the security of the API Gateway. So if we have a public REST API we can define a resource policy. And this resource policy, the first part is allowing anyone to execute an API on our public REST API, but then we have a deny statement. And that deny statement is saying that we deny anyone who doesn't have a source IP that is specified in there. So effectively we restricted access from specific public IP addresses to our public REST API. That's the number one way to do security. The second way of course as I told you, is that if you have a private API then you must use a VPC interface endpoint to access it. You cannot access it without a VPC interface endpoint and here using a resource policy we can define that the private API must only be accessed through a specific VPC interface endpoint.

### ⏱️ [00:52 - 01:37]

Another question you may have is how to access an API Gateway, private API that sits in another account from, for example, an account A with an EC2 instance and a private subnet. So the question is, how can we do it? And you may think of ideas but actually the answer is very simple. All you have to do is to create a VPC interface endpoint in the private subnet of account A. So that's number one and this allows the EC2 instance to access the API Gateway service overall and for this, no VPC peering is needed whatsoever. That's the pretty cool part about it. Thanks to the VPC endpoint we just access directly the API Gateway service and then we define a resource policy on our private API.

### ⏱️ [01:37 - 02:25]

So that we're saying, Hey, the only way to access it is through the VPC endpoint that is deployed in account A. Therefore we can deploy a private API in account B and then thanks to the resource policy, only guarantee that the account A through the VPC endpoint of account A can access it. And the cool thing about it again, no VPC peering is needed. That is a common exam question. Let's also look at throttling on the API Gateway. So you have account limits and the idea is that the API Gateway is going to throttle your request at 10,000 requests per second across all your APIs. You can increase these sub limits upon request but in case you see some throttling, you're going to get a retriable error of HTTP code 429 called too many requests.

### ⏱️ [02:25 - 03:01]

You can also decide to set stage limits and method limits to improve the performance and spread out the request across all your APIs. Or if you wanted to you can define an usage plan in the API Gateway to give API keys to your customer and have some throttling mechanism on a per-customer basis. Just remember, that one API Gateway that is overloaded and not limited can cause all the other APIs deployed within the API Gateway to be throttled. So there's something to take note of. All right, that's it. I hope you liked it and I will see you in the next lecture.
