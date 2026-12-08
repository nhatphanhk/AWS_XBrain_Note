# RAG, Fine-Tuning and the Adaptation Ladder

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 019  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129383)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about two very important concepts in GenAI. The first one is RAG, or retrieval-augmented generation. So this allows a foundation model that is the model used for your basis of your generation to reference a data source outside of the training data that was used to build the foundation model. So the reason is the model is going to be getting that data elsewhere. So we need to have a RAG when there is fresh data that is needed to be fed into the foundation model without retraining the model itself. So we have a user, and the user is going to ask a question, who is the product manager for John?

### ⏱️ [00:44 - 01:29]

Now, the model may not know this, but the model may be smart. And so it knows that, well, there is a knowledge base where it can get this information. So we're going to search inside that knowledge base for the relevant information, and the knowledge base is going to say, "Well, I'm looking for John product info, and so here's the support contacts, here's the production manager, the product manager, the engineer and so on." So we're going to get a bunch of data around John, and we're going to add this information to the query. Both these things are going to be combined, whatever was retrieved from the knowledge base and the initial query. And this is going to go, again, into our model, our foundation model.

### ⏱️ [01:29 - 02:15]

So it's going to be called an augmented prompt, but this is transparent for the user. The user doesn't see it. We just set up our system to be able to fetch that data into a knowledge base whenever necessary. And so now of course the foundation model, when it sees the query, who is the product manager for John? And it sees the John info, at the same time, it says, well, very simple, Jesse Smith is going to be the product manager for John. So this is why RAG is so powerful. We can also, the second concept is to fine-tune a model. So here, instead of using the foundation model and something external, we're going to adapt and fine-tune a copy of our foundation model with our own data and our own behavior directives.

### ⏱️ [02:16 - 03:09]

So here, foundation model plus your own data source will give you a custom fine-tune model. So fine-tuning is heavy because it will change how the model is explained, computed and stored. So it's going to change the weights of the base foundation model. This is a costly and compute-intensive one-time operation because you have to re-compute, recreate a new model. The use case is that, for example, you want to create a chatbot that is designed with a particular persona or tone or geared towards a specific purpose and you really need to fine-tune that model. Or when you have training using more up-to-date information than what the previous model accessed and you don't want to use RAG, or if you want to train with exclusive data so that the model becomes better, thanks to your exclusive data, for example, historical emails or messages, records from customer services and interaction and so on.

### ⏱️ [03:09 - 03:55]

And if you have a very targeted use case, categorization and assessing accuracy. So the question between RAG and fine-tuning comes from one question. The question is, does your model need new knowledge or a new behavior? If it needs new knowledge all the time, because if we just use the model only, they're going to get stale and so simple. What happened yesterday in the world? Well, the model won't be retrained every day, right? So we need RAG because we need to have new data, not more training. The model is smart, but we need new data for that model. So here, RAG is going to be useful, for example, whenever you want to get the latest policies in your company, when you want to know about the new catalog of information, when you have a change procedure.

### ⏱️ [03:55 - 04:40]

So as a general rule, you know that facts do change, so retrieve them using RAG. Don't retrain the model on them. And sometimes, you have the right facts, but the wrong format. So maybe fine-tuning is going to be good here. So it's best for when you want to adapt the tone, the format or from some specialized tasks. And first we should use prompt engineering, but then if it's all wrong, fine-tuning. So how do we improve a GenAI answer? Well, we have three levers in increasing cost. The first one is prompt engineering. We change the instructions, it's cheap, it's immediate, and we saw how to write a good prompt. The second one is grounding, or RAG. So grounding is also a term you will see at the exam for RAG.

### ⏱️ [04:40 - 05:19]

Here, we give the model the document it needs whenever we have an inference, at inference time. A bit more expensive. You need to set up that knowledge base and set up the RAG, but it's a very good solution. Finally, you have fine-tuning, and this is a more expensive solution, way more expensive, but you're going to profoundly change the model and maybe this is what you need and what you want. But always start with the prompt engineering and see how far you can go. And remember, whenever you have stale data, the answer is always going to be grounding, or also called RAG. All right, that's it. I hope you liked it, and I will see you in the next lecture.
