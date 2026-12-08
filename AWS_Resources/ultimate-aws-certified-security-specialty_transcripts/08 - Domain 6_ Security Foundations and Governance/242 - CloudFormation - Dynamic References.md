# CloudFormation - Dynamic References

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 08 - Domain 6: Security Foundations and Governance  
> **Bài giảng (Lecture):** 242  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/39027684)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's talk about CloudFormation Dynamic References. So the idea is that from within a CloudFormation template, you wanna reference external values that are stored in the SSM Parameter Store or Secrets Manager. And what's going to happen is that CloudFormation will retrieve the value during any stack, create and update operations. So we can store, for example, database credentials, password, third-party API keys, etc. in Parameter Store or Secrets Manager and they will be retrieved at runtime. So here's the example. CloudFormation is going to receive a template for create or update, and then it can get values from SSM or Secrets Manager. So we have three kind of dynamic references. We have the SSM dynamic reference, and it's for plain text values stored in the SSM Parameter Store.

### ⏱️ [00:47 - 01:38]

Then we have the SSM Secure, which is for secure strings stored in SSM Parameter Store. So please notice here that SSM and SSM Secure indicate, one, plain text, the other one, secure strings. You cannot mix them together. And finally, we have Secrets Manager to retrieve secret value directly stored in Secrets Manager. And so the way it works is that in your CloudFormation template, you should have a resolve, then service name, and then reference key. So I'll show you in a second how that works. So say for example, we have this IAM user and we resolve an IAM password user from SSM, and we use SSM Secure. So it's going to be a secure value, so it's going to be encrypted. So in that case, CloudFormation will at runtime fetch the SSM Secure value from the SSM Parameter Store and then we'll be able to create an IAM user.

### ⏱️ [01:40 - 02:02]

For RDS, for example, here we use Secrets Manager, and again, the values are stored in Secrets Manager. So we have resolve Secrets Manager, and then we fetch the secret value to create an RDS database instance. So hopefully you get the idea behind dynamic references and its benefits for security. I hope you liked it and I will see you in the next lecture.
