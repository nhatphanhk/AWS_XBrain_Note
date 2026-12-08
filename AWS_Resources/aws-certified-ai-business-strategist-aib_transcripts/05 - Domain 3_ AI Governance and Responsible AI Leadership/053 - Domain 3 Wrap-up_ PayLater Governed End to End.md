# Domain 3 Wrap-up: PayLater Governed End to End

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 053  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129465)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So, let's summarize the section around governance. So whenever you have an AI system, you need to understand what are the responsible AI dimensions at stake and where the gaps are going to be. You need to understand the trade-off you're going to make for your AI system. Resolved by the context. So, what is non-negotiable and what is. Also, you decide everything in planning. The data your AI system is going to use, what the AI system is going to decide, and how it's going to explain its decision. Sometimes you're going to need to have a human. So whenever the stakes are important, you need to have a human, you need to understand who is it going to be, and then what are the escalation rules that will make the AI defer the decision to that person. You need to have one owner for the system, one governance body, and you need to define a risk class that will set the depth of the review of your AI system.

### ⏱️ [00:51 - 01:40]

You need to understand the obligations of your process. Not just the fact that it's AI, but what are the regulatory changes around it and so on. You need to implement least privilege security and to have any kind of evidence logged. In productions, you need to have your signals, your thresholds, and an owner that's been defined who will receive the alerts in case the quality goes down and something needs to happen. So if we look at PayLater, for example. The dimensions that we have explainability being the gap. So we had 90% accuracy, but no reason defined for a decision. So, therefore we looked at it and also fairness was being watched. There was a bias drift across different groups. Now, the trade-offs. We had a trade-off between accuracy and explainability, and we said that it was better to have less accuracy with more explainability.

### ⏱️ [01:40 - 02:26]

The governance by design. So, it was decided at planning. So, we're going to have order and payment history for data only. We're going to have automatic decisions for anything below $2,000. And every decision should have its reason. We also defined human oversight. So, we said that a specialist is going to decide anything below 70% confidence or above $2,000 and we wrote down these escalation rules. We also defined a council for the e-commerce, the data, the counsel and the risk. We had the owners, the CFO. And we said it's the highest class of risk because it is around money, it's regulated, and it's very hard to reverse. For compliance security, we logged every decision with input, the reason, and reviewer. We're going to read the order and payment data and nothing else.

### ⏱️ [02:26 - 02:49]

And for monitoring, we need to make sure that we define any kind of things such as input versus baseline. We need to check the approval rate by group to make sure that we don't have any bias here. And we alert the credit risk lead in case of any issues for decisions around fixing the input data or retraining. So, hopefully that makes sense for this section. I hope you liked it and I will see you in the next lecture.
