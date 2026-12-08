# API Gateway Authentication and Authorization - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 23 - AWS Serverless: API Gateway  
> **Bài giảng (Lecture):** 350  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/40516242)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So here, I am in my API. And if I take any of the methods, for example, this one, and click on Method request, as you can see, I can edit it and look at the Authorization section. So this is where you can define if you want to use IAM to authorize a request coming into the API Gateway. So that means that you can start using IAM policies to control access to your APIs. That's one way of doing it. The other way of doing it is to look at Resource policies. So this is where you can define a policy to control access to your API as a whole. And in the policy you can use a template, for example, here is the AWS account allow list to allow other accounts, or other users, or other roles within other accounts, to invoke our API.

### ⏱️ [00:44 - 01:30]

And so this allows for cross-account access into our gateway. You can have an IP range deny list to allow or deny specific IPs into your API. And finally, a source VPC allow list to have a private gateway. And then this API is going to be accessible only from within a VPC. So these are resource policy examples and you have more examples right here you can click on. Finally, let's talk about authorizers. So if you're not using IAM as an authorizer, you can instead create an authorizer. And it could be of two types. It can be the Lambda type, which gives you the most amount of control into how you want your authorizer to work. So you have to provide a Lambda function, a role possibly, then event payload.

### ⏱️ [01:30 - 01:56]

And then you have to say whether or not you want the result of your Lambda function to be cached. And that is definitely something that you may want. Or, more simply, you can use a Cognito user pool and say that the Cognito pool is going to authenticate a request to your API, and you specify which one, and then users will have access to your API. So lots of different ways to do it but at least we've seen all the security options for your API Gateway. So I hope you liked it and I will see you in the next lecture.
