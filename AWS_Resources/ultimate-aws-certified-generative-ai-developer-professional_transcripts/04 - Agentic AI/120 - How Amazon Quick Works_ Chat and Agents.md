# How Amazon Quick Works: Chat and Agents

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 120  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/57275743)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

At a very high level, there's nothing terribly surprising about how QUIC works, but let's just review the building blocks involved in putting together a QUIC query. Basically every request flows through five layers. So we start with a chat interface. So that's the front door. That's where you're going to be typing in your natural language queries of what you want QUIC to do for you. Under the hood, that may invoke an agent that contains specific instructions, specific knowledge bases, specific tools and connectors to other systems. So if you want to do more than just give back an answer to a text question, you want to actually refer to your own data or go out and actually do things, the agentic layer is what will handle all of that. And those agents in turn will talk to spaces. So these are ways to control permissions and organize different datasets within your organization.

### ⏱️ [00:43 - 01:31]

So you can access files, dashboards, datasets, and also sets of actions that are scoped to a specific set of permissions for a specific group of people. It can also connect to integrations with outside applications, your internal knowledge bases, connectors to other systems, extensions like MCPs that you might be talking to as well. Those could be inside or outside of the company for that matter. And then we'll take advantage of the various features of QUIC that we'll talk about more. QUIC site, of course, the analytics feature, QUIC flows for managing your workflows and actually walking you through workflows, automate, which is basically a more involved form of workflows, research for doing deep research, and it can also generate apps for you automatically as well. These are all again delivered through a web interface or through a desktop app, and it can also integrate inside of Chrome, Slack, Teams, or Microsoft Office.

### ⏱️ [01:31 - 02:12]

Let's start with a primary interface, chat. So this is your natural language entry point to using Amazon QUIC, which looks just like any other chatbot really. The difference is under the hood. So it's going to be basing its answer on your enterprise's data. It's going to generate content based on your specifications. It can run internal workflows. It can kick off research using your own data sources, or it can take action within connected apps within your enterprise. Now anytime you start a chat, you'll have three choices for scoping the answer. You can say, I want to base your responses on all data and apps that you have access to. So any spaces that I have permission to see, any dashboards, any data sets, any topics, knowledge bases, and also that's in addition to the general knowledge of the model itself.

### ⏱️ [02:12 - 02:57]

So if I want to use all the information that I can find, you want to select all data and apps. If you just want general knowledge, you don't want to use any proprietary information at all. For some reason you would select general knowledge and that will exclude any of the enterprise data that you've connected to Amazon QUIC. Or if you want to be more specific and really target your query to a specific set of data, you can choose what those specific data sets are in specific applications. So if you know that you're asking a question about a certain topic and you have a data set that's all about that topic, you might want to ground it specifically on that data set to make sure you're really controlling where that information comes from. That can be a good way of reducing hallucinations, right? So if you want to be sure that your information is coming from a trusted source, you can tie that query to that trusted source directly.

### ⏱️ [02:57 - 03:42]

Within the conversation, there's a bunch of stuff that can go on under the hood. They can choose which agent to use to satisfy that query. They can chat with your data sets that are hosted within AWS. They can go off and kick off web searches. And if you want to, you can upload additional files in addition to what you've uploaded to Amazon QUIC separately within your spaces. You can go off and invoke actions to other things. You can run workflows. It can provide citations to the sources that it actually referred for your answer. And it does have built-in memory and personalization. So it does know who you are because you're logging into somebody, and it will remember your conversations and your preferences and things that you care about within long-term memory automatically. It will personalize its interface and its responses based on its previous interactions with you. Agents, we've talked about that before, right?

### ⏱️ [03:42 - 04:28]

We know what an agent is. Basically, it's a set of instructions, and those instructions can, in turn, refer to knowledge sources that you've attached to the agent. So in the parlance of Amazon QUIC, those might be spaces that organize different sets of information and different sets of actions that it has access to. It can tie into your own dashboards, your own topics, your own knowledge bases. Again, knowledge bases in QUIC is not the same thing as knowledge bases in Bedrock. Same idea, but they're not the same system. And it can also talk to tools. So the thing that really makes agents agentic is that they can go off and do things, right? So those action connectors are what make it agentic. It can not just provide text answers, it can go off and file a ticket or close a ticket or add a new customer in your CRM or update your website, whatever it might be, depending on the tools that you've given to that agent.

### ⏱️ [04:28 - 05:03]

The chat agent is going to always scope to what you are allowed to see. So again, a big feature of Amazon QUIC is that you have a lot of control over permissions for different tools and knowledge sources, and that you'll always get an answer that is scoped to what you're allowed to use. There are also two types of chat agents. There's basically a system chat agent that everybody can see. And that is just, you know, basically your generic chat interface. You can also build custom chat agents. And those are built for specific domains, specific personas, specific tool sets. The administrators of QUIC actually have the ability to control who is allowed to create those custom chat agents.
