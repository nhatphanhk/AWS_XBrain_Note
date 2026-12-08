# Access Control and Data Security

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 047  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129453)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:01 - 00:46]

So now let's talk about access control and security. And first, I want to introduce the concept of you to least privilege. The idea is that each person and each system within your company should only have the minimum IT access required to perform their job. Otherwise, you have security issues because people can ask around about things that they shouldn't have access to. Here's an example. You have a support agent, so one of your employees, that talks to an assistant, and the assistant has access to the HR folder and the policy library within your company. Now if you allow the assistant to access everything and the assistant doesn't check the support agent's permission, then the support agent should be able to ask about salaries of his coworker.

### ⏱️ [00:46 - 01:35]

And of course, you don't want that, right? So the assistant should also check the agent's permission to understand that it has only access to the policy library, for example, to know that returns should be made within 30 days or 90 days, but not the HR folder. And you need to know as well that your assistant is a system and it should also have least privilege, meaning the assistant should be able only to access what it needs to access at the time it needs to and not anything else. So least privilege is a very big concept in IT that's used all around. Now you have three ways also to have important data security measures. First one is to protect data at rest and in transit with encryption. Let me explain this to you. So data at rest is data that will be sitting like files on your computer, but it could be files on servers, files on disks, all these kind of things.

### ⏱️ [01:36 - 02:17]

These disks, these servers, your computer need to be encrypted so that anyone who is trying to access them cannot read your data. The second type of data you need to protect and also encrypt is data in transit. This is when you send data to another system from your system. So for example, whenever you use your computer and you go to a website, for example, google.com, you have an encrypted communication with that website. That means that whenever you transfer data to Google, for example, your web search, your login information, all of that is encrypted. That means that someone in the middle that receives that communication and tries to intercept it will not be able to decrypt it and will not be able to see what is happening. And that is the whole basis, of course, of web security.

### ⏱️ [02:17 - 03:04]

So encryption in AWS is on by default in all managed services such as, for example, Amazon Bedrock. Now you also want to mask or remove sensitive fields when the task does not need them. So for example, you can mask card numbers, you can mask addresses, you can mask whatever is personal information. And for this, you can use Amazon Bedrock Guardrails because they have a filter to mask sensitive data in prompts and answers. You also need to absolutely log access so that use can be audited. So who did what on which documents and what decision was made? All these kind of things are important, not just for audit and for governance, but also for security because with this information, you're able to trace back a specific request to a specific user and understand if it was approved or denied.

### ⏱️ [03:05 - 03:16]

Again, if you don't have any logs, you don't have any proof for the auditor, and that could be a problem for governance and for security. So that's it for access control and data security. I hope you liked it and I will see you in the next lecture.
