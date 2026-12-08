# API Gateway Websocket API

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 23 - AWS Serverless: API Gateway  
> **Bài giảng (Lecture):** 352  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26101848)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So let's discuss, WebSocket APIs with API Gateway. So what is WebSocket? WebSocket, anytime you see it, it means that there is a two way interactive communication between the user's browser and a server. And it's two-way because the server, can choose to push back information to the client without having the client making a request to the server, okay? So this enables stateful application use cases. And so WebSocket APIs are often going to be used in real time applications such as chat applications, collaboration platforms, multiplayer games and financial trading platforms. So in the context of a chat application, the client is going to connect to a WebSocket API on API Gateway and is going to establish a persistent connection.

### ⏱️ [00:50 - 01:36]

So there's not multiple connections, it's just a connection is open and the API Gateway is connected to the clients. Then on the first connection there's going to be a Lambda function called onConnect. That's going to be invoked and you can do whatever you want such as persisting the connection ID into DynamoDB and we'll see this in details in the next slides. Then whenever the client chooses to send a message over this persistent connection, it can invoke a new Lambda function called sendMessage. And then finally, when the client has sent many messages and want to disconnect, it will be sending a message to the Lambda function, onDisconnect. So we can work with any kind of integration API Gateway has in the backend. It could be Lambda functions, could be DynamoDB tables, or HTTP endpoints whatever you want.

### ⏱️ [01:36 - 02:24]

The idea is that there's a WebSocket API. So what I'm not showing in this graph is how to send data back to the client. But I will be showing this to you right now in the slides as we go over the details over how WebSocket works because I think it is important to you to understand this, to understand the questions at the exam. So there's a WebSocket URL that starts with wss, it's an encrypted WebSocket URL. And it looks like this. There's some unique ID.execute-api.region.amazonaws.com/the stage name. So this is when you've deployed your WebSocket API. So the client is going to connect to WebSocket API Gateway and establish a persistent connection into it which is going to invoke the Lambda function and pass on a connection ID. And the connection ID is going to remain persistent as long as the client is connected to the API Gateway.

### ⏱️ [02:24 - 03:04]

Then the connection ID can be for example, persistent into Amazon DynamoDB to store some metadata around who the user is for example. Then the client wants to send some messages to the server. So it's going to use the same URL I just gave you, some dummy data in here. And it's going to send messages over the persistent connection into the WebSocket API and these messages are called frames. So these frames are going to invoke a new Lambda function and we'll see how the routing works in a few minutes. But the connection ID is going to be the same. So the Lambda function can interact with DynamoDB to retrieve the user information based on the connection ID, do whatever it wants and maybe persist some messages back into DynamoDB.

### ⏱️ [03:05 - 03:52]

And so if the client chooses to send more messages through the API Gateway on the WebSocket API, is just going to send more frames over the same connection. And therefore the connection ID is not going to change and is going to be reused when the Lambda function is invoked. Now, how does the server, or API Gateway communicate back to the client without the client making a request? So again, we use the same WebSocket URL and we do the same thing as sending messages but now we want to get some data back. And there is when you have an API Gateway, a connection URL callback and it looks like this, it looks just like the URL but slash at connections, slash connection ID.

### ⏱️ [03:52 - 04:42]

And if a Lambda function or whatever, makes an HTTP post that is signed using IAM SigV4, to this connection URL callback by specifying the connection ID of the client, it is going to send back a message from the API Gateway into the client. And this allows for two way communication which explains how you can obviously set up a chat application because you need to send messages but also receive messages. Now, for the operations of this URL, the very specific, slash connections ID URL you can do a post to send back a message from the server to the connected WebSocket client. You can do a GET to get the latest connection status of the connected WebSocket client, and a DELETE if you wanted to disconnect the client from the WebSocket connection.

### ⏱️ [04:43 - 05:30]

Finally, how does the client know which Lambda function to invoke or which backend to invoke? In WebSocket, there is a concept of routing. So the incoming JSON messages are going to be routed to a different backend. And if you don't specify a route, it's going to be sent to the default route. So you can create a route selection expression to select the field on the JSON to route from. So let's go through a concrete example. So say the incoming data from the client into our API looks like this, the service is chat, the action is join and the data is room, room1234. Then we have a Route Key Table that we define at the API Gateway level. Where we define connect, disconnect, default which are mandatory routes and then our custom routes, join, quit, delete, et cetera, et cetera.

### ⏱️ [05:30 - 06:19]

If we specify the sample expression to API Gateway, $request.body.action, it is going to look at the action field of the incoming data which currently says join. So the result of this expression is going to be evaluated against a Route Key Table available in the API Gateway. And we see that a join route does exist. And so therefore the API Gateway knows that this route is connected to a specific backend and that could be a Lambda function or anything else that API Gateway integrates with. And in case there is no route being matched then it's going to go into the default route. So that's it for how WebSocket APIs work. I give you way more information than what you need going into the exam but I think it is very important for you to understand how this works at a high level.

### ⏱️ [06:19 - 06:43]

And so from an exam perspective, just remember WebSocket APIs is for two-way communication and the routing you need to understand it. The routing is used to make sure that you can route to a specific backend based on the routing expression because the connection is already open and the routing should be part of the incoming data message. So that's it. I hope this helps and I will see you in the next lecture.
