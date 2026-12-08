# AWS Cost Anomaly Detection

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 13 - Cost Control  
> **Bài giảng (Lecture):** 157  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881899)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So here is a quick lecture on a service named AWS Cost Anomaly Detection. And the name is quite explicit this time. So this continuously monitors your cost and usage data, and it will use machine learning to detect unusual spends. So it's going to learn from you. It's going to learn your unique historical patterns, and then it will detect one-time cost spikes and/or continuous cost increases. And you don't have to define anything, you don't have to define thresholds. It just knows on its own what looks a little bit weird. So it's going to monitor for your AWS services, your member accounts, your cost allocation tags, and your cost categories. And it will send you an anomaly detection report with the root cause analysis of what is happening in your account.

### ⏱️ [00:45 - 01:30]

You can get notified by either using individual alerts or a daily or weekly summary that leverages SNS. So to summarize, using machine learning, you can have a look at your cost, you can get alerted and quickly analyze the root cause, all of using the AWS cost anomaly detection service. So what is the difference between the cost anomaly detection service and budgets? Well, the first one can help you catch unexpected spend when you cannot send a dollar threshold up front. So again, budgets and billing alarms, you need a preset dollar amount and the cost explorer forecast, they don't alert you. So anomaly detection is instead based on machine learning.

### ⏱️ [01:30 - 02:04]

There is no threshold to guess and it just detects any kind of anomalies. So again, you tag your resources with tiers such as web app data and then you have one monitor per tier. And so if you have a slow creep or an ASG launching, for example, big instances, these kind of things are going to be tagged right away in cost anomaly detection whereas budget maybe you wouldn't have been able to set a proper budget for this kind of cost anomalies. Okay, that's it. I hope you liked it, and I will see you in the next lecture.
