# AMI In Production

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 04 - AMI - Amazon Machine Image  
> **Bài giảng (Lecture):** 029  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27512790)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

Okay. So just a short theory lecture on how to use AMIs in production. So there's a way for you to force users to only launch EC2 instances from pre-approved AMIs, and what is a pre-approved AMI? Well, it's an AMI that you're going to tag with a specific tag. And then when you combine this with an IAM policy, then you restrict a user to only launch, for example, AMIs that have been tagged with the environment prod. So let's take an example, we have a user with the appropriate IAM permissions, as you can see, it's a condition that we apply to the user. And so now we have two types of AMIs within our accounts. We have the not approved AMI, the non-approved AMI, which is the ones that don't have tags. And the AMI that's been approved, has been correctly tagged for environment prod.

### ⏱️ [00:47 - 01:31]

So obviously you need to make sure that you also lock down, who can add tags to your AMIs. But then thanks to this combination of tags and IAM policy, well, the user is not going to be able to launch an EC2 instance from a not approved AMI and is going to be allowed to launch an AMI from an approved, an EC2 instance sorry, from an approved AMI. And that's for number one. So this is to prevent AMIs from being launched if they're not approved. But the second thing is that you can have AWS Config to find non-compliant EC2 instances, which are EC2 instances that have been launched using AMIs that were not approved before. So let's take an example, somehow a user managed to find a way to launch two EC2 instances, one from an approved AMI.

### ⏱️ [01:31 - 01:57]

And one from one that wasn't approved. In this case, using Config we can write a rule and it's going to monitor all the EC2 instances and find if these two EC2 instances are compliant or not. And the ones that are not compliant will be flagged by Config, and then we can take actions. And the ones that are compliant will be marked green. And we're good to go. So that's such a short theory lecture, but it's a good way to see how you can have a production ready set up for your AMIs. I will see you in the next lecture.
