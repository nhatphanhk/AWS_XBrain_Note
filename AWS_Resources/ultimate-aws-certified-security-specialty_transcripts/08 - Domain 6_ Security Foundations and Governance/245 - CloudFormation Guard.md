# CloudFormation Guard

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 08 - Domain 6: Security Foundations and Governance  
> **Bài giảng (Lecture):** 245  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/39027498)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's talk about CloudFormation Guard, or the cfn-guard. So it's a command line interface CLI tool that is used to validate CloudFormation templates against organization policy guidelines, so what can you do with it? Well, for example, you can create a rule saying that every S3 bucket should be encrypted if created via CloudFormation. So for this, how do we do it? Well, we create these policies thanks to a domain-specific language, which looks like this. For example, we have a file named rules.guard. And in it we say that for the S3 buckets, the property of ServerSideEncryptionConfiguration should say AES256. Otherwise, we're saying that it will fail because the bucket encryption is not configured with the correct algorithm.

### ⏱️ [00:47 - 01:23]

And so once we have this, we have our template.yaml file and we run the CLI tool to validate the YAML file against the rules that we have defined as part of CloudFormation Guard. And if it passes, we're good to go. If it doesn't pass, then we can start, for example, a CI/CD pipeline. So cfn-guard is not used to verify the syntax of your CloudFormation template. It's used to verify if your CloudFormation templates obey some rules that you have defined as part of CloudFormation Guard. Okay, so that's it for this lecture. I hope you liked it and I will see you in the next lecture.
