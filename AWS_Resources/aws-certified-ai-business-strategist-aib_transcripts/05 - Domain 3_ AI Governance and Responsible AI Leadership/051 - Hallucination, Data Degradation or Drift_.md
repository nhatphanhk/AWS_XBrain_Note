# Hallucination, Data Degradation or Drift?

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 051  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129461)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So what happens whenever your system gives you a wrong answer? We need to be able to troubleshoot and to figure out the cause. If it's going to be hallucination, data quality degradation, or model drift. So what is an hallucination? This is when you have one request and the model gives you a confident answer, but nothing supports the answer itself in the source. So the model is just hallucinating. So the fix is to use RAG, or grounding checks, to make sure that there is a source before any answer goes out. Now models are very good at it. What if there's a data quality degradation? Well, it looks like the inputs got worse. The model did not change. Maybe a field changed, maybe a field broke, but you can feel there's a data quality issue. So there, you're going to have to monitor input quality and fix the source.

### ⏱️ [00:46 - 01:33]

But retraining without fixing the source does not change anything. It will still learn from the broken input. So make sure you have checked your data quality input. And then model drift. So you have a slow decline across many outputs. That means that the world has moved on, and so therefore you need to monitor the output quality against the training baseline. And then in case that shifts, you need to recreate your training data set and retrain on recent data. So let's read the shape over time. So if you have one hallucination, the accuracy will look pretty flat and at some point, boom, it goes down. So it's just one, one instance. It doesn't mean there's a problem. It just means that your system hallucinated once. If there is a sudden drop and then it degrades forever, that means something changed in the upstream.

### ⏱️ [01:33 - 02:13]

Maybe your input data got wrong and then the model was retrained on the new input data. You have a data quality issue. If it's a slow decline over time across many outputs, this is a drift. So if it's a pattern by group, bias drift, so we see that sometimes drift can happen at the group level and retraining is only a remedy for drift. And if you retrain on degraded inputs, on bad data, it's going to teach the bad data to the system so it's not good to retrain on it. So remember how to differentiate between hallucination, degradation, and drift. That's it for this lecture. I hope you liked it. And I will see you in the next lecture.
