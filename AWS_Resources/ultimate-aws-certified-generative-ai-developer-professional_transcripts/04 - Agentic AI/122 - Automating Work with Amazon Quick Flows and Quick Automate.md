# Automating Work with Amazon Quick Flows and Quick Automate

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 122  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/57275757)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Let's talk about workflow automation in Amazon Quick. There's two ways to do it. There's Quick Flows, which is aimed at individuals, and then there's Quick Automate, which is more about enterprise automation. So let's start with Quick Flows. Basically, this is a way to automate routine tasks. So if there's sort of something you need to go through repeatedly and at the same process, you can walk users through that automatically using a Quick Flow. An example here on the right is a five-wise root cause analysis. So if I have some sort of a defect or problem that I need to identify the root cause of, I might set up a Quick Flow to walk me through the process of figuring out what those underlying reasons are and what I need to fix to eliminate the root cause of that problem going forward. So it's just a reasonable sequence of steps, and it just kind of walks your users through those steps for you automatically. That's all it is.

### ⏱️ [00:45 - 01:29]

It's nothing terribly fancy. You can build it in three different ways. If you do have a chat conversation where you've walked through that flow already and you say, hey, I want to be able to repeat this in the future, you can say, okay, Quick Flows, go and generate a flow based on what we just did. That's one way. Or you can just go to the Quick Flows UI and say, here in natural language is what I want to do. I want to create a flow for five-wise root cause analysis, and it will go off and spit off a flow like this. And then there's also a visual editor. So after I create that initial draft from that natural language query, I can tweak that. I can go into the editor and actually reorder things, tweak things, and have more control over what that flow is doing. Or I can start from scratch and do the whole thing within the visual editor there as well. And we're taking a little look at that visual editor here on the right, by the way.

### ⏱️ [01:29 - 02:13]

So this is what that five-wise root cause analysis produced. As you can see, there's a bunch of different steps here in the flow. We can reorder them. We can open them up. We can give more information about what we want to do and tweak it that way. You can run it either guided step-by-step, or you can be a little bit more loosey-goosey with it. You can have a conversational interface where you can refine the outputs and ask follow-ups as you're going through the actual flow. So it can be as strict or unstructured as you want, really. Once you have a flow, you can share it. That's an important capability. So you don't want it to be just for you. You can publish this to a library of flows so that others in your organization can use it as well. And again, this is aimed at any business user like the rest of Amazon Quick. You don't need any technical skills to create a flow whatsoever. It's all visual.

### ⏱️ [02:13 - 02:57]

It's all based in natural language. Anyone can do this. Now, when you're building a flow, there is a palette of five categories you can work into that flow. One is user input. So if you do need to ask your user for some information, like what is the business problem that I'm trying to diagnose the root cause of, for example, user input could gather that information or can query for files that it needs, whatever it might be. Then you can control the AI response that comes back from that user input or whatever. And there are six ways to produce something in an AI response. You can kick off to a chat agent. You can kick off a research task. You can do a web search. You can access general knowledge. You can have it create a UI or you can have it create an image, whatever you want. So that's another potential item in your palette of creating a flow. You can also inject specific data sources.

### ⏱️ [02:57 - 03:40]

So if you wanted to query a specific space or knowledge base or a dashboard or a specific topic, you can use a data insights step type to actually access that information as part of your flow. You can also integrate actions into your flow. So if you want to go off and do something concrete, go open a JIRA ticket or get information from Salesforce, whatever it is, actions can let you inject that into your flow as well. And there's also flow logic you can introduce as well. You can have reasoning groups around these steps and apply instructions across one or more steps to kind of tie them together and control that flow better. And you can mix and match these different categories as well. You don't have to use them all. You can use whatever you need to actually, you know, achieve what you're trying to do in that flow.

### ⏱️ [03:41 - 04:28]

Now there's also something called quick automate. That is a different beast. So it's also about workflow management, but it's a very different kind of product. So quick flows is more about individual users and helping an individual user through some repeatable task. Automate is more of an enterprise level thing. So for example, a quick flow is walking through, creating a report or doing, you know, root cause analysis, things like that. Those are the examples we've used here. They tend to be shorter tasks, you know, generating a report, drafting content, responding to a ticket, whatever it might be. And it's all made with this really simple set of building blocks that we just talked about. Automate on the other hand is more of an enterprise level tool. So if you're dealing with things like doing things with long running high volume, things like processing loan applications or processing invoices or running vendor compliance checks, these are things that quick automate is made for.

### ⏱️ [04:28 - 04:56]

So more of a enterprise level thing, handling a higher volume of data, more important data, if you will. You're going to have more control over that. You're going to have a more fancy error handling. You're going to, it's not just going to be aimed at the average business user. You're going to be expected to be an enterprise user. And for that reason, it's not even available in free or plus. So quick automate is a enterprise only feature that can be used for automating these larger processes within your organization. So not the same thing as quick flows.
