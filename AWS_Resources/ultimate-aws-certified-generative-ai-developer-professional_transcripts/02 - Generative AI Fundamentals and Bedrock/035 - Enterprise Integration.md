# Enterprise Integration

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 035  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53543003)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

All right. This seems to be as good a place as any, to mention a few things that are really specific about enterprise integration that come up in the AWS training materials for this certification. There are specific enough to be suspicious. So I think you might need to know this. So one thing is that remember that bedrock knowledge bases are basically your one stop shop for any internal data or document management systems that you might have within your enterprise. So knowledge bases can suck in an awful lot of different information. It can take data from S3, but also from SharePoint, from Atlassian, confluence, and a whole bunch of other data sources that might be external to AWS. So bedrock is able to integrate this external data into your vector stores natively.

### ⏱️ [00:41 - 01:27]

So bedrock knowledge bases, you can throw pretty much anything at them these days and it will index for you within bedrock. So remember bedrock knowledge bases are an important tool for integrating with enterprise data. Also cross account access comes up all the time on these exams. And I think this is no exception. One specific scenario to be aware of. What if your bedrock foundation model and OpenSearch for your knowledge base are in different accounts? You know, maybe you want to share data between different accounts for bedrock. You can do that. Okay. So OpenSearch has a remote inference connector and that supports semantic search across different accounts. So if I have a bedrock knowledge base that's backed by OpenSearch, I can set up a remote inference connector to be able to use that OpenSearch knowledge base across different accounts for semantic search.

### ⏱️ [01:28 - 02:10]

Now, it's not just a matter of having that connector in place. You also need to have the appropriate IAM roles for that. So your bedrock account that's running the model needs to have a role defined that allows invoke model access from the OpenSearch account. Okay. So those are the specifics. We're having a bedrock model that can access OpenSearch knowledge base from a different account. You might need to know that another very specific thing is event driven architecture. Well, not that specific. This is just a good practice. But when you're dealing with an enterprise system, you want to have some sort of a buffer between your AWS stuff and the enterprise stuff, right? And SQS, for example, might be a way of doing that. It could be Kafka though, or basically any pubsub system.

### ⏱️ [02:10 - 02:52]

So in this particular example here, I've got like the left side of the document where we're doing stuff with documents with bedrock. Right? So documents are being uploaded. It's being picked up by EventBridge. That's kicking off some lambda function that does something in bedrock with it. And then I want to store that something within my internal data warehouse outside of AWS or my ticketing system, or my CRM system. The important point here, though, is that I've injected an SQS queue there in between them. So if something goes wrong with that connection, I don't lose that data. So if my ticketing system is down, my data warehouse is down. You know, maybe I don't trust these systems as much as I trust AWS. At least that's going to be queued up in SQS or Kafka or whatever I'm using as that sort of buffer.

### ⏱️ [02:52 - 03:24]

So by using this event driven architecture, I can make sure that I'm not going to lose this data. These events are being stored somewhere and queued up in case I need to in case something downstream goes down. Okay, so that's the point of event driven architecture and how it's relevant to generative AI solutions in the enterprise specifically. Basically, I have events that are happening when I'm generating stuff, and those events can be cashed up and queued up before they actually go to my enterprise. Okay. So that's the the relevance there. Again, an oddly specific thing that is in the exam guide.
