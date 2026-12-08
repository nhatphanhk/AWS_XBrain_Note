# Auto Scaling Groups - Event Notifications

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 158  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37904514)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So, let's talk about the notifications happening within your auto-scaling group. First of all, you have SNS notifications available for four kinds of events. When an instance is launching, it looks like this. There will be an event sent to SNS from which we can, for example, send an email, but also when an instance has an error during its launch, or when an instance is being terminated, or when there is an error during the termination of an instance. So as you can see, we have these four kinds of events and no control over the event shape or form. It just looks like this and is being sent to SNS. So that works, but there is a better way, more complete way to get events out of your auto-scaling group and that is using EventBridge.

### ⏱️ [00:42 - 01:32]

So if we look at EventBridge, we have direct integration with the EC2 auto-scaling groups and the events are in JSON format, so they're a bit more easy to deal with. And so here, for example, we have an event that shows that the EC2 instance launch was successful. So, there are a lot more events you can match from the ASG on EventBridge, so you can know whether an instance is launching or whether or not the launch was successful or unsuccessful. Same for terminating and whether or not it was successful or unsuccessful. Then if you use the EC2 instance refresh feature whenever a checkpoint has been reached or whenever the refresh itself has started, succeeded, failed, or canceled. So, what I like about using EventBridge events is that from EventBridge, you can specify some kind of filters to only get the events you need in specific cases.

### ⏱️ [01:32 - 01:39]

So, that's it for notifications and events for your auto-scaling group. I hope you liked it and I will see you in the next lecture.
