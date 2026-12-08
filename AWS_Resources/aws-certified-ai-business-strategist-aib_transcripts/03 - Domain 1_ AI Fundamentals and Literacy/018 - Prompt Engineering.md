# Prompt Engineering

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 018  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129381)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now, let's talk about prompt engineering. So prompt is the input we give the model, and we saw that the model will give us a response, but the response can have variation due to the probabilistic aspect of Gen AI. And so therefore, we want to do prompt engineering. That means shaping the prompt to get the tone, style, and focus we want. And this could be done on specifying the task, the context, examples, and material to work on. So here a prompt could be the task, summarize call for a manager. The context is that the audience is going to be for a summary, the sales team, and I want three bullets only. Here are good examples of a good summary, and here is the call transcript, the material.

### ⏱️ [00:45 - 01:39]

So here, the cool thing about the prompt is that we don't change anything to the model. We just tell the model what we want exactly, and that is the cheapest way we can do it. So there are four principles to good prompt engineering. Number one is to be specific about the task and the output form. Number two is to supply the context that the model is lacking. What is the audience? What are the constraints? What are the definitions? And then examples, when the format matters. Here's what you want. So three to five examples that will fix voice and the formats. And then also, change only one variable at a time for a reasonable prompt and not a lucky one. So for example, you want to improve the output, maybe only change the examples or maybe only change the context or the task, but don't change everything at once because you're not gonna be good at becoming a good prompt engineer.

### ⏱️ [01:40 - 02:24]

So let's take an example of what is a simple prompt versus a full prompt. We give it a call transcript and we just say, "Summarize this call." The result is going to be probably a long generic summary in a different shape every time, addressed to pretty much nobody. Well, because yes, if you ask someone to summarize the call, sometimes someone will reply in the streets one word and someone will just talk for ages. So we wanna give a full prompt, which is, "Summarize this support call in three bullets." I want the problem, what was done, and the next step. And what is the context? Well, the reader is going to be the sales manager and that person only has 30 seconds. So use plain words and no ticket IDs.

### ⏱️ [02:24 - 02:50]

And here are two summaries in the format that I want. Finally, here is the call transcript. Now, of course, the result is going to be three bullets with the same shape every time written for that specific sales manager. So, hopefully you see the value in prompt engineering and the leverage we get over the output from a model by just shaping the prompt. All right, that's it. I hope you liked it. And I will see you in the next lecture.
