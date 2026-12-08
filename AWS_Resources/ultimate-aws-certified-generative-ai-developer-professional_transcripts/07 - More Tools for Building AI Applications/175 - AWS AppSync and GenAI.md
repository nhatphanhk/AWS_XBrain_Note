# AWS AppSync and GenAI

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 175  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684721)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:40]

Real quick, let's talk about AWS Appsync, which sounds like a very general purpose thing, but in fact it's highly specific. So it's Appsync GraphQL in particular. And this is a mechanism for connecting your apps and services to data and events, which sounds very general, but it's centered around GraphQL, which is a graph query language. And as you might imagine, anything graph related probably comes from a social media company because they care about these graphs of users and the connections connecting those users together. We're talking about graphs in the data structure sense here, not charts and graphs. So a graph means like nodes with connections between them and complicated connections potentially. So it was developed by Facebook, unsurprisingly.

### ⏱️ [00:40 - 01:23]

And its purpose in life is to retrieve data from multiple data sources, potentially, and return that as a graph structure. So it is fully serverless, and it also supports JavaScript and TypeScript, if those are your languages of choice for custom business logic. That business logic, by the way, lives in something called a resolver that sits between your actual GraphQL schema, the data model, and the data source. So your resolver is where that business logic happens and it can do any number of things. So for example, it might be talking to a lambda function that in turn talks to a foundation model. So if you need to make your foundation model output look like a graph, that might be a way of doing it. It seems like a very specific thing that you need to do, but just keep it in the back of your head that that's one way to do it.

### ⏱️ [01:23 - 01:44]

And specifically under the hood, Appsync uses something called Apache Velocity Template Language or VTL mapping. And actually to translate those GraphQL requests to your underlying data source. And in this case, that data source could be a lambda function on top of your foundation model. So that's Appsync GraphQL. And what it's all about should be all you need to know.
