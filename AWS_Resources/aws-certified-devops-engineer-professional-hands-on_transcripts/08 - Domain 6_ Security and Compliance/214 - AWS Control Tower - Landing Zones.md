# AWS Control Tower - Landing Zones

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 214  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935838)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now, let's talk about landing zones in Control Tower. So, landing zones are automatically provisioned, secure, and compliant multi-account environment based on AWS best practices. Now, this concept may be quite obscure. So, a landing zone is a combination of many things. We have an organization that is used to create and manage multi-account structure. We have Account Factory to easily create accounts and make them adhere to configs and policies. We have OUs to group and categorize accounts based on the purpose. SCP to make sure you have fine-grained permissions and restrictions. IAM Identity Center to make sure we have centralized user access to all the accounts and services.

### ⏱️ [00:42 - 01:27]

And Guardrails to make sure we have rules and policies in place to enforce security, compliance, and best practices. And Config to make sure we are assessing the resources' compliance alongside the guardrails. So, a landing zone is a concept to talk about the combination of all these things. So, when we refer to a landing zone, we have the organization that is made up of the management account, different OUs, and within the security OU, we have, usually, a log and archive account and an audit account. We have an Account Factory facility within Control Tower to create new accounts and make sure they're properly configured. We have IAM Identity Center to make sure the users can log in into all the accounts securely using one login.

### ⏱️ [01:27 - 01:45]

And then, we have guardrails, so either preventive guardrails by applying SCP at the organization's level, or using detective guardrails by using Config and monitoring the compliance of everything across your organizations and accounts. So, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
