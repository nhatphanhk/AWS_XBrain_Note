# Grounding Amazon Quick in Your Data (Spaces, Knowledge, Index, Connectors)

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 121  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/57275749)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Let's talk in a little more depth about how you can ground Amazon Quick in your own enterprise data. So the basic building block is spaces, Quick Spaces, and this is how you create a shared context for specific teams or groups of users. So it's a way of organizing your data, your resources, and your actions to a specific team or domain and controlling access to that information and those capabilities. That way your agents and your chats can only answer from within that context that they have access to. As an owner of Amazon Quick, you can share, link, and unlink these resources from a space. Viewers are just asking questions and downloading files that come out of these applications. Now it's an important point that if you have permissions on a space that does not supersede any individual permissions you might have for the documents within that space.

### ⏱️ [00:44 - 01:29]

So sharing a space does not automatically give you access to everything in that space. It has to be both. You need to have access to the space and also access to the underlying assets within that space to actually have access to it. So they think a lot about access and security in this stuff. What goes into a space? A bunch of stuff. You can upload files into it, dashboards, your own data sets, your own knowledge bases, which as we'll see are sort of a index on top of external data, and also any applications that you want to integrate with as well. So you can actually tie that into a space where, again, you can specify the permissions of who can own and view that space's contents and scope that to a specific team or domain. So you can have a space that's relevant only to information and capabilities that a team needs. So, you know, kind of principle of least privilege here going on.

### ⏱️ [01:29 - 02:11]

And then your agents in QUIC, your apps in QUIC, your flows and research in QUIC, those all draw upon the information and capabilities in that space, which scopes what these agents and apps and flows and research can do and what they can access. Pretty simple. Now let's talk about the QUIC index a little bit. So how does this accelerate all this external information and make it quickly available to Amazon QUIC and your chat and your apps and everything else? Well that's where a QUIC index comes in. So your knowledge bases, which can be something that your apps use, all share one single QUIC index. So there's one QUIC index per Amazon QUIC account basically. And you can control access at the knowledge base level on top of that, but your QUIC index is sort of this overarching thing.

### ⏱️ [02:11 - 02:55]

By the way, if you are migrating from QBusiness, this is a way of doing that easily. So QBusiness has been deprecated. If you need to move this into Amazon QUIC, which is their recommended migration path, there is a bring your own index capability that will ingest your QBusiness index into a QUIC index and make it a little bit easier to migrate from a QBusiness to Amazon QUIC. You can also integrate Bedrock knowledge bases as well. Again, Bedrock knowledge bases and QUIC knowledge bases are not the same thing, but this is a path for actually incorporating your Bedrock knowledge bases into QUIC. There are some limits here, 25 gigs for pro and 50 gigs for enterprise plans. But your data sources can come from a bunch of stuff. They can come from S3, SharePoint, Microsoft, Google Drive, Confluence, even a web crawler if you want.

### ⏱️ [02:55 - 03:37]

Those can all feed into your QUIC index, which will index and keep that index in sync over time and then your knowledge bases, which might be policy documents, customer feedback knowledge base, product documentation knowledge base, whatever it might be, that can consume that index to figure out where that data is, where it's coming from, how to access it, how to retrieve it quickly. And then those knowledge bases in turn can be used within your spaces, which can be used by your agents and your researchers and your flows. There's also connectors that we should talk about too. So there's in all about 50 different supported applications that Amazon QUIC can talk to. And there's three different classifications of integration here. So there's action connectors. That's what most of these application connections are.

### ⏱️ [03:37 - 04:21]

So this is ways to call into external services, or maybe they're inside your own organization. But if you need to read or update data or trigger a process externally from Amazon QUIC, this is how you do it through an action connector. Some examples are Slack, Microsoft Teams, Jira, Salesforce, ServiceNow, GitHub, Notion, HubSpot, QuickBooks, Box, Asana. So yeah, I mean, I can like go create a new node in Notion. I can go, you know, access some data from Salesforce. I can go close a ticket in Jira or open a ticket in Jira automatically through Amazon QUIC using these action connectors if I set them up. Then there's data access integrations. So specifically for connecting your external applications to reach data inside of it. So this is the, this is used within knowledge bases.

### ⏱️ [04:21 - 05:05]

So it's not really directly used by your analysis front end under the hood. You can connect your knowledge bases to external applications to reach their data through the data access integrations. And then there's knowledge bases kind of sitting on top of that. So you can build these knowledge bases on top of Amazon S3, SharePoint, OneDrive, Google Drive, Confluence Cloud, or WebCrawler. Again, the list of knowledge base integrations is much smaller than the action integrations, but still pretty powerful. So wherever you're storing your data, whether it's Google or Microsoft or Amazon, we can get access to it. And even if it's on a website somewhere, that's fine too. And you can always build your own integrations using MCP. So remember too, that Amazon Quick can talk to MCP servers, it can talk to OpenAI APIs.

### ⏱️ [05:05 - 05:31]

So if you have any other data that's not on the list of official integrations, you can always provide your own interface to it and integrate it to it through MCP or OpenAI or just a plain old REST API. So if you have your own systems and your own APIs internally or externally for that matter, you can integrate that too. And remember too, another aspect of connections is that you can always embed Quick inside of Chrome, Slack, Teams, or Microsoft 365 too. So the front end also has its own integrations as well.
