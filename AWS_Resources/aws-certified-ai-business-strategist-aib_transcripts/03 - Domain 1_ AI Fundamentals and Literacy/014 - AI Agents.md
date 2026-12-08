# AI Agents

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 014  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129371)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's talk about AI agents. So it's an AI system that is going to interpret a goal and plan the steps to act on them without having a person, a human, check each step. So it has four capabilities. The first one is that it has autonomy. It will decide the next step on its own. Then it's allowed to use external tools. So APIs are ways to call other systems or just to use other systems. It can run orchestration. That means that with orchestration, you have multi-step workflows. So do the first thing, then do the second thing, then do the third thing and so on. It can do all these steps at once. And then agent to agent communication, meaning it can decide that another AI agent is going to be well versed at doing something and interact with it and send to the other agent some work.

### ⏱️ [00:49 - 01:35]

So AI agents are a big thing now in the AI world. They're becoming more and more autonomous, more and more powerful, and they're used for a lot of automation. So the exam will ask you to understand when an agent is going to be suited or not. So four kind of AI solutions we are going to look at. An assistant. An assistant is not an AI agent. It's just something that replies simple questions. So what is a refund policy, for example? And then the assistant is going to give you an answer. The dashboard is going to give you a view. How many refunds were done this week? So you see a graph, that's a dashboard, that's not an agent. A predictive model is going to give you a score, meaning is this refund request fraudulent?

### ⏱️ [01:35 - 02:18]

So this model is going to say, okay, this refund request looks like it's a fraud and gives you a score, a bad score. This way it's flagged for a human review. But an agent will take an action and do an entire process. So the agent will act on its own without a person approving each step. So here, the agent can read the order that was placed, check the policy, issues the refund, and then email back the customer. So it can do multiple things at the same time. So an agent can leverage predictive models, it can leverage dashboards, it can leverage assistants, it can leverage a lot of things, but it's going to be used whenever there's autonomy and multi-steps.

### ⏱️ [02:19 - 03:06]

So how do we know if it's an agent or not? Well, the question is, does the system need to act on its own without a person at each step? If it's no, then we need a simpler solution. As we saw before, it could be an assistant, a dashboard or a model is going to be enough because it's cheaper and also easier to govern and explain. But yes, it's an agent. Then it's great. We have a lot of power in our hands, but we need also governance to make sure that we have governance around this new autonomous system and that's around domain three. Three things though that do not make an agent, if it speaks natural language, it could be an assistant. If it's grounded in your company content, if it pulls content from your documents internally and we'll see RAG in a few lectures, then it's not an agent.

### ⏱️ [03:06 - 03:32]

It could be also an assistant that's going to give you information about your data. Or if it's being built on a foundation model, on a model, like for example, for any kind of GenAI assistant, again, it could be a GenAI assistant. Remember, whatever makes an agent is the fact that it can act on its own, do multi-steps workflow and does not need a person at each step. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
