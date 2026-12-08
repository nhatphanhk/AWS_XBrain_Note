# AWS Wavelength and GenAI

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 179  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684727)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So why are we talking about AWS wavelength here? Well, there's some specific things that you might want to think about in the context of this exam. One is just the high level thing that it's for edge deployments for mobile devices on 5G networks. So if you have a requirement for super fast response times from a mobile app in particular, maybe wavelength is part of the answer. Also, it is a mechanism for secure routing between the cloud and on premises, potentially. And if you have a mobile app, this might be a very quick way of accessing foundation models. So like I said, you know, if you have a specific requirement for really, really good latency on mobile apps in particular, wavelength might be part of the answer. And a specific consideration for gen AI is that we often have both low latency, lighter work that needs to be done, as well as heavier lifting that needs to be done, you know, within the foundation model itself.

### ⏱️ [00:48 - 01:09]

So one thing you can think about if you are using wavelength is how do I distribute that traffic between the wavelength zones at the edge and the parent region that based on that workload. So generally speaking, lower latency, lighter work should be done at the edge on wavelength, whereas the heavier lifting should be done at the parent region. Okay. So that's all you need to know about wavelength.
