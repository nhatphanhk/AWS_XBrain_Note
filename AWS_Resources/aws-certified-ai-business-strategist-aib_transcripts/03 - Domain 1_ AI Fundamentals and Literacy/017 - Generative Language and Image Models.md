# Generative Language and Image Models

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 017  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129379)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So let's do a deep dive into generative language models. So we usually interact with an LLM, it's also a large language model, by giving a prompt. So you have your prompt, for example, what is AWS? And then the model will leverage all its existing content it has learned from to generate new content. And so it gives you the answer around what is AWS? And it's non-deterministic. That means that the generated text you have will be or may be different for every user that uses the same prompt, or even the same user with the same prompt, you may have a different answer. So it's non-deterministic. Here, I asked again to the same model, "What is AWS?" And I have a slightly different answer.

### ⏱️ [00:43 - 01:28]

They're both correct, they're just different. So how does it work to and why is it non-deterministic? Well, whenever a language model is going to generate a sentence, it's going to evaluate a list of potential words alongside probabilities for the next word. So, for example, "After the rain, the streets were," and then you have different options, for example, wet with a 40% chance, flooded with a 25% chance, slippery, empty, muddy, clean, and blocked. And so it's going to have different probability and choose one based on that probability with an algorithm and it's going to be selected at random. And so it starts to fill the sentence this way.

### ⏱️ [01:28 - 02:11]

Now, obviously they're more and more complex, but you get the general idea. That's why you have some probability behind it. So now say that the word that was chosen is the word flooded with a 25% chance. So then we have "After the rain, the streets were flooded." And again, you have new words are coming through. So we have and, with, but, from, until, because, and even a dot, right? And again, you know probability, what is going to be the next word? Maybe it's going to be with, and so on. And so this is why when you ask twice the same question to a GenAI model, you get two different answers. You can also generate images from text prompts. So that means what is a prompt?

### ⏱️ [02:11 - 02:56]

Well, it's a sentence that you use to give inputs to the model, usually a sentence in plain English or whatever language you're in. For example, here, generate a blue sky with white clouds and the word hello written in the sky. And this is what you get. Why? Well, because it learned from a bunch of images and it understands your prompts. And so we have the basic understanding of generative models. You give them a prompt that is a question, a sentence, and then it's going to generate something, but it's never going to be looking twice the same even for images because there is a probabilistic component behind it. All right, that's it for a high-level overview of generative models but it's going to help us for the next lecture, so I will see you in the next lecture.
