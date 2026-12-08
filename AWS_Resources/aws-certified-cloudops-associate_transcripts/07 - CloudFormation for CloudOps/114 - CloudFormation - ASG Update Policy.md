# CloudFormation - ASG Update Policy

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 07 - CloudFormation for CloudOps  
> **Bài giảng (Lecture):** 114  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218599)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So you can update auto scaling groups with CloudFormation and the instances within. So the idea is that using an update policy on your auto scaling group definition in your CloudFormation templates, you are going to say how to update these instances. So using an auto scaling rolling update, you're able to specify what's the maximum number of instances you want to update at a time. So this is nice because this is going to be a rolling update. It allows you to update your instances in place. For example, if you've updated an AMI and CloudFormation is going to be the one service that controls all of this updates. So you have several parameters such as how many instances you want in service minimum, what's the max batch size, how long to wait for the new instance to come up, and so on.

### ⏱️ [00:48 - 01:36]

The other option to update an auto scaling group is a replacing update. So this one is a different strategy because we're going to set up a WillReplace parameter and we'll set it to true. And as a result, we'll have a new auto scaling group created as a replacement to the old one during an update. That means that you're going to have, at some point, two auto scaling groups simultaneously during the update. You need to make sure, of course, that your new auto scaling group has enough EC2 capacity to create all the EC2 instances it needs. In case the update succeeds, then the new ASG is used and the old one is deleted. But in case the update fails, then the new auto scaling group is going to be deleted and the old auto scaling group is going to be kept intact.

### ⏱️ [01:36 - 01:53]

This allows you to have a clean update. It may take a bit more time, but at least you're not touching your previous auto scaling group when the update is being made. Okay, so that's it for this lecture. I hope you liked it and I will see you in the next lecture.
