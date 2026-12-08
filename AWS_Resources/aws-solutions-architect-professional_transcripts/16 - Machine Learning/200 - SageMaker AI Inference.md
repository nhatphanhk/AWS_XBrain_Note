# SageMaker AI Inference

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 200  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881957)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So let's discover some important features of SageMaker AI. First of all, we have auto-scaling. It's possible for you to set a target tracking or schedule auto-scaling in order to have your model respond to load in real time. You may also want to load multiple models on a single endpoint. The idea is that you have many models on one fleet and this provides you cost savings. So these models are loaded from S3 and this is a different model deployment than having one endpoint per model. Also, when you deploy a new model, you're able to have production variants and weights. What does that mean? That means you're able to shift traffic from one model to the next. That means you can do A/B testing or even canary test a new model.

### ⏱️ [00:44 - 01:31]

So how do we detect drift in a model? Well, drift is when a model gets worse because for example, the real world data is going to change. So first of all, we need to do a data capture. We need to capture our data. We need to save the request and the prediction to Amazon S3. And that's going to be our baseline for the trained data. So then we're going to schedule jobs to compare against the data. So we set up the model monitor and we'll look at data quality, model quality, we'll look at bias drift and feature attribution drift. And in case any of those are violated, we'll have a CloudWatch alarm, which is going to send a notification to EventBridge, which then is going to trigger a retrain and a redeploy of SageMaker through a pipeline, which is going to create a new model, which will have enough quality, hopefully.

### ⏱️ [01:31 - 01:41]

And then you can start over the loop, but this way you can detect drift in production and act on it to remediate it. All right, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
