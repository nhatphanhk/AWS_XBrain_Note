# SageMaker Model Deployment & Inference

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 199  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881949)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So, once you have trained your model, you need to deploy it. And in SageMaker, it's super easy. You just deploy it with one click. And automatically, out of it, you get automatic scaling and you don't manage any servers as opposed to a solution where you would deploy your own models on your own servers. This is called a self-hosted solution. So, because we have a managed solution with SageMaker, it's a lot of reduced overhead. Now, how can we deploy a SageMaker model? We have real-time and this is one prediction at a time. So, we'll have a real-time endpoint and our application will send a payload and we configure the CPU or the GPU for our models to do the inference, so, to compute the outcome of the model. And we'll have auto-scaling and so, we'll get the answer right away.

### ⏱️ [00:43 - 01:32]

We also have serverless. So, this is a very similar architecture to what we had. But here in serverless, we only select how much memory we want for our models, depending on the models we have. Auto-scaling is done for us out of the box. We don't need to configure it. And with serverless, we can have periods where you don't have any traffic. So, the downside of it is that if you start having traffic and you haven't had traffic for a long time, it's something that happens. It's called a cold start, which is that the model has first to boot up and so, you get a little bit more latency on the first call to your serverless endpoint. So, real-time and serverless though, all serve the purpose of having the response being given to you right away. Just the real-time endpoint is a bit more configuration. The serverless endpoint is a bit less configuration, but potentially, more latency once you have a cold start.

### ⏱️ [01:33 - 02:17]

And then, we have asynchronous. So, if you have very, very large payloads of up to one gigabyte, then, it's going to be a long processing time. And so, therefore, we're going to put the payload into a staging Amazon S3 bucket. And then, our application is going to tell the asynchronous endpoint to put the job in a queue and to do its computation in its own time and to put the results in another Amazon S3 bucket. So, here, it's called near-real time latency requirements. That means that you don't get the answer right away, but you'll get it at some point. The request and the responses for the payload are going to be in Amazon S3. And then, you have batch. Batch is when you have a prediction for an entire dataset. So, you want multiple predictions. And again, it's a similar architecture.

### ⏱️ [02:17 - 03:01]

The request and the responses are in Amazon S3. So, our application is going to put the dataset in a staging bucket and tell the batch endpoint to put the job in a job queue and then, to put the results in a result Amazon S3 bucket. So, it is important for you to understand the different types of deployment one can do on SageMaker. So, we have real-time, serverless, asynchronous and batch transform. And I've compared them on four categories. So, in terms of latency, real-time inference and serverless inference are going to have low latency with the caveat that serverless inference may have what's called a cold start. That means that your infrastructure may start at the moment you do the request and therefore, will take a few more seconds to get your reply.

### ⏱️ [03:01 - 03:48]

But both these things are for real time and the payload is supposed to be quite small, up to six megabytes, one record. And the processing time is a maximum of 60 seconds. So, again, the use cases are for real-time inference of small predictions with the difference that serverless is when you want to have no infrastructure to manage and that's the big difference from an exam perspective. So, these limits may change, but you get the idea behind the inference types. Next, we have asynchronous inference. So, here, the keyword to look for the exam, is near-real time. And here, again, we do one big prediction. But the prediction can be up to one gigabyte of input payload size, so, very, very big input payload.

### ⏱️ [03:48 - 04:32]

And the processing time is a maximum of one hour. So, the use case for asynchronous inference is large payloads and workload that require longer processing times, but remember, it's for only one record. And so, it's called near-real time. And finally, we have batch transform. So, here, we get high latency and we get to process multiple data points, it's called the dataset, at the same time. And so, because you have many predictions you want to do on many different data points at the same time, you can do concurrent processing. And that's why it's called the batches because it's many records. So, now, the batch size can be 100 megabytes per mini-batch, but you can have many mini-batches. So, virtually, you can have very, very big batch transform invocations.

### ⏱️ [04:32 - 05:00]

And because it takes a while to compute all the predictions on all the points in your datasets, the latency is high. It could be from minutes to hours. But the max processing time remains one hour. So, hopefully, now, based on the keywords you're looking for at the exam, such as no infrastructure, real-time or near-real time, or the size of the payload and so on, you should be able to choose the right inference model. So, that's it for this lecture, I hope you liked it. And I will see you in the next lecture.
