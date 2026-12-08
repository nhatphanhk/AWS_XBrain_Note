# Producing Deliverables with Amazon Quick: Research and Apps

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 123  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/57275763)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Let's talk about a couple more ways to produce deliverables with Amazon Quick. So one is research mode. If you need to produce a detailed in-depth research report, Quick Research can do that for you. Kind of a weird name for it, right? Because it's not quick at all. It actually takes several minutes to run, but it's going to go off and run deep investigations on whatever you want using the sources that you provide. Things like a market analysis, competitor analysis, reviewing the literature, doing research on regulations, doing customer research, whatever it might be, it will go off and suck in as much information as you let it and return a lengthy, structured, cited report that meets your specifications. Those sources can come from many different things that it uses for research. It can go off and hit the web. It can use whatever files you provide to it directly.

### ⏱️ [00:42 - 01:25]

It can also take advantage of the spaces and knowledge bases that you set up within Amazon Quick. It can also talk to the applications that you tied into Quick for data access, and it also has access to several third-party datasets on its own, such as Moody's or Dun & Barrett Street or HG Insights. And when you run Quick research, it's very simple. You just give it a prompt that says, I want to report on this, and you give it as much detail and information as you can. You can also select the sources that you want to constrain that research to. So more is not always better, folks. If you do have a very purpose-built dataset for what you're trying to do, you might want to restrict it to just that dataset, because if you pull in a bunch of irrelevant data, that data might lead you astray. It might produce results that are not relevant to what you're trying to produce.

### ⏱️ [01:25 - 02:11]

It might lead to hallucinations or citations that aren't really tied to what you're trying to do. So less is more here, folks. You know, good quality data is what you want to constrain your research to whenever you can. The output will be a cited report with citations for everything that it pulled the data from. It can actually trace those sources for you as well to give you more confidence in what they're saying, and it's up to you to go through that and make sure that they really are relevant to the conclusions that the report says. It will structure its findings for you, and it's not going to run for days, it'll run for minutes. But you know, that's still pretty deep for these days for AI models, right? As we mentioned before, this is also available as a step inside of Quick Flows, so you could also build a flow around research mode that walks users through creating a report for a specific thing and gathering the data that it needs.

### ⏱️ [02:11 - 03:01]

Also, you can create apps within Amazon Quick. So if you want to create a web app, you can do that without writing a line of code. You can just describe the application you want in natural language, and the agent will build it while you watch. So you describe what you want, Amazon Quick will generate it, at least make a first crack at it, you can preview what that app looks like and play with it, give it some feedback and say, this isn't quite what I want to go back and change this and do that iteration as many times as you need to, to refine that web app into what you really want. And when you're done, you can publish it internally or externally. And within that app, it can do a bunch of stuff. So you can do conversational authoring, of course, you can do embedding QuickSight dashboards as well. So if you want to visualize data in QuickSight, based on your data inside AWS, Redshift or S3, or whatever it might be, or Athena, you can do that as well and embed that in your application.

### ⏱️ [03:01 - 03:42]

You can connect to actions within Amazon Quick as well. So if you want to talk to external systems or other systems in your organization, all the connectors that you have in Quick are available to you within that app as well. Obviously, you can do AI inference. So you can say, you know, type in this query, and it'll give you back an AI response using whatever resources you give it. You can integrate with the spaces and knowledge bases that you're using within Amazon Quick for retrieving information within your application. It can also store data persistently for you automatically. And importantly, it handles authorization. So if you are in fact going to publish this externally, or even internally, for that matter, you can control who has access to this application very easily. You can use this for things like intake forms, status trackers, document viewers, whatever you want.

### ⏱️ [03:42 - 03:47]

And you can either share these apps internally, or even publish them externally as a public site if you really want to.
