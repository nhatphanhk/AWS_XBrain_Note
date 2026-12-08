# Cognito User Pool User Groups

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 06 - Domain 4 - Identity and Access Management  
> **Bài giảng (Lecture):** 162  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36174494)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about Cognito User Pool Groups. So it's a group. So it's a logical collection of users in a Cognito User Pool. So it's similar to what we see in IAM, and the concepts are similar, we just need to know that it exists in Cognito as well. So we have a group, for example, made of Alice and Bob, and we attach an IAM role to this group. So the ReadersIAMRole, for example, and then they can read DynamoDB with the correct policy. And we create another group, the editors, and we attach an IAM role to be able to edit and they can write to DynamoDB. So these groups allow us to define permissions for the users in the groups by assigning an IAM role to the group, and the users can be in multiple groups at a time.

### ⏱️ [00:42 - 01:29]

Now, there is a different concept than IAM with Cognito is that we have a precedence value for each group. So you assign a number, and then the lowest number will be chosen, and then the IAM role will be applied. So, if Bob is in the readers group and the editors group, then you will have by default the one with the lowest precedence. But you can still choose amongst different IAM roles by specifying the IAM role ARN that you want to assume. So here we have two groups, one is precedence 0, one is precedence 1, but Bob can assume both. But just by default, it will assume the one of the lowest precedence. You cannot create a nested group. So, you cannot have groups of groups, and concept of groups just serve the concept of simplifying security in Cognito.

### ⏱️ [01:29 - 01:33]

Alright, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
