# CloudWatch Cross-Account Observability

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 132  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881871)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about CloudWatch cross-account observability and this is something that is heavily tested at the exam. This allows you to see your metrics, logs and traces of all your accounts from one place. So this is a monitoring account which is called a sink. You're going to have your metrics, your dashboards, your alarms, your Logs Insights all in one place. And you're going to link every account to it. So how does that work? Well, with AWS Organizations, new accounts are going to be linked automatically. Now, you should know that data is not replicated. It's going to stay in the source accounts. There is no copy. It just allows you to use the monitoring account to view all of it at once. This is also a per-region setup.

### ⏱️ [00:42 - 00:56]

That means you need to enable it for every region you want it to be available. So a way to enable it for all the regions, for example, would be to use CloudFormation StackSets. All right, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
