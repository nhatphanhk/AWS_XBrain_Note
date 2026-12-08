# Monitoring Account Activity

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 036  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35792848)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's take the example of monitoring account activity and see how different services relate to that simple task. Because based on some requirements you may have different services. So first of all, if you wanted to have the configuration history, you must enable Config with a configuration recorder on and that gives you all the configuration of all your resources over time. Then if you look at API history you must look into CloudTrail and CloudTrail Event history is going to give you the API history for the past 90 days from which you can filter by resource name, resource type, event name or even by IAM user or assumed IAM role session name or access key if you needed to.

### ⏱️ [00:43 - 01:24]

Then using CloudWatch Logs Insights you have the ability to stream all these API calls from CloudTrail into CloudWatch Logs. You can store them for as long as you want in CloudWatch Logs. And thanks to Logs Insights, you can search the API history beyond the past 90 days that the CloudTrail console provides. So for this, of course make sure your trail is sending actual data to CloudWatch Logs. And finally, you can also use Athena. So Athena has the ability to also help you look at API history beyond the past 90 days but also perform more advanced queries, some statistics some sums and so on. So hopefully that makes sense. I hope you liked it, and I will see you in the next lecture.
