# Enforcing Use of Structured Data

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 029  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53695391)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Let's talk about enforcing structured data in our responses. Sometimes we don't actually want just raw text on our output, right? We need actual structured data. We can then operate on and do further stuff on. So how do we make that happen? Sometimes I need structured JSON output and specifically right. So one way is to just say that in the prompt and say hey model I need a structured output. Please do that. And these days it usually will. You know, it is a little bit of a leap of faith to make sure that it actually follows those English language prompts. It might feel a little bit sketchy at first, uh, but this is how it works, folks. So for this example prompt on the right here, I can say I want you to analyze customer reviews. The trick is to be specific, right? So if you provide specific numbered instructions, it's going to be a little bit more likely to follow that more precisely.

### ⏱️ [00:45 - 01:27]

And it's also, of course very helpful to give it an example of the output that you want. So I'm saying, hey, analyze this review data within these specific tags. Give me back a JSON response that uses the provided schema okay. So I'm actually attaching an actual JSON schema to this prompt as well for it to use as reference. And it says what to do. So if I'm missing fields, return them with null values. If it uh, if it doesn't work at all, give me an error response. Okay. And here's an example of what that what that response to look like. So this is what a valid JSON response looks like. Or if you did a sentiment in a summary. And I'm also again I'm going to repeat I've given it a provided JSON schema explicitly to use.

### ⏱️ [01:27 - 02:09]

So if you are super explicit and super simple in your instructions, it will probably follow them and say, okay, fine, here's your JSON data. So that's one way to do it. Just bake it into your prompt and just make sure you're super specific. Another way is by using tool calling functionality in these, uh, foundation models. So a lot of these systems are built around agentic AI systems now. Right. And that means that these llms need to call tools. They need to have the ability to do stuff outside, you know, call stuff on the internet, call external APIs, whatever it might be, call MCP servers, call custom functions. In all those cases, we need to have some sort of a structured data to pass into these external systems. Right.

### ⏱️ [02:09 - 02:51]

So this is a problem that's very well solved in most models. Bedrock is no exception. So if we use tool use in bedrock converse API, we can we can specify external tools that we want to communicate with. And we could fake this out to just say, okay, um, I want to call a tool that expects a schema and that will basically say, well, okay, fine, um, I'll do my best. And here's the schema, the structured data that you need to call this external tool. And, you know, even if it's not, strictly speaking, a tool, you just need that structured output for something else. Maybe all the tool does is output that someplace where you can get it right. That's fine. That's still a tool. But in practice, this doesn't actually work any better or worse than just putting it in the prompt.

### ⏱️ [02:51 - 03:35]

So if you are building a larger agentic system with tools that your model can use, yeah, by all means use those capabilities. But if you just need to get structured data back, doesn't really matter, because under the hood, that's probably all it's really doing in the first place. Um, with older, you know, smaller models, it did make a difference. Uh, but with modern models, there really is no measurable difference between these two techniques. But the point, though for the exam is that you can get structured JSON output out of a prompt. So that's the main takeaway in the context of this certification. And by the way, they might refer to that as a response format template. So the act of giving it a specific schema that you want the response in that is a response format template just to get the terminology consistent.
