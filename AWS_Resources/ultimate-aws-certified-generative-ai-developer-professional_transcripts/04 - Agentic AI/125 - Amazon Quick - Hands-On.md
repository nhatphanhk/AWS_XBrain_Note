# Amazon Quick - Hands-On

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 125  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/57275787)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:37]

All right, quick tour here of Amazon Quick and kind of showing you some of the features we've talked about in the previous slides. So first of all, if you want to play around, head on over to quick.aws.com. And if you're going there for the first time, it will prompt you to create an account. There are many different identity providers you can choose from there, including your AWS account, but this is a separate account from your AWS account. So again, Amazon Quick is aimed at general business users, not developers who have an AWS account. So it's a much broader thing. And to make things a little bit more confusing for you, if you were to go to Amazon Quick from your console, you won't even end up in the right place. So let's go to Amazon Quick here.

### ⏱️ [00:39 - 01:23]

And you can see this actually takes me to QuickSight. This is the legacy analytics platform QuickSight that's been rebranded as Amazon Quick space site, which in turn is part of the quick suite. But that is not what we're talking about with Amazon Quick. So when we talk about Amazon Quick specifically, it's this agentic AI thing that's aimed at business users. Let's play around with it a little bit. So let's start with the connections. So like we said, it has the ability to connect with a lot of external data sources and systems. If we go to more here under connectors, we can kind of see the menu there of what we can connect to our agents here. So it's a pretty big list, right? You know, we can talk to Google Calendar if you want to schedule meetings, Google Meet, Google Drive to get your data, Google Docs, and it can read and write from that as well.

### ⏱️ [01:23 - 02:22]

I've already gone ahead and connected it to my Google Slides account. If you have one, you can do the same thing if you want to. And when you do that, it will just walk you through the authentication steps to make sure that Google Slides has permission to interact with Amazon Quick. And you'll get back a bunch of emails from Google saying, Hey, somebody connected to your account. And it's fine. So I've already done that. If you want to do that yourself, you can as well. That's just going to let me have the ability to publish the slides that I generate here to my Google Slides account if I want to. But the sky's the limit here. You know, it can also integrate with SharePoint, with Slack, with Zoom, with Teams, whatever you want to do. Pretty big menu there to choose from. Now, if I go back to a new chat here, we start with just a basic chatbot interface, right? It looks just like, you know, chat GPT or whatever. And by default, that's pretty much all it does. So I haven't actually tied this to any specific enterprise data yet. It's just using general knowledge. And you can see that drop down here that we talked about earlier. So by default, it's going to access all data that it has available to it. That's going to be general knowledge. You know, the knowledge that's baked

### ⏱️ [02:22 - 03:11]

into the underlying model and the web. And you can also import any data that you've specifically provided. Now, in this case, the only thing that I've actually added is that Google Drive integration. So if I want to limit it just to general knowledge, I can do that or I can scope it to specific data. So if I want to give it access to specific spaces or knowledge bases, none of which I've created yet or specific actions, I can do that, too. So I could say all I want you to be able to do is create Google Slides, you know, if I wanted to do that now that I have that integrated. But by default, it'll be all data. And without that external specific data, I can just do general things like, you know, what is the meaning of life? And it will give me back probably some generic answer about philosophy. Let's see. Yep. Here we go. All right. But let's do something more interesting and more enterprise focused. Right.

### ⏱️ [03:11 - 03:53]

So let's give it some actual data of its own that might be proprietary and not on the Internet. So let's go under spaces. And again, this is kind of a way to organize permissions to a set of information and capabilities for a specific group. So let's create a space and I'll call it self-employment research or something. And the goal of this space is going to be guide people through the process of moving from corporate to self-employment and solopreneurship.

### ⏱️ [03:55 - 04:44]

So you can imagine I might have some data specific to that. And indeed, I do. I can add knowledge to that space. Let's start by file doing a file upload. And if we go to our course and if we go to our course materials. And make that file filter a little more general, you can see the book text file that's included in your course materials. We've used that elsewhere. And that is just the text of a book that I wrote a very long time ago about self-employment. So let's go ahead and base our space on that document. It'll process that data pretty quickly. So we have our space set up. Let's go back to our chat interface. And now we can ask specifically questions about that space. So all data will include that. And you can see I can also just tie that to self-employment research specifically if I want to.

### ⏱️ [04:46 - 05:21]

So now that I've scoped it to that book, I can ask questions about it through this chat. For example, I don't know. How do I approach health insurance when I am self-employed? And it will base its answer on the research space that I just set up. And here we go. And sure enough, it's drawing that from the advice in my book. So very cool. All right. So that's a very simple example of using spaces. Let's also use that connection.

### ⏱️ [05:21 - 06:01]

Let's say while it's finishing that up, create a slide deck of 10 slides with an overview of the process of moving from corporate to self-employment and publish that deck to my Google Slides. And let's go.

### ⏱️ [06:05 - 06:54]

Oh, that's interesting. So it's saying it doesn't actually have access to Google Slides. I think that's because I forgot to put it into my space, right? So let's go ahead and edit that space and add an action of Google Slides to it. Let's try that again. So we're going to scope that to our self-employment research space. And we'll ask again, generate a slide deck of 10 slides on the process of moving from corporate to self-employment and publish that deck to Google Slides. This time, I should be able to do it.

### ⏱️ [06:55 - 07:39]

And by the way, you might have noticed that when it said I can't do it, it gave me the option to connect to it right then and there. That's also an easier way to do it. But I'm trying to illustrate the concept here of spaces not just including information, but also capabilities. And now it's saying, OK, I can do that now. All right. It did it. And I could have been more specific. I could have told it more about the theme or the feel that I wanted, but it says that it actually published it. So let's see if it did. Let's go to my Google Slides account. And there it is.

### ⏱️ [07:43 - 08:33]

You know, it's a starting point. It's not beautiful. I could have, again, been more specific and asked it to create more diagrams and illustrations for me. So this is sort of a bare bones slide deck, but the structure is good. It did what I said, 10 slides with an overall high level approach for what I wanted to do. So, hey, it does what it says on the 10. Very cool. Let's do a quick tour of some other features. So we talked about flows a little bit. If we go to more, we can go to flows and see how that looks. And they have some examples here you can play with. For example, there's a built in 5Y root cause analysis you can play with. Just to see how it works. So you can see it's just going to walk you through this flow of going through different things. But it's more interesting to make one from scratch. So let's do that. Let's create a flow and you can just describe the flow you want. So I don't know.

### ⏱️ [08:35 - 09:33]

Let's say automate a process to walk me through. I don't know. We'll do the same thing, right? Root cause analysis for a operational failure using the 5Ys approach. And you can be as detailed as you want there. Obviously, more is better. But just for the interest of time, let's go ahead and see what it can do and chew on that. And what we should see is a little preview here of what the UI looks like for creating flows. So again, you can start from these simple text based approaches and then refine that further using the UI for refining your flow. And here's the flow that generated. So a little bit more detail than the default one there. It's actually going to start off with making me enter the failure description and any supporting context I have about the failure. It will then summarize

### ⏱️ [09:33 - 10:13]

that for me with an AI output step and then it'll walk me through the 5Ys of what it thinks what happened there and what I should do to correct that going forward and then produce a report at the end as well. So pretty cool. And in each step I can edit what it's doing. So this is a text input palette item here for the flow. Down here we have an AI output. So again, we can choose what we want there and how it works. So more control over there. And I can also reorder things, rename things, tweak it however I want to. And when I'm done, I can share that flow for other users as well. So pretty cool. That's flows. All right. Let's also talk about research.

### ⏱️ [10:14 - 11:10]

Where did that live? Let's go back to the home here. Research. There we go. So we can create research reports here. I made one here earlier, but let's do it again just for the sake of illustration. Again, the point here is to go off and do deep research on a product and tie that to your own documentation if you want to. So I can say, for example, generate a report on prospects for solopreneurs over the next five years, including how AI and layoffs at big companies will affect them and the competition. I don't know, whatever you want, right? And you can then say, okay, here's a list of preferred websites. So if you have a list of sites in mind that you want to use as a source, you can list that there. Also,

### ⏱️ [11:10 - 11:57]

if there's sites you want to avoid, you can put that in there as well. I can also use third-party datasets and I can browse those. You can see there's various datasets here that I can choose from, S&P, Patents Database, PubMed, whatever you want. I can also include quick assets of select data and apps, again, from my space there. So if I want to incorporate my own book, I can, but I don't want to restrict it to that. I definitely want to have web search enabled as well. And if I had any specific files to upload as backing data, I could do that as well. So let's start researching, shall we? You can also review the plan ahead of time if you don't want to invest all that time, but it doesn't really take that long. This should come back with something in just a few minutes. So I'll pause this recording and come back when it has something.

### ⏱️ [12:00 - 12:56]

Alright, about five or 10 minutes later, it did come back with a very interesting report and it's all backed by some very reliable citations as well. So I'm not going to bore you with the details here, but actually an interesting read. So it did a good job with that research report. Basically, it's saying that freelancers that are doing creative work are not in a very good place, but if you're doing corporate AI consulting, well, your prospects look a little bit better. Not too surprising. Let's take a quick look at agents as well. Back to the home here. Let's go to chat agents. I think this deserves some attention. So you can see the default system agent is what we've been using so far when we go to our chat interface, but I can also create specialized agents with specialized capabilities and personalities as well. So for example, I could have a meeting facilitator whose only job is to integrate with Outlook and Teams to actually manage my meetings and schedule meetings, right?

### ⏱️ [12:56 - 13:45]

And then if I use that meeting facilitator agent, it has those capabilities to, well, facilitate meetings. So you can see that you can set these up for whatever you want. I can create a blank chat agent and just add whatever capabilities I want to it, or I can create one from that menu of pre-created agents as well. Also, let's take a quick look at apps and you can just enter a text query here of an application that you want. There's a few examples that it gives you here. For example, EV adoption trends dashboard, and the example prompt here is build an interactive dashboard that visualizes EV vehicle adoption trends in the US. And of course you could make that whatever you want. Now, if we actually click on that example that it generated ahead of time, you can see it actually creates a web app that lets me interact with that data.

### ⏱️ [13:46 - 14:28]

And here I can see the actual chat history that went into creating this application. And yeah, I can actually mouse over that, select different data points, whatever you want to do, change the date range for the data and make it all interactive and visualize this in different ways and drill down as well. So I think this is building on top of quick site capability, but I can create apps that do pretty much anything really. If we go back to the apps route here, you can also have examples here for a customer feedback tracker or a task management board. So you can build a Kanban board application here. And of course, you're not limited to these examples. They give you, you can type in whatever prompt you want to generate whatever app you want. So pretty cool capability as well.

### ⏱️ [14:28 - 15:15]

So I think those are the major capabilities that we need to know about. I guess we can talk about knowledge a little bit. So you can also set up knowledge bases to import data from external applications. So if you do want to tie in data from Google drive, SharePoint, OneDrive, Box, Atlassian or IDC, that's a new one. I think knowledge bases can help you import that data and index it for use within quick as well. And yeah, that's pretty much quick in a nutshell. I encourage you to play around with it, but as you can see, it's basically a business user focused tool, you know, no programming experience required, no technical experience required. You just tell it what you want connected to the data sources within your enterprise. And it can merge that all together into one agentic system for you that can answer questions, do research, build applications, and control stuff within your organization.
