# S3 Security: Bucket Policy Advanced

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 10 - Amazon S3 Introduction  
> **Bài giảng (Lecture):** 134  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27513906)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So here are some examples of S3 bucket policies that are advanced and you don't need to know them going to the exam. Just to know that the possibility does exist. So you can use an S3 bucket policy to grant public access to the bucket, force objects to be encrypted at upload, grant access to another account using cross-account, and you can specify conditions on Public IP or Elastic IP, but not on Private IP. The source VPC or source VPC endpoint, and this works only with VPC endpoints, the CloudFront origin identity. So if you want the traffic to just come from CloudFront, MFA, if you want multi-factor authentication to be present, and you can find a lot of examples here and I invite you to have a look at it in your own time. Okay. So if we have a look at some of them that I think are very valuable, here's an example.

### ⏱️ [00:43 - 01:27]

So this one is restricting access to an S3 bucket to all principals, as long as they belong to an AWS organization. So the idea here is that if your account is part of an organization, it will have access to this bucket which is a scalable way of doing cross account access across an organization. And to do so, well, it's a condition and you specify the AWS PrincipalOrgID condition key to be done with it. This one policy prevents upload of unencrypted objects. So you force objects to have an x-amz-server-side-encryption true. And to make sure that this header is present so this is a very common one, to deny any upload of unencrypted objects.

### ⏱️ [01:27 - 02:15]

This one is to restrict IP addresses. So you're saying that if the IP is not in the range that you've provided in the condition, then deny an upload so this one is an example of the NotIpAddress condition key. This one is to show that a user can list and download objects in an S3 bucket, but as you can see, and this is very important, the list bucket property is applied to the resource ARN without a slash because it applies to the bucket itself. Okay but the GetObject applies to the objects within a bucket, so the resource ARN applied to it is the full object, the full resource slash and a star. This bucket policy is making sure that you do get objects only if you have been authenticated using multi-factor authentication.

### ⏱️ [02:15 - 02:36]

So the condition here is MultiFactorAuthPresent true. Okay so just make sure to have a look at these policies make sure you understand their use cases and how they're formed. The important stuff to know out of it is that conditions allow you to create very, very complex conditions for your S3 bucket policies. So that's it for this lecture, I hope you liked it. And I will see you in the next lecture.
