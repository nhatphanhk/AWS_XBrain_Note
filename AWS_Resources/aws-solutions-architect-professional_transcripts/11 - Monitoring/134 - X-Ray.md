# X-Ray

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 134  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376622)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so one last service to know going into the exam. At a very high level this is more the focus of the developer exam. But AWS X-Ray allows you to get a visual analysis of your application and get tracing capability. So you can see your clients sending data into different microservices and what these services are doing. And then you get some information around the latency, the error rates and you can follow and trace how your network calls are moving across your infrastructure. So if you have an issue somewhere, X-Ray is going to be great to figure out where the issue came from in the first place. So for X-Ray, well, you can trust request across your microservices, and this allows you to really see what's happening in your distributed systems. So, how do we get data into X-Ray?

### ⏱️ [00:44 - 01:25]

Well, we use what's called OpenTelemetry, and this is called instrumentation. So, you're going to send traces using OpenTelemetry, ADOT, and you have different ways to do it. So, you can install it on your EC2 instances or on-premises by using the CloudWatch agent or the ADOT collector. For ECS, you can use the CloudWatch agent or the ADOT collector sidecar. For EKS, you can use the CloudWatch observability add-on without any code change. For Lambda, you can use the built-in active tracing or the ADOT Lambda layer, and we'll see what is the difference. And it's also built-in, for example, for some services in AWS, for example, an API Gateway, in SNS, in SQS, or Step Functions.

### ⏱️ [01:26 - 02:11]

Now, when you have a collector to send data into Amazon X-Ray, of course, you need to be able to have the correct IAM permissions. They used to be an X-Ray SDK or an X-Ray daemon. These have been put into maintenance mode since February 2026. Now, the recommended way is to use OpenTelemetry. So let's look at where the traces come from. So we have a trace in the X-Ray timeline. And first of all, we have active tracing. This is recorded by the service. And so we have API Gateway, Lambda as a service, or Lambda as a function. And they're going to send traces to X-Ray if you enable active tracing. So we're going to get information about when stuff is getting into these services.

### ⏱️ [02:11 - 02:55]

But then you have the code instrumentation. This is when you use, for example, the AWS SDK inside your app. And it's going to record the calls it makes. So for example, a DynamoDB put item or SQS send message are going to appear directly into your X-Ray trace, but they're going to be code calls. And this allows you to see how long some of your code invocations take. So both the active tracing and the instrumentation are going to end up in the same trace under one trace ID. And you usually need both to see the full picture. So active tracing is a switch you have to enable in an AWS service. So you just set a setting and you're good to go.

### ⏱️ [02:55 - 03:38]

So for example, ActiveTracing works for Lambda, API Gateway, Step Functions, SNS, AppSync. And then it applies sampling, the one sampling rules you set in X-Ray, and it will pass the trace ID. Then you also have services that just pass the trace ID on, but they record nothing, such as SQS, EventBridge, S3 Event Notifications, and ALB. But because the trace ID is passed on, then the services afterwards are going to pass the trace data directly into X-Ray. So the idea is that now if you want to have a full trace from API Gateway to Lambda, you're going to have API Gateway record a segment.

### ⏱️ [03:38 - 04:20]

Then SQS is going to pass the trace ID to the Lambda function, and the Lambda function is going to record a segment. And so, as you can see, we're good to go by just enabling active tracing in API Gateway and Lambda functions. Again, as I remind you, you need to enable IAM permissions to send traces into X-Ray. For example, the AWS X-Ray daemon write access type of IAM permissions. Now for your code instrumentation, this is what happens inside your code. And this allows you to see which call is going to be slow or failing. So we apply OpenTelemetry. And this is going to be what's called auto-instrumented. That means you don't need to do any code change once you enable it.

### ⏱️ [04:20 - 05:05]

So your SDK clients, every API calls to AWS, such as a DynamoDB put item or SQS send message or S3 get object or whatever, are going to be recorded. And the idea is that for it to work, for example, on the Lambda function, you need to have the OpenTelemetry layer. You can also record using this the HTTP calls for common libraries, anything for your web frameworks, and also the trace propagation so it's going to automatically read and send the trace ID. So this is what's called auto-instrumentation. You don't need to do any code change, you just enable for example the Lambda layer I just mentioned. But you can also instrument your code, you can also write some code to record your own spans and annotation.

### ⏱️ [05:06 - 05:57]

Remember for Lambda you use the ADOT Lambda layer but for EC2, ECS, EKS you also use the ADOT agent which is added at the startup. Now what is the difference between active tracing and the ADOT layer? Well for a Lambda function if you want to see each invocation such as the cold start initiation, the duration, the errors or to continue the trace from API Gateway, SNS and SQS you need to enable active tracing. Now the ADOT layer for Lambda is going to allow you to see the calls made inside of your function such as API calls to DynamoDB, SQS, S3 or HTTP calls. You can also add your own code, your own spans and annotation and you can also within your code also send traces to another OpenTelemetry tool.

### ⏱️ [05:57 - 06:41]

So usually you want both active. First active tracing is going to give you the Lambda functioning overall and then ADOT layer is going to tell you what is happening inside your code. Just to remind you now how do we trace through SQS and keep one end-to-end view? Well we enable active tracing on the API Gateway. Maybe we have a function Lambda that's going to process your orders. Again we enable the active tracing on it but also we set the Lambda layer so that the API call to SQS is going to be traced. Now SQS is going to keep the AWSTraceHeader, which is the trace ID. And then your Lambda function reading from your SQS queue is also going to have active tracing. So the trace is going to be picked.

### ⏱️ [06:41 - 07:13]

And for example, it calls your DynamoDB table with a put item. So again, we have the Lambda layer, and then we're good to go. And this way, your trace is going to be entirely recorded. So any consumer of SQS, it could be Lambda, it could be EC2 ECS consumers, they must read the AWSTraceHeader from SQS to continue the trace. But this is done pretty much automatically using the SDKs you get from AWS. Hopefully now that makes sense and you understand much better how X-Ray is working. So I hope you liked it and I will see you in the next lecture.
