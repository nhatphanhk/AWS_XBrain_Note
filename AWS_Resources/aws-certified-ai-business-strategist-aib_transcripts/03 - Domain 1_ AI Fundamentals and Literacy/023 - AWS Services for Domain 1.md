# AWS Services for Domain 1

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 023  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129395)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about the AWS services and how they can come up slightly at the exam, but at just a very, very high level. So we have Amazon Bedrock, and Amazon Bedrock is going to be a very important GenAI service on AWS. You can build your GenAI apps based on foundation models from several providers, such as Claude, DeepSeek, Llama, and so on. You choose a model, you never train one yourself from scratch. But then you have knowledge bases. So this is RAG, grounding for your documents. You have guardrails to filter inputs and outputs. You have customization, you can do fine-tuning with your own examples, and you have agents where you can have multi-step actions with tools within Bedrock itself.

### ⏱️ [00:43 - 01:30]

So Bedrock is going to be the one big GenAI service on AWS. Amazon Quick is a ready-made AI-powered business assistant connected to your company's own data. So it works as a chat. It can generate dashboards and analytics, research and only workflow. The idea is that it's going to be based on your company data. So say an employee comes and says, "What did the Q3 review decide?" Amazon Quick is going to be connected through connectors to the different databases and data sources within your company, look up the information, summarize it, and reply to you with what you need. So here you don't need to do anything to the model. You just connect Amazon Quick itself the service to the data sources, you set the permissions and you're good to go.

### ⏱️ [01:30 - 02:19]

Each user will only have the right to read and learn from what it can access within your company. And so the exam case here is that if you have the need for an internal assistant driven by AI that's needed quickly and that is going to be on top of your own data, is going to be Amazon Quick. Amazon SageMaker is going to give you the full custom machine learning life cycle. You're going to prepare, train, deploy, and monitor all part of the same service. So this is when you want to create a model on your own data when creating that model is going to be the differentiator. On top of it, you have model monitoring feature, so you can definitely define a baseline training and then compare live data to your running model, which is going to be very good for drift detection.

### ⏱️ [02:19 - 03:03]

And to answer the question, is this live model still good? And then you can also do deeper customization if you want, fine tuning, well, because you have access to the full pipeline. So here this is when you have a lot of custom work. The AWS Marketplace is a place where you can find third party software, models, data sets, and partner services, but you buy them from someone else. And so they're bought and billed through the marketplace, but they're paid through your own AWS accounts. It is one way to have governance around AI approved tools, for example, to avoid shadow AI. So you say, "Hey, only these tools on the Marketplace that we've approved are going to be authorized for a company."

### ⏱️ [03:04 - 03:49]

This is not really a service, but this is important to know. The AWS Cloud Adoption Framework or CAF framework. This is AWS's own framework for organizing a cloud and AI adoption across six perspectives. So we have business, people, governance, platform, security and operations. And here, the governance perspective is going to be where all the accountability for AI policy, risk and tool decision is going to live. So at the exam, you have a scenario and you may need to choose a service. For example, how do I run an agent? Well, it's going to be Amazon Bedrock. Or is a live model still good? Then SageMaker AI model monitoring is going to be great.

### ⏱️ [03:49 - 04:27]

How to acquire a third party AI tool? Well, the marketplace is a good place to go. Or who's going to own the tool policy? Then you need to look at the CAF framework from a governance perspective. So hopefully that makes sense. This is more information than what you need to understand AWS services at the exam. And I'm going to keep on reading repeating some of these services throughout the course. Don't worry, if you don't remember them all right now, they're going to become second nature by the end of this course, but you don't need to be experts at using these services and this is not what this exam is about. So I hope you liked it and I will see you in the next lecture.
