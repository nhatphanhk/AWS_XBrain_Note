# Organizations Policies – Types and SCPs

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 03 - Identity & Federation  
> **Bài giảng (Lecture):** 012  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30990582)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Okay, so now let's talk about AWS Organizations policies. And first of all, let's look at policy types. The idea is that thanks to policies, you apply the same rules to every account at once from one place. So we have two kinds of policies in organizations. We have the authorization policies, and these are used to cap permissions, never grant them. For example, you have the SCP and the RCP, and we'll see those in great details. And then you have the declarative policies. It is a way for you to enforce a service setting, for example, require IMDSv2 in every account they're attached to. So here you're going to configure services. And as you can see, there's a long list of services.

### ⏱️ [00:42 - 01:33]

Either the authorization policies or declarative policies are attached to the root or an OU or an account. And they will be, of course inherited by every accounts below in the tree. So the declarative policies also apply to the management account but the SCPs and the RCPs do not apply to it. Now let's have a look at the declarative policy types. So the idea is that you have one policy type per service and you're going to set a setting you want identical in every account. So for example for EC2 if you want all your accounts to require IMDSv2, then you would create a declarative policy. For example, for Amazon S3, if you want to have all the S3 buckets to have the block public access in every account, you would set up again a declarative policy type.

### ⏱️ [01:33 - 02:20]

And this is done through your organization. So as you can see, we have backup tags and have all the services here. But for example, for Security Hub, this allows you to enable Security Hub in every region, everywhere in the chosen region that you want or for inspector to enable inspector scans in every account. So this is a way for you to deploy a setting on all the accounts but it's done through organizations not through CloudFormation. And as I said before the declarative policies also apply to the management account. So if you set it to turn on S3 block public access on the OU on the root sorry then this will apply to the management account of course. So here, you can define allowlist or blocklist for specific IAM actions on your organization for your accounts.

### ⏱️ [02:20 - 03:07]

And this applies either at the OU level or the account level. Any SCP you apply to your management account actually is disregarded because you want to keep your management account safe from any kind of lockout. The SCPs is going to be applied to all the users and the roles in the account, including the root user. And the SCP does not affect any service-linked roles. So that means that these services, their service-linked role, they enable other services on AWS to integrate with organization, and therefore that's why they can't be restricted by SCPs. So, SCPs are special. And for something to be allowed within organizations, you need to make sure that every SCP along the way from the root to each OU down to the specific target account will have an explicit allow.

### ⏱️ [03:07 - 03:54]

And I will show you this in the next slide as an example. So the use cases for SCP is to restrict access to certain services. For example, hey, you cannot use EMR, or to enforce PCI compliance by explicitly disabling some services in AWS. This will be very clear in this example. So let's take for example, a root OU, and we apply FullAWSAccess underneath. So the management account is under the root OU, and then we have more OU, the sandbox, the workload, test, and prod, with accounts within the OUs. So if we apply an SCP, which is deny Athena on the management account, what is happening to the management account? Well, the management account can do anything because there's a rule that says that no SCP ever apply to the management account.

### ⏱️ [03:54 - 04:41]

This is a safety because of course if you lock yourself out of your management account, this would be terrible. So remember, the management account can do anything no matter what. But let's say for example, we apply on the Sandbox OU a FullAWSAccess plus deny S3. So as you can see here, we still need to apply FullAWSAccess to apply to give allow to everything explicitly because if we didn't have FullAWSAccess, then nothing would be allowed within that OU. So explicit allows are needed every single way. And on account A, say we also do apply FullAWSAccess and deny EC2. Then account A can do anything because it has FullAWSAccess on the root OU and on the sandbox OU and on the account itself.

### ⏱️ [04:41 - 05:33]

But because we have two explicit denies, we have one deny S3 from the sandbox and one deny EC2 from the account itself, then it cannot access Amazon S3 or Amazon EC2. For account B and C, because they don't have specific SCP attached to them, then they can do anything except accessing Amazon S3 because you have an explicit deny coming from the sandbox OU. Next, if we apply FullAWSAccess to the Workloads OU, and we also apply an allow EC2 SCP to the test OU, then account D can only access EC2. And if we look at the prod OU and account E and F within it, well, we must first apply the FullAWSAccess SCP to the prod OU, and then account E and F can do anything.

### ⏱️ [05:33 - 06:26]

So here are some examples for SCPs. This is the first one is a blocking of a specific service. So first we allow all actions, and then we deny DynamoDB, or on the allow list here, we allow EC2 and CloudWatch, but we don't allow anything else. So those are some examples of SCPs. So let's have a look at the IAM policy evaluation logic, because this diagram basically explains to you how you are authorized or not to do actions within AWS. And you don't need to know by heart, but it should make sense to you. So we can see there's a whole flow, but at every step there is an evaluation. And so we're going to look at deny evaluation. We're going to look at Organizations SCP, resource-based policy, identity-based policy, IAM permission boundaries, and then finally, session policies to allow or deny a specific IAM action.

### ⏱️ [06:26 - 07:11]

So let's have a look in details to see how that works. So, we're going to look at all the possible policies in here, and if there is an explicit deny, then we know that it's going to be denied automatically. Then we look at the organization's SCP, and is there an allow? If yes, do go to next step. If not, then it's a deny because it's an implicit deny. Then we look at resource-based policy, for example, they can be applied to S3 buckets. They can be applied to SQS queues and so on. And again, we have a look. Is there a resource-based policy? If so, is there an allow? Yes or no? Then we have identity-based policy. So we look again as whether or not there's an identity-based policy, whether or not there's an allow. And then we deny implicitly or go on to the next step.

### ⏱️ [07:11 - 07:48]

Then we look at IAM permission boundaries that we just saw. And then finally we look at session policies. I won't go over them, this is more related to STS. But what I want you to remember is that all these things are evaluated when making a specific IAM action, okay? And so only if all these things are allowing and working together or not denying specifically, then you will have a final decision allow, and you will be able to do your action, okay? So it's just to give you a bit more overview, but hopefully you understand better how security works in AWS. So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
