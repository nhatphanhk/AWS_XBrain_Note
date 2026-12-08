# Running Amazon Quick: Security, Pricing, and Limits

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 04 - Agentic AI  
> **Bài giảng (Lecture):** 124  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/57275775)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Let's talk about all the nitty gritty with Amazon Quick. Let's start with security and governance concerns with Amazon Quick, and you know, it leverages all the same stuff you would expect from AWS, right? So for identity, of course, it's going to integrate with IAM. You can also support SAML, Active Directory, all the usual suspects for integrating with either AWS's or your own enterprise's identity systems. So remember that stuff, you know, it's built to integrate into your enterprise with or without an AWS console account, so you're not limited to IAM. You can also use your own in-house identity systems as well. You can take advantage, of course, of all of AWS's network features for keeping your data secure, VPCs, Direct Connect, VPNs, VPC access restrictions, whatever it might be. That's kind of the whole point of Amazon Quick, right?

### ⏱️ [00:42 - 01:30]

You have more control over how your data is being used, where it's being sent to, and who can use it, right? Encryption, of course, is going to be encrypted in transit on TLS. SPICE, we haven't, you know, we'll talk about that more when we talk about QuickSight. That's basically its underlying engine for accelerating analytics queries. That information is encrypted at rest, and it does integrate with KMS for customer managed keys as well. Data controls under the hood for the data that you're accessing through Quick. You have things like row-level security, namespaces, domain allow listing, and you can also set your own data sovereignty and mobile device settings as well. Assurance, so for controlling what this stuff outputs, you can have guardrails in place and toxicity filters, that's a hard word to say, to make sure it's not doing anything off the rails or anything offensive.

### ⏱️ [01:30 - 02:13]

You can also audit what it's doing through CloudTrail, of course, and any compliance programs you have can be applied to Amazon Quick as well. Most importantly, though, you know that your data is not being used to train somebody else's model. So the data that is consumed by Amazon Quick to produce its output is not going to be used to improve a model that might be used by your competitors. That's a big deal. That's kind of the whole point of Amazon Quick. Pricing currently has four plans available. There is currently a 30-day free trial for the Plus account, and for both Free and Plus, you do not need an AWS account at all. It has its own login system, its own user base. So it's meant to be accessible to anybody, not just developers using AWS consoles.

### ⏱️ [02:13 - 03:04]

Now at the professional enterprise levels, you would need an AWS account. So at that tier, you're going to get things like increased index storage and also at the enterprise level, the ability to create dashboards and datasets through Amazon Quick and the ability to use Quick Automate, which we talked about earlier. And the difference between Free and Plus is just bigger storage quotas and also the ability to share your spaces and knowledge bases with others and to create custom chat agents, not system chat agents. Also for professional enterprise, it's worth noting there is a $250 per account per month infrastructure fee on top of that. And it's also important to note that this is not all you can eat. So if you have agent hours beyond four on the pro tier or eight on the enterprise tier, that's going to cost you an additional $3 per agent hour and $6 per research hour.

### ⏱️ [03:04 - 03:46]

And if you have index overage storage, that is also in addition. So as is often the case with AWS, there are other hidden costs that you need to think about, especially if you're going to be using this in any sort of scale. A few other things to watch out for and limitations, you know, the exam tends to like to focus on these sorts of things. First of all, GovCloud currently does not support all the AI features that we just talked about with Amazon Quick. It's limited to quick site analytics. You cannot structure your spaces. So spaces cannot be nested within each other. And you can have a limit of 20 resources of each type per space, per type, mind you. That number 20 keeps coming up. There's also a limit of 20 uploaded files per chat.

### ⏱️ [03:46 - 04:26]

And under the hood, we talked about the space capacity a little bit, but in more granularity, there is a limit to the size of the documents that you can provide it. So you can provide a lot of individual files that are up to 10 gigabytes. For a PDF Word or PowerPoint document, that's limited to 500 megs. And for any other type of document, 50 megs, so pretty generous, right? You're unlikely to hit that. Also like we talked about earlier, remember that sharing a space does not grant access to its linked assets automatically. It's an intersection. So you need to have access to the asset and also have access to the space to have access to it through Amazon Quick. And you do have a control to that access pretty granularly.

### ⏱️ [04:26 - 04:56]

So by default, you can control access per knowledge base and also per space. And you can also have document level access control lists for SharePoint, S3, Confluence, or Google Drive. Again, we talked about connectors earlier. Remember that that long list of 50 plus connectors is mostly for actions for ingesting data into a knowledge base. That list is shorter. And finally, like we mentioned in the previous slide, keep in mind that there are gating in place for usage. And if you go over that usage that's included in the plan, you will be billed for that in addition separately.
