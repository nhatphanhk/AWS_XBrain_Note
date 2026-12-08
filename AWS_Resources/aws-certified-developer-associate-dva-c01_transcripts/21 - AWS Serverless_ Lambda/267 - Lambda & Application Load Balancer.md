# Lambda & Application Load Balancer

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 267  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730426)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

Now, let's talk about how our Lambda function integrates with an application balancer. So for now, Lambda functions, they can be either invoked with a CLI or the SDK, but sometimes, if you want to expose them to the internet, you want to allow people to use them through an HTTP or an HTTPS endpoint, and so as such, you have two ways for doing this. The first way is to use an application balancer or an API Gateway, as we'll see in the next lecture in the next section. So in this lecture, we will be focusing on the ALB, and then, for it to work, we need to register the Lambda function in a target group. So your client will be invoking and sending requests in the form of HTTP or HTTPS to your ALB, which will be invoking synchronously your Lambda function in a target group because synchronously because we're waiting for the Lambda function to get back to the application balancer, which will in turn return a response to the client.

### ⏱️ [00:51 - 01:38]

So the question is how does the load balancer convert an HTTP request into a Lambda invocation? So from the ALB to Lambda, the HTTP gets transformed into a JSON document. So this is an example request payload for your Lambda function, and as we can see in the top of the document, there is the ELB information, so which ELB invoked, and what is the target group? Then, we get some information around the HTTP method, so it was a get, and the path was /lambda. We get the queryStringParameters as key value pairs, so each query string will be appearing in the JSON document. We'll get the headers as key/value pairs, and we'll get the body for post, put, and the value isBase64Encoded, so do you need to decode it or not?

### ⏱️ [01:38 - 02:22]

And so through this information, there is a translation of the entire HTTP request to JSON, so what you should remember is that the queryStringParameters, the headers, and the body, they're all converted, and for the queryStringParameters and the headers, they are key/value pairs. So similarly, our Lambda function should return something, a JSON document, and the ALB will convert this back into HTTP. So if we look at the response from the Lambda function, it's very simple. It needs to include a status code and a description as well as the response headers as key/value pairs, and finally, the body of the response and the flag whether or not it isBase64Encoded. Okay, so we know how the Lambda, the ALB converts from HTTP to JSON and back.

### ⏱️ [02:22 - 03:15]

So we have a feature called the ALB multi-value header, so this feature can just be enabled directly on your application balancer as a setting, and the idea is that when your client is going to either have headers with multiple values or queryStringParameters with multiple values for the same key, then instead of just picking one, it's going to keep all of them. Let me explain. So here, we have queryStringParameters after the question mark. We have name equals foo and name equals bar. As you can see, the name is repeated twice, and then we have two different values, so instead of just keeping one, by enabling this setting, we're going to keep both, so this applies both to HTTP headers and queryStringParameters. And so your ALB is going to send to your Lambda function the JSON queryStringParameters name and then foo and bar in an array, and that's the idea behind the setting of multi-value headers.

### ⏱️ [03:15 - 03:19]

So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
