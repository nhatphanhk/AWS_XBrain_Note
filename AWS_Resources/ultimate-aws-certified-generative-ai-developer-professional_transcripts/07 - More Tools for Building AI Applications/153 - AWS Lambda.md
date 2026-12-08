# AWS Lambda

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 153  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684649)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Let's talk about AWS Lambda. Lambda is a serverless data processing tool that you can use. Let's talk about what that means. So what is Lambda? Basically, it's a way to run little snippets of code in the cloud. So if you have a little bit of code in pretty much any language you can imagine, Lambda can run that for you without you having to worry about what servers to run it on. So you don't have to go and provision a bunch of EC2 servers to run your code. Lambda does that for you. It thinks about the actual execution of your code. You just think about what the code itself does. So it is a serverless method of actually running little bits of code that will scale out continuously without you having to do anything. Lambda will automatically scale out the hardware that it's running on as needed, depending on how much data is coming into it.

### ⏱️ [00:44 - 01:27]

So you can see how this fits into a big data world. If you have a lot of data flowing in, Lambda will automatically scale itself up and down to handle the processing of that data dynamically. In the context of big data, it's often used to process data as it's moved around from one service to another. So some services don't talk directly to other services in AWS, but Lambda can be used as a glue between anything pretty much. So it can sit there and get triggered by some other service sending data into it, like a Kinesis data stream, reformat that information into a format required by some other service, send that data to another service for further processing, and maybe retrieve that data and send it back. So Lambda is just a way of like running little stateless bits of code in the cloud that is often used to just glue different services together in big data.

### ⏱️ [01:28 - 02:15]

Let's look at an example. It's not always used for big data. A very common use of Lambda is in use of a serverless website. And it's actually possible to build a website without having any servers that you manage at all. This is called a serverless website, and you can do this with AWS Lambda. Now, you normally can't do this with a really dynamic website. But if you can build your website by just having static HTML and AJAX calls embedded within that HTML, well, you can serve that from S3 or something, right? And then the AJAX calls are all you need to deal with. So maybe you have an API Gateway in Amazon that sort of serves as the wall between the outside clients and you, the interior of your system there. So let's say, for example, you have a website where someone needs to log in. That login request might go through the API Gateway, which in turn would then get sent off to AWS Lambda.

### ⏱️ [02:16 - 03:05]

Lambda would say, okay, the website wants this person to log in. It could turn around and craft a request to Amazon Cognito to say, do you authenticate this user or not? Amazon Cognito will come back and say, sure, here's your token. Lambda could then format that result and send it back to the website. So Lambda is sort of the glue there between the website API and Cognito on the back end. Similarly, let's say that we're building like a chat application on our front end there. Maybe we need to retrieve the chat history for that user ID once they've logged in. So again, the API Gateway would receive that request. Lambda would be triggered by that API request and say, okay, I need to go get the chat history for this user ID. How do I craft that request at DynamoDB? It would then turn around, craft that request at DynamoDB for that chat history, talk to DynamoDB to get that, and then send it back through the API Gateway back to the website.

### ⏱️ [03:05 - 03:54]

So here you see Lambda often fills a role as sort of the glue between different services. That's exactly how we're going to use it in our own application here. Very soon we're going to build this out. You'll recall that in our order history app, previously we used a Kinesis consumer application running on an EC2 host to sort of serve as the glue between Kinesis data streams and Amazon DynamoDB. Now we don't want to have to manage EC2 servers for such a simple task as that. We can use Lambda instead. That's a much better choice. So we're going to build a Lambda function that actually sits between our data stream that's receiving server logs coming in, and between DynamoDB, where we want to store that data longer term. Lambda's just going to sit there waiting for triggers of events from the data stream, and each trigger event will actually have a batch of events that needs to go through and extract each individual record, and then turn around and write that into DynamoDB.

### ⏱️ [03:54 - 04:39]

So again, Lambda is just the glue between the data stream and some other service, in this case DynamoDB. Later in the course, we'll build out a transaction rate alarm. Its only purpose is to notify us when something unusual is happening on our system. So in this case, we have a Kinesis data stream that's receiving events that says something weird's going on that requires someone's attention. Lambda's going to be triggered by those data stream events, and it will then turn around and craft an SNS request to actually send out a message to your cell phone notifying you that something requires your attention. So yet again, Lambda's the glue between two different services that don't talk directly to each other, but because Lambda is just code, it can do anything. You know, it can transform that data in any way. It can talk to any service on the backend you can imagine.

### ⏱️ [04:39 - 04:47]

It can do whatever you want. So it's sort of the magic glue that enables you to put different components together in creative ways. And this is just one example of that.
