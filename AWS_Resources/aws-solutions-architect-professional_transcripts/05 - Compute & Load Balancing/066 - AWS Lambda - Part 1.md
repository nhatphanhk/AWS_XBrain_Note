# AWS Lambda - Part 1

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 066  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376450)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's talk about AWS Lambda. And first its integration. So there are some main integrations you need to know such as API Gateway to invoke Lambda from a REST API, Kinesis to read data from a stream, DynamoDB to read data from a change log stream from DynamoDB, S3 to react to new objects being created in Amazon S3 for example, Internet of Things, EventBridge, has pretty much a rule output from any kind of event in EventBridge. CloudWatch logs, we have SNS to react to notifications, Cognito to do some pre and post authentication hooks with Lambda and SQS to read data from a queue. So here's an example, a very famous one, which is the serverless thumbnail creation.

### ⏱️ [00:46 - 01:30]

So we have a new image in Amazon S3, which is going to trigger a Lambda function to create a thumbnail. It's going to push the new thumbnail in Amazon S3 and maybe push the metadata of this thumbnail in DynamoDB that contains the image name, image size, creation date, and so on. Another very, very common architecture with Lambda is to use EventBridge to create a time-based trigger to trigger a Lambda function every one hour to perform a task, effectively giving you a serverless CRON job. AWS Lambda can run many languages, such as Node.js for JavaScript, Python, Java, C-sharp, so either .NET Core or PowerShell, Ruby and it supports many other languages through something called the custom runtime API, for example.

### ⏱️ [01:30 - 02:22]

It supports the Rust or the Golang languages through that. You also have the option to use containers on Lambda. So this is a container image and it must implement what's called the Lambda Runtime API. Now, that may be too advanced from an exam perspective, but what we should remember is that there is a service named ECS or Fargate. And so to run container images, especially Docker images, it is always going to be preferred from an exam perspective to run them on ECS or Fargate versus Lambda. Even though Lambda supports running some level of customized Docker images. So you don't need to remember all the languages of course for Lambda, but just remember that it has some level of support. The most important ones is going to be for sure Node.js and Python. So Lambda will come up in the exam, especially as different, for example, versus batch or versus ECS and other things like this.

### ⏱️ [02:22 - 03:14]

And so knowing the limits of Lambda really helps you understand whether or not Lambda is a good choice. So Lambda has up to 10 gigabytes of RAM, and the CPU is linked to RAM. So two vCPUs will be allocated at about 1800 megabytes of RAM, and six vCPUs will be allocated at around 10 gigabytes of RAM. Timeout is up to 15 minutes. So if you have long executions, for example one hour, Lambda is not a good use case and the temporary storage is 10 gigabytes. Here are the deployment packages limits, 50 megabytes zipped, 250 megabytes unzipped, including layers. You can get up to 1000 concurrent executions, although that soft limit can be increased. And the max image size for a container is 10 gigabytes as well as the invocation payload, 6 megabytes when synchronous, and 256 kilobytes when asynchronous.

### ⏱️ [03:14 - 04:03]

So talking about concurrency, Lambda has up to 1000 concurrent executions. So that means that you can go from having two Lambda executions concurrently to 1000. And you can set a reserved concurrency at the function level, which is going to make sure that there is a limit, but also a reserved capacity for a specific function. Now each invocation over the concurrency limit is going to trigger a throttle. And so when you're throttling, you can retry your request. And if you get too much throttling, then you can request a quota increase in the AWS service Quotas service. Now we have a Lambda concurrency issue if we don't reserve concurrency. So say we have an ALB with Lambda, we have API Gateway with Lambda, and we have also users using the SDK or the CLI to invoke Lambda functions.

### ⏱️ [04:03 - 04:50]

So this is fine until some day, your application on the ALB gets very very popular and you have many more users, and all of a sudden you have up to 1000 concurrent executions of Lambda, and the few users on the API Gateway are going to be throttled and the users of the SDK or CLI also will be throttled. So if you don't reserve concurrency, this can happen. And so therefore you would reserve concurrency for the API Gateway, and reserve concurrency for the SDK, and that you would not run into this issue because there will be a minimum number of Lambda functions that can run for your API Gateway and so on. You can also deploy Lambda functions with CodeDeploy. So CodeDeploy will help you do traffic shift between two Lambda aliases or versions. And so this feature is integrated directly within the SAM framework.

### ⏱️ [04:50 - 05:34]

So say you have a prod alias pointing to the V1 and the V2 function. Using CodeDeploy, you can shift, gradually, the traffic from V1 to V2 by having first 100% on V1 and 0% on V2, and then slowly, slowly going 80/20 and so on. So for this CodeDeploy will make that proportion vary over time. You have different strategies. You have the linear to grow traffic every n number of minutes until 100%. So it's linear growth. So you have, for example, 10% every three minutes or 10% every 10 minutes. And you can try Canary as well to try a small amount of traffic for say five minutes. So 10% for five minutes, and then if everything is stable and no rollback happens, then switch all the traffic over.

### ⏱️ [05:34 - 06:20]

So it's a bit quicker and you just test a small subset. That's why it's called Canary. So you get Canary 10% 5 minutes or Canary 10% 30 minutes, and so on. And if you don't want to transition from V1 to V2, you can do all at once to get immediate traffic shift between your two Lambda versions. You can also run pre and post traffic hooks to check the health of your Lambda function, so that you don't move over all the traffic to the new one after a canary if you don't validate some kind of health checks and post traffic hooks. Now regarding monitoring, so CloudWatch is going to be good because you're going to get all your execution logs in CloudWatch logs. And also CloudWatch metrics, you're going to get all information around successful invocations, error rates, latency, timeouts, and so on.

### ⏱️ [06:20 - 06:51]

And so for this, you need to make sure that Lambda has an execution role that allows access to CloudWatch logs, for example. Now for X-Ray, it's possible to trace Lambda functions invocations with X-Ray. And so for this, you just enable it in the Lambda configuration to run the X-Ray daemon for you. And then in your code you would add the tracing mechanism directly using the AWS SDK. For this, again, you need to make sure that your Lambda function has correct access to X-Ray. So that's it for the first part of Lambda. I hope you liked it, and I will see you in the next lecture.
