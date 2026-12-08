# AWS Organizations - Service Control Policies (SCPs)

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 211  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935812)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Service Control Policies or SCP. So here you can define allowlist or blocklist for specific IAM actions on your organization for your accounts. And this applies either at the OU level or the account level. Any SCP you apply to your management account actually is disregarded because you want to keep your management account safe from any kind of lockout. The SCPs is going to be applied to all the users and the roles in the account, including the root user. And the SCP does not affect any service-linked roles. So that means that these services, their service-linked role, they enable other services on AWS to integrate with organization and therefore that's why they can't be restricted by SCPs. So SCPs are special.

### ⏱️ [00:44 - 01:29]

And for something to be allowed within organizations, you need to make sure that every SCP along the way from the root to each OU, down to the specific target account, will have an explicit allow. And I will show you this in the next slide as an example. So the use cases for SCP is to restrict access to certain services. For example, hey, you cannot use EMR, or to enforce PCI compliance by explicitly disabling some services in AWS. This will be very clear in this example. So let's take, for example, a root OU. And we apply FullAWSAccess underneath. So the management account is under the root OU and then we have more OU, the sandbox, the workload test and prod with accounts within the OUs.

### ⏱️ [01:29 - 02:13]

So if we apply an SCP, which is deny Athena on the management account, what is happening to the management account? Well, the management account can do anything because there's a rule that says that no SCP ever apply to the management account. This is a safety because, of course, if you lock yourself out of your management account, this would be terrible. So remember, the management account can do anything no matter what. But let's say, for example, we apply on the sandbox OU a FullAWSAccess plus deny S3. So as you can see here, we still need to apply FullAWSAccess to apply to give allow to everything explicitly because if we didn't have FullAWSAccess, then nothing would be allowed within that OU.

### ⏱️ [02:13 - 02:56]

So explicit allows are needed every single way. And on account A, say, we also do apply FullAWSAccess and deny EC2. Then account A can do anything because it has FullAWSAccess on the root OU and on the sandbox OU and on the account itself. But because we have two explicit denies, we have one deny S3 from the sandbox and one deny EC2 from the account itself, then it cannot access Amazon S3 or Amazon EC2. For account B and C, because they don't have specific SCP attached to them, then they can do anything except accessing Amazon S3 because you have an explicit deny coming from the sandbox OU.

### ⏱️ [02:57 - 03:40]

Next, if we apply FullAWSAccess to the workloads OU, and we also apply an allow EC2 SCP to the test OU, then account D can only access EC2. And if we look at the prod OU and account E and F within it, well, we must first apply the FullAWSAccess SCP to the prod OU and then account E and F can do anything. So here are some examples for SCPs. This is the first one is a blocking of a specific service. So first we allow all actions and then we deny DynamoDB or on the allow list here we allow EC2 and CloudWatch, but we don't allow anything else.

### ⏱️ [03:40 - 03:48]

So those are some examples of SCPs. So that's it for this lecture, I hope you liked it and I will see you in the next lecture.
