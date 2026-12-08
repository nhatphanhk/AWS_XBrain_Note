# Step Functions - Activity Tasks

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 28 - Other Serverless: Step Functions & AppSync  
> **Bài giảng (Lecture):** 397  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/36527762)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

Now let's look at Activity Tasks and step function. And the intent may be very similar to what we have with the wait for task token pattern that we saw just before, but the way of achieving it is slightly different. So here we have what's called activity workers and they want to perform tasks from your Step Functions. So these activity workers, they may be running on EC2 instances, Lambda functions, mobile devices, whatever you want, and these activity workers are going to regularly pull for your step function's workflow to find a task. And they will use the GetActivityTask API. And then if they get work back from Step Functions, they will do the work, complete the work, and then send a response with SendTaskSuccess or SendTaskFailure, which is the same API call as before.

### ⏱️ [00:49 - 01:34]

So here, the EC2 instance, for example, which is my activity worker, is going to be polling for a task with a GetActivityTask, then step function says yes, there is something for you to do, actually. So here is the input and here is the task token. And then when the task is completed, we send back the output and the task token with SendTaskSuccess. So this may look very similar to what we have shown before, but there is a difference. In the Activity Task mechanism, our EC2 instances or applications, whatever, are pulling from Step Functions for some work. And the network is quite easy because, well, the EC2 instance just needs to be able to connect to Step Functions. So here we have a pull mechanism and most likely a simple network diagram.

### ⏱️ [01:35 - 02:19]

When we were looking at the previous one where we send the task with a callback externally, what was going to happen is that Step Functions was pushing an event out, for example, to an SQS queue, and so that's a push mechanism. And then again we need to have something that pulls that work from outside and gets it back into Step Functions. So this is quite a different way of working because we have a pull-based mechanism for Activity Task and a push-based mechanism for the callback pattern with a wait for task token. So now we understand the differences, and in the case of an EC2 instance pulling from work from Step Functions, it looks very similar to what we have with queues and so we have a few parameters.

### ⏱️ [02:19 - 03:04]

First of all, there is the TimeoutSeconds, which is how long a task that is in progress can wait until it is considered a failure. And that's the TimeoutSeconds. And then there is also the HeartBeat mechanism, which is to say that as long as the EC2 instance, the activity worker, is going to use the Send HeartBeat API call, then we consider the task to be alive. And there is a HeartBeatSeconds configuration that you set on your Step Functions which defines how long is the maximum time to wait for a HeartBeat. And so of course, if you set 10 seconds for HeartBeatSeconds, it may be a good idea to send a task HeartBeat every five seconds so that the task is alive often enough.

### ⏱️ [03:05 - 03:21]

Now, if you configure a very long TimeoutSeconds and you keep on sending a HeartBeat, then the actual Activity Task can wait up to one year. Okay, so that's it for Activity Tasks. I hope you liked it and I will see you in the next lecture.
