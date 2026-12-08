# Cognito Overview

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 27 - Cognito: Cognito User Pools, Cognito Identity Pools & Cognito Sync  
> **Bài giảng (Lecture):** 383  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19731882)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So now let's talk about Amazon Cognito. And the goal of it is to give users an identity to interact with our web and mobile applications. So these users usually sit outside of our AWS account, hence the name Cognito, because it gives an identity to users that we don't know about yet. So we have two kinds of sub-services within Cognito. We have the Cognito User Pool, and this provides a sign-in functionality for app users and has really good integration with API Gateway and the Application Load Balancer. And we have the Cognito Identity Pool used to be called Federated Identity. And this is to actually provide temporary AWS credentials to users that are registered with our application, so that they can access some resources of AWS directly.

### ⏱️ [00:49 - 01:19]

And there is a good integration as we'll see with Cognito User Pools. So if you are asking yourself don't we already have users in IAM? The answer is yes, you do. But Cognito is gonna be for your web and mobile application users, which sits outside of AWS. So look for the keywords such as hundreds of users or mobile users, or authentication with whatever mechanisms such as SAML and so on. Okay, that's it. I hope you liked it and I will see you in the next lecture.
