# Amazon Bedrock Prompt Management

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 027  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53695395)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

One cool feature with bedrock is prompt management that's built in, and that allows you to reuse prompts across different applications so you don't have to keep reinventing the wheel. So if you have some sort of a specialized prompt, you can share that across applications using prompt management. And they may be versioned as well. So if you want to keep a history of how you've refined that prompt over time and you want the ability to roll back, you can do that too. Also, what's useful is that these prompts can include variables. And this is where it becomes super useful. So this isn't just a version management tool, it's a way of incorporating these prompts into larger applications. And we'll see how that works momentarily. So you can have these placeholders or variables within these prompts for some value. So for example I could say make me a music playlist for genre music with number of songs.

### ⏱️ [00:45 - 01:29]

And by just enclosing those variables with double curly braces, I can tell the prompt management system that these are placeholders for other values. So when I'm using this prompt within a larger application, I can obtain from the user somehow what genre they want, how many songs they want, and then I can pass that into this prompt, send that off to my foundation model to actually get that playlist back for them. Now I can also have prompt variants. So if I want to tweak that prompt for a specific models or for a specific inference configurations or whatever, I can also have different variants of that prompt that are tuned for different foundation models, or whatever it might be. Now, within the bedrock console, we have a prompt builder tool to let us play with it, and we're going to do that in a moment because it'll make more sense when we see it, right.

### ⏱️ [01:29 - 02:14]

You can also associate tools and caching strategies with a specific prompt. And after we're done testing with it, we can deploy the prompt. And once a new prompt is deployed, we can use that within a flow. And bedrock flows are ways of tying these prompts together and building larger applications out of them. So that's up next. But for now, let's do a quick demo and see how it works. All right. Just to make this a little bit more real because the slide didn't really convey it, let's take a look at the actual prompt management feature real quick. So I'm in the bedrock console here. Go down to build and prompt management. Mint and that's where it all starts. So create a prompt. Test a prompt. Use the prompt. Sounds great. Let's create one. All right. We need to give it a name. Now this cannot have spaces or anything. So make sure that you only have letters and hyphens and underscores.

### ⏱️ [02:14 - 02:56]

So let's call it I don't know. Let's stick with the example from the slides. Uh music playlist prompt. And you can give it a description if you want. That's a little bit more descriptive. Uh, generate a playlist for a given genre and a given number of songs. And if you want to have your own KMS key associated with it, you can. But I'm going to let Amazon manage that for me. Create. And now I can actually make my actual prompt here. So cool. Let's open that up for system instructions too. If you want to give it a system prompt associated with it, that's kind of guiding it further. You have that option here as well. Uh, let's give it a prompt.

### ⏱️ [02:56 - 03:39]

You can see here the format of double curly brackets for parameters for variables. We'll use that. So again we'll just say generate a playlist of genre music or songs, more specifically with a total of number songs. And now we need to associate that with a model of some sort. So we can associate that with a model or a larger agentic system if we want to as well. Let's stick with a model and select one. And I will use anthropic because I like Claude. And I'm going to go total overkill here and use sonnet 4.5 for this apply.

### ⏱️ [03:41 - 04:25]

All right. So we can see here we have some dials. Here. We can control the maximum output tokens here. If we want to we can add our own custom stop sequences. We can control the temperature of it. But most importantly let's put in some test values here for the genre number. So I will say I don't know um vocal jazz and I want ten of them. and now I can actually test it within this prompt window, which is pretty cool because I did select a model already. Right? So let's go ahead and run it and see if it works. And obviously in the real world I probably want to give it a little bit more specific guidance there. But hey, these aren't bad. All solid choices. Good job Claude. All right.

### ⏱️ [04:25 - 05:05]

So now that I've tested it, I can actually deploy that if I want to as well. And to do that I can go ahead and. Well, first of all, if I wanted to make a variant, I could do that too. I could create a version of it if I wanted to, like we talked about, or I can save it. Let's save that as a draft. All right, so now that I'm done building my prompt, let's go back to the level above that. And I can actually create a version and deploy this thing if I want to. So let's create a version. And I have published version one. All right. So now version one of my prompt is out there. And I can actually use that within my larger applications. Like for example in an Amazon flow which we'll talk about next.
