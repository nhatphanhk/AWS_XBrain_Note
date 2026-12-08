# Bedrock – Guardrails

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 191  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881929)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now let's talk about guardrails in Amazon Bedrock. So guardrails allow you to control the interaction between your users and your foundation models. So you can set up guardrails to filter undesirable and harmful content. For example, say we have Amazon Bedrock and we set up a guardrail to block any kind of food recipes, and the user is using your model and saying, "hey, suggest me something to cook tonight." Then Amazon Bedrock will respond, "sorry, this is a restricted topic." This is because we have set up a guardrail to block this topic. Of course, maybe you don't wanna block food recipes, but something a bit more relevant to your business. You can also use guardrails to remove any personally identifiable information or PII, to make sure that your users are safe.

### ⏱️ [00:48 - 01:31]

You can also enhance privacy, and you can reduce hallucinations. We'll see what hallucinations are later on in this course. But the idea is that you wanna make sure that the answers are safe and sound and that they're not just invented of the block. So guardrails can help you with that. You can also create multiple guardrails and multiple level of guardrails. And you can also monitor and analyze all the user inputs that will violate the guardrails to make sure that you have set the guardrails up properly. So how do we pick the right policy in guardrail? Well, here's an example. If you have hate, insult, sexual or violence, build a content filter. If you have a jailbreak or prompt injection, use a prompt attack filter as a guardrail policy.

### ⏱️ [01:32 - 02:22]

If you have a subject such as an investment advice you want to just ban, then you use denied topics and you describe in plain words what you don't want. If you want to just remove some exact words such as your competitor's name, then you have your words filter. If you want to remove PII data, then you have a sensitive information filter. Or if you want to remove anything made up or wrong logic, then you would use a contextual grounding or automated reasoning. So each policy is going to check the prompt and the responses and this applies to any model via the ApplyGuardrail API. So here is an example for a sensitive information filter to mask PII data out of prompts and answers. So you have some built-in types such as the names, emails, phone, credit card numbers and so on and you can build your own filter thanks to regex.

### ⏱️ [02:23 - 03:07]

So you choose what you want to do with this guardrail. So either you block the message and it will say, sorry, I can't share that. Or you mask the value. For example, from call John at this number, it just says call name at phone. Also, you can just run this as a detect only. So it does nothing, it does no reduction, it doesn't block anything, but it's going to be reported in a trace. So here is another example where you want to have contextual grounding and automated reasoning. So you want to catch answers that are going to be made up or that break your rules. So here is an example for contextual grounding. You ask yourself the question, is the answer backed by the source and is it on topic? And it's going to give a score. If the score is below your threshold, then the answer is going to be blocked.

### ⏱️ [03:07 - 03:50]

But if the score is above, it's going to be sent. So the idea is that you want to make sure that whatever the model is saying is not an hallucination. It is verifiable in the sources. You can also set automated reasoning. For example, you check answers against rule from your policies. So you set the rules in your policies and say, well, it turns out that this answer is valid or invalid against the rules that I've built from my HR policies or my terms or conditions and so on. So this allows you to really make sure that Bedrock is saying things that are correct. And this runs at runtime against every request. So that's it, just a short intro to the guardrail. I hope you liked it and I will see you in the next lecture.
