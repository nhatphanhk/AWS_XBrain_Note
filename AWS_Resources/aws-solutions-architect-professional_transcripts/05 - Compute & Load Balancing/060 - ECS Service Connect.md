# ECS Service Connect

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 060  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881835)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Amazon ECS Service Connect. So this is a service that allows your ECS services to find and call each other reliably without writing networking code. So how does that work? Well, your services run inside what's called a Cloud Map. So they're ECS services, but they're going to be registered in a Cloud Map namespace. And so therefore, the service A will have a name, for example, web. And the service B will have a name, for example, app. And so they can call each other by short name, meaning you can type, for example, http://web or http://app. And so you don't need to figure out an IP address or a DNS name. These are made directly in the Cloud Map.

### ⏱️ [00:44 - 01:29]

So what's going to happen is that then your external clients can also access the Cloud Map directly. And so ECS will, for it to work, will add what's called an Envoy proxy next to each task, which is going to also handle the retries, the timeout, and the outlier detection. All the traffic metrics are going to be in Amazon CloudWatch, no code change, but this is for ECS only. So if you want this kind of feasibility, but with mixed computes, for example, also using EKS, Lambda, and EC2, then we'll use something called VPC Lattice. But in the meantime, if you wanted to connect your ECS services and have each other call them by name, then this would be Amazon ECS Service Connect. All right, that's it for this lecture.

### ⏱️ [01:29 - 01:31]

I hope you liked it. And I will see you in the next lecture.
