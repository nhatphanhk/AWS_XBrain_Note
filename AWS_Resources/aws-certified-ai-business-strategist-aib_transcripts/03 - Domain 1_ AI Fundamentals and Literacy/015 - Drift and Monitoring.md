# Drift and Monitoring

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 015  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129375)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's assume that you have launched your AI solution and you think you're good to go. No, you're not good to go. You need monitoring, why? Because there is a little looming threat called drift. So let's say that you launched a model and you trained it on the snapshot of the world, but the world keeps on moving. And so when you launch your model, your confidence is high because, well, you trained it on the most recent data. And as you go along, the output stays confident because your model is still working, but they're less and less correct. The accuracy is going to decline over time. Two causes for this. Number one is that the input data has changed. The world has changed, so new customers, new products, new channels, and also the relationship between the inputs and the outcome has changed.

### ⏱️ [00:49 - 01:35]

For example, you have new competitors, new regulation and so on. And so these things will make your accuracy decline. So you have four kinds of drift. The first one is a data drift in which your live inputs look different from the training data. For example, you've trained a churn model on your retail customers, but now that model is going to be mostly used to predict, to do inference on enterprise accounts. Well, that's a problem because wrong training data. So data has drifted. Bias drift, that means you get the performance that will diverge across groups. For example, you screen candidates for your company and it stays accurate overall, but some candidates from one region are not selected as much.

### ⏱️ [01:35 - 02:27]

There's a bias drift because, well, you have this one region that is underrepresented, under selected. Quality-output drift. So here your predictions become less accurate. For example, fraud alerts that were 80% right when you started and now 55% after a product change. And then you have factor-influence drift. So the inputs that matter have changed. Let's take an example, you have a pricing model and you leaned before that on delivery time, but now actually you lean more on your competitor's price. So again, things have drifted. So we need to monitor to look for drift. So how do we do this, we capture a baseline at training time and we're going to compare the live inputs and the outputs on the schedule compared to the baseline.

### ⏱️ [02:27 - 03:09]

And if we have a threshold that we have to define that we cross, it's a quality type of threshold, then we have an alert, and it looks like something has drifted in your model. And so therefore we need to do an alert. And then once we receive this alert, your technical team is going to retrain your model because maybe it needs new data or fix the data source in case there is bad data. And so once you've done this process, you have a new baseline after this retraining and you can run your monitoring solution again. So sometimes some things will look like drift but they're not drift. For example, a capacity limit, a bad prompt, or normal day-to-day variation.

### ⏱️ [03:09 - 03:59]

So it's important to set your threshold right. But if you wait for an error, it never happens because data drift will just create bad outputs or inaccurate outputs, but it will never raise an error. And that's why we have to create this baseline and this monitoring around drift. So AI is definitely an operating commitment. So whenever you build a model, building it is not the only cost you're going to have. As you saw now, we have a need to monitor our model, to retrain it and support it. And so whenever you do a business case and a funding case for your model, you need to take into account all the costs. Of course, the first cost, the initial build cost, but also the ongoing cost that will represent the monitoring, the retraining and the support.

### ⏱️ [03:59 - 04:35]

And when you have monitoring, again, you will have a threshold. And then for example, when the accuracy drops below 90%, an owner is going to have to receive the alert, otherwise nobody is going to react. And so therefore you need to also pay that owner. So again, one more cost. So the same idea will be covered in domain 2, 3, and 4 around cost planning, governance and production grade AI. But you get an idea that now it's not just about training and deploying a model, it's also about monitoring it, retraining it and supporting that model. All right, that's it. I hope you liked it. And I will see you in the next lecture.
