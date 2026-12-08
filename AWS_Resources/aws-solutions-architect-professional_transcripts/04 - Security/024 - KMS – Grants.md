# KMS – Grants

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 024  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881821)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's talk about a concept that you may not be familiar with called the KMS key grants. So KMS key grants allow you to grant access to specific KMS keys that you own to other accounts or IAM users or roles within your accounts. So you may say, well, why don't you use a KMS key policy? Well, there's a reason. It's often used for temporary permissions. So you can be creating a grant for a variety of operations such as encrypt, decrypt, sign, verify, as well as even creating more grants. So these grants are for one KMS key only and one or more IAM principals.

### ⏱️ [00:42 - 01:25]

So you say, hey, I grant this KMS key to these three users. And once granted, a principal can perform any operation as specified in the grant. So it's like your key permissions are definitely ruled by your KMS key policy and also any KMS key grant you may have defined on top. These grants they do not expire automatically, you must delete them manually. But the benefit of using a grant is that you do not need to change the KMS key policy or the IAM policy, you just define the grant and you're good to go. So why do we have key grants in the first place where it seems like it's kind of duplicating the role of, well, key policies?

### ⏱️ [01:25 - 02:09]

Well, it turns out that AWS is using key grants all the time and you may have seen grants sometimes in your KMS key policies. So why? Well, we grant AWS services the right to use the KMS key to encrypt your own data at rest. And so the service that will use the key will create a grant on behalf of a user, and then it will leverage the permissions and retire that grant as soon as the task is complete. So this is how services are allowed to use your KMS key. It's because you create a grant behind the scene and your service has the right to use your key. So to allow a service to use your KMS key, you must have the CreateGrant IAM permissions.

### ⏱️ [02:09 - 02:33]

So when you start an EC2 instance and its root EBS volume is encrypted, behind the scenes what's going to happen is that Amazon EBS is going to create a grant, and then thanks to this grant, it's going to be able to decrypt the root EBS volume and to encrypt it as well. So this is the behind the scene usage of KMS. I hope you liked it, and I will see you in the next lecture.
