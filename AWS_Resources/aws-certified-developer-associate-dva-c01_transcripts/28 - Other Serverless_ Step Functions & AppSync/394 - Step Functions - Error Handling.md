# Step Functions - Error Handling

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 28 - Other Serverless: Step Functions & AppSync  
> **Bài giảng (Lecture):** 394  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26101910)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about error handling in Step Functions and really define the whole power of Step Functions. So a step function will execute many small tasks and these tasks will do very little amount of work. For example, talk to an API and so on. But all the error handling should happen outside of these tasks by Step Functions themselves. And so when can we have errors for example? Well, if the state machine has a definition issue, for example, there is no matching rule in the choice state, or if a task fails, for example, a Lambda function throws an exception, we should not catch it in the Lambda function itself, we should catch it in the step function error handling mechanism. Or a transient failure. For example, there is a network partition event.

### ⏱️ [00:44 - 01:27]

So we can have two types of error handling in Step Functions, a Retry to retry a task, or a Catch, to transition into a failure path. And you should do this in the state machine instead of the application code. Because you make the application way simpler and you have all very nice mechanisms as well as execution history of these retries and this catch directly in the step function history. So we have predefined error codes. So States.ALL to match any error name or States.Timeout, if the task ran longer than the TimeoutSeconds or there's no heartbeat received from an activity. Or TaskFailed in case of an execution failure of the task itself.

### ⏱️ [01:27 - 02:26]

For example, as I said, an exception in a Lambda function. Or States.Permissions, because there is not enough permissions to execute some code. So the state itself also may report its own errors and you can catch them in the Step Functions. So let's talk about the Retry for tasks or parallel states. So the Retry allows you to define what happens and how many times to retry based on some errors. So this gets evaluated from top to bottom. And so we have here in this example a Lambda function being run, and we have one, two and three retry that are happening. So the ErrorEquals match a specific kind of error. So here ErrorEquals CustomError, in case the Lambda function throws a CustomError, or ErrorEquals TaskFailed, in case the Lambda function just fails but without throwing the CustomError, or All to catch all kinds of errors that can happen within that Lambda function.

### ⏱️ [02:26 - 03:09]

So IntervalSeconds say, how long to wait before retrying? So in this example, one, so wait one second and retry or this one 30 seconds, so wait 30 seconds and then retry or this one, five seconds. Then we have the BackoffRate, which is how many times you want to multiply the delay after retry. So to implement exponential backoff, so two, two, and two, in this example, they're all the same. Then we have MaxAttempts, so how many times we should retry. So by default, it's three and zero, if you should never retry but in this example, we have MaxAttempts two, MaxAttempts two and MaxAttempts five. And then whenever all the attempts are fulfilled and reached, then the Catch block will kick in.

### ⏱️ [03:10 - 03:54]

So in this example, as you can see, if you were to define all the Retry logic from within the Lambda function, we would make the Lambda function run for a very, very long time, obviously, and maybe it would timeout. But also if you wanted to change your error handling logic you would have to redeploy your Lambda function. But in this example, we are defining the retries from outside the Lambda function, into our Step Functions. And so therefore, we could change the Retry and the error handling logic directly from within our JSON document. And we have a lot more flexibility. And the Lambda function itself executes with a small amount of time and very quickly. So next, if we exhaust all the retries then we go into a Catch.

### ⏱️ [03:54 - 04:39]

And the Catch has a similar logic it's evaluated to top to bottom and you have ErrorEquals and next, so let's have a look. So in this example, we have this Lambda function and we're saying, okay, in case you find the ErrorEquals CustomError, then next go to this state called CustomErrorFallback, which corresponds to the block right here. So we're saying, "Hey, if you encounter a CustomError, please now go into this state and this state is pass and maybe there is an exception and the end is true. So really the idea is here you can say retry, retry, retry, and in case of too many retries, then catch this error and go into the next state and do something about it.

### ⏱️ [04:39 - 05:30]

And the ResultPath is a path that determines what input is sent to the state specified in the next field. And we'll have a deep dive on it in the very next slide. So the idea here really is to say, okay, in case there are too many execution failures or some specific kind of errors, then we want to catch them and move on with our state machine. And again, if this is something we define within our code our code may become very, very complicated. But if this is something that we define within our Step Functions, we have a lot of flexibilities into how we want to handle these errors. So let's do an analysis of how this ResultPath works because it is important to understand that going into the exam. So let's say we have this task and there's one catch, and the catch is saying, go to the next task for any kind of errors and ResultPath, $.error.

### ⏱️ [05:30 - 06:14]

So the $.error allows you to include the error in the inputs. So let's say for example that we have this input being foo bar, thanks to the ResultPath we define, which is $.error, the output is going to contain the foo bar as before, but also an error block which contains the error message itself and some information about the error. That means that when this output is passed on to the next task into the next state, we can, for example, analyze send some emails and so on and debug based on it. So the ResultPath is how you pass the errors from the input into the output, into the next task. And this is something the exam can ask you on.

### ⏱️ [06:14 - 06:24]

So that's it for Step Functions. I hope you liked it. And again, let's go into a hands-on to really understand how to retries and catches work in Step Functions. So I will see you in the next lecture.
