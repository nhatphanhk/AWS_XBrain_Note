# AppSync Overview

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 28 - Other Serverless: Step Functions & AppSync  
> **Bài giảng (Lecture):** 399  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19732092)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Now, let's talk about AWS AppSync. And AppSync from an exam perspective, there's two angles to it. The first one is that it's a managed service that uses GraphQL. So if you want to build a GraphQL API on AWS, look no further than AppSync. What is GraphQL? Well, GraphQL makes it easy for applications to get exactly the data they need. It's a new style of API. The idea is that you just ask for the fields you want, and GraphQL returns just that. The idea with GraphQL though is that you can combine data from one or more sources into a graph. So that means that the dataset behind GraphQL can include NoSQL data stores, relational databases, HTTP APIs, and they're all combined together.

### ⏱️ [00:42 - 01:33]

GraphQL in AppSync has direct integrations with DynamoDB, Aurora, OpenSearch, and other sources, and you can get any data from anywhere if you want to with Lambda to extend the pattern. The second angle for using AppSync in AWS is to have realtime WebSocket integration or MQTT on WebSocket. The idea is that if you're building a realtime application that needs to access a data feed, you have many ways but one of these ways is AppSync with a WebSockets. You could also use an application balancer or the API Gateway, but AppSync is one of these options. Then, if you have a mobile application and you want to have local data access and data synchronization, AppSync is also a replacement for something we've seen that was outdated called CognitoSync.

### ⏱️ [01:33 - 02:20]

So this can come up in the exam as well. Finally, to get started with AppSync, you just need to upload one GraphQL schema and we'll see this in the hands-on. So in a diagram, we have AppSync in the middle, and to get started with AppSync you need to create a GraphQL schema. So, we upload the schema and this is what schema may look like. And then you have a client and the client will say, "Hey, I want to do this query on AppSync." And you're specifying, for example, in this research the name of the human, and then the fact you want its name, the fact that we want to know which movies it appears in, and the Starships. And then AppSync will run its own resolver. So this is the way, this is the magic of GraphQL. It works with resolvers, and one of these resolve resolver may be DynamoDB, so that means fetch the data from DynamoDB.

### ⏱️ [02:20 - 03:05]

And then AppSync knows how to automatically return the data in JSON form to the client to comply exactly with the exact query that was asked. And as we can see, it is a very nested JSON, but with GraphQL, you can ask for any fields and they will be returned automatically by AppSync. So that's the general idea. Obviously, going into the exam, you do not know how to write a schema or a query and so on. You just need to know the high level. But I want to show you the behind the scenes. So at a high level, AppSync has integrations for your web applications, your mobile apps that all use GraphQL, but also anything that's going to be realtime. So it could be a realtime dashboard, for example, or any application that needs offline data synchronization and a replacement for CognitoSync.

### ⏱️ [03:05 - 03:48]

For AppSync, at its core, you have GraphQL schemas to upload and resolvers to tell how to fetch data. For these resolvers, we have direct integration with DynamoDB, Aurora, OpenSearch, or anything you want through a Lambda function, or an already existing public HTTP endpoint with the HTTP integration. And if you need to log anything that was happening in AppSync, it is integrated with CloudWatch Metrics and CloudWatch Logs to get this information. Finally, because we're creating an API in AWS, we need to talk about security. So, there's four ways you can authorize applications to interact with your AppSync GraphQL API. The first one is with API_KEY. So you generate these keys just like for the API Gateway and give them to your users.

### ⏱️ [03:48 - 04:29]

The second one is to use AWS_IAM to allow IAM users roles or cross-account access to your AppSync API which is also very similar to what we saw for the API Gateway. Then we have OPENID_CONNECT if you wanted to have an integration with an OpenID Connect provider and a JSON web token. And finally, AMAZON_COGNITO_USER_POOLS to integrate with already existing user pools you have created in Cognito and through Cognito User Pools. Then you can federate through other social login providers for example. Finally, if you want to get HTTPS security on AppSync with a custom domain, the recommended solution is to use CloudFront in front of AppSync. So, that's it for this theory lecture. We'll go in the hands-on to get some practice.
