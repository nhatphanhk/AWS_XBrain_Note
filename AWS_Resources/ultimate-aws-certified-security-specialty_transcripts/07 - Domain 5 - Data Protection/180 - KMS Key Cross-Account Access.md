# KMS Key Cross-Account Access

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 180  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36265546)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So let's have a look at now cross-account access for your KMS key. So let's say we have an account, has a KMS key, and we have another account with IAM users or IAM roles and they want to access our KMS key. So we have to create a KMS key policy on the account A. And as you can see, underneath the principal, we authorize root of account 123456, which is the account B. And by root, we mean the entire account itself. So this grants access to account B for this KMS key. But now, of course, to still have access to your KMS key, account B has to have its own security mechanism. So your IAM user or your IAM role will have an attached policy, and this policy should have all the KMS APIs needed such as encrypt, decrypt, and so on.

### ⏱️ [00:48 - 01:29]

And the resource should be the KMS key ARN of the account A. Then we can encrypt and decrypt files. So it's very simple. That makes sense. It's similar to what we've seen for many cross-account stuff. Now, what if we want to allow not the users to just encrypt and decrypt but the services of the cross-account to access our KMS key. Bit more complicated. So this time, we want, for example, to have an EBS volume that's going to be encrypted with a KMS key belonging in another account. So it's similar. We need to have a KMS key policy, but this time, if you notice it's a little bit bigger because we have the grants. So we have CreateGrants, ListGrants and RevokeGrants.

### ⏱️ [01:29 - 02:17]

Why? Well, these grants are necessary because they allow us to pass permissions to an AWS service to use this key. So thanks to these grants. Then in the IAM policy of the IAM user and IAM role, we need to also have the matching conditions. So CreateGrants, ListGrants and RevokeGrants. But thanks to these grants, for example, an IAM user, can create a grant internally in the backend for the EBS service to encrypt and decrypt volumes. And that's the magic of grants right here. So let's think of a last way to use a KMS key in a cross-account manner. That's through assuming an IAM role. So let's say account A has a KMS key. Well, we just have a very simple KMS key policy, that's a default KMS key policy, allowing anything within the same account to access the key.

### ⏱️ [02:17 - 03:01]

And let's say we create an IAM role that has the proper IAM role policy to access this one key. Perfect. Then, of course, the role can access the key. This is not a cross account type of setting, but, of course, this role can be assumed by user in another account. So there can be a trust policy. And then the user can access the KMS key of account A by assuming this IAM role. So we've really seen like the different ways that it's possible for us to do cross-account access for KMS keys. And so when you're sharing a KMS encrypted RDS DB snapshots across accounts, you make sure that you first share the KMS key associated with the target account using a key policy.

### ⏱️ [03:01 - 03:28]

So we have account A an RDS snapshot that's encrypted with your key A. And then we're going to attach a policy again that I just showed you before that allows access to the target account to this key, so we can share the encrypted snapshot. It can be then accessed and then decrypted and we'll have the DB instance that could be running from a snapshot in another account. All right, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
