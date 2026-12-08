# Lambda Synchronous Invocations

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 265  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730408)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's have a detailed look at the first type of invocation for your Lambda functions that we've already been using, called the synchronous invocation. So you're doing a synchronous invocation when you're using the CLI, and the SDK, the API Gateway, or even an Application Load Balancer. What does that mean by synchronous? That means that you're waiting for the results, and then the result will be returned to you. And any errors that come back to you must be handled on the client side. That means that if my Lambda function fails, and I just invoked it from the console, I want to click on the retry button to retry it. So that means that any time there is an error on Lambda, the client has to figure out what to do. Do you want to retry do you want to do an exponential backoff, etc etc.

### ⏱️ [00:42 - 01:30]

So synchronous means a direct invocation that you wait the result of. So the CLI and the SDK would just invoke our Lambda function, the Lambda function would do something, and give us our response. This is the same when we'll use the API Gateway in the future sections, so the client will invoke the Gateway, the API Gateway will proxy its request to the Lambda function, so it will invoke the Lambda function for you; the Lambda function will give the response to your API Gateway, which will give you the response. And so in this schema, we're just waiting for the response that makes it a synchronous type of invocation. So, what services are synchronous with Lambda? Well, first of all, any time it's user-invoked then it's going to be synchronous. So: Elastic Load Balancing through the Application Load Balancer, the API Gateway, CloudFront with Lambda@Edge that we'll see.

### ⏱️ [01:30 - 02:00]

Anything in bold right now is stuff we'll see in this course, and then anything not in bold will not be seen in this course. So S3 Batch; all the services, such as Cognito, Step Functions, and other services: Lex, Alexa, and Kinesis Data Firehose. So in this section we're going to see Application Balancer, API Gateway, CloudFront, we'll see Cognito and Step Functions, in their respective sections. Okay. So, now that we know what services invoke our Lambda function synchronously, let's have a play with the hands-on.
