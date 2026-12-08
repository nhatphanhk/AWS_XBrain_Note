# Dealing with Structured Data

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 038  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53683943)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

All right. This next section is about managing data for your generative AI applications. And to start we're going to deal with structured data. And this is basically a collection of oddly specific things that came up in the exam guide in the skill builder materials that we want to cover explicitly related to structured data. One is how do I deal with bedrock API requests, exactly? Well, it turns out that bedrock usually wants JSON format. And when we're talking about structured data, we're usually talking about JSON. In the world of gen AI today at least, typically JSON is going to be the underlying native structure for the models that we're dealing with. So if you look at this little snippet of Python code over here on the right, you can see that we're constructing our request as a formatted JSON structure there and dumping that into an actual JSON string before we actually send it through the invoke model endpoint on our actual bedrock model.

### ⏱️ [00:49 - 01:34]

So we have an input text, and then we have text generation config with a bunch of parameters attached to it as well. So there are different formats for different models. But generally speaking it's going to be Jason, and it's on you to actually format that Jason and send it into the invoke model endpoint before it actually does something useful. Okay. So just know Jason's what bedrock wants. Ditto for SageMaker AI. So SageMaker AI is a more general purpose way of deploying machine learning or AI models. And you can deploy Llms that way as well. We'll talk more about that in an upcoming section, but that too will expect a certain input and output format. And depending on the model you're using, it might be different. Now again, for Llms, that's usually Jason, but there are some classical machine learning algorithms where it might be a CSV table or something else entirely.

### ⏱️ [01:34 - 02:17]

There's a bunch of protobuf and things like that. But for gen AI again, usually JSON. And again, there's a code snippet over here kind of illustrating that as well. So within my endpoint I might take in the messages that are coming in, the prompts that I need to structure that in JSON and specify things like the maximum number of tokens I want. I think that's optional a system prompt also usually optional. And then the messages itself is probably another structure representing the chat history. And then that's what I send into my actual model through invoke model, just like we saw in the previous slide. And the other way around too, when you're doing your output data, you might need to format that as JSON as well. Key takeaway though SageMaker is not going to do this for you. It's up to you to format your input in JSON before you send it into bedrock. Okay.

### ⏱️ [02:18 - 03:00]

Your app, your endpoint, they're responsible for it. It's not going to happen by magic. So when you're designing a system, make sure that's part of it. All right. Another topic with structured data is how to extract structure from unstructured data. So this might be relevant for example for ingesting documents where it's OCR and it kind of lost its original structure. And you need to recreate that somehow. Or maybe you have that structure still. But you know, you want to make sure you're preserving that as you send that text data into your model. And this could be something you're sending in as context, explicitly as part of the prompt. It could be something retrieved from a knowledge base or retrieval, augmented generation, whatever it is. Same problem. You got raw text generated. generation generative AI would prefer to have some structure around that text, so it knows how to understand its context better.

### ⏱️ [03:00 - 03:42]

So things like headings and sections and metadata and tables are easy to get lost if you're not careful. We need to reconstruct those. And one way of doing that is to reformat as HTML. So this is a specific technique that's called out by Amazon. One trick is to say okay if I can format this as HTML, most models understand HTML pretty well. So that will make it easier for the model to make sense of that data and structure it accordingly, especially with tables. You know, that's the tough thing to capture via any other way. So that way you know your structure, your organization, and your data will be preserved as you pass it into the model. And if you have like a PDF or a raw OCR image data, this might be a helpful thing to do. How do I do it? It sounds hard. Yeah, but there's tools to help.

### ⏱️ [03:42 - 04:26]

There's a third party tool called Pandoc, but within the Amazon ecosystem, Textract and comprehend are services that might help out there. And you need some sort of an ingestion pipeline to make that happen. Of course, to what they suggest in the preparation materials from Amazon is AWS glue. But of course, there's more than one way to do it. Um, there's a newer technique that I think might be newer than that documentation, Bedrock Data automation. And we're going to talk about that next. So more on that soon. But that's a a much more fun and easy way of handling this sort of a problem. Another issue is when you're chunking up data for retrieval augmented generation. We talked about that earlier. You got to chunk that information up before you create an embedding vectors around them for a vector store.

### ⏱️ [04:26 - 05:14]

And one way of doing that is by having divider strings to segment that data explicitly. So if I can preprocess my data or process it on the fly to include these divider strings that explicitly say where I want to do that chunking, that might be a useful trick, right? So one way of doing that on the fly would be to have a lambda preprocessor attached to your knowledge base in bedrock. That's something you can do. So when you set up a knowledge base you have an option to say I want this lambda code to pre-process any data coming into it. And that might be useful in situations where, for example, you have HTML coming in and you want to convert that into divider strings on the fly, that can be used by the knowledge base to chunk it up more intelligently. And that code could be very simple. You know, it's a little snippet down here at the bottom where we're just looking for header tags and replacing them with section break and subsection break divider strings instead.

### ⏱️ [05:14 - 05:55]

And if you want to do it as a pre-processing thing and not on the fly, glue ETL again is a way of doing that as part of a larger pipeline. And there are other ways of doing it too, that we'll get into later. So that's some tips and tricks for dealing with structured and unstructured data. Another thing is formatting data for conversations. This is another very specific thing that comes up in the exam guide. So when you're using Bedrock's converse API for chat, you need to give it a specific format to embody that chat history. Right? So that needs to include both the role and the content for each kind of iteration on that chat. So as you're talking back and forth with the assistant, you need to capture that chat history. And also who's talking when.

### ⏱️ [05:55 - 06:39]

And this illustration on the right here shows you what that looks like from a structural JSON standpoint. So you'll have a messages structure here at the top level that contains that chat history. That array contains each individual chat message. And those are tagged with a role that indicates whether it's the user or the assistant that's doing the talking there. So we know in this example we have a user who's starting off saying in text, you're a chicken expert, ready? And the assistant says, absolutely, let's talk chickens. And then when the user comes back and says, how fast can a chicken run? And obviously this would go on and on and on and on. But this is how you would actually structure conversational input for Bedrock's converse API to embody a chat history. Now the role here is basically who is, you know, quote unquote talking.

### ⏱️ [06:39 - 06:48]

You know, who is the user, who is the entity that's actually talking at the moment. In this case, it's user or assistant. And again, just an example here on the right to make it real.
