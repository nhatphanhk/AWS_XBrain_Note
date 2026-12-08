# Using Comprehend, Lambda, and Bedrock together

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 051  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684167)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Really quick video here for something oddly specific in the exam guide. So that is the pattern of using comprehend together with lambda to enforce data quality before it goes into your bedrock system. So one thing you can do is use a lambda function and use that to call Amazon Comprehend to filter your data or transform it before it goes into bedrock. So you can use that for doing things like redacting personally identifiable information, extracting entities from the data, detecting the language, or maybe classifying that data using comprehend tied to lambda. So the idea, you know, one way of doing it is on the right here as data is being received from bedrock data automation or S3 or someplace else that can hit Lambda, which will then filter that data using comprehend before sending it along to bedrock. What's bedrock doing with it?

### ⏱️ [00:44 - 01:21]

So maybe you're cleaning up transcripts before sending it into a bedrock knowledge base, right? And you're using comprehend as part of that process being coordinated by Lambda. Another example application would be prescreening user generated content before it goes into an agent. So maybe this isn't going into a knowledge base. Maybe this is some file that somebody uploaded as part of their prompt. You know, it's additional content to go along with that context explicitly. Again, lambda with comprehend could be one way of filtering that data and classifying it or otherwise processing it along the way. So Lambda Plus Comprehend does give you some capabilities that are kind of interesting to note for the exam.
