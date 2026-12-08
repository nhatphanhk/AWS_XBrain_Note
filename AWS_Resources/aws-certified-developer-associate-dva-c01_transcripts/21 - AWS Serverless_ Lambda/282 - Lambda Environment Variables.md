# Lambda Environment Variables

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 282  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730566)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay. So now we're done with all the Lambda invocations, now let's go into more Lambda configurations and deployments. So Lambda has the concept of environment variables and what is it? It's a key value pair in the string form, and they help you adjust the function behavior without updating your code. The function, the environment variables will be available to your code and the Lambda Service will on top of things add its own system environment variables as well. This is quite common when you're programming to use environment variables. So they're supported for Lambda. The cool thing is that we can encrypt these environment variables for example, by KMS to store secret values. And the secrets can be either encrypted by the Lambda service key or your own customer master key.

### ⏱️ [00:44 - 00:47]

So let's go ahead and do some practice with environment variables.
