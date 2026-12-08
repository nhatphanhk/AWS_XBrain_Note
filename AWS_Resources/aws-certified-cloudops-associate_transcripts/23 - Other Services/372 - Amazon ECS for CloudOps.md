# Amazon ECS for CloudOps

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 23 - Other Services  
> **Bài giảng (Lecture):** 372  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53217655)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

Here are extra bits of knowledge you may need on ECS for the CloudOps exam. So the first thing is that you have ephemeral storage for a Fargate task. That means that you have storage that can be shared amongst other tasks in your Fargate containers, and you can configure this from 20 gigabytes to a maximum of 200 gigabytes. And that storage is encrypted. It's ephemeral, meaning that once your task is over, the storage will disappear. You also can send ECS task log to CloudWatch or a partner using what's called the FireLens, which is developed by Fluent Bit or Fluentd, container to your ECS task definition. It's called a sidecar pattern because it runs as a new container, as a new task alongside your other containers, and it's going to act as a log router and send the log directly into CloudWatch or elsewhere.

### ⏱️ [00:49 - 00:53]

So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
