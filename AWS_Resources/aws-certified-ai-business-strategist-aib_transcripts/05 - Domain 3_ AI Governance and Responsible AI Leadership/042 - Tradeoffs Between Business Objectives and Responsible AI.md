# Tradeoffs Between Business Objectives and Responsible AI

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 042  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129441)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So when you implement responsible AI, you're going to have a few tradeoffs to do against your business outcomes. Let's have a look. First of all, accuracy versus explainability. So a model that predicts best, they're usually the hardest to explain. On the contrary, if you choose a very simple, explainable model, usually we'll lose a few points of accuracy. Speed versus safety. So a human review, a grounding check, or a filter will add time and cost to every decision, which make it slower. Personalization versus privacy. The more personal data a model sees, the better it tailors but also the more it exposes and it could be a privacy issue. A business objective usually sits on one side.

### ⏱️ [00:42 - 01:32]

Launch faster, predict better, and personalize more. The tradeoff is not necessarily a sign of bad design. It's a normal situation and it has to be decided, not discovered. So how do you resolve this tradeoff? You name first the two principles in tension explicitly that we saw, for example, and you let the context decide which one is non-negotiable. Sometimes you have a regulatory obligation, physical or financial safety, or a legal right that makes something non-negotiable. And on the other hand, if there is a low-stake internal tool, nothing is non-negotiable there. Add something that keeps both, or rather than abandoning one. For example, you could add and create an explanation layer, even a model that tries to explain things, review step or data minimization.

### ⏱️ [01:32 - 02:15]

And so when you have a decision, you make it by the accountable owner and you write it down to make sure everything is traced. So the exam will never ask you which principles matters more in general. Every question is going to give you a context and you let the context decide what is the tradeoff and how you resolve it. So let's go through an example of this on CozyCo PayLater. So we have a tension, accuracy versus explainability. Right now our 94% accuracy model cannot give the reason for the decline of an application. And so the context makes this non-negotiable because you have consumer lending rules and they require a reason for every automated decline.

### ⏱️ [02:15 - 02:59]

So explainability is not optional here. So how can we keep both? How can we keep the accuracy and also have explainability? Well, we create an explainable model, which could be its own AI project, or an explanation layer on top of the current one to give a reason for decision. Maybe we'll drop the accuracy a little bit to 92%, but that is acceptable. And we submit this idea to the council of our company for responsible AI. It accepts this 92% with the reasons over the 94% without reasons, the CFO is the owner of the decision, and now we have a delay of six weeks but at least we are more in line with the lending rules, the regulations, and we have responsible AI.

### ⏱️ [03:00 - 03:03]

So that's it for this lecture, I hope you liked it, and I will see you in the next lecture.
