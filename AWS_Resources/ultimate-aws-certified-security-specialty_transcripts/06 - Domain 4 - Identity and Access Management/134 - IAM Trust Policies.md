# IAM Trust Policies

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 06 - Domain 4 - Identity and Access Management  
> **Bài giảng (Lecture):** 134  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503405)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:53]

So now let's talk about IAM trust policies. So trust policies defines who is allowed to assume an IAM role, and we've overlooked them a lot, but every IAM role will have a trust policy and a permission policy. So the permission defines what the IAM role can do, and the trust policy defines who is allowed to assume this IAM role. So here is the default trust policy. So you have this allow principal with the account number and then root action, sts:AssumeRole. So this allows any identity in this account to assume the role, but you can have more restrictive stuff. For example, if you have a condition to the previous statement and you say, I want MultiFactorAuthPresent to be true, then this allows any identity to assume the role as long as the multifactor authentication mechanism is present, which is an enhanced security.

### ⏱️ [00:53 - 01:38]

But also for example, when you create EC2 instance profile roles, we have a service principal. So instead of principal being AWS root, we have now principal being Service ec2.amazonaws.com, which is saying that only the EC2 instances or the EC2 service can assume this role, and you can have this for so many things. So as soon as a service needs to assume a role, you will find in the trust policy the fact that the principal and the service will be matching that service. So it's important to have a look at this because the exam may show you IAM policies or may ask you about trust policies, and you need to know that trust policies can be restricting, can be used to restrict who can access this IAM role.

### ⏱️ [01:38 - 01:41]

All right, that's it, I hope you liked it, and I will see you in the next lecture.
