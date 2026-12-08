# CloudWatch Agent vs X-Ray vs ADOT

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 138  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881881)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So let's take a look at the difference of CloudWatch Agent, X-Ray SDK, and ADOT, and we need to figure out which one it is we need to install to get telemetry into AWS. So first of all, the CloudWatch Agent is going to be for host metrics, so RAM, disk, CPU, and log files. It runs on EC2, on-premises, and also EKS and ECS via add-ons. It will send data to CloudWatch. The status is that it's maintained, it's current, and it's also used by Container Insights. So you're going to pick it for anything related to memory, disk, CPU, all these kind of metrics you want to get, and logs. The X-Ray SDK and Daemon, first of all, is in maintenance mode, okay, as of 2026.

### ⏱️ [00:43 - 01:31]

So the idea is that it was used to send traces from EC2, ECS, Lambda, Beanstalk, directly into the X-Ray service. This was only for X-Ray apps, but it's been replaced now by ADOT, so OpenTelemetry, which allows you to collect traces, metrics, and logs. It runs on EC2, EKS add-on, ECS sidecar, Lambda layer, and many other things. And it will send data to X-Ray, CloudWatch, and Prometheus, as well as third-party partners. So you want to pick it whenever you want to have a vendor-neutral solution, and you potentially want to send your data into other places later on. So anytime you have a way to standardize your metrics collection or use several backends, then you want to think about OpenTelemetry.

### ⏱️ [01:31 - 01:34]

All right, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
