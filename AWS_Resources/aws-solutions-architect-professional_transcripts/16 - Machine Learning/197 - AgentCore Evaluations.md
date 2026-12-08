# AgentCore Evaluations

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 197  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881945)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's talk about AgentCore evaluations. So we want to understand if our agent is still behaving well after a change and in production. So we need to score our agent quality based on the traces. So we have several ways to do this. We can use an evaluator, so a built-in one such as the LLM-as-a-judge where LLM will be able to judge the output of the agent, or we can have a custom, or we can have code-based using Lambda. And so we can run this on demand. So we create a test set, a golden test set. And then we have a gate in our CI/CD pipeline where we check the on-demand evaluation. And then if the scores are okay, then we deploy this change in production. But also you may want to monitor production itself using AgentCore evaluations.

### ⏱️ [00:46 - 01:30]

And so for this, we will sample live session, maybe 10% of the evaluations are going to be sampled and then in case there is an issue with the quality of it we can trigger a CloudWatch alarm. So what are the differences between Bedrock evaluations and AgentCore evaluations? Well for Bedrock evaluations it is for scoring a model itself. So you look at the model, you look at the prompts, you look at the answer or you look at the knowledge base and you evaluate based on the data set before deploying your models. So this is good when you want to pick which model is best, which prompt is best, or which knowledge base is best. For AgentCore evaluation, here we look at the agent's traces.

### ⏱️ [01:30 - 01:47]

We look at the tool choice they made and the task completion. It's on demand or we sample it from live sessions in production and the question we answer is, is my agent using its tool right? Alright, so that's it for this lecture, I hope you liked it and I will see you in the next lecture.
