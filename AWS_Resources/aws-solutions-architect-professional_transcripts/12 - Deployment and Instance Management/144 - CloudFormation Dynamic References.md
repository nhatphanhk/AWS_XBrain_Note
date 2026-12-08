# CloudFormation Dynamic References

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 12 - Deployment and Instance Management  
> **Bài giảng (Lecture):** 144  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881887)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about dynamic references in CloudFormation. So we can store values in Systems Manager Parameter Store or we can store secrets in Secrets Manager. And we can actually reference these values into your CloudFormation templates. The idea is that CloudFormation is going to retrieve the value of the specified references during any create, update or delete operations. For example, you may want to retrieve the master password of an RDS database instance from Secrets Manager. So here's an example. We have CloudFormation. We're going to get either a value from the Parameter Store or Secrets Manager by using the key. So this supports three kinds.

### ⏱️ [00:44 - 01:29]

It supports SSM for plaintext values stored into the Systems Manager Parameter Store, it supports ssm-secure for secure strings stored in the Systems Manager Parameter Store, and finally, it supports secretsmanager for the secret value stored in the Secrets Manager service. The syntax to resolve one of these values is to use resolve service name and then reference key. So for SSM, we have resolve SSM parameter name and then version. And here's the example. So we have an Amazon S3 bucket and for the access control settings, we want to resolve it directly from the SSM Parameter Store.

### ⏱️ [01:29 - 02:12]

We have SSM secure, so this time, it's to store actual secrets values, but from within the Parameter Store. And so it's the same syntax. But instead of SSM, you have ssm-secure because we know that the value is encrypted. And here is an IAM user and it turns out that the password of this IAM user is resolved from within the Parameter Store as a secure parameter. And finally, for Secrets Manager, here we have an RDS database instance, and we resolve the master username and the master password directly from the Secrets Manager service by using, again, the dynamic references in the syntax that I just wrote above, which is pretty long but very explicit.

### ⏱️ [02:13 - 02:21]

So dynamic references are super important. And that's it. So I hope you liked it, and I will see you in the next lecture.
