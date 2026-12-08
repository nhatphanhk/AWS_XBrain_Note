# Lab: Strands Agents, Amazon Bedrock AgentCore, Agent Squad

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 112  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53623741)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

All right, let's make it all real and actually do a little bit of a hands-on lab here, and we're going to illustrate three things at once, strands agents, agent core, and agent squad. And if you do want to follow along, a little bit of a warning for you here, this is a rather complicated system here, and it's kind of hard to avoid that with agentic AI, because the tools and the models and the different packages and frameworks there, they're all a moving target, and getting a set that actually works together is kind of challenging. So if you do just want to follow along and watch it as opposed to doing it, that's fine. If you do want to go hands-on though and try it yourself, you will need several dependencies installed on your system first. So you need a Python environment of some sort, obviously.

### ⏱️ [00:41 - 01:26]

You will need the AWS CLI installed and configured, that way we'll have all of your credentials for AWS available to the system as well, and preferably tied to an administrator account, because otherwise there's a lot of different permissions you'd have to worry about. You will also need a Bedrock API key in addition to that. So I'll show you how to do that soon. You can just go to Bedrock and request a long-term API key, because if you're doing development work, that's probably the one you want. Set that key in AWS Bearer Token Bedrock, and you're good to go. You will also need some dependencies for the Agent Core CLI itself as well. We're going to be using that to manage our Agent Core code and deploy that actually to the cloud through AWS. That requires Node.js 20 or newer, the UV tool for Python dependencies, and also Git are all required by Agent Core.

### ⏱️ [01:26 - 02:11]

So if you don't have those, you'll have to go install that first as well. And just a warning, Agent Squad is still a little bit fragile. There's currently a bug, as I'm recording this, where Agent Squad pulls down the citations field, gives it to Bedrock, Bedrock doesn't know what to do with it, and it crashes. So we had to roll that back to a specific version that doesn't do that. That in turn had issues with depending on models that are no longer supported. So it's all this moving target of what actually works and what doesn't. This is kind of a problem in general with agentic AI development, by the way. Models are getting deprecated all the time, tools are changing all the time, frameworks are changing all the time, things are getting deprecated all the time. So kind of par for the course here, if you will. And honestly, you know, I'm not really sure how much longer Agent Squad is going to be on this exam.

### ⏱️ [02:11 - 02:55]

They do seem to be pushing people toward Agent Core more strongly. If you are following along, hands on, do remember to clean up when you're done. Otherwise, you could end up with systems running in AWS that are going to continue to bill you. And I don't want that to happen to you. So when you're done, do not skip the part where we do Agent Core remove all, followed by Agent Core deploy to deploy that change to remove everything. So you would think that Agent Core remove all would do what it says, but it doesn't until you actually deploy it. So don't miss that. And even after that, I want you to go to the console in AWS, double check in Agent Core that your runtime is gone and double check that the things that were used by that runtime are gone as well. EKS, ECR, code build remnants. So there's a lot it can leave over by mistake. What are we actually going to build? Let's talk about that.

### ⏱️ [02:55 - 03:38]

So we're going to start with a strands agent example that uses tools. We'll have some, a set of three tools that it can use a calculator for doing numeric calculations, a clock for telling me what time it is. And we're also going to build a custom tool for counting keywords in a string. And then what are we going to do with it? We'll start by deploying that through Agent Core and we'll do that both locally using a development environment. And we'll do that through the Agent Core CLI as well and see how that looks through its nice little interface for testing out Agent Core code. After that, we will actually deploy it to the cloud and we'll deploy that through the Agent Core runtime and play along with that live, you know, through AWS. We'll shut that down. And then we're going to deploy that strands agent again through Agent Squad.

### ⏱️ [03:38 - 04:22]

So in that example, Agent Squad is going to be serving as an orchestrator. It's going to say, okay, is this something that my strands agent can handle? Is it a computation or a time query? If not, it will pass it off to an underlying Bedrock LLM. And in this case, it'll be the Amazon Nova model. So two different ways of doing things. We're going to start off with strands agent, then we're going to put Agent Core on top of that. And then we're going to use Agent Squad as an orchestrator between our strands agent and a Bedrock large language model. So let's get started. All right. So first thing you're going to need is a Python environment of some sort. If you're following along, I'm on Windows with Anaconda here, but whatever works for you. I'm using the recent version of Python, like 3.10, at least I would say. And you also need the AWS command line interface installed.

### ⏱️ [04:22 - 05:07]

And I'm not going to walk through that here. That's kind of a basic thing. But if you can't type in AWS configure and have something interesting happen, then you need to go and take care of that. So do make sure that you've set this up with the credentials for a IAM user that has permissions for everything we need to do. Administrative access will be easiest, of course, but in the real world, you'd want to lock that down to the least permissions that are required. Do take note of the region that you're in. We're going to have to make sure that all of our resources are deployed to the same region or else it won't work. Also be aware that Bedrock agent core and other Bedrock features don't work in certain regions. So you want to make sure you're using a region where everything is supported as well. If you have strange errors, that might be why. So I'm going to leave that all to what it was before. Another thing we'll need is a Bedrock API key.

### ⏱️ [05:07 - 05:50]

So if we head on over to our Bedrock console, you can get to this through the identity console as well as Bedrock, but there should be a link here for API keys too. And that should take you over here to API keys. Go ahead and make a long-term or short-term API key. Long-term is probably what you want for development purposes as opposed to an application that's kind of like just making these on the fly. That's the difference here, by the way. So the short-term API keys are intended for applications where people are authenticating through something like Cognito, getting short-term access for that specific transaction, and then going away. But since we're doing development here, we want to use a long-term key. And don't get any ideas about using mine because I'm going to delete it as soon as I'm done here. So if you create a new one, you can just generate it here. And you'll get a new key name.

### ⏱️ [05:50 - 06:34]

You can set how long you want it to last. And once you generate that, it will give you back a key that you can then put into your environment variables. So on Windows, you would do that through the system properties here, through environment variables. And it's going to be AWSBearerTokenBedrock, and that should contain the key that you just created. Again, don't use mine because I'm not going to have it around for much longer. All right. Once that's done, you do need to make sure that you restart your environment for Python after doing that, by the way, so you can be sure that it picks up that environment variable change. And a reminder of the dependencies you need here. So you do need Node.js 20 or newer installed. The easiest way to do that is to hop on over to nodejs.org and navigate to their download section there.

### ⏱️ [06:34 - 07:16]

They'll give you various instructions for various different platforms. So for me, if I want to use Windows on x64, probably the easiest thing is just to use their prebuilt Windows installer. But if you're on a different platform like Mac or Linux, there's options there as well. And if you're using Docker, there's options for that as well, which is even better. So take care of that. If you need to, you also need to make sure that UV is installed if it's not already. This is how the Agent Core CLI manages its own Python dependencies for when you're packaging things up. So you do need that installed again. Instructions here at docs.astral.sh, UV, and head on over there to figure out how to install that on your system. I'm not going to spend a half an hour walking you through it on every platform. Just use the latest guidance here.

### ⏱️ [07:16 - 07:58]

So on Windows, I would just copy that command and execute it in PowerShell. For Mac OS and Linux, there are commands offered here as well, if you need it. And finally, you need Git. If you don't have that already, just head on over to git-scm.com slash install for whatever platform you want. Easy peasy instructions here for a standalone installer for Windows. And if you need Mac OS or Linux, instructions are there as well for you. Go hit pause and take care of those dependencies now if you need to. Good? All right. Let's get rid of that. Now, the next thing we need to do is install the Python dependencies that our agent script depends on. And this will be, again, managed by UV at the end, by Agent Core. But while we're developing locally, we're going to make sure that our environment has that on there.

### ⏱️ [07:58 - 08:40]

First, let's go ahead and navigate to our course materials folder. For me, I had put that on my E drive, and I think it's in AIP-materials. And in there, there should be an agents lab folder. And that's where the materials for this particular exercise lives. So let's go ahead and use pip to install the versions we need. Now, these numbers may change over time, but as of right now, these are the specific versions that you want. So pip install agent-squad equals 1.0.2. strands-agents equals 1.50.1. 0.0.3 equals 1.43.56.

### ⏱️ [08:40 - 09:23]

And bedrock-agent-core, we're going to pin that to 1.18.1. And these are all in the requirements.txt file as well. So if you want to install it that way, you can. I'm just calling these out for you explicitly, because these are specific versions that play nice with each other. Now, I already installed these, so it's not going to do anything. For you, it should do something a little bit more interesting. All right. So with that, let's head on back to our course materials folder, if you're not there already, and we'll start playing around. So in here, once you've gone to where your course materials are, there should be an agents lab directory under there that you can go into, and that should contain these files. So let's start by looking at strands-agent. That's going to be kind of what we're starting from, using the strands SDK to create a simple agent.

### ⏱️ [09:23 - 10:09]

So I'm going to pull that up in Visual Studio Code here, so we can kind of walk through it. Now, again, the exam will never expect you to write code, so this particular part isn't really important, but just understand what it's doing. So we import from strands the stuff we need, obviously, the agent and the tool. And from the tools, we're going to import the calculator tool and the current time tool. These are two built-in tools with strands that we're just going to use. And then we're going to define our own custom tool as well. And you can see, all we need is that tool decorator to make that recognizable by strands. We're going to make a count keyword function that does exactly what it says on the tin. And this description here tells strands and tells us what it actually does and how to call it. So we're going to pass in some text, the keyword we want to count, and it gives us back the number of times that keyword occurs and the text will be passed in. That's it.

### ⏱️ [10:09 - 10:53]

That's how you make a tool. If you want to do a custom function and do whatever your heart desires within strands. And you can see it's pretty easy from here. So we just create an agent object from strands, pass in the tools that we want to use, and everything else is optional. So we could specify a specific foundation model we want to build this on top of if you want to. We're just going to use the default one here to make sure that it's more future-proof. We can also optionally pass in a system prompt. So in this case, I'm going to say, I want you to act like a chicken. So that should make things a little bit more fun and also make it easy to identify when this agent is being called because it will clock a lot. All right. So just to test it out. So that's it. That's the whole agent right there. That's strands. So we already have an agent here that has three tools attached to it in just that little bit of code. That's pretty cool. Right.

### ⏱️ [10:53 - 11:36]

And just to test it out. So if we're actually running this as a standalone script, which we're going to do in a moment as a test, we're going to give it three tasks to do in parallel. What time is it? We'll ask it to do a calculation and ask how many times the word prompt appears in the following text. And to do that, we just create a new strands agent and pass in that message and print the result. It's that simple. So you can see strands. It's pretty cool. You know, it's a, it makes it very easy to create these agentic AI systems with just a minimal amount of code. So awesome. Let's try it out. Let's go back to my prompt here and let's run it. run strands agent.py. And if your permissions are all right, and you've got everything in the right region, everything should be working as you see here.

### ⏱️ [11:36 - 12:21]

So we can see our test here came back. It's actually logging what it did at the same time. The agent response that was actually printed out here is at the bottom. And you can see our friend, the chicken here gave us the current time. It discovered that that rather complex calculation just comes out to 42. And interestingly, it even noted that it's kind of cool that it came out to exactly 42. It also did the word count successfully and yeah, everything worked. So yay, strands is working. That's strands agents. Pretty easy, right? All right, let's take it to the next level and deploy that to the world using agent core. And that too is easy. So I'll take a look at the code for that. If you open up the agent core.py in your course materials, you can see that's the exact same agent. So most of the code here is exactly the same of what we looked at before.

### ⏱️ [12:21 - 13:05]

The only difference is that we're importing agent core now as well. And we're creating a bedrock agent core app that we're going to wrap this with. So we still have our count keyword tool here. And the only real difference here is that we now have wrapped our agent with this invoke function here. And we've decorated that with app dot entry point. So agent core knows that that's where I want to go. So we have this invoke that takes in a payload and a context that's going to come in from agent core. And then within that, we're going to do the same thing we did before. Create a new strands agent with those three same tools and that same system prompt and return the response. That's it. OK. So now we have this wired up for agent core. Let's go ahead and see what that looks like. So back to my prompt here, let's get a fresh screen.

### ⏱️ [13:05 - 13:49]

And from here, we can run it locally, first of all. So just as a quick test, what we can do is say, well, let's make sure it's there. So python agent core dot py is what we called it, right? And you might say to yourself, oh, my gosh, it's not doing anything. But it is. It's actually spinning up a local server right now that we can use for testing purposes. So what I can do now is open up another tab and test it out. So if you were on Linux, you would just use the curl command to test this out. It's just running on port 8080 locally under the invocations endpoint here. So let's go ahead and change that prompt to something else more interesting and say, I don't know, what is the current time?

### ⏱️ [13:49 - 14:34]

Because we know that's something this agent can do. And if you do want to pause and type that in, feel free to do so. But I'm just going to kick it off. And we'll see if it actually hits that local server that strands and agent core is running right now. All right, we've got a response back. Cool. Yes, the current time is that. And it worked. And on the agent core side, it logged the same thing. Let's go ahead and hit control C to shut that down. All right. All right. Let's deploy this thing for real. And to do that, we need the agent core CLI. So let's hop on over to the GitHub page for that, which is at github.com slash AWS slash agent core slash dash CLI. And this is a good thing to go through this documentation here, kind of gives you an overview of its current capabilities.

### ⏱️ [14:34 - 15:18]

So before we install it, let me give you a quick tour here, because this is all worth knowing and it changes frequently. So the current inventory, for example, of the frameworks that it supports is here. And of course, you can bring your own code to do whatever you want as well. These are just the ones that it can actually support from the command line and interact with without writing code at all. You can see that it supports model providers from Bedrock, and that can wrap pretty much anything, including anthropic models and everything else. You can also talk directly to Anthropic, Gemini, or OpenAI without going through Bedrock at all. And the different commands you can use from the CLI are listed there. We're going to create a project in this lab here and start it locally with dev and then deploy it to the live infrastructure on AWS and do an invoke as well. And also it gets into the harness capabilities here as well. So this is interesting, right?

### ⏱️ [15:18 - 16:03]

This is the no code approach here, if you will. So if I want, I can just add a harness for my agentic AI application that just has a core runtime model and memory that just does nothing really from the get go. But then I can add my own tools to that. I can add skills to that and export that harness to something that I can actually deploy in an application all without code. So pretty cool stuff. And then there's more details here on observability, evaluations, running A-B tests with this framework. Lots and lots of stuff that it's capable of. We talked about this in passing in the slides. If you want more detail, this is where to get it. But the detail we need right now is how to install the darn thing, right? So all it is, is this NPM install thing. So if you did install Node.js already, this should just work. I'm going to go ahead and copy that. And here we go.

### ⏱️ [16:03 - 16:44]

I've already done this, so it shouldn't actually do anything for me. But for you, it should go off and actually install the agent core CLI. Let's wait for that to come back. All right. So the CLI is now installed for agent core. Let's use it to actually build something. So let's start creating our agent with agent core create. And this should walk us through the process. First we need to give it a name. Let's call it bedrock agent core app. And we are going to start with an agent as opposed to a harness. So again, the harness is kind of the easy no code solution there. If you just want to create your agent based on configuration and not code, you can start with a harness that just gives you the basics of the runtime and memory.

### ⏱️ [16:44 - 17:26]

And then you can add specific tools and skills to that all through config. However, we have code. So we're going to go ahead and make an actual agent and bring our own code with it. The agent itself needs a name. Let's also call that bedrock agent core app. And three choices here. We can create a new agent so we can bring our own code from scratch, or we can import from the existing bedrock agent. If you're doing a migration there, I'm going to create a new one and just replace the code with my own. That's going to make all the dependencies and stuff populate for me automatically. It will be Python based. It will be a direct code deploy. We will use HTTP and it's going to be using the strands agent.

### ⏱️ [17:26 - 18:12]

All this does is just tell it what dependencies it needs, right? And we will use the Amazon bedrock for the model selection. If I wanted to talk directly to Anthropic OpenAI or Google, we could do that too. Again, agent core does not tie you to bedrock. I'm not going to launch with any memory out of the gate. That's obviously useful for most chat applications, but we're going to skip that for simplicity right now. And we do not need any of these customized advanced settings right now, but if you needed this as part of your container, you could set that up here. Custom authorization, for example, is an important one. So if you want to control access to the system, you definitely want to do that. If you want to mount custom file systems, have specific timeouts, specific configurations, specific networking configurations, you can do that too, but I'm going to leave that all to default.

### ⏱️ [18:12 - 18:56]

Let's review what we have and confirm it. And off it goes. All right, let's see what we got. So let's go to our file explorer here and see what it did for us. So in our agents lab folder, we now have a bedrock agent core app. And within that, we have an app folder, which contains our agent. A couple of things we need to change here. First of all, the boilerplate code it gave us for Python here, we need to swap that out with our own. So here's what it gave us to start with, but I want to substitute my own code. Let's go ahead and open that up. So back at the root of our agents lab folder, there is my original agent core.py file. I'm going to go ahead and just copy its contents into that main.py file entirely.

### ⏱️ [18:56 - 19:33]

And we'll save that. A couple of things to call out here. We did make a couple of changes to the original file to make sure that we could handle the Unicode encoding properly with the agent core development environment. Specifically, we ended up making sure that we cast that result with a string. And we also made sure that we specified a non-callback handler to preserve Unicode data, but just a little bit of a footnote there. All right, the other thing we need to do is edit the dependencies. So if we open up the pyproject.2ml file within our generated agent folder, we just need to add strands agent tools there because our script does depend on that as well.

### ⏱️ [19:33 - 20:13]

So we'll add strands agents tools, and we'll let it figure out what version makes sense. Although for this particular set of dependencies, I think it's 0.8.5 is the one you want. Go ahead and save that as well. And we'll close that out. We now need to make sure that new dependency is applied. So I'm going to go ahead and cd into my bedrock agent core app directory. And then again into app slash bedrock agent core app again. So now I'm in my agent folder. And from here, I can type uvsync and make sure that new dependency is pulled in.

### ⏱️ [20:13 - 20:56]

All right, we do have strands agents tools installed now. Let's go ahead and see if we can run this thing. So let's go back up to the directory that our application lives in under agents lab bedrock agent core app. And let's go ahead and type in agent core dev, and that should launch it locally without deploying it to the cloud just to test it out. And what that's going to do is launch a web browser window that lets us play around with it locally. Let's go ahead and check the output here on the back end. So far, so good.

### ⏱️ [20:56 - 21:36]

All right, let's give it a prompt and see what happens. What is the current time? It worked. Cool. So it came back in full chicken format here telling me what the current date and time is just like it should. So that worked. We actually used agent core to bundle this up and deploy it locally as a test. But to make it more interesting, we should deploy this to the cloud itself. So let's go ahead and close out of that window. And control C to stop the server that has started locally. Now to deploy this to the actual cloud, it's pretty easy.

### ⏱️ [21:36 - 22:19]

So all we have to do is say agent core deploy. And that should package everything up and ship it off to ECS. So we can see what it's doing here. It's sinking CDK dependencies, building the project. It's going to build a cloud formation project to get that out. And after that, it will publish everything out to AWS and let me know when it's done. So at the end of the day, this is going to be running on ECS nodes out in the cloud. And again, at this point, we are creating real resources in AWS live. So do not forget to shut this down when we're done. Don't quit too soon here, or you might end up with a big bill.

### ⏱️ [22:19 - 23:00]

All right, the actual deployment is happening now. We can see it's building our cloud formation stack. Creating the necessary CDK and IAM resources that it needs as well. Now we're actually deploying it through the agent core runtime. And we are deployed. So let's see if it really is. Let's pull up our AWS console. And if we go to Bedrock, there is a separate area for agent core we should be able to find without too much trouble. So scroll down, scroll down. Under build, we can go to agent core. And from here, we can go to runtime.

### ⏱️ [23:02 - 23:51]

And sure enough, there's our agent core runtime sitting there ready to go on version one. Very cool. And if you want to explore here some more, this might be a good point to do that. There's the other features that we talked about, gateways, memory, policy, identity, payments, everything you want to play with. There's also the harness capability as well that allows you to do that through the console too. So if you want to create a harness and there's also a playground for experimenting with that through the console as well. So that's sort of their new no code solution that I think is intended as a replacement for Bedrock agents. But anyway, let's play with our runtime directly. And to do that, we can use the agent core CLI to send an actual request to AWS in the cloud. To do that, we can just say agent core invoke, followed by.

### ⏱️ [23:54 - 24:39]

The actual string we want to pass to that, so encoding the quote marks here is the tricky part, so I'm going to do a single quote, curly bracket, backslash, double quote to encode that prompt, quote, colon, backslash, quote, what is five plus seven? And hopefully that will hit our calculator tool. Backslash escape that quote as well, close the curly bracket and close the single quote. Double check that I got everything right. I think I did. And let's kick that off. So that's invoking my agent through the cloud, not locally anymore. And we got back a valid response, so our chicken says the answer is 12 and it's very happy about it. Very cool.

### ⏱️ [24:40 - 25:21]

All right, so that actually worked. Now, again, we are actually running a real live resources here that cost money. This is not a free tier sort of a thing. So to make sure we don't spend more than a few cents, let's go ahead and shut that down now that we're done. To do that, we can just say. Agent core, remove all. That will remove all the resources from this application. I'll confirm that with a yes. But we're not done yet. You need to remember to deploy that change as well with agent core deploy. And that should basically go off and delete everything that we just did. So I do need to confirm that. And we can see it's deleting a bunch of stuff just like we want.

### ⏱️ [25:22 - 26:04]

And that is done. So let's double check back to the console. Let's make sure that that runtime resources, in fact, gone. All right, well, we're waiting for that to delete. Let's go ahead and play with agent squad in the meantime. So let's take a look at that code. And if you go to the squad demo Python file that's included in your materials, we can look at what's going on here. You can see it's a lot more code than we had going on in strands. Right. So even though agent squad is doing a much simpler task of just orchestrating and kind of routing prompts to the right agent, it's not quite as simple. Part of that is because the built in strands support for agent squad. It doesn't quite work right now. So it turns out that the version of strands that it was built against is currently deployed.

### ⏱️ [26:04 - 26:51]

It does not match the current version of strands, and that leads to a mismatch when we're importing things. So as a workaround, I've created a simple wrapper here called the strands adapter agent that just wraps the strands format with what agent squad expects. And it's not a whole lot of code, but that's all that's really going on here. This is just a wrapper and we could wrap anything here. Right. So I could wrap agent core, too. I could actually wrap the very simple Python code it takes to talk to agent core in production. And stick that here if I wanted to actually hit that externally as its own separate service, too. But in this case, I'm going to be running my strands agent locally as part of this agent squad deployment. And that's another thing to call out, too. So I am just running this locally. So if you didn't want to actually run this on the cloud with agent squad, it's up to you to actually deploy that somewhere on ECS or some sort of inference endpoint.

### ⏱️ [26:51 - 27:35]

Right. So that's not going to happen automatically like it does with agent core. All right. So we've got that kind of adapter here. We are telling it what it does. So some important information that the agent squad needs to know about how to route stuff to this agent. We need to give it a name and a description that describes, well, what it does so it can know that if I want a calculator operation or I want to know the time or if I want to count keywords, send it to the strands adapter agent. That's going to be wrapping my strands agent. And by the way, so what we've done here to make that actually work, we are importing our strands agent from the strands agent file that we just looked at, and we're just going to call that strands SDK agent internally. And that's how we're referring to that strands code within this code. Then we create also a bedrock LLM agent.

### ⏱️ [27:35 - 28:17]

This is an agent squad thing where we can just have a general bedrock assistant with whatever model we want. In this case, we're going to be using cloud three sonnet. You know, this is going to be fragile, folks. So I got to warn you, you have to make sure you have just the right model here. It has to be one that actually supports inference, and it has to be one that hasn't been marked as legacy already. So this particular model, as of this recording, ticks both of those boxes. But going forward, it might not work. So you might have to experiment with different model IDs to see what does work. You might want to refer to this as a standard model ID. You might want to refer to the agent squad GitHub repository and the samples in there to get some guidance on what might be working now, assuming that it keeps being maintained. All right. So then we get into the guts of agent squad itself.

### ⏱️ [28:17 - 29:02]

We just create an agent squad orchestrator here, which is nothing more than the agent squad object. We then add agents to it to pick from. So we say, OK, agent squad orchestrator. You can have a strands agent that does chicken stuff, and you can have a bedrock LLM agent that does chicken stuff. So the idea here is that the agent squad will automatically route the appropriate queries to strands and the rest of that bedrock LLM. And we have a little bit of a helper text here to extract the text and make it pretty before we print it. And, you know, to be fair, the text that came back from agent core also needed to be parsed as well. And then we have our own little chat loop here to actually do something. And again, this is more code than we needed with with strands. So we're going to kick off our agent squad demo, and we will go ahead and sit around and wait for input until you type in quit or exit.

### ⏱️ [29:02 - 29:44]

Once you type in a prompt, we're going to send that off to our orchestrator and call a route request. And that should just auto magically send it to the right agent under the hood. And we'll tell you which one it chose and the text that came back. So pretty simple. And when we when we kick this off as a standalone script, it will just kick off that chat loop there and off it goes. So let's play. Let's start with a fresh slate here and we'll. Python squad demoed up. Hopefully it'll work. All right. We've got a prompt. So let's ask it something that our chicken knows about.

### ⏱️ [29:44 - 30:24]

What is the current time? And the orchestrator should be saying, well, I know that my strands agent can do time stuff. Let's send it there. And sure enough, our chicken came back and is telling us the current time. And if we ask it something that that agent does not know about, it should route it to that general LLM agent instead. Right. So let's say what is the meaning of life? Something a chicken can answer. And this might take a little bit of extra time because we're not streaming the response in this particular demo. There is some sample code in the agent squad and GitHub repository that shows you how to do that. But, hey, it worked.

### ⏱️ [30:24 - 31:08]

So it says that it chose the general bedrock assistant here and gave me back the response from that LLM model. So that is agent squad in action as well. Let's exit out of that. And let's just make sure that we lost all of our resources, that they were properly destroyed from agent core. All right. So at this point, we are now showing nothing under runtime agents. I do want to double check in ECR, though, and make sure they're really gone. Aha. It's still there. Very sneaky agent core. This is the sort of thing that happens with bedrock a lot, unfortunately. So same thing happens with knowledge bases. You know, if you delete a knowledge base, it does not delete your underlying open search serverless instance.

### ⏱️ [31:08 - 31:48]

And that will keep billing you. Same deal here. We have an ECR repository out there. We want to get rid of it. So let's go ahead and select that and delete it manually. All right. We took care of that. All right. So that is just a registry. It wasn't necessarily deploying stuff. Let's just double check ECS as well. Looks like we're empty. So good. All right. I think we're all cleaned up, folks. So there it is. All right. That's your demo, folks. We used strands agents, which we saw is super easy. We used agent core to deploy that to the world, which is also super easy, except for shutting it down.

### ⏱️ [31:48 - 32:32]

And we also used agent squad and showed how that can handle orchestration as well as an alternate approach. Honestly, though, agent squad, I'm not sure how useful it is these days. You know, sorry, guys. But there's nothing it's doing that you can't do more simply in Amazon Flows or in strands agents. So, you know, you can imagine an Amazon Flow that did the same thing there, right? They're using conditions. So I could have set up a flow that had a prompt that went into some sort of a classifier LLM. We saw this pattern earlier. And then based on the classification of that reprompt, we could route that to different agents within Amazon Flows much more simply and visually. So, yeah, I think it's probably going to be subsumed by strands agents and agent flows. We'll see. All right.

### ⏱️ [32:32 - 32:36]

Let's hope that the world of agents in AWS Bedrock make a little bit more sense.
