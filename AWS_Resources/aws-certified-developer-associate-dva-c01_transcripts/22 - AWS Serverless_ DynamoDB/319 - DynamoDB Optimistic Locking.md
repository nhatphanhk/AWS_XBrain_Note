# DynamoDB Optimistic Locking

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 22 - AWS Serverless: DynamoDB  
> **Bài giảng (Lecture):** 319  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/12203064)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So DynamoDB has a feature called Optimistic Locking. So the idea is that you can do Conditional Writes in DynamoDB. What does that mean? That means that you want to ensure that an item has not changed before you update or delete it. So you're saying, Hey, I want to write this only if this condition is met and this is called Optimistic Locking. So the way it works is that we have an attribute on our items, which will act as a version number, and we will check an equality condition on this version number. So let's take an example. We have a DynamoDB table, and we have an item with a user ID, a first name and a version, which is one. Now two clients at the same time want to update this item because they think that the first name is wrong.

### ⏱️ [00:43 - 01:29]

So the client 1 is saying, I want to update this to name equals John, only if version = 1. And the client 2 says, I want to update names equals Lisa only if version equals one. What's going to happen is that one of these requests, obviously, will make it to DynamoDB first. And so DynamoDB will go ahead, and maybe it's the second one, we'll update the first name to Lisa. And we'll also update the version to two, okay? Now what's going to happen out of this is that the client 1 updates will not go through because now DynamoDB says, Hey, you told me I should do this update only if version = 1 but it turns out that now my version is equal to two. And therefore, the client will get an error message saying, Hey, you don't have the right data.

### ⏱️ [01:29 - 01:45]

And so therefore you should do a get and then be again, try to update if you want to. So this feature of Conditional Writes or Optimistic Locking is something that the exam will test you on. Okay? So it's just a short intro. It's not something I can demonstrate easily, but I hope you like this lecture. And I will see you in the next lecture.
