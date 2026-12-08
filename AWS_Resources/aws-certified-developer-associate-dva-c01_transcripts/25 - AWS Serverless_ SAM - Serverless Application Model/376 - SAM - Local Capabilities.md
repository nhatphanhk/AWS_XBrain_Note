# SAM - Local Capabilities

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 25 - AWS Serverless: SAM - Serverless Application Model  
> **Bài giảng (Lecture):** 376  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/36527976)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:59]

So now let's talk about the local capabilities of the SAM framework. So by using the SAM framework, you can actually locally start AWS Lambda. So if you do SAM local start-lambda, you will have your Lambda function available as a local endpoint on your computer with an emulation of the Lambda framework. The beautiful thing about it is that now you can start to run automated tests against these local endpoints. You can also locally invoke a Lambda function. For this, you do SAM local invoke and this will actually invoke your Lambda function with a payload. So you will do it once and then quit after the invocation is complete. It's very helpful to generate test cases and in case your Lambda function is interacting with AWS because, for example, you're doing an API call to DynamoDB to fetch whatever thing from it, then, of course, you must start your local function or invoke it with the correct --profile option because you need to say against which environment you want to be running against.

### ⏱️ [01:00 - 01:44]

You can also start a local API Gateway endpoint. For this you do SAM local start-api and it's going to start a local HTTP server that will host all your APIs and all your functions. And if somehow you update your code for your Lambda function, automatically the functions are going to be reloaded and your API will be updated. Finally, you can generate events for Lambda functions using the SAM local generate-event function. And to do so, for example, you could combine it with, "Hey, I want to generate an event for Amazon S3 for putting in a bucket at a specific key," and then we pipe that input into the SAM local invoke command that we saw before. So you can generate sample payloads for event sources.

### ⏱️ [01:44 - 01:59]

It could be whatever source really is a source of Lambda. So Amazon S3, API Gateway, SNS, Kinesis, DynamoDB, and pretty much all of them. Okay, so we've seen the local capabilities of using the SAM framework. I hope you liked it. And I will see you in the next lecture.
