# DynamoDB and Generative AI

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 079  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684247)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

All right, we've talked a lot about DynamoDB as a service. Let's talk about how it's specifically relevant to generative AI with AWS. And the big headline now is that as of July 2026, it can also serve as a vector store. And if you're watching this out of context and you don't know what a vector store is, the really short version is it's a way to encode the meaning, the semantic meaning of a sentence or a bit of text and encode that into a vector of numbers. And then if you need to find other things that are of similar meaning, you just look up other things that have a similar vector and there's a way of doing that. But the idea is that if you need to find things that are similar in meaning to each other, a vector store is an efficient way to do that. And that comes up a lot in building generative AI solutions.

### ⏱️ [00:42 - 01:29]

Now aside from vector stores, it can also just serve your model with arbitrary data. So you can build a chat bot or any AI application if it has a need to quickly store and retrieve data in near real time, DynamoDB is a good tool for that. And there is this diagram here on the right straight out of the AWS blog where they're just using DynamoDB for storing message histories. So under the hood, we're storing messages that come in, we're retrieving message histories as needed. And that's kind of a rudimentary way of doing a long term history with a chat bot. Now the more modern way of doing that would be to actually use the vector store capability instead. So instead of retrieving the entire history in the past from this user's conversations, I can say, just give me bits of that history that are relevant to what I'm talking about right now. So I could say, create a vector of what I'm talking about right now that kind of encodes the topic of what I'm discussing.

### ⏱️ [01:29 - 02:13]

And now DynamoDB just give me back records that are relevant to that, that have a near vector distance to what I'm looking for to give me back things that are of similar meaning. So this is a very important feature when you're building a chat bot and trying to store these memories or any other information that might be relevant to what the chat bot is saying. How does it work? So basically it just lives as part of DynamoDB. It's tightly integrated, there's no separate vector database, you don't have to sync it up or anything. And the way it works is through the new Search Vectors API. Under the hood it uses something called Approximate Nearest Neighbors or ANN because it would be computationally expensive to go through every single vector one at a time and measure their distance. So it does take some shortcuts there to narrow down that field a little bit first.

### ⏱️ [02:13 - 02:54]

You do get to choose from three different distance functions though. So how do I measure how similar these things are? The most popular one is cosine metric and that is a nice mathematical property of kind of clumping tight results together at the top there. But if you do want straight Euclidean distance, that's an option too. Dot product is actually pretty similar to cosine. And you can optionally have partition keys and filters associated with your vector index. So if you want to be able to scope these to specific types of data or types of applications and filter that down in specific ways, you can do that too. You can also use projections just like you can with a GSI. So if you want to restrict what kind of information it can retrieve or what kind of filters it can have, that works in the same way as a GSI.

### ⏱️ [02:54 - 03:40]

And you can project attributes of your table down to that vector index as well. It does not break other features with DynamoDB. So if you do add a vector index to your DynamoDB table, streams, TTL, global tables, point in time recovery will all continue to work. And we talked about some use cases already, semantic search being one of them, agent memory being one of them. Also recommendations, if you need to bring back a list of things that are similar to other things that you might like, that similarity search, that semantic search might come in handy, right? Also for retrieval, augmented generation. So not just for memory. So if I need to look up relevant information from some external data store, this is a very important tool for that as well. I can say, okay, here's a vector representing what I'm asking about, give me back documents or snippets of texts that are relevant to that.

### ⏱️ [03:40 - 04:22]

And that's where the vector index might come in. So if you're storing that sort of external information in DynamoDB already, this is a very efficient way of retrieving that within your AI systems. All right, let's talk about limitations and something that always comes up on exams, right? So first of all, it only works in on-demand capacity mode right now. Again, you're restricted to ANN results. There's no exact search, but that's not really an issue in practice. And you only have one choice in how these vectors are stored right now. They're 32-bit floats, which can be a little bit heavy. Now the only way you can access these vector indexes are through Search Vectors API. So don't try any other way of getting at them. Only Search Vectors will get you back this information.

### ⏱️ [04:22 - 05:04]

There is a limit of 16 megabytes per response that is not paginated. And you can only do equality inline filters. Now, of course, you can do your own pagination and your own filtering downstream in your own application if you want to. But that 16 megabytes could be a limiting factor for some applications. And by the way, you cannot change your distance function or your projection choices once you've actually created the index. Those are locked in. So you'd have to delete it and recreate it if you change your mind later on. Pricing, by the way, let's talk about that too. So index writes and searches are billed per kilobyte. This is on top of your normal table charges. So unlike some other vector store solutions in AWS, you are charged by how much information you're retrieving there. So why would you choose this over other choices?

### ⏱️ [05:04 - 05:52]

Well, one is if you're already have stuff in DynamoDB, then this is a natural thing to do. You don't have to worry about some other vector database alongside of it. You don't have to replicate that somewhere else. So if you have data already in DynamoDB, this is a great way to expose it to a generative AI application or an agentic AI application. It is serverless. It is low latency. So it's all you don't have to worry about the underlying capacity or anything like that. Everything's all on one table. So it's very simple. Why would you choose it over other alternatives? Well, S3 Vectors is going to be cheaper for especially if you have a large data set, right? But the latency is going to be higher. So the cost of S3 Vectors is high latency, massive scale, low cost, whereas DynamoDB is going to be a little bit of a higher cost, but a much shorter latency.

### ⏱️ [05:52 - 06:36]

And compared to OpenSearch, OpenSearch does give you richer search. You can do hybrid, full text, or exact KNN searches. So there's more flexibility in how you query OpenSearch, but it is more expensive. So it's going to be more to manage. Even the serverless version of OpenSearch, you're paying for like an underlying domain that you still have to pay for, even if it's not being used. So it's a spectrum there. So there are trade-offs there that you need to be aware of with DynamoDB versus S3 Vectors or OpenSearch as your vector store. You can also integrate DynamoDB with OpenSearch as sort of an alternative mechanism. So if you are in a situation where you have to use OpenSearch, let's say you have a bedrock knowledge base that's tied to OpenSearch and you want to integrate DynamoDB data into that as well, you can do that. So there's zero ETL integration with OpenSearch as a feature of DynamoDB.

### ⏱️ [06:37 - 07:02]

You basically create this pipeline connecting DynamoDB to OpenSearch. And then in turn, you could use OpenSearch as a vector store for a bedrock knowledge base. So if you need to incorporate DynamoDB data into a bedrock knowledge base through OpenSearch, this is one pattern for doing it. And you might see something like that on the exam potentially. All right, that's the DynamoDB updates with the world of generative AI for you. And I hope that's helpful.
