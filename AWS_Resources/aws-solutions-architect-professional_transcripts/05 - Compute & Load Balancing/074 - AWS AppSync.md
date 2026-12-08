# AWS AppSync

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 074  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30990876)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's talk about AWS AppSync. So AppSync is a managed service that uses GraphQL. And GraphQL, what is it? Well, it's a query language that makes it super easy for the applications to get exactly the data they need by requesting it in the request. So it was a bit of a revolution. And so the idea is that thanks to GraphQL, you can combine data from one or more sources, such as your NoSQL data stores, your relational databases, your HTTP APIs, and it has deep integration because it's AWS and it's AppSync. So you can integrate it with DynamoDB, Aurora, OpenSearch or other sources. And you can even define your own custom source with AWS Lambda. On top of it, there is a real time feature. So you can push in real time a GraphQL subscription to your clients so that they get real time data over WebSockets.

### ⏱️ [00:47 - 01:34]

And well, because this is a fully managed service, you get authentication with API keys, you get IAM security. You have OIDC integration, Lambda integration and also Cognito user pools. Next, we have real-time subscriptions in AppSync. The idea is that you want to push live updates, such as your chat, your score, your dashboard, to many clients. So how does that work? Well, your clients are going to open a GraphQL subscription to AppSync. And this is going to be having a call called on new message. And so on each mutation, every time something is going to change in the backend, for example, the resolver is going to be DynamoDB, then AppSync is going to push all the updates to the subscribers over WebSockets, the protocol.

### ⏱️ [01:34 - 02:19]

And so AppSync is going to manage the connections for you. So you don't need to store any connection ID. All of this is done through the SDK and the capability. So this is a big difference versus the API Gateway WebSocket API, which also gives you real-time updates. But with the WebSocket API on API Gateway, this is a raw channel and you need to manage your connection IDs. Whereas with this feature of AppSync, AppSync does it for you. So how does AppSync work? Well, you have AppSync in here, and your clients are accessing AppSync, very important, mobile apps, web apps, realtime dashboards, or even for offline synchronizations. Within AppSync, you have GraphQL schemas and then resolvers. And these resolvers know how to get the data from the various sources of data.

### ⏱️ [02:19 - 02:48]

So it could be DynamoDB, Aurora, Elasticsearch Service, Lambda, which leads you to pretty much any kind of source you want or HTTP to lead to public HTTP APIs. Finally, of course, you monitor AppSync with CloudWatch metrics and logs. So from an exam perspective, AppSync is going to be used whenever you see GraphQL or whenever you need to have access to realtime data as well for an API. Okay, so that's it. I hope you liked it and I will see you in the next lecture.
