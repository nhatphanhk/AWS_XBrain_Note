# Organizations – RCPs and Data Perimeters

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 03 - Identity & Federation  
> **Bài giảng (Lecture):** 014  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881817)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Okay, so now let's talk about Resource Control Policies or RCP. The idea is that you want to stop people outside your organization from reaching your resources. So how does that work? You have an organization and you're going to set the RCP, for example, on root, but it could be an OU or an account. And you first need to, of course, enable the RCP policy type. And then what's going to happen is that the RCP when supplied is going to look at your resources, for example, an S3 bucket in a member account, and it's going to cap the permissions on your resources, whoever the caller is. That means that an external principal is going to be, no matter what, denied access to the S3 bucket, even if the S3 bucket policy allows it because the RCP denies it.

### ⏱️ [00:42 - 01:28]

And so if the RCP, of course, allows it, then someone in your organization can access the S3 bucket, as long as, of course, the S3 bucket policy as well allows it. So this only removes permission, it never grants any. This is why you also need to manage your S3 bucket policy anyway. But this could be the explanation of a denied action. So this is never applied to the management accounts resources or to AWS service linked roles. And this applies to many services such as Amazon S3, STS, KMS, SQS, Secrets Manager, DynamoDB, and ECR. So let's take an example of an RCP in which we have no external S3 access. So the idea is that regardless of a bucket policy, we don't want to open up our S3 data to outsider.

### ⏱️ [01:28 - 02:12]

So we're going to create this RCP at the root of our account. We're going to deny S3 star unless the caller is in our org. And this is done through the conditions in this RCP. The exception is that any AWS services acting for you will not be concerned by this RCP. This is only for anything else. So this is the case when the principal is AWS service. So if you have Teams public or permissive bucket policies applied to the S3 bucket, they cannot override it. Okay, so this applies at the topmost level. But this is not an SCP because this is applied to a resource. This is not a per bucket denies, which would be editable.

### ⏱️ [02:12 - 02:55]

And this is not Access Analyzer, which only detects if an S3 bucket is public. Here, we just apply a restrictive aspect on all the S3 buckets of our OU. So what's the difference between SCP and RCP? Well, the question you have to answer is, do you want to guard your people or guard your resources? And then you have the right control. So the SCP is to cap whatever your principals can do on any resource. So that could be your principals. And then we say, for example, you cannot create an S3 bucket ever. The RCP is cap what anyone can do on your resources. So these apply to resources, for example, your S3 buckets, and then anyone cannot do anything that the RCP denies.

### ⏱️ [02:56 - 03:45]

So both are restrictives, okay? You still need to have identity or resource policies to allow the action for it to work. So let's take a look at the concept of a data perimeter. The idea is that you want your data to only flow between trusted parties over expected network. So we have an identity perimeter and here only trusted identities will access your resources. We have a resource perimeter in which the identities access only trusted resources, and a network perimeter where the requests only come from your network. For example, using SCPs, RCPs restricting by the SourceVpc or SourceIp conditions. Just remember that when AWS is acting for you, for example, a service, then these are exempts from your RCPs and your SCPs.

### ⏱️ [03:46 - 04:31]

So let's take an example of how we want to implement a resource perimeter in which we're going to stop the users or the code from sending data to a bucket outside our organization. First of all, we're going to set up an SCP and we're going to have to deny whenever the AWS ResourceOrgID parameter is not our org ID. This is the first restriction we're going to have. The second one is that if we have, for example, an S3 gateway endpoint, we can add a VPC endpoint policy to only allow sending data to resources in our organization. And those two together is going to make sure that we block copying data to an outside bucket, even if we have valid credentials. And so here, an exam topic would be to prevent data from leaving the organization.

### ⏱️ [04:31 - 04:42]

This is a very good example of how you can use SCPs and endpoint policies to restrict these things. All right that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
