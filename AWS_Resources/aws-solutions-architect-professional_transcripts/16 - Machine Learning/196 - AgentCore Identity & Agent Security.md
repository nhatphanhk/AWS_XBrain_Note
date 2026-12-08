# AgentCore Identity & Agent Security

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 196  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881943)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So let's have a look at the AgentCore security. So let's look at what happens when you have a single IAM role. So all the users are using the same agent and the agent has only one IAM role. What happens is that then every user using the agent will inherit these permissions. And so the agent, if it accesses the database, can access the rows of every user. So that means that the user A can get, for example, the user B's data, and that is a security vulnerability. So what is the solution to this? Well, it's to pass the user's identity to each call, and this is called AgentCore identity. So with AgentCore identity, the agents are going to act based on the sign-in user's permissions without any secrets in the code.

### ⏱️ [00:47 - 01:31]

So how does that work? Well, the user is first going to sign in your IdP, and then it's going to pass a JWT. So a token, to your AgentCore runtime, your agent. This is done behind the scenes, of course. And now, this agent is going to pass this token to call APIs, third-party APIs, for the users. For example, a calendar API will be called as the user because the user passed his token. There's also a token vault managed by AgentCore. And this is where all the user's tokens are going to be stored and secured and encrypted. So the idea now with this slide and with this setup is that the agent can act for the user and as the user on the backends. And therefore, you have separation of duties on everything.

### ⏱️ [01:31 - 02:16]

So there's a concept called 2LO and 3LO. So the question is, when you have an external API, does the agent call it as the agent itself or on behalf of the user? So if it's 2LO, that means that the user's credentials are not taken into account. It's the agent's credentials that are taken into account. And the system API is called by the agent. So that means everyone has pretty much the same access to this system API. But as I just showed you, with the authorization code with 3LO, the user has to log in and consent. And then the token will be stored in the token vault for the agent. And then the agent will be able to call the API as the user, for example, the calendar API. So it's called 2LO versus 3LO.

### ⏱️ [02:17 - 03:05]

So as a summary, here is the end-to-end flow for AgentCore identity. So the user signs the IdP, we get a JWT token, and then we pass it along to the AgentCore runtime, which is going to get this token, store it in AgentCore identity, and then in case we need the user to approve a token, a login or something, we will have a consent screen for 3LO that the user needs to approve only once. Then the token is stored in a vault, which is managed by AgentCore and is KMS-encrypted. From this, the agent knows how to act like the user and will be able to make API calls to either Google Calendar, for example, using the user's token or internal APIs using the agent's own token.

### ⏱️ [03:05 - 03:11]

All right, so now we've learned about AgentCore identity. I hope you liked it and I will see you in the next lecture.
