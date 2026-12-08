# API Gateway Usage Plans & API Keys

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 23 - AWS Serverless: API Gateway  
> **Bài giảng (Lecture):** 346  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19731644)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So we have now created our API and it is time to make it available for our customers and we may want to charge them some money for it. So for this, there is a concept of usage plans and API keys. So the way it works is that we create a usage plan in which we define who can access one or more API stages and methods, how much and how fast they can access them, and which API keys are linked to this usage plan to identify the clients and meter their access. Then we can also configure throttling limits, so how fast the users can target our API and quotas in case we just want to say, for example, that only 10,000 requests a month can be done on our API before you need to pay some more. And then we can create API keys. These are just strings to distribute to your customers and they look like this.

### ⏱️ [00:46 - 01:29]

And these API keys allow your customers to securely use your API Gateway and authenticate their requests. And you can use this in conjunction with the usage plan to control access. And if you enable any throttling limits, it is applied at the API key level. Overall, the quota limits is the overall number of requests. So, by using the usage plan and the API keys, we're able to really monitor, offer our API and limit it for our customers. So what's the order in which you create an API key and a usage plan? So in order to configure a usage plan, you need to remember it. You need to first create one or more API and then configure the methods that will require an API key and then deploy the API to your stages.

### ⏱️ [01:30 - 02:03]

Then you will generate or import API keys to distribute the application developers, so they're your customers who will be using your API. And then you create a usage plan with the desired throttle and quota limits. And finally, you need to associate the API stages and API keys with the usage plan. And the last step, if you forget it, then things will not work. Finally, the callers of the API must supply an API key in the x-api-key header request into the API. So that's it. I hope you liked it and I will see you in the next lecture.
