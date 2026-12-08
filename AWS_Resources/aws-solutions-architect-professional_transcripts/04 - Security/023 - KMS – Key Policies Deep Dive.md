# KMS – Key Policies Deep Dive

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 023  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881819)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

So, if we have a look at a custom KMS key policy, this one allows administrators. So these key administrators will have the permission to manage the KMS key. And in this instance of this policy, we can look at the principal part and we see that we have a user called KMSAdminUser and a role named KMSAdminRole, which both have access to pretty much many API calls on the KMS key to administer it. But as you can see, encrypt and decrypt are not there. So that makes it a key administrator but not a key user. So that's the difference. And you can add any kind of IAM users or roles as key administrators.

### ⏱️ [00:42 - 01:30]

Then you also have users of the key. So this is what the policy would look like. You can define a user, a role, or, again, a target account if you want to have cross-accounts. And here the actions you would look at, for example. You would look at the encrypt, decrypt, re-encrypt, generate data key, and describe key type of API calls. So, here we have authorized ExampleUser and ExampleRole. And because they've been explicitly outlined in the KMS key policy, then they are authorized to use this key. They don't need an IAM policy to do so. The alternative, of course, is to use the default KMS key that we saw before, and then define IAM permissions from within IAM so that your users and your roles may be able to use the keys.

### ⏱️ [01:31 - 01:34]

Hopefully that makes sense. I hope you liked it, and I will see you in the next lecture.
