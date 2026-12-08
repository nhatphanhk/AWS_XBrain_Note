# Sample Question 4

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 18 - Exam Preparation  
> **Bài giảng (Lecture):** 217  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/19143856)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

Let's go with question 4. A retail company runs a serverless mobile app built on Amazon API Gateway, Lambda, Cognito, DynamoDB. During heavy holiday traffic spikes, the company receives complaints of intermittent system failures. Developers find that the API Gateway endpoint is returning 502 bad gateway errors to seemingly valid requests. Which method should address this issue? So here we have a classic serverless application. API Gateway, Lambda, Cognito, and DynamoDB is the classic recommended architecture by AWS. We're just missing S3 to deliver some static content. And here in this example, we have problems during a heavy holiday traffic spikes. So this is telling us something is working normally, but now because of this heavy load, it's not.

### ⏱️ [00:47 - 01:32]

And this gives us intermittent system failure. So this is a very important information. So when we stress that serverless architecture, where can the errors come from? And we get a hint because the API Gateway is the one returning the error and it's saying 502 bad gateway. So let's have a look at the architecture and we can see the 502 errors happen between the clients and the API Gateway. The rest is a classic solution architecture for serverless, something you have already seen once before I'm pretty sure. Okay, so now the real trick is, okay, what is this 502 error for API Gateway meaning? So in this course, I told you about the errors messages, and you may have forgotten about those. But even if you did forget about those, you need to remember the basics.

### ⏱️ [01:32 - 02:18]

So the basics is what? 4XX mean client errors, okay? So that means that the client has done something wrong. So the client invoking the API Gateway has done something wrong, which is not the case here because we have a 5XX. So 4XX type of errors is, for example, 400 bad request. Then we have 403 access denied or WAF has filtered it. So again, the client is not authorized to access our API. 429, very important, quota exceeded or throttle. Again, because the client has done too many requests. Okay. So 4XX means client errors and 5XX means server errors. So just this information you'll see in this question is enough for us to understand how something can be going wrong and what could be going wrong.

### ⏱️ [02:18 - 03:04]

But if you do remember the error codes and details, you would know that 502 means that the Lambda proxy integration, for example, has done out-of-order invocations or is under heavy load. So this is one indication of where you would get a 502. 503 is service unavailable exception. And 504 is integration failure. The endpoint request timed out, because the API Gateway request times out after a 29 seconds maximum. And I would remember you to I would require you to remember at least 429, 502, and 504 for the API Gateway before going into the exam. Okay so now let's look at option A. Increase the concurrency limits for Lambda functions and configure notifications to be sent by the CloudWatch using the ConcurrentExecutions metric.

### ⏱️ [03:04 - 03:48]

Okay, so let's have a look at this architecture. So we have this, but now we are going to create a CloudWatch alarm to look at the ConcurrentExecutions metric of Lambda. So does that work? 502 indicates that something is going on in the backend. And we know that it's going on in the backend only when we have an increased load. So we know that the problem is not at the API Gateway level because that's not the backend. The backend is whatever is behind API Gateway. So something is going on with Lambda or DynamoDB. But in this example, Lambda, if it goes on through too many loads and has too many executions because of a traffic spike, then it would not be able to reply to the API Gateway something positive and we would get a 502.

### ⏱️ [03:48 - 04:35]

So by increasing the concurrency limit right now today with the Lambda functions, we would be fixing the problems we would have. And then by creating a CloudWatch metric and a CloudWatch alarm on top of our Lambda functions, that would give us the option to monitor this limit. And if we do go over again in the future, we can again address it by increasing it manually. So this would work, and this looks like a good answer. So I'll keep this in mind, and I'll go on to the next question. The next option, sorry, is configure notifications alerts for the limits of transactions per second on the API Gateway endpoint and create a Lambda function that will increase this limit as needed. So we have this architecture and now we are looking at the API Gateway metric called transaction per seconds.

### ⏱️ [04:35 - 05:22]

And then we create a CloudWatch alarm on top of it. And for this alarm to trigger a Lambda function, it's not mentioned in this question, but you do have to send it to an SNS topic. That SNS topic would send it to your Lambda function and then your Lambda function would need to do an API call to the Service Quotas API, which is a new API from AWS, which allows you to programmatically change your limits with, for example, API calls done from a Lambda function. Okay, so this is a great architecture. I really like it, and this is something I would totally recommend you to have if you're using API Gateway. But this will only be valid if there was a problem at the API Gateway level, in which case this would be very, very valid if our API Gateway was throttling, and it says you have exceeded the quota and we are throttling.

### ⏱️ [05:22 - 06:06]

So this is not the right answer for this question, but it is a very valid architecture if your API Gateway is the one giving you the 429 errors, quota exceeded, throttle. So still a good architecture to see once in a while. Okay, option C, shard users to Amazon Cognito pools to reduce user latency across, and then we shard it across multiple regions. So we have the same architecture, but now Cognito is going to be across multiple regions and multiple pools. I'm not sure that's a very good architecture, to be honest, but why not? And this would be valid if we had issues with API calls done by user pools or users cannot authenticate, and this is not the question. So this is a plain distractor.

### ⏱️ [06:06 - 06:57]

If we look at this architecture, it doesn't make any sense. So we just rule out this answer pretty easily. And then finally, use DynamoDB strongly consistent reads to ensure the latest data is always returned to the client application. So we have this, and now we're using consistent reads. So there is no problem about the client saying that they don't have the latest data in the question. So if we look closely, yes, DynamoDB is in the backend, but we have no hint that the clients are getting outdated data. We have no hints that DynamoDB is the source of our backend problems. So in this case, it doesn't make any sense. And actually using strongly consistent reads means that we will be using more RCU on DynamoDB and therefore we'll be increasing the load on DynamoDB, therefore maybe increasing the chances that we overload DynamoDB with throttles.

### ⏱️ [06:57 - 07:11]

And so again, this is a very, very bad option and I'm going to rule that out. The correct answer was to monitor the Lambda function for the concurrent execution limit and then create an alert based on that. All right, that's it. I will see you in the next lecture.
