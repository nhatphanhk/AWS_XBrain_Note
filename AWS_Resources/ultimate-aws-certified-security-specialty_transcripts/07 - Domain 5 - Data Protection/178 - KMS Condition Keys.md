# KMS Condition Keys

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 178  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36237584)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So while using KMS, we get access to a few condition keys and the first one is kms:ViaService. So kms:ViaService ensures that your KMS key is going to be only used by the specified AWS service. So here if I create a key, and I say the action is for the user to create a grant, and kms:ViaService EC2 or RDS, that means that this user can only use this key through Amazon EC2, so EBS volumes or RDS to encrypt RDS databases. So it's very helpful to limit scope and to make sure a key cannot be used outside of certain services. So the IAM user, of course, then must be authorized to use the key to grant it to the AWS service.

### ⏱️ [00:47 - 01:31]

And this is something you'll see when you have AWS-managed key. You will find this ViaService condition in them. So have a look at, for example, the KMS key policy of aws/ebs and you will find something similar. The second thing is kms:CallerAccount. So you can allow or deny access to all identities, IAM users, and roles in a specific account. So this is an example for the KMS key policy. Here we have principal star for AWS, which means everything within AWS as long as the condition kms:CallerAccount corresponds to your account ID of your key meaning that anything within this account can use this key. So these two condition keys can come up at the exam.

### ⏱️ [01:31 - 01:36]

So it's good for you to have seen them once. I hope you like this lecture and I will see you in the next lecture.
