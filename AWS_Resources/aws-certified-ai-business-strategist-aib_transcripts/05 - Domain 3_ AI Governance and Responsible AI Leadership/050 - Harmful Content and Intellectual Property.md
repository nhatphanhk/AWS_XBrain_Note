# Harmful Content and Intellectual Property

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 050  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129459)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:56]

So now let's talk about harmful content. So it can appear in three ways, either it's been unprompted, or you just use the system and you get it automatically, or you try to make the system give you harmful content. So generative systems are more exposed to this, because the output is very much open-ended. So the control sits at the boundary. You need to filter the inputs and the outputs, you need to be able to deny topics, mask data, and refuse some requests. So for example, your support assistant should deny medical and legal topics, or should refuse any instructions that remove a safety part, and should mask card numbers, for example, if that is one of the use cases. And limiting the assistant to, for example, employees-only, is not going to be a good control, because your employees also can be harmed by a bad answer, and anything that the model gives back to your employees can be copied by your employees outside.

### ⏱️ [00:56 - 01:51]

So output safety is your responsibility, not the model's provider, and it's why it's important for you to control with the specific controls the type of inputs and outputs that goes into your model. So now let's talk about intellectual property. So intellectual property is running both ways, what goes in and what goes out, this is IP. So in, you can, for example, send to your model some prompts, some documents, and some code, but you can also send confidential data. And so, it turns out that if you paste, for example, a confidential data contract or, you know, any kind of things that's confidential to your company into a model, you have done a leak, you have leaked data to the model. And it doesn't undo it to ask for a summary of it, the model, especially the big public ones that you know, they are getting trained on any data that gets sent to them, unless there is an agreement with, for example, a corporation that it doesn't happen.

### ⏱️ [01:51 - 02:40]

And similarly, anything that comes out of the model is also potentially protected. You don't know and you don't own whatever the model creates, so it's highly possible for you that you send something to the model, and then at some point, you will get a paragraph of the confidential data reproduced. Obviously, model providers and so on try to avoid this, but it is very much possible. And so, for this, you need to review anything that goes into the model and anything that comes out of the model before using it. So of course, you don't want to review everything, and it's mostly sized by risk class. So you're going to do a rule onto what goes onto which tool, you're going to understand the tool terms before approval to make sure, for example, that the model doesn't get trained on your inputs, and you want to record what each system was given.

### ⏱️ [02:41 - 03:00]

Finally, if you get outputs from the model and you wanna use them for your company, you need to make sure you have a legal review of it if the output is being published or sold. So that's it, you should have a better understanding about what is harmful content and intellectual property risk when using a model. I hope you liked it, and I will see you in the next lecture.
