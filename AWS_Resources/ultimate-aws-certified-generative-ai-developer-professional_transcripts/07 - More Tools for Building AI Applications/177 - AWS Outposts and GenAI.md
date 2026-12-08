# AWS Outposts and GenAI

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 177  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684725)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

Why are we talking about AWS outposts in this course? Well, there are some relevant connections to generative AI, mainly that there are a lot of laws out there in the world surrounding AI and how the data for it is being treated and handled. So it is especially relevant to this particular world. So different jurisdictions will have different data compliance laws. And to comply with that, maybe you need to go so far as to having an outpost installed. So you make sure that that data is not going anywhere outside of your own organization, outside of your walls. Also, for highly sensitive information, maybe it's classified or something if you need to keep it all in-house. AWS outpost is one way of doing that, even if you're using that for AI applications. So sometimes it's kind of an overlooked thing, you know, when you're sending data off to use a big AI model in the cloud, you got to make sure that the data you're sending across the wire is okay to send across the wire.

### ⏱️ [00:49 - 01:36]

Often it's not. And you really do need an on premises solution to satisfy the security requirements that you have. So that might be one way of doing it. If you do need an outpost for what you're doing, make sure you have sufficient compute and storage capacity for your foundation model inference stages. So you want to take a look at your on premises data volume and requirements, and make sure you have enough capacity for your foundation models because they can eat a lot of compute space. A local caching and all the other usual tricks for optimization apply here. So you might want to also use caching just to minimize the movement of data. So if you are still using external models, maybe your outpost can be a way to do some of that processing locally and be a little bit more judicious about what you do send outside of the premises through local caching.
