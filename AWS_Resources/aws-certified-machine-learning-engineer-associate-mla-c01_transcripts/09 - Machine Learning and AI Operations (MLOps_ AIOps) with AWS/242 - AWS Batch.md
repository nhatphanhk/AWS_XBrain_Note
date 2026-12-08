# AWS Batch

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 09 - Machine Learning and AI Operations (MLOps/ AIOps) with AWS  
> **Bài giảng (Lecture):** 242  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/46732159)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

The next service you need to know at a high level is AWS Batch. AWS Batch allows you to run batch jobs, as its name indicates, and they're based on Docker images. And so with AWS Batch, you don't provision the instance, there's a dynamic provisioning of the instances for you, whether it's an EC2 instance or a Spot instance. And Batch figures out the optimal quantity and the type of these instances based on the volume of jobs it has to do and the requirements. So you don't need to manage any clusters, it's a fully serverless service, just like Glue. You just pay for the underlying EC2 instances that are created by Batch itself. So you can schedule Batch jobs using CloudWatch Events to allow you to maybe run on a schedule, or you can orchestrate Batch jobs using Step Functions, and we'll see this in the next lecture. But so a question you may have again is, what is the difference between Batch and Glue?

### ⏱️ [00:46 - 01:29]

So Glue, again, just to go over it one more time, it's Apache Spark code, Scala or Python only, and it's focused on the ETL. And you don't worry about configuring, managing resources, and you have the Data Catalog. Now for Batch, it is a bit different. It's for any computing job, regardless of the job. It's not just for ETL. It's for anything that is batch-oriented. So as long as you have a Docker image that works for Batch, you can do it in Batch. So for example, a job that may be good for Batch would be a cleanup task in an S3 bucket. So you run a script on an S3 bucket to clean it up, and you run this as a Batch job every so often. Whereas in Glue, it's really about taking data, transforming it, and then placing it somewhere else. So the resources are created in your account and they're managed by Batch.

### ⏱️ [01:29 - 01:51]

So you're using EC2 instances within your account. So you have access to all the stuff within your account. And so if you have an ETL, means you actually need to transform some data, Glue is probably going to be a better choice. But if you have non-ETL related work, but it is still batch oriented, then AWS Batch will be better. So that's it just for this service. Hope that was helpful. And I will see you in the next lecture.
