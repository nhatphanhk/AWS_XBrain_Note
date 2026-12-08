# Amazon Quick

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 04 - AWS Managed AI Services  
> **Bài giảng (Lecture):** 110  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/58233135)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Amazon Quick. So it is a successor to something called Amazon Q Business. So if you see Q Business at the exam, it is Amazon Quick now. So both are interchangeable for now. And it's an agentic AI assistant for your employees. The idea is that it's going to connect to your company's documents, apps, databases, and the internet, and it's going to allow you to perform research, analyze things and act. So you can ask stuff to Amazon Quick, such as research our top three competitors and write a report with citation. Show me our last quarter sales by region as a chart, or every Monday email the latest sales dashboard to my team. So it's built on Amazon Bedrock, but you don't use Bedrock and your data is never used to train model.

### ⏱️ [00:44 - 01:34]

So here the capability is that you just connect Amazon Quick to your data and you're good to go, nothing to set up. So how does that work? Well, there's something called Quick Index, which is pretty much a fully managed RAG in which you connect to your company's data. So it could be knowledge bases from Amazon S3, SharePoint, OneDrive, Google Drive, Confluence, webpages, and so on. And then you have capabilities of Amazon Quick, such as Quick Research to do deep research using agents to combine with your internal data and also the internet. Quick Flows to build simple automations, for example, give me a weekly report email. Quick Automate, this is for multi-step agentic workflows across systems. And you can also have human approvals, and Quick Sight to generate AI-powered BI dashboards and to ask questions about your data.

### ⏱️ [01:34 - 02:25]

It used to be called QuickSight as one word. And you have spaces where you can share documents, dashboards, and agents for a team. So Amazon Quick is quite powerful because as soon as you connect it, you're good to go. Now, how can we have authentication to Amazon Quick? Well, it's integrated with something called IAM Identity Center. So the idea is that the users by logging into IAM Identity Center are going to receive a set of permissions and they can only access the documents they should have access to. So I authenticate through IAM Identity Center. I become an authenticated user and can ask questions to Amazon Quick, but it is secure. I only have access to what I should have access to. And the cool thing about IAM Identity Center is that it can be configured with external identity providers or IDP, such as a Google login or Microsoft Active Directory.

### ⏱️ [02:25 - 03:07]

So if you have a login within your company, you can use that through IAM Identity Center to make users log into Amazon Quick. So Amazon Quick has a lot of integrations. So we have knowledge bases. They are fully managed RAG and they're indexed using Quick Index. So what do we have? We have, for example, Amazon S3, Google Drive, OneDrive, SharePoint, Confluence, Web Crawler. So pretty much anywhere where your data may be in your company, but also databases which are going to be very helpful when you build dashboards with Quick Sight, for example. So databases could be Redshift, Athena, RDS, Snowflake. And then once you have the data, you can also perform actions on third-party services.

### ⏱️ [03:07 - 03:53]

So we have Jira, ServiceNow, Zendesk, Salesforce, Slack and Outlook with the prebuilt connectors. And these are agents that will just do the work, for example, creating a Jira issue. But also you have the option to connect to pretty much anything that is an MCP server or OpenAPI to connect to your own systems with your custom connectors. And again, the agent can perform multi-step workflows thanks to these connectors. You can also build apps in Amazon Quick. So you want to build and publish web applications without coding and you just describe them in natural language. For example, a project tracker, a customer dashboard, a training portal or a data entry form that is based upon your own internal data.

### ⏱️ [03:53 - 04:37]

So you say, for example, let's build a project tracker, then the code is generated live. You can preview it in the editor. You can iterate, for example, adding charts, moving things and so on. And then you publish it in Amazon Quick and your team can have access to it. So it's super cool because on top of your company's data, if you have access to it, you can build very quickly any type of application. So apps can on top of it embed Quick Sight visuals. It can use actions so you can even like integrate with third party systems. You can have spaces as knowledge base and you can call for a foundation model, whatever you want to get summaries or classification of your data. So Amazon Quick is a super cool service. It's very much out of the box ready to just do whatever it needs to do on your data.

### ⏱️ [04:37 - 04:56]

So anytime at the exam you see something around exposing your company's internal data to your employees for them to build dashboards or ask questions or build the agents, this is it. This is a very key enhanced type of solution. All right, that's it. I hope you liked it and I will see you in the next lecture.
