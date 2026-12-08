# Amazon Bedrock Overview

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 007  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53542833)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

All right, as promised, let's dive into generative AI fundamentals and Amazon Bedrock, which is basically the fundamental service of AWS with generative AI. Now, before we can talk about bedrock, well, what is that bedrock? It's the foundation models that we're building these applications on top of. So foundation models are giant pre-trained transformer models. And we might be fine tuning those for specific tasks. We might be using them as components that we're building larger systems around or agentic systems around. What are some examples. So the one you're probably most familiar with is like GPT, whatever number it is this week from OpenAI, that's a foundation model. So you can build systems around that. Something that's more available within Amazon is Claude from anthropic. You're probably familiar with that as well. Same idea.

### ⏱️ [00:43 - 01:25]

You know, it's this giant large language model that can sound pretty darn intelligent and you can build applications around it. That's the foundation model. On the image side, we have Dall-E from OpenAI, which can be used for generating images. Llama is Meta's or Facebook's uh, offering in the LLM space as well. A deep sea from China. Getting a lot of buzz. So also a good LM good foundation model. And Amazon has its own as well with Amazon Nova and also Amazon Titan. So different models have different strengths. There are different purposes. Um, Jurassic two. You don't really see a whole lot about anymore. It does show off a little bit on the AI Foundation exam, but not so much this one. I don't think that one's more about multilingual large language models.

### ⏱️ [01:25 - 02:13]

So for generating text across different languages. Claude is a more popular one. So that's definitely a popular choice within Amazon bedrock. It's a large language model. You know you're familiar with it if you've used anything like ChatGPT really good one. Good for answering questions. And it's also good at workflow automation. So you might have heard of Claude Code. That's an example of using Claude to actually drive much larger workflows and doing more complex agentic tasks. So it really excels at that sort of a thing. For image generation. Stable diffusion is one option and again, Lama another competing LLM from meta, also a good contender. Amazon's Titan model is more about generating what we call embeddings, so kind of like extracting the meaning from chunks of text so it can summarize text, it can generate text, it can do Q&A.

### ⏱️ [02:13 - 02:56]

But Titan is really more about embedding. So basically translating pieces of text into these large vectors that embody their meaning. And we'll see how that becomes important with retrieval augmented generation in a little bit. Also, Amazon Nova Reels is a cool one that's a little bit more recent. Uh, that's for generating video using AWS. So what is Amazon Bedrock. So bedrock has basically built this abstraction layer around all these foundational models. So that's pretty cool right. So they have a single unified API where you can swap these foundation models in and out and use whatever ones you want. And this is important because foundation models come and go, right. New better ones are coming out all the time. So you don't really want to be coding specifically against any one of them. So that's pretty cool.

### ⏱️ [02:56 - 03:41]

Uh, it allows you to invoke chat text or image models, so it's all multimodal. You can also built it around your own models, your own pre-built models, or your own fine tuned models that you built from one of these foundational models. And the way it works is that, yeah, bedrock has its own costs, but basically there are marketplace. So they're basically being this layer between you and the foundation model and the usage that you have of the underlying foundation model, which might not be from Amazon. Right? It might be from anthropic or from meta or somebody else. They will bill you directly through the Amazon billing platform. So you got to make sure you understand what the actual pricing and costs are for these foundation models you're using, because they will be billing you separately from just raw AWS usage. When I say separately, you're not going to get a separate bill from them.

### ⏱️ [03:41 - 04:26]

It's still going to be part of your AWS bill, but it will be built on its own terms, its own usage through the AWS marketplace. Also, they have this really fancy system in bedrock for retrieval, augmented generation. They call it knowledge bases. We're going to talk about more more about that shortly. And it has some very cool features around LM agents that you can build around these foundation models as well. So they've basically built a standardized API around these models that let you build cool stuff with them. That's what bedrock is, and it's completely serverless. So the really cool thing is you don't have to worry about managing and maintaining servers and keeping systems software up to date and all that stuff, all that's been abstracted away from you with Amazon Bedrock. Also, it has a lot of integration points with SageMaker.

### ⏱️ [04:26 - 05:09]

So if you do want more fine tuned control over how you're deploying this stuff and how you're, you know, tweaking it and tuning it, you can do that from within SageMaker as well. And we have a whole section of the course coming up on that. So bedrock is can be used from a visual standpoint from the console. It also has an API if you want to do things from an application standpoint. So there is a bedrock API endpoint that lets you manage, deploy and train models. You know, fine tune them if you want to. So you can do that through the the console, or you can do it through the API bedrock runtime, probably a little bit more useful from an API standpoint. This is where you're going to be performing inference. So actually calling your underlying foundation models, calling the applications that you've built on bedrock and getting a response back from them.

### ⏱️ [05:09 - 05:51]

So that will allow you to execute a prompt and get a response back, generate embedding vectors, whatever it might be against these models. And there are four main entry points to bedrock runtime converse for basically chatting write converse stream, which is just going to be kind of that real time, uh, feedback that you get as it's generating text invoke model. If you just want to kick off a model and invoke model with response stream. Again, you know, the runtime, the real time version of that as well. Then we have Bedrock Agent, which is about, uh, using these larger agentic systems you might be building with bedrock around these foundation models. So you might have multiple models running in parallel doing different stuff. Right. So Bedrock Agent will let you manage and deploy and potentially train those agents.

### ⏱️ [05:51 - 06:36]

And also the underlying knowledge bases that they're using as tools. So agents are more about just running in parallel. It's also giving tools to your system. So your AI application giving them external knowledge, giving them external information and the ability to do stuff on the internet or on your local computer. So Bedrock Agent is the API endpoint around that stuff. And then we have Bedrock Agent Runtime, which allows you to actually use those agents. So performing inference against those agents and knowledge bases, you can invoke an agent and say, okay, here's my prompt. Go do some stuff to make it happen. You can also use retrieve and retrieve and generate if you're more interested in getting the underlying knowledge base information. So if you want to hit that underlying knowledge base vector store and get information back from it, there's an API for that as well.

### ⏱️ [06:36 - 07:19]

Let's talk a little bit about permissions. So you do need to be careful if you're using bedrock to use it with an IAM user. Do not use it as your root account. So resist the temptation to log into the console with your root account and start playing with bedrock. It might work at first, but it ain't going to work for long. So I've learned that the hard way. You, of course, need to make sure that the user has relevant bedrock permissions. So bedrock full access or bedrock read only depending on what you want to do. You know if you do want to be developing using that user, full access would make sense. If you're just going to be using that system and reading from it, read only might make more sense. Uh, model access. So like we said, there's kind of this menu of underlying models. You can use foundation models with bedrock. How do I get access to them?

### ⏱️ [07:19 - 08:03]

Used to be that if you wanted to use a model, you had to explicitly, uh, request access to it, agree to its terms, and agree to its billing. Uh, they are facing that out as of this recording. So, um, this this slide is probably already out of date. Uh, going forward, you can just use any model in the, in the catalog and they will just automatically start billing you for it. So they are phasing out that extra step there. However, do be sure to check the pricing at AWS Amazon.com. Bedrock pricing because different models cost different amounts of money. And as we'll see later in the course, a big part of optimizing these systems is making sure you're choosing the right model for the job and not paying for more power than you need. This will all make a lot more sense if we play around with it. And conveniently, bedrock has a playground, so let's play.
