# Data Quality

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 011  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129365)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So let's talk about data quality because it is so important in machine learning and AI. So first of all, bad records are not going to be rejected by your model. It's going to learn from all the data you have, including your bad records. And the bad records will become the pattern that the model is going to learn. So, you have a problem because your model is going to output whatever it wants, it's going to produce confident output, no errors, no warnings because well, it learned from bad data, but it looks like it's doing what its job is, which is to learn from bad data and then produce answers from it. It turns out that because even though the model has confident answers and you apply them, you're going to make bad business decisions because it's based on these confident answers, but these confident answers are based on bad data.

### ⏱️ [00:49 - 01:45]

And so, you start noticing the problem only months later when you start making these bad business decisions. So, of course, well, data quality is a big thing because it's the dimension that is most often assumed in your pipeline rather than checked. So assume that, well, data quality is not there up there. And, of course, if you have bad inputs, you get bad outputs. So, let's talk about four dimensions of data quality. For example, if you have missing fields in 30% of your records, you have a completeness issue because the required fields are not present. If the same customer, business customer, appears in several databases under several different IDs, you have a consistency problem because now one entity, which is your customer, has several representations in your company, so you need to have consistency.

### ⏱️ [01:45 - 02:29]

If, for example, the process that you used to do something changed last year, you have a currency issue because the data that was collected to reflect the old process does not reflect the new process. If one customer segment is underrepresented, you have a representativeness problem because not all groups the model will serve are going to be covered. So, anytime you have a data quality issue, you need to improve your data. So, you fix data at the source and then you retrain. What does not fix bad data is going to be a better or more sophisticated model, it's going to be more data of the same quality.

### ⏱️ [02:29 - 03:13]

So, this does not help if you add bad data, it's still bad data. And if you add dashboards, alerts, or more stuff, it's not going to fix bad data. So, if you retrain on bad data, you're learning the same mistakes over again. So, the exam is going to test you on this, but, if you have bad data coming inside your model, the only right thing to do is to fix the records, then retrain your model and then you'll be good to go. Anything else is going to be a wrong answer. So, what is the one data quality question to ask? So, before approving any kind of data, you need to ask yourself, is the data that this use case needs going to be complete, consistent, current, and representative? So you make it specific to the data type.

### ⏱️ [03:17 - 03:49]

So if you have documents, are they at the current versions? If you have transactions, do we only have one ID per customer? If you have historical outcomes, do they cover every customer group? And if nobody can answer within your company or yourself these questions, then data readiness is going to be the first work item, we'll see this in domain four. All right, so that's it about data quality and how to check it and the problem that can arise from bad data. I hope you liked it, and I will see you in the next lecture.
