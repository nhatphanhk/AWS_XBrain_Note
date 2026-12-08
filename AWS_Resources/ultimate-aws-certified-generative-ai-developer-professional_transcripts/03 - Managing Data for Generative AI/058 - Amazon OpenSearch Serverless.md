# Amazon OpenSearch Serverless

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 058  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684219)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:01 - 00:47]

A few words about the more recent serverless version of OpenSearch, and keep in mind this was only introduced in January of 2023, and it usually takes at least a year for new technologies to make it onto the exam. So if you're watching this video before 2024, you might not need to pay too much attention to it. But regardless, you should know this exists if you're actually going to go out and apply what you're learning here to the real world, which hopefully is the goal. You should know that OpenSearch serverless is a thing. It can make your life even easier. It provides on demand auto scaling, so unlike the managed version of OpenSearch, you don't have to think about the number of underlying servers it manages that for you. The main difference when using the serverless version versus the managed version is that you don't think about domains anymore, you think about collections.

### ⏱️ [00:47 - 01:32]

Just another word of how you organize your indices there. And you can create two different kinds of collections a search collection or a time series type of collection. Those are the two different collection types. OpenSearch. Serverless is always encrypted. You give it a KMS key and it does the rest. You can enforce your own data access policies and encryption at rest is always required. It's always there with the serverless version, and you can configure your security policies across many collections at once. Unlike the managed version where you need to have separate policies for each individual domain, so a little bit easier to use at scale. Their capacity in serverless version of OpenSearch is measured in OpenSearch Compute Units or Acus. You're able to set an upper limit to control your costs if you want to.

### ⏱️ [01:32 - 01:59]

The lower limit, however, will always be two for indexing and two for search servers. Beyond that, setting it up and using it pretty much the same as it was in the managed version. You just go to the console for OpenSearch and now you'll see two different sections there. Over on the menus on the left. One will be for the managed version and one will be for the serverless version. I would imagine that over time they'll start to promote the serverless version more, but as of this recording anyway, it's, uh, it's still a new thing, so we'll see how it goes.
