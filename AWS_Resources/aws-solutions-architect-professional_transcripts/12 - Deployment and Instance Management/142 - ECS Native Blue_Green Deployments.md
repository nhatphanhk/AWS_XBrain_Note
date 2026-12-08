# ECS Native Blue/Green Deployments

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 12 - Deployment and Instance Management  
> **Bài giảng (Lecture):** 142  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881885)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now let's talk about blue-green deployments for ECS, but this time this is a built-in feature of ECS. So the idea is that again you want to release a new version of your application safely, test it and do rollbacks in seconds. So now this is built within ECS, so we can do blue-green strategy, we can do linear, we can do canary deployments as well. It doesn't leverage or it doesn't need CodeDeploy, this is all done within ECS. So the idea is that we're going to set a green task. It's going to get a percentage of your traffic. It's called test traffic. So you could set a number of percentage. And then you're going to say how to move traffic from production to the blue sets, to the green sets from your test version over time to fully have the blue sets go to 0% of traffic and the green to get 100% of the traffic.

### ⏱️ [00:48 - 01:32]

So there is a big time. That means that blue stays up. That means that if there's an issue with green and, for example, your new version is not working as well as it should, you can get instant rollback capability. You can also run lifecycle hooks, so tests at each stage. So whenever a new task is deployed, you can run your own test with Lambda, again, to make sure that your deployment is safe and to be able to rollback very quickly. So to rollback, you can make your Lambda functions fail or you can also set up a CloudWatch alarm that's going to monitor your overall metrics. And if the CloudWatch alarm fires, then the blue sets of tasks will get back all the traffic of your ALB and you'll be good to go. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
