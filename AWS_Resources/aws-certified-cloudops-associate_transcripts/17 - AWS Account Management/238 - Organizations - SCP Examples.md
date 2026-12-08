# Organizations - SCP Examples

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 17 - AWS Account Management  
> **Bài giảng (Lecture):** 238  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218001)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's have a look at some SCP examples that can come up in organization at the exam. So here is one in which we deny run instances on EC2 if the department tag is missing. So effectively, if an instance doesn't have the department tag, it will never be able to be started and instantiated. Here we have a deny run instances again on EC2 in case the BusinessUnit tag doesn't start with infra minus and then whatever you want. So that means that actually now we are on top of requesting the tag, making sure the tag respects some level of consistency across all our EC2 instances. So we can drill down a lot in terms of what the SCPs provide us for restrictions.

### ⏱️ [00:42 - 01:28]

Here's another one we say, okay, we deny anyone to run an EC2 instance if the DeploymentType is not equal to in region or edge. And here we only allow two values. So this is very important because here we can see that thanks to this SCP we can be very specific about how we want people to use our AWS accounts by restricting them effectively. Here's another one. So here is a very famous common SCP in which we say that if any request is not made in eu-central-1 or EUS1, then deny it. So you can see action is star, resource is star, effect is deny, and then we have this condition where we use the AWS RequestedRegion type of parameter.

### ⏱️ [01:28 - 01:38]

So that's it for this lecture. I hope this gives you ideas into what the possibilities are for SCPs, and if these come up the exam, you'll be prepared. So I hope you liked it and I will see you in the next lecture.
