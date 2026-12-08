# Low-Rank Adaptation (LoRA) - How Fine-Tuning Works

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 012  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53542843)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:54]

Let's talk a little bit more in detail about how fine tuning works under the hood. So a popular approach is something called lora or low rank adaptation. It's been around for a while. So rather than retrain the entire model from the ground up, whenever you have new information you want to train it on. It's much more efficient to just kind of slap some extra information onto the side of the model, if you would. So what do we mean by that? So we're going to add some what we call low rank matrices to the model at the attention layer. Usually that probably doesn't mean anything to you. So let me explain that real quick. So self-attention is kind of the breakthrough that made large language models take off a few years ago. And there was this paper from Google called Attention is All You Need at a very high level. The way it works is that there's this layer of these large language models down toward the bottom that understands how the different words in your sentences or your phrases relate to each other, and that's how it understands the context between those words and what you're trying to do.

### ⏱️ [00:54 - 01:39]

So that is kind of the heart of how this all works. And by just adding a little bit more extra information to have some extra training on that layer. It turns out we can do a pretty good job of expanding these existing models and fine tuning them for more specific applications. Now, we might be tacking this on to other parts of the model as well. Just attention weights is the most interesting part. Okay, now I'm not going to get into the math of how all this works, because the exam certainly doesn't expect you to know that. But by low rank, we're just referring to the complexity of these extra matrices that we're slapping onto the side of the model. All right. Now, at inference time, after we've actually trained these new matrices that we've added into our underlying model through fine tuning, all we have to do is add these fine tuned weights that are off on the side back into the base model.

### ⏱️ [01:39 - 02:19]

And that's what this little diagram on the side is illustrating here. So you know we have base input coming into our model at inference time. We have the pre-trained weights from the base model. We also have our fine tuned weights on the side there. All we've got to do is add them together before we actually start generating the output. Okay. So very efficient way of going about it. The base model itself has remained unchanged. We've just kind of tacked on some extra information onto the side that's used at inference time. So obviously this is going to be a lot more efficient in terms of storage, training and inference. We don't have to go back and rebuild an entire large language model from scratch, because those things are huge, right? You don't want to be paying for that. We can just pay for these extra bits of training that we're kind of slapping onto the side there.

### ⏱️ [02:20 - 02:55]

And the important distinction here is that I'm slapping them on to the side and not onto the top. All right. So that's a different way of doing fine tuning. Another approach is called an adapter layer where instead of like having these extra matrices that are kind of alongside these different layers of the model, we just slap another layer on top where we're kind of embedding all of our fine tuned information as sort of an afterthought after the whole thing. That works too. Laura tends to work better. Okay, so that's low rank adaptation or lower for short, a mechanism for fine tuning a foundation model without discarding the whole foundation model altogether.
