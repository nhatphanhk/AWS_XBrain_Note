# Lambda Part III

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 068  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881839)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Next we have Lambda durable functions. So the idea is that you want to run multi-step workflows from minutes to months written as plain Lambda code. So this is very different from the Lambda function we're used to. Here we have a Lambda function that looks more like a step function. So we're going to write the workflow in our function code using the Durable Execution SDK, but there is no state machine. And each step is going to be checkpointed. There's a wait or a failure if this happens. The function replays and skips the completed steps. So if you, in step one, charge a credit card, the result is going to be saved and it's not going to be replayed, of course. So whenever you have a wait or a callback, it's going to suspend your Lambda function execution and there is no charge for it.

### ⏱️ [00:45 - 01:31]

So your Lambda can run up to one year. Again, this is a bit weird because this is a Lambda construct for programming, but this is not the Lambda function as we know them traditionally. But people like the way Lambda functions were programmed so much that AWS created these features. So, what do we have then? So, we create a workflow. So, we charge a card. We wait three days. Then, we wait for the manager approval. Then, we ship the order. And then, we're done. And the whole thing can run up to a year. But we're only going to be billed for the compute that we have during this runtime. So why do we have this? Well, we can have the workflow and the business logic in one codebase, which makes it super easy to have unit tests. So you may say, what's the difference between a step function and a Lambda durable function?

### ⏱️ [01:31 - 02:19]

So you're right, they're similar. So Step Functions is going to be visual and a declarative state machine, whereas a Lambda durable function is going to be code first in your function. And people usually prefer code. For the integrations, Step Functions has over 200 integrations built in from AWS services, whereas Lambda functions you need to actually add the integration yourself using SDK calls from your code. The visibility is going to be. For Step Functions, that you have the execution history. And an easy audit. And for Lambda, you're going to have checkpoints and the logs. So maybe a better visibility in Step Functions. So Step Functions is going to be better for orchestrating many services and teams whereas Lambda durable functions will be when you have a developer centric logic one code base needed.

### ⏱️ [02:19 - 03:05]

So, remember, if you have a high volume, short, up to five minutes event processing, then you may want to use step function express instead of Step Functions standard. So next let's talk about cold starts and provision concurrency. So for cold start, this is when you have a new instance and the code is going to be loaded and the code outside the handler is run. It's called the init. And if the init is large, because you have some code there or you load some dependencies or SDKs, this process can take some time. And so that means that the first request served by new instances has a higher latency than the rest. And that is the whole concept of a cold start. With provision concurrency now, you are saying that concurrency is allocated before the function is invoked in advance.

### ⏱️ [03:05 - 03:41]

So you can configure this on a function version or alias. And so because the concurrency is allocated before the function is invoked, it already booted up. And so the cold start never happens. And all the invocations will have a low latency. Now, to manage concurrency, you can use application auto-scaling, either with a target translation or a schedule, and it's not a cap. So that means that if the traffic above it goes above your provision concurrency, then you have on-demand concurrency, but these, of course, will have cold starts. All right, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
