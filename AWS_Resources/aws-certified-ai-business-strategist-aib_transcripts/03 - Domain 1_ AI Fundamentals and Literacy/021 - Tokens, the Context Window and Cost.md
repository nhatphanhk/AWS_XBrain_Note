# Tokens, the Context Window and Cost

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 021  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129387)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's learn about the concept of tokens and the context window. So what is a token? The token is the unit that the model will read and count. It's a piece of a word. So let's take an example of a sentence which is the strategist evaluates AI initiatives. Well, it's five words, but it's going to be seven tokens. Why? Well, there is whenever you send an input to your model, a chopping that will happen to create these tokens. And so you don't have control over this, but basically you can have more tokens than words. And these tokens are measuring the capacity. So your model has an upper limit of how many tokens they can fit into one request and also the cost.

### ⏱️ [00:49 - 01:34]

The more tokens you have as an input and an output, the more you're going to pay. Now the context window is the maximum number of tokens in one exchange because it's an exchange, it's a budget shared by the input and the output. And so it turns out that the context window can be huge. For example, the newest models can have up to 1 million tokens. And so everything will count as an input and an output. So not only the instructions, for example, your sentence, your prompt, but also any examples you may have, any data you may have around, retrieved documents, any conversation history will also go into the context window as well as the output answers.

### ⏱️ [01:34 - 02:19]

They will go as well into the context window. So as you can see, very quickly, things can add up. And so what could be in the context window? Say we've typed 12 words, but somehow we look at our bill and we saw that the model received 3,900 tokens and we may be surprised. Well, it turns out that everything the application adds around the question will count against the same window. So the question was very easy. Can I return a sofa after 20 days? Maybe this was 50 tokens, but then six times, the last six inputs and outputs, the last turns of this conversation will be added. That's 1,050 token. Maybe two documents have been retrieved using RAG that match the question.

### ⏱️ [02:19 - 03:02]

It's another 1,500 tokens because we need two policy pages to answer the question. Maybe examples of good answers as well, 900 tokens. And finally, a system prompt. So it says that you're a support assistant, be concise, and cite the policy. And so for that is adding up to 3,900 tokens inside of our inputs. So it's important to know that a lot of things can go into the context window. And because we have a maximum size for a context window, there can be a capacity problem. So say you have a small context for now, you start a conversation and the context window is big, so therefore all the context will fit within the context window.

### ⏱️ [03:02 - 03:51]

And so there will be some part of the context window that'll be unused. That's fine. And then you keep on going and you chat more with the model, and the context is getting fuller and fuller and fuller up to the point where the context window is the same size as all the data you've had exchanged so far. But then you keep on talking to the model and then what happens is that, well, the context window cannot be as big as possible, so it's going to start you know dropping to the bottom. So the model will only read part of the context, and then there's going to be an earlier part that's going to be cut off or forgotten. And it turns out that once this is passed to the model, you will start noticing that maybe the answer was missing some information that was cut, or the quality will drop.

### ⏱️ [03:51 - 04:38]

And so that is a symptom of a capacity problem. So whenever you have earlier turns in the long conversation that are forgotten or poor answers on long documents or answers cut off mid-sentence, this is a capacity problem. And so if the problem though tracks with the length, so if you have problem as the conversation gets bigger, it is a capacity problem, not a content problem. And the fix is to manage what fills the window. So sometimes you can, for example, summarize the history of the conversation that's called compaction and you can reduce the size of your context or you can retrieve less data from RAG and again, you can manage the window this way. But usually you can never increase the size of the context window that is a constraint of the model itself.

### ⏱️ [04:39 - 05:22]

So how do we compute the cost now? Well, usually you pay per token and you compute every tokens in and token out. And so a verbose prompt is going to be a very big charge on every call. For example, if you have a verbose prompt of 1,200 tokens and a concise prompt of 300 tokens and you do 100,000 times a call a month, maybe you get the same answer quality with the more concise prompt and you're going to save a lot on the bill. So make sure to also look at how many retrieved documents and long histories are done because that cost token as well. And the pricing will affect the cost, but never the capability.

### ⏱️ [05:23 - 05:41]

A cheaper plan does not make the model worse at the task, okay? So by now you should have a much better understanding of what are tokens, what is the context window, and how is cost computed in an AI solution. All right, that's it. I hope you liked it, and I will see you in the next lecture.
