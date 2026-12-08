# KMS Key Policies & IAM Principals

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 30 - AWS Security & Encryption: KMS, Encryption SDK, SSM Parameter Store, IAM & STS  
> **Bài giảng (Lecture):** 416  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/36527178)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about KMS Key Policies and I wanna give you a few examples. So we know that a Key Policy is used to define who has access to your KMS Key. And the default KMS Key Policy that you create through the AWS Console allows anyone within your account to access your KMS Key, as long as they have the proper IAM permissions. So this is a special one. And if you wanted to explicitly authorize a specific user, it could be whatever user, it could be a user, an IAM role, it could be a federated user, for example, as you can see in this example on the right-hand side. You could, for example, allow which KMS actions you want, such as encrypt, decrypt, et cetera, et cetera.

### ⏱️ [00:44 - 01:31]

And then you explicitly outline the principal. In that case, the federated user in this example, does not need, additionally, an extra IAM policy to use your KMS key because it's been explicitly allowed in the KMS key policy. So what kind of principals can we explicitly allow in KMS key policies, but also in anything IAM? Well, we have the account and the root user. So when you define something like this, such as principal, AWS and then the account number, or the account number, and then root, you allow every principal within the account, okay? And then IAM policies kick in. Next, you can authorize a specific IAM role by outlining the role ARN directly in the principal statements.

### ⏱️ [01:31 - 02:16]

You have IAM role sessions, so this is when you have an assumed role, or when you have an assumed identity through Federation. For example, for Cognito identity or SAML. You also have IAM users when you outline a specific user in your accounts, or of course, in other accounts. You have federated user sessions. This is what we've seen before. So when you have user federation in AWS, you can specify a specific federated user, and then you can also allow a specific service. So you can see the principal now has a service to allow specific services to use your KMS key. Or if you wanted to allow everything and everyone, you can just use a Star or AWS star. Okay, so that's it for this lecture.

### ⏱️ [02:16 - 02:19]

I hope you liked it and I will see you in the next lecture.
