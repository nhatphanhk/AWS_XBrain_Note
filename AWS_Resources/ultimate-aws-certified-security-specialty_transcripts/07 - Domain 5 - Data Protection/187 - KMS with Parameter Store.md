# KMS with Parameter Store

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 187  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36265618)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Another very short lecture on how KMS is integrated with the SSM Parameter Store. So we know we can use KMS keys to actually encrypt and decrypt the parameters in the Parameter Store of type secure string. So here we pass in the parameter value. For example, API key, and the SSM Parameter Store will automatically call the KMS service to encrypt it and get back the encrypted value of that parameter. Now, there are two types of secure string parameters in the SSM Parameter Store. The first one is the standard. And so all these parameters will be encrypted using the same KMS keys, but if you're using the advanced type of parameter, they can actually be bigger than what KMS allows for encryption.

### ⏱️ [00:44 - 01:28]

And so therefore, each parameter is going to be encrypted thanks to encryption envelope. So using a unique data key, and this is the concept of encryption for advanced type of parameters. So to encrypt it, we simply specify the KMS key we want, if it's a custom one, or we can use the AWS-managed key, the AWS SSM key. It only works for symmetric KMS keys and all the encryption will happen within KMS. So to make sure that we can access a parameter in the Parameter Store that has been KMS encrypted, we must have access to both the KMS key and the SSM parameter from an IAM perspective. All right, that's it. I hope you liked it and I will see you in the next lecture.
