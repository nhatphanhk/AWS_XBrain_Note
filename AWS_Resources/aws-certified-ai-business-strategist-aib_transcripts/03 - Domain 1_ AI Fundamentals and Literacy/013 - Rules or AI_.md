# Rules or AI?

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 013  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129369)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:53]

So now, let's talk about rules. Rules are not AI. Rules are a bunch of rules to apply to your data set. So how do we decide if we should use rules or AI to make a prediction or classification or so on? The question is can you write down the correct answer in advance, and will it stay true? So if you are a set of rules to apply, and they will stay true forever, and you can write them down as in if the customer is over 40 years old or if the customer is a male or is the customer na, na, na? Then you can use rules because the logic is going to be known and fixed. Only a few variables will matter, and the inputs are structured. If you're looking at learning a pattern from data, and you look at a bunch of customers, and they're learning, and their purchasing habits, and you're trying to, for example, group them together, then we don't really know what is the pattern, and what is the rule.

### ⏱️ [00:53 - 01:51]

Therefore, we have relationships that are shifting, too many interacting variables, and the inputs could also be unstructured. Therefore, we should use AI. So rules are great, why? Well, because they're cheaper to build and to run, because you just write them down, and you run them. The AI has a building cost, a running cost, and a monitoring cost. The rules are easy to explain. You just read the rule and you say, "Well, if the customer has this and that and so on." So you can explain them. To explain what an AI model does, it requires extra tooling. The results are going to be identical every time. So if you have the same rule set and the same input data, you're going to have the same output, but it's possible that your AI model, for example, gen AI models are probabilistic, and they vary and you can ask it twice the same question, you may get different answers, and there is no drift,

### ⏱️ [01:51 - 02:37]

so no monitoring and no retraining needed for your rule. So you can keep them forever, but your AI model may need to be monitored and may need to be retrained. So if you make a wrong choice, obviously, it's going to cost money and fail differently. So if you choose AI where a rule would have been great, then you're paying for an amount of complexity that you don't need. It doesn't mean that AI will not work at your task. It just means that you are paying a lot more, and you're creating complexity, and if you use a rule where the pattern is complex, you have brittle logic because it becomes very fine-grained and endless exceptions, and so you keep on adding rules, and there is a infinite kind of like rule sets, and it becomes very hard to explain.

### ⏱️ [02:37 - 03:30]

So making sure that you know whether to use a rule or AI is very important. So here are some examples that sounds like you could use AI, but only use rules. So it's automation. Well, if you automate something, rules can automate things, too. If the volume of data is huge, well, the rules can scale as well. Huge volume is not a reason not to use a rule. If you have data in five systems, that's okay. You just have to integrate the data, and then you can have a rule. If the user wants an explanation in plain English, we may think that we want to have a generation of, you know, data here, but, no, actually it's just a display feature, a user interface feature, and so, therefore, you have the rule to create the output, and then you display the output thanks to a UI which gives the people a description.

### ⏱️ [03:30 - 03:56]

So the only question you should ask yourself for rule versus AI is there a pattern to find, and do you know that pattern in advance? If you don't know that pattern in advance, and you need to find it, you want to have AI. If not, you know the rules to apply to your data set, then a rule. So that's something the exam will test you on. All right, that's it. Should be enough now. I hope you liked it, and I will see you in the next lecture.
