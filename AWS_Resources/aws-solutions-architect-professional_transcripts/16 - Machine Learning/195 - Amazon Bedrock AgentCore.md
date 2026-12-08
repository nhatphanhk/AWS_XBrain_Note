# Amazon Bedrock AgentCore

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 195  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881939)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's talk about Amazon AgentCore. The idea of course is to run your AI agents on AWS. So your agents are going to be deployed on AgentCore, the runtime, and once they're run they're going to be like a service. So it's like you deploy an API that your apps are going to call. So your agents on AgentCore can have many users. So let's take an example. You deploy a support assistant, which is an agent, and that's going to be used by thousands of customers. So it's called by users through your app or by other services or agents or by events and schedules. So all of these can call your agents on AgentCore. Each conversation, because it's a conversation with your agent, each conversation will have its own session and it will be isolated.

### ⏱️ [00:46 - 01:30]

So a deep dive now on the AgentCore runtime. So it's a serverless hosting feature for your agents and your MCP servers. And when your users are using your agents, every session is going to live inside of its own microVM. So you have your own CPU, memories and files. So every session is separated from one another, which makes sure that your users do not interact with each other. Whenever a session ends, your microVM is destroyed and the memory alongside with it is fully wiped. So the sessions can last up to eight hours. So if you want to keep a long-term state, you need to use something called AgentCore memory. Otherwise, the memory will be lost. Now, AgentCore gateway.

### ⏱️ [01:30 - 02:15]

So this lets agents use hundreds of existing internal APIs securely without having to rewrite them. So the idea is that you have Lambda functions, API Gateway, you have existing APIs, your own APIs, you have MCP servers, whatever. And you want your Bedrock AgentCore agents to use them. For this, you're going to deploy the AgentCore gateway and it's going to create an MCP endpoint tool search. Now, what is MCP? Well, it's a protocol that allows your agent to talk to your endpoints. So this is a translation layer, sort of. So now, thanks to the AgentCore gateway, you get one endpoint for all your tools. And then the Bedrock AgentCore agent, by asking the gateway what it needs, will find the right tool in the backend, which is crazy.

### ⏱️ [02:15 - 02:59]

Now, how does it work for authentication? Well, any authentication the agent has is passed to the gateway, which is then passed to the backend. So you may ask now, what's the difference between Step Functions workflow and AgentCore agents? Do you really need an AI agent or is a workflow enough? Well, if you know in advance all your steps and it's deterministic, then you want to use Step Functions workflow. If you have an agent that needs to make its own decision at runtime, and figure out which tools to use. You want to use an agent on AgentCore. So for Step Functions, we have a structured event. The strength is that it's simple, it's auditable, we have retries built in. And if we want to have per user OAuth, we have to build it.

### ⏱️ [02:59 - 03:39]

So it's like it provides us to the base, but then we have to implement functions in it. We have to implement functionalities. So examples like if you want to have order processing or move data or approvals, then Step Functions are amazing. And if you want to have something a bit more natural language driven, multi-turn, then agent on AgentCore. Because you can have a reasoning loop, you have dynamic tool choice, the identity is built in. And for example, it could be an assistant that books your meetings. It's a bit more flexible. So actually, you can use both together. They combine, because a workflow can call an agent, and an agent can start a workflow. All right that's it for this lecture, I hope you liked it, and I will see you in the next lecture.
