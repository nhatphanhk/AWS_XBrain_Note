# Risk Controls and Monitoring in Production

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 048  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129455)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So, now let's look at production performance and monitoring. So, let's say that we launch our solution, and at first we were 86% correct, but by month six we're at 79% correct. It turns out that nothing crashes, this is AI, so you have no errors, the output stays confident, the model keeps on working, but get it less right. And how do we know this? Well, we knew it because six months later we had a customer complaint. And it turns out that when looking at the numbers, it seemed like yes, indeed, quality really decreased. So, the risk profile that you defined at the launch does not settle. The data is going to shift, the users will change, they will improvise, the world is going to move. So, the business case must fund the build, but also any monitoring solution afterwards, and we need to have an owner for a monitoring solution.

### ⏱️ [00:51 - 01:34]

So, a proper control has three parts, and it runs continuously. The control is something measured, a threshold that says what counts as a problem, and a named owner who receives the alert and can act. So, for PayLater, we can get an approval rate by group, a gap of five points for a month will alert the credit risk lead, and that is a proper control. If we just build a dashboard, okay, because we have to have a way to visualize things, but nobody owns it, it's not a control. If we build a policy but we don't have a measurement, it's not a control. We really need a measure that is being something that is being measured and someone who's going to own the measure and receive the alert in case the measure goes out of bounds.

### ⏱️ [01:34 - 02:24]

So, once you have that threshold, and that it has decreased, for example, and it's under alert, then you need to make it a decision. You need to act on the numbers you've defined previously. The controls as well should be continuous, not periodic. You don't want your customers to be the one alerting you that something is going wrong. So, what can we watch? We have four signals we can watch. For example, live inputs versus the training baseline. So, here if we look at live inputs and we see that the quality shifts over time, we say that, for example, the world has changed, we have new customers, new products, new kind of tickets. So, how do we remedy this? Well, we have to retrain on recent data. For example, the output quality versus the known answers. The system got worse on cases you can check, so we can check if the model got worse, if the prompt got worse, if the source data got worse.

### ⏱️ [02:24 - 03:09]

Behavior across groups, so a group is treated differently. Then we need to fix the data or to tighten the threshold or to understand, you know, how it got trained. The rate of escalation to a person, maybe the system cannot decide more and more, or maybe there's an upstream feed broke, or maybe there is just a wrong threshold. Again, we need to look at the upstream source. We need to understand whenever we have to escalate something to a person and what it means. So, it's super important for you to understand this because your AI system, once deployed, is not fully done. You need to monitor it, define a threshold, define controls so that you can proactively monitor the quality and make sure that your user experience is still going to be very good. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
