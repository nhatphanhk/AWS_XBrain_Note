# IAM Policy Simulator

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 20 - Identity  
> **Bài giảng (Lecture):** 282  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53217839)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now let's talk about IAM policy simulator, and I will give you a quick demo. So it allows you to test and troubleshoot IAM policies before applying them in an AWS environment. It helps you understand what permissions a user, group, or role has. For example, you can test if a user can perform actions such as s3:PutObject on a specific S3 bucket. It works with identity-based policies, resource-based policies, permission boundaries, SCPs. So it's pretty cool because you can test in real-life your environment in AWS. So you can test identity-based policies attached to IAM users, groups, or roles. You can test all policies or select one or more policies attached to a user. You can test the effect of a resource-based policy on an IAM user, and you can test the impact of an SCP on your identity-based policies.

### ⏱️ [00:48 - 01:41]

So let's have a look, but this is quite a complete service and one very useful one to know if you have permission issues on AWS. So let's open Google. Go to IAM policy simulator. You open the AWS documentation, and here, you have the link to access the IAM policy simulator console at this URL. So for now, this is the way, so here, you can test user, groups, or roles. For example, I can test Stephane and then it tells me what's happening. So I am part of an organization, so if there are SCPs applied to the organization, I'm also going to see their effect of them in here. You can filter the IAM policies that you want to be tested. For example, I can only select this one or only select this one, or I can select both, which are actually both permission policies attached to my role, which is very handy.

### ⏱️ [01:41 - 02:27]

You can also have custom IAM policies, permission boundary policies, and resource policies. So there's a lot of things as you can see, and then you test it. So you can select a service, for example, Amazon SQS, and then you click on it and you can, for example, look at delete message as one permission and delete queue as another. Let's run the simulation. And as you can see here, we get allowed because it's matching one statement and you can see the statement that it's matching. It's matching this statement in administrator access. So we're good to go, of course, I have admin policy access, but if I remove my admin access just for this and run my simulation, again, it says that it's denied and it's an implicit denied because there's no matching statement.

### ⏱️ [02:27 - 02:44]

So it's pretty powerful. You can test it with a lot of things. You can test it not only with your users, but also with your roles and access to all the roles you have created. And it's a really great way to test your IAM policies in AWS. Okay, so I hope you liked it and I will see you in the next lecture.
