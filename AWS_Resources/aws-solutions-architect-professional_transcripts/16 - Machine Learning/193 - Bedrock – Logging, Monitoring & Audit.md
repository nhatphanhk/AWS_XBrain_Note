# Bedrock – Logging, Monitoring & Audit

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 193  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881933)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's talk about model invocation logging and audit for Amazon Bedrock. So we know about this now, but you have model invocation logging. It's off by default, but you can enable it. And what this gives you is that you're going to get the full prompts and responses of everything happening in Bedrock. And you can send this to CloudWatch Logs or Amazon S3. It's off by default, but you can enable it, of course, per account and per region. When you put data in CloudWatch Logs, make sure you have data protections in place. Same for Amazon S3. Maybe you want KMS encryption, maybe you want object lock as well. So this is very sensitive. Make sure there is least privileged access because you get access to pretty much everything that goes in and out of Bedrock. CloudTrail on the other hand will give you information about who called which API and when.

### ⏱️ [00:45 - 01:30]

So metadata only and you can get the data events as well but no prompts, responses and prompts themselves in CloudTrail. Okay for this use model invocation logging. So for monitoring the CloudWatch, what can we do? Well we have metrics per model. So we have the invocations, invocation latency, errors and invocation throttles. All of these are metrics available within CloudWatch metrics. You also get some information around the input token counts or the output token count which gives you usage and cost driver. You also get information about the guardrails. So it's a metric to show how many interventions happened. So it's not a full audit, but it gives you a metric such as how many contents were filtered by your guardrails.

### ⏱️ [01:30 - 01:46]

And of course, you can build alarms on any of these metrics to get information around latency, throttles, errors, or the guardrail going a little too crazy or not being in use at all, whatever you want. So I hope you liked it and I will see you in the next lecture.
