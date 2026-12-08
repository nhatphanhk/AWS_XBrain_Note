# Bedrock – RAG & Knowledge Bases

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 190  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881927)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So the context window is super important. This is the number of tokens that an LLM can consider when generating text, so different models have different context windows, and so the larger the context window, the more information and coherence. And so it's kind of a race now to have the greatest context window, because the more context window you have, the more information you can feed to your GenAI model. So if you look at GPT-4 Turbo, it's 128,000 tokens. Claude 2.1, 200,000 tokens, but for example, Google Gemini 1.5 Pro has 1 million tokens, okay? And up to 10 million tokens in the context window in research.

### ⏱️ [00:44 - 01:25]

And that means that for one million tokens, you can have a one-hour video fed to your model or 11 hours of audio or over 30,000 lines of code or 700,000 words. So this is very important, because well, this really tells us that it's a very important factor. Now, when you have a large context window, obviously, you're going to get more benefit out of it, but it will require more memory and more processing power, of course, and therefore, it may cost a little more. So when you consider a model, the context window is going to be probably the first factor to consider, making sure that it fits your use case. So what is RAG? RAG is Retrieval-Augmented Generation.

### ⏱️ [01:26 - 02:15]

Behind this very fancy name, there is a very simple concept. This allows your foundation model to reference a data source from outside of its training data without being fine tuned. So how does that work? So we have a knowledge base and it's being built and managed by Amazon Bedrock. For this, it must rely on a data source. For example, Amazon S3. So your data is going to be in Amazon S3, and then automatically Bedrock is going to do some magic. We'll see how that works exactly, but it's going to build a knowledge base. And then a user is going to ask a question to your foundation model saying, who is the product manager for John? So that's probably something related to his company. And of course the foundation model does not know anything about John because John is a very specific query for my company and my own data.

### ⏱️ [02:16 - 03:01]

So there's going to be something called a search, and this information is going to be searched in the knowledge base, automatically. Of course, this is all happening behind the scene. But this knowledge base is backed by something called a vector database and to create the data in the vector database, again, Bedrock takes care of everything, it's called creating vector embeddings. And I will show you how that works later on. But basically thanks to this vector database, then we're able to retrieve the relevant information out of this knowledge base. And for example, we get some text back from this saying that we have some information about John, such as we have some support contacts. We have a product manager, which is Jesse Smith.

### ⏱️ [03:01 - 03:45]

We have an engineer, which is Sarah Ronald. And so all this is going to go as an augmented prompt. And so it's going to be the original query as well as the text that has been retrieved that are going to be passed together into the actual foundation model. And the foundation model is going to look at this augmented prompt and generate a response saying, hey, it looks like Jesse Smith is the product manager for John. And that's why it's called retrieval-augmented generation. Retrieval, because we retrieve the data outside of the foundation model and it's augmented generation because we augment the prompt with that external data that has been retrieved. So hence the name RAG.

### ⏱️ [03:45 - 04:29]

And so RAG in AWS Amazon Bedrock is going to be a knowledge base. So this is very helpful when you need to have data that needs to be fed, and that is very up to date, that is in real time, and it needs to be fed into the foundation model. So for our knowledge bases, what options do we have in terms of vector stores and sources? So we have the option to have a managed knowledge base. In this case, we don't need to choose any kind of vector database. AWS is going to run the vector store for you. And on top of it, AWS has built connectors into it, so it can read data from Amazon S3, from SharePoint, from Confluence, Google Drive, OneDrive, websites, and so many other sources.

### ⏱️ [04:29 - 04:58]

But you have the option to manage the vector store yourself. So this is going to be customer-managed, and you can choose the engine. So you pick and run the vector database. So it could be OpenSearch or PostgreSQL, Neptune Analytics, or Amazon S3 vectors, which is the lowest cost. And of course, if you want to read from S3, you need to do it yourself, manage it yourself, or build your own connector. So, I hope you liked it, and I will see you in the next lecture.
