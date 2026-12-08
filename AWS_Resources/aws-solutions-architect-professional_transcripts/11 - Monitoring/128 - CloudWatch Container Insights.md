# CloudWatch Container Insights

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 128  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881863)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about CloudWatch Container Insights. So this is a way for you to collect, aggregate, and summarize container metrics and logs from your containerized application and microservices. This supports the ECS, Fargate, EKS, and Red Hat OpenShift on AWS services, so pretty much all the container services on AWS. You can gather data, such as CPU, memory, tasks, services, network utilization, disk usage, directly from these containers or services into CloudWatch. So you can overall have new metrics and logs available to you. You don't need to use any sidecar pattern to monitor your containers, and this can be enabled at the account level or whenever you create a cluster to give you a cluster level Container Insights.

### ⏱️ [00:44 - 01:32]

By default, you will get all the metrics for the cluster and the service level, but if you enable enhanced visibility, you're going to get metrics at the task and container level. So the use cases would be high resource usage, throttling issue, and performance issues to get more visibility into those. So now let's look at Container Insights for Amazon EKS. The idea is that you want to monitor your EKS clusters, nodes and pods without running your own monitoring stack. For this, on each worker node in your EKS cluster, you're going to install the CloudWatch Observability EKS add-on. It's going to run on every node, and so you're going to have the CloudWatch agent done for metrics to gather those metrics, and the Fluent Bit agent for logs.

### ⏱️ [01:32 - 02:06]

So your pods are going to send both these things to these two agents. And so the metrics are going to go into CloudWatch metrics, into something called a ContainerInsights namespace. And your logs are going to go, of course, directly into CloudWatch logs. And then because we use CloudWatch metrics, we can set up alarms on them. For example, we can say that whenever a pod CPU goes over 80%, then send a notification to SNS. And on top of it, you get enhanced observability, which is on by default. Okay, that's it. I hope you liked it, and I will see you in the next lecture.
