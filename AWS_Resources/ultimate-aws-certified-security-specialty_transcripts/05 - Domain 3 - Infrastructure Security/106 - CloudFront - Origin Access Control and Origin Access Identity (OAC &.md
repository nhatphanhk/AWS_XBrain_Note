# CloudFront - Origin Access Control and Origin Access Identity (OAC & OAI)

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 05 - Domain 3 - Infrastructure Security  
> **Bài giảng (Lecture):** 106  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36154088)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So, now let's talk about Origin Access Control with an S3 bucket that is server-side encrypted with KMS security. So, the benefit of Origin Access Control, which is the newest version of Origin Access Identity, is that OAC supports SSE-KMS natively because all the requests coming from OAC are going to be signed using SigV4 which is a security mechanism. So, all we need to do is add a statement to the KMS key policy to authorize its usage by the OAC. So, you have a KMS key and you're going to edit the key policy, and you're going to add a condition saying that as long as the SourceARN is the ARN of your OAC, your Origin Access Control, then you will be able to do the decrypt encrypt and generate data key operations and therefore, CloudFront can communicate with your S3 bucket that is enabled with SSE-KMS.

### ⏱️ [00:51 - 01:36]

So, this looks very simple because, well, if we were using Origin Access Identity this would be much more difficult. So, Origin Access Identity does not support SSE-KMS natively, it only supports SSE-S3, and this is why OAC got released. And so, in the previous case we had to use Lambda@Edge to actually send requests from CloudFront to S3, and also disable OAI for this to work. So, what's the process? Well, we have our users, and they access CloudFront, then a Lambda@Edge is going to modify the origin request, and is going to actually sign this request using the SigV4 mechanism, so that CloudFront can access your S3 bucket with the SSE-KMS security mechanism, which is going to return the file, and then send back to the user.

### ⏱️ [01:36 - 01:59]

Now this is an architecture you may find in the exam still, but overall is going to be deprecated over time, and the correct solution is to use an Origin Access Control because we don't need to use any Lambda@Edge function and everything is working as expected with both SSE-S3 and SSE-KMS. All right, that's it. I hope you liked it, and I will see you in the next lecture.
