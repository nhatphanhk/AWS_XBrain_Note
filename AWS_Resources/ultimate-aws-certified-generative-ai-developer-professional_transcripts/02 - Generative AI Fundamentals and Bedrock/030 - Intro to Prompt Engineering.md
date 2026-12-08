# Intro to Prompt Engineering

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 030  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53542985)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Generative AI tends to say the word delve a lot for some reason. So let's delve into the world of prompt engineering, shall we? What is prompt engineering? Well, how you ask? A generative AI system matters a lot, right? So when you're dealing with generative AI and chat applications in particular, you need to ask it for what you want and how you ask matters. The more detailed you are, the better. The more the way you ask. It can really influence the result that you get. And that's what we call prompt engineering. Just the, uh, the art and science of asking the right way to the AI. Some of the benefits of effective prompting include boosting the model's abilities and improving safety. So by asking things the right way again, you can get better results out of the model and maybe get it to do things you didn't think it could do.

### ⏱️ [00:43 - 01:41]

And if you ask just the right way, you can also improve safety. You can prevent it from telling you to do the wrong thing. You can tell it to not leak sensitive information, things like that. If you just make sure you specify that in your prompt. It also allows you to augment the model with domain knowledge and external tools without changing the model parameters or fine tuning. Now, this is getting a little bit, uh, into a gray area of what I would call prompt engineering. What they're talking about here are specific techniques like retrieval, augmented generation, or Rag for short and lmw agents, and I'm going to talk about that later on in the course in the context of Amazon services for generative AI, because it'll make more sense there. But what they're talking about here is basically at a high level, taking your own documents, your own databases, your own data stores, storing that in a very specific way that's friendly to generative AI, and then using that to retrieve contextual information about your question and including that in the prompt before it sends it into the actual large language model or what have you.

### ⏱️ [01:42 - 02:25]

So in a way, it's cheating. You know, it's taking your original prompt, looking up relevant information from an external data store, and then combining all that together into a final prompt that's actually fed into the model itself. When we talk about external tools, it's a similar idea, but a little bit different. So in addition to having external information, we might have external functions or capabilities that we introduce into the system. So we can tell through the prompt or the set of prompts that the system has. Hey, I want you to answer this question. And by the way, if you need to figure out what the current weather is in a given city, you can use this bit of code over here to do so, and that will allow you to access some external service to get that information, or if I need to, like, retrieve some internal information through an internal service.

### ⏱️ [02:25 - 03:10]

Here's a function you can call to actually get that information in real time. And under the hood, the AI can actually go back and forth and say, okay, this person is asking for this information. I have this tool at my disposal that might be useful. Let's go get some information from that tool as well, and then combine all these responses together into a final response. Again, I'm not sure I would call that prompt engineering, but they do lump that under this category in the AWS training material. I'm personally going to put that off until we talk about the actual service implementation, because I think it will make more sense. But that's what this is touching on retrieval, augmented generation and LM agents. Another benefit of effective prompting. And this is getting back to just plain old prompt engineering in my opinion, interacting with language models just to grasp their full capabilities.

### ⏱️ [03:10 - 03:31]

So sometimes you just got to play around with them to figure out what they can do, what they're good at and what they're not so good at, right? And obviously, the end result, what we're trying to do is achieve better quality outputs from our AI system through better quality inputs. So garbage in, garbage out. The converse is true. You know, if you put in a good prompt, you're much more likely to get a good answer from a generative AI system.
