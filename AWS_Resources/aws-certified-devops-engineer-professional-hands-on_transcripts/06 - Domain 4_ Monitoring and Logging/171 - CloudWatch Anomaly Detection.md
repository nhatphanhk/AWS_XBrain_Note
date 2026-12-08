# CloudWatch Anomaly Detection

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 06 - Domain 4: Monitoring and Logging  
> **Bài giảng (Lecture):** 171  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37908790)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So just a short lecture on CloudWatch anomaly detection. So this allows you to analyze your metrics, and you can determine normal baselines. And then, any anomalies will be surfaced using machine learning algorithms. So it's going to create automatically, based on your normal values, what is the expected values. And then, based on that past data you will know if some values are out of the normal range. So here's an example, we have several metrics in CloudWatch and, as we can see, we can expect that whenever the value goes too high, or too low out of what we would expect it to happen then, we would have an anomaly. And so these anomalies can be triggering CloudWatch alarms if you wanted to so instead of defining, hey, there's a static threshold, and then do an alarm, you can create an alarm based on a metric's expected value and anomalies.

### ⏱️ [00:49 - 01:02]

On top of it, you can exclude specific time periods, or events from being trained if you think that initially your data was not correct. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
