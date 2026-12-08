# API Gateway - Part 2

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 073  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30990866)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So some additional knowledge regarding the API Gateway. So first of all, if you wanted to make the API available as an offering to your customers you can use a usage plan and API keys. So usage plan defines who can access one or more deployed API stages and method, and how much and how fast they can access them. So you define what's called a usage plan. Then this leverages API keys to identify API clients. And then, thanks to this, API keys is going to be able to meter and to measure access. You can also configure throttling limits and quota limits that will be enforced on individual clients. So talking about these API keys, they're alphanumeric strings that are secret and you distribute them to your customers and that's how they get identified into your API.

### ⏱️ [00:42 - 01:27]

For example, this is the example. And you can use them with usage plans to control access through APIs. So you can apply throttling limits at the API key level and also quota limits. That is the overall number of maximum requests. Also, you can have this kind of error, the 429 Too Many Requests error. And this applies at the account, stage, method or client level using a usage plan. And so when you have this, you must implement some client side logic to implement a retry mechanism and an exponential backoff to make it work. The other thing around API Gateway is WebSocket API. WebSocket is a two-way interactive communication between the user's browser and a server.

### ⏱️ [01:27 - 02:11]

And the server has the possibility to push information to the client, which enables stateful application use cases. The WebSocket APIs are super helpful, especially with real-time applications such as chat applications, collaboration platforms, multiplayer games, and financial trading platforms. It works with different AWS services such as Lambda or DynamoDB or even HTTP endpoint. And the architecture is as is, so let's take an example of a chat application. So the clients will connect to your API Gateway through a persistent connection through the WebSocket API. And then the API Gateway is going to invoke a Lambda function called onConnect. Maybe that will persist the connection to the DynamoDB table.

### ⏱️ [02:11 - 03:04]

Then another Lambda function called sendMessage to send a message and persist that message into DynamoDB. And a last Lambda function called onDisconnect, which will be invoked whenever the connection is disconnected. So how do you channel back replies to the client? Well use something called the @connections. So here is your WebSocket URL. Okay? And then through this you're going to get a connection ID which you're going to persist in the DynamoDB table. And then for each connection, you're going to get a connection URL callback. Which leverages the @connection handle. And if you invoke that URL so slash at connections, slash at connection, ID, then if your Lambda function is posting a message into this URL callback, which is on your API Gateway, then the API go is smart and says, okay, I know I should send back a message back to my clients.

### ⏱️ [03:04 - 03:52]

And this is how WebSocket works for two-way communications. On the one way it goes from the client to the API Gateway to Lambda functions. And then on the other way, anything that posts data into this special callback URL with the @connections will be able to send back data to the desired clients. So we also have private APIs in the API Gateway. And they can only be accessed from your VPC because they're private and you need to leverage a VPC interface endpoint. Now each endpoint can be used to access multiple private APIs if we wanted to. So let's take an example. We have a private API Gateway and we want to connect from within a private subnet to it. So we're going to create an interface endpoint in that subnet. And then EC2 instances can access through the interface endpoint, our private API Gateway.

### ⏱️ [03:52 - 04:37]

We have one level of security where we can control access to the interface endpoint using a VPC endpoint policy. But we can also define an API Gateway resource policy. In that case, the resource policy is attached itself to the API Gateway, and this is to allow or deny access to the API from selected VPCs and VPC endpoints, including from cross AWS accounts. So we have two levels of security and we can use the aws:SourceVpc or aws:SourceVpce for endpoint conditions in our resource policy on the private API Gateway to control access to it. Let's look at a solution architecture where we put API Gateway in front of a legacy backend.

### ⏱️ [04:37 - 05:19]

It's called a strangler fig pattern. So the idea is how do we modernize an old backend without breaking its clients? So we have API Gateway in front of our old backend. And why? Well, because it's going to add authentication, throttling, caching, WAF, and no backend change. So we get all these features out of the box. And then we're going to add our backend. So sometimes we'll need to convert the payload, for example, from JSON from the API Gateway into XML. So that's the legacy backend, for example, that is working on SOAP or XML gets the current format, the good format. So we could use Lambda functions to convert the payload. That's one. And then we have the full integration.

### ⏱️ [05:19 - 06:02]

Now let's say we want to move a route at a time. So we want to, for example, to modernize the slash payments route. In that case, we can move it to a new service, Lambda or ECS, and then use the API Gateway to move to that route instead of moving everything to the legacy backend. And this is why it's called the strangler fig pattern. And you can see that the user's route, we keep as is and it goes into the legacy backend. And over time, we keep on repeating this process. Until we shrink it and that it's gone and fully retired. And we've migrated our backend from a legacy backend to a fully modern backend, all fronted by the API Gateway. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
