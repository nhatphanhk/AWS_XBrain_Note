# IAM Roles

> **Khóa học (Course):** AWS Certified Data Engineer Associate 2026 - Hands On!  
> **Chương (Section):** 10 - Security, Identity, and Compliance  
> **Bài giảng (Lecture):** 219  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-data-engineer/learn/lecture/40306610)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Narrator: So we have to talk about the last component of IAM, which is called IAM roles. So some AWS services that we'll be launching throughout this course will need to perform actions on our behalf. On our accounts, okay? And for this, to do these actions, they're just like users. They will need some kind of permissions. So we need to assign permissions to AWS services. And to do so, we're going to create what's called an IAM role. So these IAM roles will be just like a user, but they are intended to be used not by physical people, but instead they will be used by AWS services. So what does that mean? It's a bit confusing. So for example, we are going to create throughout this course an EC2 Instance.

### ⏱️ [00:42 - 01:25]

An EC2 Instance is just like a virtual server. And we'll see this in the next section. But, so this EC2 Instance may want to perform some actions on AWS. And to do so, we need to give permissions to our EC2 Instance. To do so, we're going to create an IAM role and together they're going to make one entity. And together, once the EC2 Instance is trying to access some information from AWS, then it will use the IAM role. And if the permission assigned to the IAM role is correct, then we're going to get access to the call we're trying to make. So some common roles include what I just showed you, EC2 Instance roles, but also other things that perform actions against AWS we'll see in this course.

### ⏱️ [01:25 - 01:38]

For example, Lambda Function roles or a CloudFormation. So I know this is a high level overview. In the next lecture we'll be creating a role, but we won't be using it yet until the next section. But let's go ahead and create a role. I will see you in the next lecture.
