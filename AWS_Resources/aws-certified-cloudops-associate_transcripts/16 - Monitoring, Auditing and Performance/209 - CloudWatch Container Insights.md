# CloudWatch Container Insights

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 16 - Monitoring, Auditing and Performance  
> **Bài giảng (Lecture):** 209  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218207)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about CloudWatch Container Insights. So this is a way for you to collect, aggregate, and summarize container metrics and logs from your containerized application and microservices. This supports the ECS, Fargate, EKS, and Red Hat OpenShift on AWS services, so pretty much all the container services on AWS. You can gather data, such as CPU, memory, tasks, services, network utilization, disk usage, directly from these containers or services into CloudWatch. So you can overall have new metrics and logs available to you. You don't need to use any sidecar pattern to monitor your containers, and this can be enabled at the account level or whenever you create a cluster to give you a cluster level Container Insights.

### ⏱️ [00:44 - 01:07]

By default, you are going to get all the metrics for the cluster and the service level, but if you enable Enhanced Visibility, you're going to get metrics at the task and container level. The use cases would be high resource usage, throttling issue, and performance issues to get more visibility into those. Okay, that's it. I hope you liked it, and I will see you in the next lecture.
