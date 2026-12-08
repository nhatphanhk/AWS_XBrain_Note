# Bedrock Prompt Flows

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 028  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53543095)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

All right, we got a prompt. What do we do with it? One thing we can do with it is use it within a bedrock flow. And this actually used to be called prompt flows. But it's become more of a general purpose tool. So these days we're talking about a larger flows feature, not just prompt flows. The idea is to have a mechanism for chaining prompts and models together. And it can do other stuff too. So it's basically a way to visually create these larger applications that might involve multiple prompts and multiple tools. So we're kind of getting into Agentic AI land there. That's another section we're getting there, but we're kind of touching on it here. Now a flow consists conceptually of nodes and connections between them. So really, you know, simple example here at the bottom here we have input coming in from the user. The flow input.

### ⏱️ [00:43 - 01:29]

That's a node that input. It's being connected to another node for a knowledge based retrieval. So all we're doing is taking the input from that flow input from the user input. We're using that to do a knowledge base lookup. And then the output goes to our output which is another node tied together by a connection. So world's simplest flow here as an example. Nodes and connections. Right. Now those connections can also be conditional. And we'll see how that works in a minute. But I can branch things off in a different flows depending on what's going on. So for example, if my input said that I want to do one thing versus another, maybe I can route that to different paths in my flow to perform different tasks within the same system. Now we can generate these visually with the Flow Builder tool in the console, which means you can generate these agentic AI applications without writing any code.

### ⏱️ [01:29 - 02:10]

Kind of exciting, right? Or if you want to, there is of course an API as well. So you can define the flows you want in JSON if you want to, and build your own system around developing these flows too, that's also an option. So again, we are getting into the world of agentic systems here, and that we're having more complicated systems that might have more than one model running in parallel. Right. But it doesn't have to be that complicated. As we can see in this simple example here. Now how does this interact with prompts and our prompt management system. Well let's take a look. So in this simple example here we have our input coming in where we're saying okay I want a playlist for a given genre number of songs. And we've wired that up into our save prompt there that we just made.

### ⏱️ [02:11 - 02:55]

And I can say, okay, take out that genre and number from the input there, and I'm going to use that saved prompt to actually hit a foundation model. And the output from that model completion will go to my flow output. So again a very simple flow here that's just tying that save prompt with user input. And the output from that foundation model using that reusable prompt in the middle there. So very simple way of applying those save prompts in our prompt management system to do something simple. And you can see here in this little example it actually did something. So in my little test application here in my Prompt Flow Builder, it recognizes that I have those two input fields that I need to populate from the input. So the input isn't necessarily just raw text. It can be structured data. And you can see it recognized that here.

### ⏱️ [02:55 - 03:39]

And on the left under the input we are explicitly passing in a genre and a number, and we're going to take that in, pass that into my save prompt and get back a playlist on the right there. So again, the takeaway here is those stored prompts that we versioned and had variants of and all that stuff. Those can be used as flow components to actually build applications around those saved prompts. And you can chain those together to do more complicated things using conditions. Also, you can see that you can enforce pre and post processing on the inputs and outputs, because we've sort of imposed some structure on that as well. And just to give you an example of a conditional flow, to see what sort of more complicated things you can do, here's an example. So in this particular example we have some random document of a string type coming in.

### ⏱️ [03:39 - 04:21]

So the flow input is just raw text from a user. Now I'm going to pass that raw input into a save prompt that categorizes that input. And I might say okay this person is asking about retrieving some documentation. Or maybe they're asking about something else entirely that saved prompts job is to take that input prompt and categorize it somehow into what the user wants. Now that condition node is saying if they're asking about documentation, if the output of that prompt was documentation, I am going to pass that off to this knowledge base node over here. Right. So it's going to say okay, you want documentation? I'll go look it up in this knowledge base and give you the answer. If not, if it's something other than documentation, I'm going to take that path on the bottom instead.

### ⏱️ [04:21 - 04:55]

And I have a separate save prompt there that's more general purpose that says, okay, take whatever they said and answer it in a professional manner. And the output of that prompt will be my final output in that case. So simple example there of using a conditional prompt. In this case we're using one save prompt to categorize the input. Having a condition node to route that processing based on what it was categorized as. And in one case we're doing a knowledge base hit. Another case we're just passing it along to another FM. All right. So a slightly more example of a complex flow again using saved prompts from prompt management.
