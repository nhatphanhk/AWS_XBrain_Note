# [DVA] Lambda - Environment Variables

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 106  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37903782)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay. So now we're done with all the Lambda invocations, now let's go into more Lambda configurations and deployments. So Lambda has the concept of environment variables and what is it? It's a key value pair in the string form, and they help you adjust the function behavior without updating your code. The function, the environment variables will be available to your code and the Lambda Service will on top of things add its own system environment variables as well. This is quite common when you're programming to use environment variables. So they're supported for Lambda. The cool thing is that we can encrypt these environment variables for example, by KMS to store secret values. And the secrets can be either encrypted by the Lambda service key or your own customer master key.

### ⏱️ [00:44 - 00:47]

So let's go ahead and do some practice with environment variables.
