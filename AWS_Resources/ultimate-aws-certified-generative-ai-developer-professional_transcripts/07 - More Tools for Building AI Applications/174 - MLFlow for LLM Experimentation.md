# MLFlow for LLM Experimentation

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 174  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684715)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Something you might see mentioned on the exam is ML flow. That is a open source platform for machine learning and AI workflows. So we've seen a few different ways of doing this already. SageMaker pipelines, for example, does very much the same thing. But MLflow is popular and you might not want to stop using it. So if you already are familiar with MLflow, you don't have to stop using it with SageMaker because it's fully integrated with SageMaker AI. It offers observability, evaluations, tracking, tracing, and also an API gateway, as well as managing your models and the deployment of those models for you. So it's a very similar to SageMaker itself in scope really, and it is fully integrated into Amazon SageMaker AI. So if you're familiar with the ML flow tools, you can use that on top of SageMaker as sort of an alternative interface, if you will.

### ⏱️ [00:44 - 01:29]

So it is a fully managed service. You don't have to worry about the actual resources for MLflow itself. As you can see from this diagram on the right, for its compute and storage requirements, it's actually getting that from the SageMaker service directly under the hood. You don't have to think about that. And for any output for any actual artifacts that it produces, those will go into your S3 buckets as a customer. So it's all tightly integrated into the computing and storage capabilities of AWS itself. You don't have to manage those resources. It does integrate with SageMaker model development, management, deployment and tracking features under the hood. So it just makes it look like MLflow instead of SageMaker. Those integration points include SageMaker studio, SageMaker Model Registry, SageMaker AI, inference, IAM.

### ⏱️ [01:29 - 01:47]

It's also integrated with that for, you know, permissions and whatnot. It integrates with CloudTrail to keep track of what it's doing, and it integrates with EventBridge for managing events as part of its workflows. So MLflow just an open source platform for ML and AI workflows, and it is fully integrated into SageMaker. That's the main takeaway for the exam.
