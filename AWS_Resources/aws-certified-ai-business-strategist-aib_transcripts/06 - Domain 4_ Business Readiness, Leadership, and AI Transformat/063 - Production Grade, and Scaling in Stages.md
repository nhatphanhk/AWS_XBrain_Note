# Production Grade, and Scaling in Stages

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 06 - Domain 4: Business Readiness, Leadership, and AI Transformation  
> **Bài giảng (Lecture):** 063  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129485)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now we have a pilot and it works for a few internal users and we want to put this in production. And we may say, "Well, let's just put it in production and we're good to go." No, there are a few things to consider. Number one we saw is governance. Need to make sure you classify the risk, you name your owners, you identify obligations, and you write your oversight rules. You also need to know that the operations are going to be good. So someone is monitoring the AI solution, is going to respond to any issues, will support it and will maintain the AI solution. You need to make sure you have reliability at volume. So it needs to work consistently at the business volume and scale and respond within the response time for anything the process needs. The occasional failure is no longer tolerable because you need to make sure that everything is working reliably in production.

### ⏱️ [00:48 - 01:30]

And then funding. All this will cost money and a business that has paid as we saw only for the build has not paid for production. We need to be able to pay for the running cost of the solution in terms of running it, but also maintaining it. So the common and most expensive error is to treat the move to production as a deployment step. No, you need to make sure you have production readiness. That means you need to make sure you're reliable, you're secure and you have best practices for operations and also bring observability, for example, to your GenAI system. You need to ensure the model is performant, the usage and the response quality are always going to be tracked and monitored as well. So let's talk about failure.

### ⏱️ [01:30 - 02:17]

So if a pilot is failing, it just hurts the pilot. But if you have a scale system in production that has a failure, then it's a bigger problem. So you need to have continuity in place. That means to be able to fall back, roll back, have parallel operations in case the model stops working and understand that there's a real risk of failing after the old process was retired. So making sure that the new process is working as it should. You need to understand that there is a performance requirement at the new volume at scale. You have dependencies in both directions. You need to make sure you have capacity for the people and the support model and make sure you understand the cost at the enterprise scale, including the human oversight. You need to understand sometimes that scaling a project will bring regional variation and also regulatory constraints per function.

### ⏱️ [02:17 - 03:00]

Finally, you need to make sure of the technical performance of the solution at the enterprise scale. So the thing you want to do is to roll out in stages and keep a way back. So we deploy it for the team one, then we deploy it for team two and three, but we keep a manual desk in parallel for four weeks to make sure that the solution is adopted and we have a fallback in case things go south. And then for the returns team, again, we're going to deploy it, but first we need to make sure we have the data quality in place to make sure that the order number is carried across. So anytime you do deployment, make sure you have a way to roll it back and have a parallel way of handling the process in the meantime while you make sure everything is working out.

### ⏱️ [03:00 - 03:33]

So you don't want to switch everyone at once. That gives you maximum exposure, but also maximum risk. You don't want to deploy and then react to the complaints afterwards. So the users become the detection, but an unhappy user is never a good thing for business. Or you don't want to wait for a guarantee, it never comes. So you experiment, you deploy, you have your risk aversion, your fallback in place, and then you monitor and you make sure everything is in place to scale your initiative. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
