# CloudWatch RUM

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 08 - Governance and QA  
> **Bài giảng (Lecture):** 199  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684765)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Something that isn't explicitly related to generative AI, but does come up in the exam guide, so you at least need to know what it is. Is CloudWatch Real User monitoring or Rum for short? Hmm. So this is for testing mobile application performance. So it can be either iOS or Android that's supported. So they give you a little bit of a snippet of code you can include inside of your mobile app that integrates it with CloudWatch rum. And this will allow you to visualize and measure page load times errors. Application launch times, things like that that are specific to mobile apps, and the responsiveness of those mobile apps. And this is done from real user sessions. So it's not, you know, being synthetically generated. We're actually firing up this app on end user systems on their phones and measuring the actual performance that they're seeing from the end user standpoint.

### ⏱️ [00:46 - 01:04]

This integrates with something called application signals in CloudWatch, and it allows you to view the results using x ray traces. So that is what CloudWatch rum is all about. It's only relevant to generative AI if you have a mobile application for your generative AI thing, and you want to measure its end to end performance, so that might be a tool for doing so.
