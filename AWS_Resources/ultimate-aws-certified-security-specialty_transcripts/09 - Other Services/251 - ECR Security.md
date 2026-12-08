# ECR Security

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 09 - Other Services  
> **Bài giảng (Lecture):** 251  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36238150)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So let's talk about a few security concerns with ECR. So the first one is that you can have integration between KMS and ECR by encrypting your ECR repositories at rest using your KMS keys. So your images will be encrypted and they are encrypted using the envelope encryption technique thanks to data encryption key. And you can only enable the encryption at the repository creation. So in case you want to encrypt an unencrypted repo, you have to create a new repo that is encrypted and then migrate over the images. ECR, the way it works to encrypt these images will use a KMS grant on your behalf to interact with KMS. And so this grant, again, makes you make sure to have the DescribeKey, Decrypt, GenerateDataKey, and RetireGrant permissions.

### ⏱️ [00:44 - 01:28]

This is when you delete the repo. So this should make sense by now. What is new to you, for example, is the fact that you can only enable the KMS encryption at the repository creation time. ECR has a feature named image scanning which allows you to find software vulnerabilities in your container images. So we have multiple level of scanning. The first one is Basic Scanning where Amazon ECR is going to look for vulnerabilities in a common open-source database which has all these common vulnerabilities and Exposure CVE. And you can configure your repository to either scan on push whenever you push an image to your repo or to just scan manually when you prefer.

### ⏱️ [01:29 - 02:14]

We also have the Advanced Scanning. So this is using Amazon Inspector as an external service. And so what's going to happen is that Amazon Inspector is going to scan these images continuously, and automatically, and on top of it, it's going to be able to scan both the operating system as well as the programming language package vulnerabilities. So it's an advanced type of scanning, and it happens continuously. And whenever Inspector has heard of new vulnerabilities, it's going to scan again, your images. Any type of findings Inspector will have will end up in Amazon EventBridge from which we can build automations such as with SNS or Lambda. Finally, it's possible for you to specify Scan Filters to specify which repositories are going to be scanned.

### ⏱️ [02:14 - 03:06]

And so for example, if you specify *prod*, that means you're going to match anything that has prod in the repo name and then scanning will be automatically enabled for these repos. What about cross-account access for your ECR repo? So let's say we have a container image in an account and another account wants to access it. Well, you may have guessed it. The one way to do it is to use a repository policy which is a resource policy, and this will allow the target account to issue commands against our repo. So the way it works is that when you do a login from account B to get a Docker login, please make sure to reference the first account as the URL to authenticate. You're going to get an authentication token out of it, and then you can just simply push the image with the correct name to push into the target ECR repository.

### ⏱️ [03:06 - 03:53]

Same for pulling images. So fairly simple. The whole magic happens with a repository policy. So some troubleshooting around ECR. If you have a 403 forbidden error or No Basic Auth Credentials error, and even if you've successfully gotten a Docker login with ECR get-login-password, you may have this error. So the reason that could be the source of the issue is that you have authenticated to a different AWS region, and so the Docker login does not work across regions. You need to get a new one for it, or this Docker login was successfully issued, but then you don't have the necessary IAM permissions to push or pull or we have an authentication token and it has expired because it's only valid for 12 hours.

### ⏱️ [03:54 - 03:57]

All right, that's it for ECR. I hope you liked it and I will see you in the next lecture.
