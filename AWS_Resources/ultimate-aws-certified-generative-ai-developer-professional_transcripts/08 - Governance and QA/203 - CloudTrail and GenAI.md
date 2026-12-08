# CloudTrail and GenAI

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 08 - Governance and QA  
> **Bài giảng (Lecture):** 203  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53695383)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Very quick note here just to tie CloudTrail back to generative AI for you, and you've seen how it's generally useful to any system you might be building from a governance standpoint, but specifically it can also track any API calls that were done to Amazon Bedrock, and this might provide an audit trail of both which prompts were used. And also it has detail that it's logging of when those prompts were called and who actually issued those prompts. And it might seem a little bit creepy, but this is actually a compliance requirement in a lot of places, including the United States right now. So if you are interacting with a chatbot somewhere, yes, everything you do is getting logged and stored somewhere for compliance reasons and law enforcement reasons. So careful what you say out there, people. But from your standpoint as a developer, you need to have a way of tracking and logging that information.

### ⏱️ [00:45 - 00:46]

CloudTrail might be the way to do it.
