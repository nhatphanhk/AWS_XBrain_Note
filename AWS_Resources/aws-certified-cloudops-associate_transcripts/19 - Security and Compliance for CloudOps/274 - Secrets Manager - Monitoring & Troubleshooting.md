# Secrets Manager - Monitoring & Troubleshooting

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 19 - Security and Compliance for CloudOps  
> **Bài giảng (Lecture):** 274  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/28757758)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Okay, so a quick lecture on Secrets Manager monitoring 'cause there are two things you need to know. The first one is that CloudTrail does capture API calls made to the Secrets Manager API, but also CloudTrail, this is very unique, will capture other related events that might have a security or compliance impact on your account or might help you troubleshoot operational problems. And these events are called non-API service events, and they're specific to Secrets Manager. And, so, as you can see, CloudTrail will receive both API calls and non-API events in CloudTrail. So what are these non-API service events? Well, the first one will be a RotationStarted event. So whenever a rotation starts, it will be registered in CloudTrail. RotationSucceeded event, that makes sense. RotationFailed event, this is very important.

### ⏱️ [00:43 - 01:41]

RotationAbandoned event, this is when there is a manual change to a target secret instead of an automated rotation. This will also be registered in CloudTrail. StartSecretVersionDelete events, CancelSecretVersionDelete events and EndSecretVersionDelete events. So, all these things, the idea that you have is that whenever something happens, within Secrets Manager, it will be recorded in CloudTrail, and these are very, very important events. And we can build some, sort of, alerting on top of it. So a very important one is, for example, if the rotation has failed. So we can combine with CloudWatch Logs and CloudWatch alarms automations to create, for example, an alert in case a RotationFailed event happens. So how do we do this? Well, CloudTrail stores its logs in CloudWatch Logs, right, and on top of CloudWatch Logs we can create a metric filter, and this metric filter can have us create a metric to alert for these RotationFailed events, appearance, for example, and then it will be sent into a CloudWatch alarm that will send a notification

### ⏱️ [01:41 - 02:24]

to SNS whenever we reach that metric threshold. So this is quite important and quite good to know. So that's one way of being aware that there has been an issue, or something very important happening, with Secrets Manager, but the other way to do it is to troubleshoot the rotation itself. So let's say that there is a rotation fail, so Secrets Manager will store, as we said, all the API calls and non-API events in CloudTrail. And Secrets Manager, upon a rotation of secrets, is going to try to invoke a Lambda function that will be performing the rotation itself. Now this Lambda function, for example, has a target to change the password on an Amazon RDS database, but let's assume that there is an error and this rotation did not work. We don't know why, right. Well, if we wanted to debug what's happening, where would we look?

### ⏱️ [02:24 - 02:58]

Would we look in CloudTrail or in the Lambda function logs, and, obviously, the better place to look at is the Lambda function logs because it contains the actual code execution, and will give you a proper error message as to what happened during an execution. So all these logs, in CloudWatch Logs, are really, really helpful, and, as an administrator, this is where you would debug your issues with rotation, but to be alerted that the rotation did fail we could look at either CloudTrail or also have alerts on the Lambda function failure rates, okay. So that's it for Secrets Manager, troubleshooting and monitoring. I hope you liked it, and I will see you in the next lecture.
