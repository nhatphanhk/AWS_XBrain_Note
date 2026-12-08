# Amazon Bedrock Data Automation

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 039  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53683947)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Kind of a cool new feature in bedrock is bedrock data automation. It's a lot of fun to use and very powerful. And let's see what it's all about. So what is bedrock data automation? I'm going to call it BDA for short because that's a mouthful. It's a way of extracting structured data automatically from pretty much anything. So it is totally multi-modal. It can deal with documents, images, video and audio. This little simple example on the right we have somebody's fake driver's license here. At least I hope it's fake. And you can see that that is being extracted into some structured information that it got out of it. So it says, hey, we have a picture of a driver's license. I can tell that's from new Jersey from the Motor Vehicle Commission. And here's the information that's on it. The actual driver's license number, date of birth, uh, the name, address, uh, you know, what color their eyes are? All that good stuff. Organ donor.

### ⏱️ [00:45 - 01:29]

It's all being extracted successfully there. So that's an example of using bedrock data automation, where you just give it a picture of that driver's license and it can automatically extract that information from it because it knows it's a driver's license. So it's pretty neat how useful it is. And this can be useful for preparing data, obviously for vector stores or knowledge bases. So if you want to extract data from this more unstructured information, that's a way of actually getting that into your knowledge base and using that to provide context for your AI systems. More generally, this is part of what we call intelligent document processing. What? That's what it's doing IDP for short. So if you see the term IDP or intelligent document processing, odds are they're talking about it in the context of bedrock data automation. It can also be used for analyzing videos, which is also cool.

### ⏱️ [01:29 - 02:13]

So if you give it a video file, it can actually do things like summarize what's going on in individual scenes and identify where those scenes are. It can identify explicit content that might exist in that video. It can extract text that's embedded in the video, and it can even find ads that are in the video and, well, maybe strip them out for you. That might be handy. So it's a really, really neat stuff that kind of borders on magic, really. Some high level concepts of BDA, bedrock data analysis. There's a standard and a custom output. So if you just throw a file at it and say go for it, it will just automatically figure out what the right standard output for that should be. So for a document, you're probably going to get back some sort of a JSON data for audio. You're probably going to get back a transcript file in text, etc., etc. so it will do its best to do the right thing just automatically if you throw data at it.

### ⏱️ [02:13 - 02:56]

But if you want more control, you can do that too. So there's also custom output for at least for documents, audio and images for video. Not so much right now, but you can specify exactly what fields you want to extract, and you store that specification for a given document. Type in what's called a blueprint. And there are standard blueprints like for driver's licenses like we just saw. You can start from those and extend them and modify them. Or you can define your own. So you can have your own custom output that extracts exactly the information you want from these documents, and nothing more. Once you have that those blueprints ready, you can store those configurations in a project with Bedrock Data Automation. And once you have a project that might include many blueprints for many different kinds of documents, you can start throwing data at this project.

### ⏱️ [02:56 - 03:41]

And you can do that programmatically from a script. So now you're starting to see how you can scale this up for doing large scale intelligent processing and extracting structure from that unstructured data. So through the API there's an invoke data automation async call on bedrock data automation. So from a script you can say here's my project, here's some data. Go do your thing with it okay. It's just that easy. So pretty cool stuff. So real quick, just to make this real, if you go to the bedrock console and currently it's under build, I mean, these menus tend to change very quickly over time. So you might have to hunt around a little bit. But look for data automation. And from here they should have a built in demo. So yeah let's try the demo and see how it all works. But if you want more information on what's going on, there's an alternate way of presenting it.

### ⏱️ [03:42 - 04:26]

So yeah, you select a file, review the results, and from there you can create a project and blueprint if you want to and then use those within a script. So let's try it out with a sample demo so you can upload your own data if you want to or import it from S3. Just to make life easier. Let's try that driver's license that we saw earlier in the slides there. And you can see here that you can put it in a custom bucket if you want to. By default it will make one for you, but you could put it wherever you want. Of course, if you want your own KMS key, you can do that if you want your own tags on the data. You can do that. But yeah, I'm just going to throw this picture of a driver's license at it and generate results. And you can see that this does in fact work. Now one little caveat here. You do need to have cross region support enabled for this to work at all. So I'm going to confirm that yeah I do have that enabled.

### ⏱️ [04:27 - 05:08]

And now we're going to let that run and do its thing. And here we go. All right. So if we skip down to the results kind of cut to the chase. We can see that same information that was in the slide. And yeah it looks accurate. So that's kind of amazing if you ask me. And we can also see some of the stuff we can control here. So we have the standard output here, which is kind of what it's doing by default. And you can choose different granularities. We'll talk about that in a moment. We can also choose the text format that we want to get out in this case. So we're getting text with markdown formatting. But if we want a plain text or HTML or CSV we could choose that as well. Also, it has the ability to return bounding boxes for the information that it found on the original image.

### ⏱️ [05:08 - 05:51]

So if you want to know where it got the date of birth, it can give you the actual image coordinates, where that came from as an option. And it can also have generative fields where it actually generates a description and high level summary of what this thing is about. Probably not terribly useful for a driver's license, but for other types of documents? Maybe so. And you can also have the choice of returning just JSON data, or also JSON plus additional files that might be associated with that. So um, only for documents there. So yeah, it actually works. That's kind of cool. And if you want to play around with it some more, you certainly can um, go back to the demo and just start over. And from there you can try a different document types. You can try your own data, you can try images, you can try videos, you can try audio.

### ⏱️ [05:51 - 06:34]

They have some built in examples here to play with too. So kind of fun stuff. But I just wanted to show you that to make it real. All right, let's go into a little bit more depth here with document processing in particular with bedrock data analysis. So some file types that can accept ah, PDF, Tiff, JPEG, PNG and doc X or word document and it will output either JSON or JSON plus files like we just saw in the demo there. So again, with a plain old JSON, you might be missing some extra data. So there might be additional files like CSV for tables or the overall text extraction or the markdown format. Right. And you can also export to HTML or CSV if you want to. We saw those options in the demo as well. And remember that came up earlier by the way, in the context of structuring unstructured data.

### ⏱️ [06:35 - 07:19]

So one of the recommendations was to take unstructured data, reformat it as HTML. And that will make your model be able to understand it better. Here's another way of doing that that's a little bit simpler. You can also select the granularity of responses. And we we glossed over those choices in the demo there. But you can choose from page level granularity element level which is the default or word level granularity in the responses you get back in that JSON output structure. So you can get granularity of responses at the page element or word level. You can also choose for bounding boxes to come back to or generative summaries. We also saw that in the demo as well for image processing. We didn't look at that too closely, but that accepts either JPEG or PNG images at the moment, and what you can get back from that is both an image generator and a caption.

### ⏱️ [07:19 - 08:04]

If you want, you can also get what's called the Interactive Advertising Bureau taxonomy, basically trying to categorize that image into what it's all about. If there are any logos in the image, it can try to identify those and identify what they are. If there's any text in the image, it can extract that. So in this example here it could extract the text. Welcome to the Infinite Toolbox. It also has content moderation features. So if you want to identify if there's anything objectionable in that image it can tell you. And it will return that in JSON format. For video it will take mp4, movie file, Avi, MKV or WebM formats. It will extract a full video summary that summarizes what the video is about chapter summaries, which, by the way, implies it can identify chapters to begin with, which in itself is pretty cool.

### ⏱️ [08:05 - 08:47]

Also, the same IAB taxonomy we talked about with images, a transcript of the entire video, Any text found in the video, like AWS, reinvent any logos found in the video. Also content moderation features. And again, this is returned in JSON format for audio that will take Amr, Flac, M4A, MP3, Ogg or WAV formats, and it can also handle a variety of languages as well that will extract for you a summary of the file, a full transcript of the file, and that will include speaker and channel labeling in that transcript. So we know who's saying what when. You can also break that up into topics automatically. And it also has content moderation if you're saying any naughty words. And again the output format is JSON. Talk a little bit more about BDA blueprints.

### ⏱️ [08:47 - 09:30]

So if you're doing custom output how does that work. So there are different kinds of fields. There are basic fields. And these can be explicit or implicit. Implicit meaning they are transformed in some manner and not just raw data. There are also table fields. When you're setting up your blueprints, there are groups that you can organize fields together into, and there are custom types you can define. So for example, you could create a address type that consists of the city, street, zip and state or whatever all mashed together, and that would be an example of a custom type. You can also create blueprints from a prompt. So if you don't want to actually be specific and, you know, define these in the UI and get into the nitty gritty of defining different fields yourself, you can just do it through a prompt and say, hey, I want this blueprint to do this.

### ⏱️ [09:30 - 10:14]

You figure it out and you can actually have a foundation model. Try to generate that blueprint for you as part of the blueprints feature. Again, pretty cool. And there are a lot of pre-existing blueprints. You don't need to reinvent the wheel for different document types. So if you do have a passport or something, there's probably a blueprint for that already that you can start from. Some uses of blueprints. What are they for. So you can actually use these for a bunch of different things. One is for classification. Blueprints can automatically try to classify your document and figure out where it should go, what blueprint should be used, so it will automatically use the class and description to try to automatically classify that document that matched the blueprint at hand. Blueprints can be used to extract data, of course, so you can extract specific fields. Even if it's from tabular data, it can get it out of there for you.

### ⏱️ [10:14 - 10:57]

Blueprints can also be useful for normalization. So normalization refers to the problem of, you know, the same data being called different things basically. So key normalization can deal with different names for the same data. Um, you know, maybe it's called street in one place and street address in another place or street one in another place. Key normalization can combine all those different labels together to mean they're the same thing. And similarly on value normalization, if the data in those key under those keys is different, uh, it can try to make that more consistent for you. So, you know, a great example is date formats. Those vary from country to country. Value normalization could allow you to have a consistent date format or anything else for that matter. Obviously, blueprints can transform data as well.

### ⏱️ [10:58 - 11:15]

You can split your data, restructure data fields, mix and match it however you want to, and you can also use it for validation. You can check if your data is within specified ranges, if it's the expected size, things like that. So some basic validation to make sure that your data is accurate to begin with can also be done using blueprints.
