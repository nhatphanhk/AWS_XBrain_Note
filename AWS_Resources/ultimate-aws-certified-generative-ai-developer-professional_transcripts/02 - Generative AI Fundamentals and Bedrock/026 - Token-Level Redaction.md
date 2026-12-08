# Token-Level Redaction

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 026  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53543091)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So what if guardrails aren't enough? You know, they're pretty fancy and fancy sometimes means it's complicated and complicated. Sometimes mean it doesn't work all the time. So sometimes you want something a little bit simpler just to be safe. And that's where token level redaction comes in. So you can build a token level redaction system around your larger system to filter stuff out before it even hits your model at all, or at the output, you know, right before it hits your actual end user. It's kind of another layer of defense there, if you will. So it allows you to have a filter that filters out the input going into your system. And if somebody is asking you to do something you don't want to deal with right up front, you can say, nope right then and there, don't even hit your model at all. And if something happens to slip through your model, maybe you can catch it at the last minute instead of not catching it whatsoever.

### ⏱️ [00:42 - 01:24]

Now, I'm not really talking about tokens like tokens within the actual underlying transformer model of your foundation model. Here we're just talking about filtering the the text coming in and out of the system really on a word by word basis. How does that work? So one way would be to have a lambda function that implements a pre or a post-processing handler around your inference endpoints. So when you're deploying a generative AI system, you have an inference endpoint that actually faces the outside world, right? So that might be on bedrock. It might be on SageMaker. But we can define these pre and post processing handlers to implement this token level redaction if we want to. So we might have a lambda function that serves as a filter on the input and the output side. And what it does is up to you.

### ⏱️ [01:24 - 02:04]

So you could do something simpler and just do something with pattern recognition, like with a regular expression that says, here's a list of naughty words that I want to filter out. It might be that simple. Or maybe you want to identify a sensitive information using something more fancy with named entity recognition. You might use Amazon Comprehend for that, for actually identifying more sensitive information in a slightly more robust, but again, more complicated manner. Again, it's just another layer of defense there that guardrails might miss potentially. Token level redaction just kind of filtering the input and output directly. And if you want to do things even more robustly, you could also do this as as you're ingesting data into your system for training or populating your vector stores.

### ⏱️ [02:04 - 02:09]

So these same filters might be useful for filtering the data that you're ingesting for this system to.
