# Section Intro

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 09 - Security, Identity, and Compliance  
> **Bài giảng (Lecture):** 208  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53562009)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

Welcome to the section on security, Identity and Compliance where you'll learn how to protect your generative AI applications, secure the data they rely on, and ensure that access is managed responsibly across your entire architecture. In this part of the course, we focus on the tools and patterns that keep your AI systems safe in real world production environments. We'll begin with the principle of least privilege, the foundation of all secure system design. You'll learn how to apply least privilege to gen AI workloads, how to mask or salt sensitive data, and how to design systems that minimize exposure without sacrificing functionality. From there, we'll explore AWS identity and access management, IAM, and how to use fine grained policies to control who can access models, data sets, vector stores, prompts, secrets, and APIs.

### ⏱️ [00:49 - 01:32]

We'll compare encryption at rest and in transit, and you'll see how AWS Key Management Service, or KMS, protects sensitive information throughout your AI pipeline. We'll also cover tools designed specifically to identify and protect sensitive data, including Amazon Macie for PII detection and AWS Secrets Manager for securely storing API keys, connection strings, and other credentials your applications depend on. Next, we'll move into identity and network protection. You'll learn how Amazon Cognito handles user authentication and authorization, how AWS helps to defend your AI endpoints from malicious inputs, and how to use Amazon VPC to isolate sensitive components of your system.

### ⏱️ [01:32 - 01:56]

Finally, we'll look at AWS Privatelink, a powerful way to keep traffic off the public internet and securely connect your applications to bedrock databases and other critical services. By the end of this section, you'll understand exactly how to harden your generative AI systems. Protecting identities, securing data, locking down access, and ensuring compliance across the entire solution. Let's get started.
