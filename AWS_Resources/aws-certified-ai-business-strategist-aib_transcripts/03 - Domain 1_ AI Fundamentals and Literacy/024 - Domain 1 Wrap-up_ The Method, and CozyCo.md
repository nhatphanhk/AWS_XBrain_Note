# Domain 1 Wrap-up: The Method, and CozyCo

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 024  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129397)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So this domain was a lot of new definitions and concepts that we put together. So first of all, let's go one step at a time. So, we name the solution type that we need. Is it going to be a rule, machine learning, generative AI, an agent? Then we name the data it needs and ask the quality question to make sure that we have good data. Then do we actually need AI? Do we actually need an agent? Which part of our system can a rule handle? And then once we deploy our model, what will be monitored once it is live? If it's GenAI, how can we improve the output, one by one? Maybe it's just prompt engineering and then maybe we use RAG and then maybe we use fine-tuning.

### ⏱️ [00:45 - 01:30]

And then, and only then, once we have defined all these things, the budget. But this is important because now we understand all the definitions and we can level with the business and the technical teams. So here is CozyCo, and this is going to be a company we advise and we're going to use it in the other domains. So it's an online furniture retailer. It has 1,200 employees, 40,000 support tickets a month, and it's handled by three support teams. And leadership wants AI in the plan without saying what for. So our role as an AI business strategist at CozyCo, now that we've seen domain one, is to understand the vocabulary. Right, so the first domain is vocabulary and then we'll see the other domains and using the same lens.

### ⏱️ [01:30 - 02:14]

So here are two AI proposals for CozyCo. The first one is to create a support assistant for policy question. In terms of solution type, we're going to be using GenAI because we need a model that's going to be smart, but we need to have the most recent policy and therefore we're going to use grounding, so RAG. For the data, we need to have policy documents and we need to ask ourselves, in order not to have bad data, are they the current versions? Do we need AI or an agent? Well, if we just have a support assistant, we can use AI because the answers come as free text. But if the system then must act on other places, after answering the request, then we need an agent.

### ⏱️ [02:15 - 02:56]

What about monitoring? Well, we need to have a look at, if the answers become stale, when a policy changes. And how do we improve this? Well, first we're going to look at the prompts and then the RAG to make sure that the way we retrieve documents is done the right way. Now say we have a second AI use case called ticket routing. So here, what do we need for solution type? We need machine learning because we're going to read a ticket and we're going to create a label to figure out which team should have this ticket in our system. So we could use AI of course, but because it's only a label and we want to group tickets together, maybe machine learning is just fine.

### ⏱️ [02:56 - 03:45]

Now the data is going to be to look at the past tickets and where they've been routed and who solved them. Is this a complete data set? Is it consistent? Do we have the data quality we need? So is it AI or rules and agents? Well, it's not going to be rules because we have too many rules and it could be complicated to route a ticket based on many, many rules. So here we're going to choose AI because we have we want to find the pattern within the ticket routing. Do we need agents? No, actually not because we only sort the tickets. We just need to have the AI figure out what label to apply to it. Now we want monitoring because we want to find out drift when there are new product changes, and these changes will impact what the customer will write in terms of support tickets.

### ⏱️ [03:46 - 04:13]

And finally, how to improve it? Well, first of all, we need to look at the ticket data, maybe fix it and then retrain it. So this is obviously high level, but it gives you an idea of looking at everything we learned so far and how to apply it to concrete machine learning and GenAI use cases. And hopefully that helps you because this is what the exam will ask you. All right, I hope that helps. I hope you liked the section one, the domain one, and I will see you in the next lecture.
