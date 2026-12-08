# Bias Across the Lifecycle, and Bias Drift

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 049  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129457)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's do a deep dive on bias. So AI bias happens when an artificial intelligence system will give unfair, skewed, or discriminatory results because of flaws in its data or design. So you have four stages where bias can enter. Let's have a look. Framing is the first one because the question you ask already has bias in it. So let's have a look at an example to make it clearer. For example, we say, "Okay, the target we want is to approve the customers like the one we approved before for our financing system." Well, it turns out that your old approval habits were already biased. And so you already have bias initially just from the questions you asked. And so, you carry bias just by framing the problem the wrong way.

### ⏱️ [00:45 - 01:31]

So how do we fix this? Well, we choose a target that will measure the outcome you want. Instead of saying, "Approve the customers like before," we can say, "Look at everyone who paid in full within four installments," and this removes the bias. Data. So, a group is going to be rare in the history or the process has changed since the data was recorded. So for example, 80% of the order history is repeat customers. So new customers look riskier, but it turns out that there may not be. So again, you need to be able to represent every group in equal ways to make sure that you have data that is not gonna be biased, and to refresh the data whenever the process changes. Now, for evaluation, one overall number hides a gap between the groups.

### ⏱️ [01:31 - 02:19]

So this is later on, but for example, you look at the fact that you're 94% overall accurate, but one group was 61% approved, against another one was 48% approved, with equal repayment histories. So somehow there is bias here. So you want to measure the evaluation by group, not only as an overall metric, to really understand what's going on. And then we have production use. So the system is fair, but then the people that use it will add bias whenever they use the output. So we know that, for example, at CozyCo, 70% is automatically approved, thanks to the model, but 30% is referred to specialists. If these specialists have bias within because, for example, they decline more often for customers who call back and argue, then you may just create bias within your system.

### ⏱️ [02:19 - 03:03]

So you need to monitor how it is used, and not only what the system, that automated system outputs, but also what the human aspect outputs as well. And then you have bias drift. So what's happening? The model is going to make decision, and it's going to shape new data, and that new data may be used for retraining. And so, in case you have a little bit of bias, then it may carry over. For example, say that 55% of approvals are going to prior customers. So we create more data for the prior customers and then we retrain our system. And our system learns that, actually, prior customers should be accepted because they've been accepted more. So now it goes to 68%, and it creates new data again.

### ⏱️ [03:03 - 03:49]

And then, year two, we retrain, and now 80% of approvals will go only to prior customers. So, nothing changed in the model, but the tilt grew because the model was using its output data for its new training data sets. So you need to be able to monitor for this bias drift. And the fix is not a retrain. You need to make sure that you monitor the approval by group and to learn about the declined applicants too, and maybe balance your data sets. So you can't just retrain your data to fix the bias drift. You need to actually look at the fairness monitoring by group. Again, you define a threshold and an owner. And then for PayLater, for example, we have approval rate by group for every month.

### ⏱️ [03:49 - 04:23]

A gap above five points means that there is an investigation owned by the person who has the ownership of the project, which is the credit risk lead, plus a way to learn about declined applicants and maybe approve a small random sample every now and then and observe the repayment to learn new behavior and to train your model better. So really, all these things should be known for the exam because bias can come up in different places, and you need to be able to make decisions how to fix it. But hopefully, now, that should be pretty intuitive. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
