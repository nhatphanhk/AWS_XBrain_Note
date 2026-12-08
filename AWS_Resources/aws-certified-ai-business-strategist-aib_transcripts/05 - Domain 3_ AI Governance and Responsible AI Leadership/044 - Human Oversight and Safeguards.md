# Human Oversight and Safeguards

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 044  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129445)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Now let's learn about human oversight. So first of all, what happens normally? Well, the AI decides alone. We have the data, it goes into a model, and then we get the final answer for inference when we have new data coming in. So here, it's good architecture when the stakes are low and the actions of the model are easy to undo. It's also very good when the model is very confident and it's very possible that a person will review the draft of the model anyway, and we don't have any regulations applied. Here, that's most of the cases, but sometimes it is necessary to have a human in the loop in which the model will create an output and the reviewer is going to review that output and potentially create a corrected answer.

### ⏱️ [00:46 - 01:30]

The benefit of this is that this corrected answer can be fed back into the training data to make the model even better. So with a human in the loop, we can make sure that the outputs are actually used in the future to train our model and to increase its accuracy. So here we want a human in the loop whenever we have a model where the decision will affect the rights, the health, safety, money, or access to a service where the outcome is consequential and hard to reverse when the context is regulated or when the model's confidence is unreliable. So when do we decide that a person steps in? Well, the confidence threshold, for example, we can say that below a certain amount of confidence a person should decide.

### ⏱️ [01:30 - 02:19]

For example, at 70% confidence below and below the human should decide. Hallucination, for example, when we detect that the answer was not grounded in source, for example, a policy said that it was 90 days return, but actually it was 30 days return. Again, a human should step in. Guardrail, so whenever we think that there is a request that is going to go against guardrail, so we have a denial request, mask, refuse, we refuse any kind of like type of questions such as medical and legal, a human should step in. Escalation criteria. For example, we say that for big type of financing for anything above $2,000, we want to hand the decision over to a specialist and audit trail.

### ⏱️ [02:20 - 03:10]

So who decides on what and which inputs? Again, so that we have a decline and we can be replaying the decline for the regulator in case the regulator is asking us why was this person declined and is your model responsible? So all these could be reasons of why we would have a human in the loop. So a good design is confidence-based routing. So the idea is that the system will decide on its own whenever it's confident and a person will decide the rest. This way the errors are prevented where they're likely and the efficiency is kept when they're not. And so if you just have review everything, it's not efficient. If you sample afterwards, there's no prevention and disclaimer doesn't help either. So here is the example for our model. We say that and for PayLater, we have 70% of the applications decided in seconds because we have the confidence above 70%.

### ⏱️ [03:10 - 03:35]

But then for the decisions where the confidence is below 70%, we're going to give it to credit specialist who will look at it. The benefits of this is that we can feed back this decision into our training data for a future retraining of the model for it to improve. All right, that's it. We've seen humans in the loop for AI systems, where they're helpful and when to use them. I hope you liked it and I will see you in the next lecture.
