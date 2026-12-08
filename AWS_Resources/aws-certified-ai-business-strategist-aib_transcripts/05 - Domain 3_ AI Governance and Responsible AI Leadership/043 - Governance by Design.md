# Governance by Design

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 043  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129443)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now, let's talk about governance. So, you want to have governance by design. That means that the responsible AI questions are going to be answered while the system is still being planned, not checked at the end. So three decisions are very cheap to change at the beginning of the planning and much expensive later. For example, what data the system uses, what the system is allowed to decide on its own, and how an outcome will be explained. So if you have the phases of a project, for example, idea, plan, build, pre-launch review, and live, as you go alongside in the project, the cost of changing a decision is going to be higher and higher. And so therefore, if you just do a review at the end around responsible AI, then you can only approve, delay, or reject the project.

### ⏱️ [00:48 - 01:32]

And that is very expensive. But if you decide to do a review during planning, you can still shape the system and make sure that your decisions have minimal cost impact. So the governance touchpoints along a project. So not just one review, but many touchpoints. Each stage will have its own job. So first of all, value discovery. You know what the system is for and what it is worth. No governance yet, nothing to govern. Then you plan. So you look at the risk class, we'll look at what that means, the named owner, and the three cheap decisions we talked about, around data, autonomy, and explanation. Then you build and you add controls. Every decision should be logged, escalation rules, explanation, and access limits to the system.

### ⏱️ [01:32 - 02:18]

Then you have the pre-review, the go-live gate. So decision rights, who approves it, who can halt it. We can catch what's slipped from the model, but we cannot redesign. And then finally it's in production. It's going to be serving our users. And then we want monitoring with thresholds and owners that we saw and want to reassess whenever the uses change. So we need to establish a governance body. So we have four functions and each brings something that the others cannot bring. So the business will bring the outcome. The technical team will bring the limits. The legal and compliance will bring the obligations and risk, the tolerance for our solution. So altogether, they are a good team for a governance body, but we still need one owner per system.

### ⏱️ [02:18 - 03:03]

And here the owner is going to be the CFO and that person has the authority to approve or halt any decision. If you have the same people without the owner, it's just a committee that will discuss, but no decision will be taken. With the owner, you have decisions. Now, the depth of review is going to follow the risk class of your AI solution and we'll define how to define the risk class in a future lecture. And to model the structure, we can use the ISO/IEC 42001. Remember, this is the framework that allows you to have governance around AI. And the AWS CAF governance perspective. So this is a framework from AWS, and we look at the governance perspective. So, why would these structures work or fail?

### ⏱️ [03:03 - 03:46]

Well, if they fail, you can read a few symptoms. For example, decisions stall with everyone in the room, nobody is accountable. Legal objects once the design is fixed, so a function was missing from the start. Legal should be involved. Your legal department should be involved right away from the start. For PayLater, let's take the example, it was built for five months before the governance council saw it, and then it had to be rebuilt entirely to implement the feature to log of the reason per decline. So here are three structures that look like governance bodies, but they're not, and you need to be able to recognize them. So a center of excellence that will alone approve or reject every AI initiative. First of all, every team must ask for permission and wait for its turn.

### ⏱️ [03:46 - 04:26]

And then the teams by waiting will start using AI tools without asking and you get into the case of shadow AI. So it's not a governance body. Each business unit governs own AI. So again, we have three rule books, no enterprise owner, and you don't have this body made of multiple functions, so no. And deploy first and govern later. That is not a governance body strategy. That is remediation, and compliance cannot be retroactive. So, we've learned about governance in this section, how it's designed, why it's helpful, and when to involve it to make sure we reduce the cost of making a decision in the project. So I hope you liked it and I will see you in the next lecture.
