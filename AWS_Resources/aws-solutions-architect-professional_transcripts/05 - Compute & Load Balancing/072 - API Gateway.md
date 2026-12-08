# API Gateway

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 072  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376462)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Let's get into the API Gateway. So at a high level we know what API Gateway does, it exposes a REST API to our clients. Usually it will proxy requests to Lambda, but not only, and we'll see this in this lecture. And Lambda can do some create-read-update-delete on a DynamoDB table, that is some very classic solution architecture that is serverless, but it can do so much more. Right? But as in the general idea, we have our first point of contact with our client is going to be our Amazon API Gateway. So what does it do? It helps expose Lambda functions, but not only, also HTTP endpoints and AWS services as an API. But why would you leverage an API Gateway instead of just calling these things directly? Well, the API Gateway gives you a lot of features that you may want if you are maintaining APIs at scale.

### ⏱️ [00:46 - 01:39]

The first one is API versioning. So you can publish multiple versions of your API, which is really helpful to make sure your clients can migrate from one version to another as you add features. It gives you authorization. So we'll see the integration for security on that. Traffic management so you can define API keys, usage plan and throttles. You can get huge scales. So the API Gateway does scale very well. It's serverless, so you don't manage any server for these features. You can do some request and response transformations directly from the API Gateway, for some compatibility issues for example. You can publish an API as an OpenAPI spec, or import an API as an OpenAPI spec. The idea is that, when you have an OpenAPI specification, your clients can just generate a client library automatically from that specification and start using your API on the go, which is a lot of time saved and has support for CORS.

### ⏱️ [01:39 - 02:26]

Okay, so some limits to know right off the bat for the Amazon API Gateway, when you think as a solution architect is it the right thing for me? Number one is, there is a 29-seconds timeout, and that is a very important limit. So if you are proxying requests to a Lambda function, but that Lambda function, even though it has a 15 minutes timeout, takes I don't know, three minutes to process a request, your Amazon API Gateway will timeout before your Lambda function, because the timeout on any request on the API Gateway is 29 seconds. So that is a really important limit to know when you look at your solution architecture. The second thing is, the 10 megabytes max payload size, and I'll be talking about it more. But the idea is that you cannot send more than 10 megabytes of data in one request through the Amazon API Gateway.

### ⏱️ [02:26 - 03:12]

So again, if you're trying to upload big files onto whatever, maybe the Amazon API Gateway is not the right thing for you. And it's super important to take into account these two limits when designing your solution architecture. Okay, so something we've already seen are deployment stages. So the API changes are deployed to stages and we can have as many stages as we want, and you can name it however you want. For example, dev, test, prod, and so on. And the stages can be rolled back, as a history of deployment is kept. So you can roll back in previous stages in case the deployment was wrong. It's a really neat feature in case you did something bad and want to get back in time. So we've seen how to deploy a stage and what it can be pointed to. So it can be pointed to a prod alias or a test alias for a Lambda function, and these aliases can be pointed to V1, V2.

### ⏱️ [03:12 - 04:05]

I'm not going to go over it again, but you remember this from a previous lecture. Next, for the integrations. So we have HTTP-type of integration, in case you have an HTTP endpoint exposed in your backend, for example, you have an internal HTTP API on premise or you have an application load balancer and you want to add an API Gateway in front of it, why would you do it? Maybe you want to add rate-limiting, caching features, user authentication, API keys, etc, etc. So these could be very good reasons to add an API Gateway as an extra layer. There are Lambda functions and they're very classic, we've seen it many times. So the API Gateway will invoke a Lambda function, and it's a very easy way to create a REST API that is backed by AWS Lambda, all in a serverless fashion. Also very important. This is something that's very prominent in the devops exam that still comes up in the solutions architect professional exam, which is that you can expose an AWS service specific API through the API Gateway.

### ⏱️ [04:05 - 04:52]

So it's any API. So some very common use cases for example would be to start a Step Functions workflow or to post a message to SQS. But again, leveraging these features of authentication to deploy publicly, to have rate control and so on. So it is very common to have an API Gateway proxying an AWS service for a specific API. Now let's talk about directly one of these applications as a solution architecture discussion. So we want to have API Gateway in front of S3 to upload a file. But the thing, is if you remember what I said in the very beginning of this lecture, I said you will be impacted by the 10 megabytes payload size limits. So let's have an example. We have the client application and we have an S3 bucket and it's private, and we want to allow users to upload files into S3.

### ⏱️ [04:52 - 05:36]

One way to do it, we say okay, we have an API Gateway and the API Gateway is going to be a proxy in front of the service S3 for the API put object. So we can say okay, I wanna upload a file, and then the API Gateway with the proper configuration will upload that file into S3. But the limit here is that you cannot go over 10 megabytes of payload size. So if you want to upload a big file, you'll run into some issues. So this is not a perfect architecture, but it is a possible architecture. And this is the kind of things you have to go and really really look at when you go into the exam. Now, what is a better architecture? Well, we have the same kind of things. The client application does talk to the API Gateway, because we like the features of the API Gateway, and says I want to upload a file.

### ⏱️ [05:36 - 06:20]

Now, the API Gateway will talk to a Lambda function, and that Lambda function can do something. It can generate a pre-signed URL from our S3 bucket. And what it does by getting this pre-signed URL is that it will return the URL itself, which is very light, and the URL will be forwarded to our client application from the API Gateway. And then, using that pre-signed URL directly from our client application, we are able to upload directly into S3, any file of any size we want. So this architecture is much better. Yes, there is an extra Lambda function, but it scales a lot better, it respects every component for what it's supposed to be doing, and using a pre-signed URL, we can upload files of megabytes, gigabytes or terabytes, whatever we want. So this is a much better solution architecture.

### ⏱️ [06:21 - 07:07]

Again, these two architectures work. It depends on what kind of limits you want to have. And again, this is the kind of things that the exam will test you on. Now, the API Gateway has different endpoint types. The first one is Edge-Optimized, which is the default, which means that your requests are routed through the CloudFront edge locations. So that improves latencies, and that's really helpful when you have global clients. But your API Gateway itself still lives in only one region. Then you can deploy also as a regional API Gateway, so that means that all the clients are within the same region, otherwise it doesn't make sense, and you could manually combine this with CloudFront if you wanted to you have more control over the caching strategies, distribution, that kind of things. So by default edge optimized, but you could have a regional API Gateway and combine this with CloudFront.

### ⏱️ [07:07 - 07:51]

Finally, private, where you want to just deploy things only within your VPC and deploy and get it access from the ENI, and you need to use a resource policy to define access to your private API Gateway. So remember, three different ways of deploying your API Gateway. Next, super important, you can cache API responses from your API Gateway why would you use caching? Well, to reduce the number of calls made to the backend. So the idea is that your client talks to the API Gateway, and your API Gateway, before issuing a request to the backend, will check the gateway cache, and if it is available in the cache it will return it to the clients. It will do a query in the backend if there's a cache miss and store the result in the gateway cache. This is very helpful.

### ⏱️ [07:51 - 08:39]

And then your data in your cache has a time to live, which is 300 seconds by default. So five minutes. But you can set it to zero if you don't wanna cache, or one hour if you want your data to be cached for a long time. Caches are defined per stage, and it's possible to override each cache setting per method. So if you have a get on whatever URL, or put in whatever URL, and you don't want it to cache for that thing, you can override the cache setting for these specific methods. The client themselves as well can invalidate the cache using a header called "Cache-Control: max-age=0" and you need the proper IAM authorization to do this, but it's possible for the client to basically bypass the cache. You also have the ability to flush the entire cache, so it means invalidating it immediately, if you wanted to repopulate the cache at one point of time.

### ⏱️ [08:39 - 09:28]

Finally, the cache can be encrypted, and you can define a capacity of the cache between 0.5 gigabytes to 237 gigabytes. So it can be quite big. Now in terms of errors, it's very important to understand the API Gateway errors because they indicate you a lot of information. In case you get a 4xx, that means it's a client errors. So examples, 400 is bad request. 403 is access denied, or maybe your web application firewall has filtered the request. 429 is quota exceeded, or a throttle directly coming from the API Gateway. And when you get a 5xx, that means it's a server-side error. So some notable one. 502 means a bad gateway exception. That means usually when the Lambda function returns a bad output, or occasionally when you have out of order invocations due to heavy loads.

### ⏱️ [09:28 - 10:16]

You have 503, which is service unavailable exception. So this is when the backend cannot respond. And 504, which is integration failure. And one example is the limit I was talking to you about in the beginning of this lecture, which is for example when the endpoint request timeout, because the API Gateway has a request timeout of about 29 seconds maximum. So this is when you would get a 504. Next for security. So you can load SSL certificates onto your API Gateway, and then you use Route 53 to define a CNAME. You can have resource policy, for example, like an S3 bucket policy. So this controls who can access the API, which accounts, which IP, which CIDR blocks, which VPC or VPC endpoints. And then, IAM execution roles for the API Gateway, the API level, for example, if your API Gateway needs to invoke a Lambda function, then you need to define the IAM roles for that.

### ⏱️ [10:16 - 11:11]

It supports CORS, so Cross-origin resource sharing. That means it gives you some browser-based security and it controls which domain can call your API, if the client is well behaved. Okay, authentication, there's three ways. You have IAM-based access. This is good when you want to provide access within your own infrastructure, and it uses the IAM credentials passed in the header through something called SigV4. You have Lambda-based authorizers, used to be known as custom authorizers, and this is when you want to use a Lambda function to verify a custom authentication token, for example, OAuth, SAML or third-party authentication, and you have to program the Lambda function to verify the authentication mechanism. Or you can use the deep integration with Cognito user pool, in which case the client has to authenticate with Cognito and the client will pass in the authentication code token to API Gateway, and the API Gateway knows out of the box how to verify that token.

### ⏱️ [11:11 - 11:56]

So what does it look like? With the client connecting to the Cognito user pool, authenticating and it gets a token back, it passes the token to the API Gateway and the API Gateway can verify that token with the Cognito user pool. And then if it does, then it can invoke your Lambda function and it will pass the identity of the caller to the Lambda function, so you can do some extra logic on your Lambda function side. So the thing to notice here is that your client has to first authenticate with Cognito User Pool, and you need to program obviously for this, the right code. Finally, in terms of logging, monitoring and tracing, that's very important, CloudWatch Logs does give you logging at the stage level for log-level error or info, and you can log full request and responses data.

### ⏱️ [11:56 - 12:41]

So it can be quite helpful when you want to troubleshoot. You can also send API Gateway access logs which is customizable, and the logs can be sent directly if you wanted to into Kinesis Data Firehose as an alternative to CloudWatch Logs. You have CloudWatch metrics where you get metrics by stage and you can enable detail metrics, and you get some information such as the integration latency, the latency overall, the cache hit count and the cache miss count. All of these are very important to understand if you have optimized your API Gateway the right way. Finally, X-Ray will give you tracing to get extra information about the request going through API Gateway, such as latency, errors and so on. And so, if you have X-Ray on the API Gateway plus X-Ray on your Lambda function, that will give you the entire picture of how your architecture is working.

### ⏱️ [12:41 - 12:46]

Okay, so lots of good information. I hope you like this lecture and I will see you in the next lecture.
