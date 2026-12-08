# [SOA] STS Overview

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 06 - Domain 4 - Identity and Access Management  
> **Bài giảng (Lecture):** 138  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36174394)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now let's talk about AWS STS which is a security service at the backbone of all of AWS. So it's called a Security Token Service and it allows to grant limited and temporary access to AWS resources. So you have tag tokens and they can be valid up to one hour or more and they must be refreshed when they're invalid. So when you want to get these tokens you must first issue an API call into the STS service. So when you assume a role, for example, this is an STS AssumeRole API call. What's going to happen is that you assume a role within your accounts for enhanced security so that you have credentials that will be invalidated after a while, or you can assume a role in a cross account access type of setting, to assume a role in a target account to perform actions there.

### ⏱️ [00:49 - 01:33]

So AssumeRole gives you credentials and then they will be expired at some point. So you need to AssumeRole when credentials expire. You can also AssumeRole with a SAML. So that means that your users are logged in with SAML and then you exchange that SAML token to get credentials from STS, you first must configure of course, STS, to be able to exchange and verify these SAML tokens. You can also do AssumeRoleWithWebIdentity. So this is when the users are identified with an identity provider such as Facebook Login Google login, or anything OIDC compatible, and then they're going to exchange these credentials for, again, credentials of STS. They're gonna be temporary.

### ⏱️ [01:33 - 02:15]

And now this API call is sort of deprecated and AWS is going to recommend for you to use Cognito instead. You also have GetSessionToken. So this is when you're doing MFA from a user or an account root user and you want to get actual credentials after having logged in with MFA. So when you're using STS to assume a role, you must first define an IAM role within your account or cross account, and then you define which principals can access this IAM role. Then you're going to use the STS service, to retrieve credentials, and then impersonate the IAM role you have access to, for example, using the AssumeRole API. So again, as I said, you have temporary credentials.

### ⏱️ [02:16 - 03:03]

So if we have a look here, for example a user wants to access a role in the same or another account. It's going to do an AssumeRole API to STS. Of course it must be authorized to perform that API call. Then STS is going to look at the permissions, and then say, "Okay, you're good to go." Here are some temporary credentials, and then these credentials are going to be used, and we will have assumed the role, thanks to these credentials. So if we have a look at cross-account access with STS, let's say we have a Dev account and a Prod account and we have an S3 bucket in Prod that we want to access from IAM users in a group in Dev. So the first thing we have to do is to create an IAM role in the production account and this IAM role is going to have access to the S3 bucket.

### ⏱️ [03:03 - 03:47]

Next, we grant in the IAM group permissions, to assume the UpdateApp IAM role from the other accounts. So we're going to be able to assume this role and then we're going to get back STS roles credentials. And then these credentials will allow us to access the bucket in the target accounts. So this IAM role, that we define in the production account, must also of course, authorize the development account to assume it. And so if you have an IAM group of testers that are not authorized to assume this role then they cannot access your production account. So you've seen the process of using STS to assume a role and get temporary credentials. So I hope you liked it and I will see you in the next lecture.
