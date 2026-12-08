# AWS Signer

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 17 - Other Services  
> **Bài giảng (Lecture):** 209  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881965)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So let's have a look at AWS Signer. So this is a service that allows you to sign things, and by signing things, you can ensure the trust and the integrity of your code. So for Lambda, that means that you're going to sign the code, and then Lambda, when running this code, can reject anything that is not signed, or warn you in case there is unsigned code. For the container images, you can sign as well, and the signature is going to be stored in ECR next to the image, which allows you to check the signature and trust whatever image you have stored in there. So you should verify the signature before doing a deploy. For example, EKS does it using the admission controller automatically. So you can also include this in a CI/CD pipeline.

### ⏱️ [00:43 - 01:02]

For example, you build using CodeBuild. Then you scan using Amazon Inspector. Then you sign using AWS Signer. Then you verify the signature. And then you deploy to ECR, EKS, or Lambda. Alright, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
