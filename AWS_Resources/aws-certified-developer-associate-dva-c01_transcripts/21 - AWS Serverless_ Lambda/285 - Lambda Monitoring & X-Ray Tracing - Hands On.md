# Lambda Monitoring & X-Ray Tracing - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 285  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26623390)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

Okay so let's have a look at monitoring and tracing. So for this let's open the Lambda S3 function and we're going to the monitor tab of it and under metrics, we can get some information around how many times our Lambda function was being invoked, how long the invocation was lasting, the error count and success rate. So as we can see, some of it is green. So that means that at some point it was doing successes and then it became red. So it became an error. So this is because we're testing both the destinations for successes and errors. So this is really good to monitor this graph over time when you have a Lambda function in production. The throttles, so in case we are going over our Lambda limits, the Async delivery failures.

### ⏱️ [00:41 - 01:40]

If the function doesn't get the chance to process the events. The iterator age, in case we're reading from a stream and concurrent execution to get the level of concurrency of our Lambda function. Right now we only have one because we don't invoke it that much but in case you have a high volume Lambda function then the concurrent execution is going to go way higher, okay. So CloudWatch metrics are great for Lambda functions. We've seen extensively the CloudWatch logs for our Lambda functions. So we know that whenever our Lambda functions gets invoked then we're going to get a log stream. And in this log streams we're going to be able to get all the logs of our Lambda functions, including for example, the request ID, whatever we log into the console, as well as the end of the request ID whenever it happened, and a report to get some information around how long the function was lasting, how much we got billed for it, the memory size, the max memory used, and the init duration if it's relevant for your Lambda function.

### ⏱️ [01:41 - 02:27]

Last thing you may want to look at is going to be around X-Ray. So if we go into configuration, and then we go into monitoring and operation tools and click on edit then we have the option to obviously have CloudWatch logs which is enabled by default. Now we also get X-Ray and by enabling this the Lambda function will be logging its traces into AWS X-Ray. So again, the permissions were not found for Lambda to write into X-Ray but the console will attempt to fix this by adding the execution role directly. So let's click on save, and now this is enabled. And so to make sure that this is working, if we go into permissions, open the Lambda role, actually it's right here.

### ⏱️ [02:27 - 03:12]

In terms of resource summary, we can see we have access to CloudWatch logs. SQS and not exactly, oh yes, because of destinations and X-Ray because we want to be able to put trace segments and to put telemetry records. So now this Lambda function is going to be writing into X-Ray. And so if we go into the S3 buckets in here and I'm going to upload an object, for example, I'm going to upload my error.html file and click on upload. Actually the Lambda function was failing. So let's just return. Instead, let's make it return success and deploy it. And we're going to upload a new file into our S3 bucket as well.

### ⏱️ [03:12 - 03:56]

So let's close this, upload a new file, add file and I will add, whatever index with fetch, just different files every time. I could also re-upload the same file actually but this is fine. Okay. So I've uploaded all these files. So my Lambda function is going to process these files and hopefully we should see the traces in X-Ray after a bit of time. So let's open the X-Ray console. And getting our service map. So this took maybe five minutes but as we can see the clients invoking our Lambda function and then the server detail is not great. And then the Lambda function, itself was being invoked, we get some information around the fact that sometimes there was having errors and sometimes it was green.

### ⏱️ [03:56 - 04:13]

So green and orange, because sometimes it was having errors and sometimes it was working but we get the idea that now our Lambda function is appearing within our X-Ray console. And so this is the whole power of the integration between Lambda and X-Ray. So I hope you liked it and I will see you in the next lecture.
