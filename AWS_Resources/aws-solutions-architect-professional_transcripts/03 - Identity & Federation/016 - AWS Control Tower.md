# AWS Control Tower

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 03 - Identity & Federation  
> **Bài giảng (Lecture):** 016  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30990692)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:57]

Now let's look at AWS Control Tower. So it's an easy way for you to set up and govern a secure and compliant multi-account AWS environments based on best practices. So out of it, you're going to get your environment automated in just a few clicks. You're going to have ongoing policy management using guardrails and we see this in this lecture. We're going to detect policy violations and remediate them automatically. And we can monitor compliance through an interactive dashboard. So Control Tower is a way for you to really automate best practice multi-accounts and it runs on top of AWS Organizations. So it's going to set up an organization for you and then organize these accounts and implement automatically the service control policies you need. So out of it there is the account factory and this is to automate account provisioning and deployments and it allows you to create pre-approved baseline and configuration options for all the accounts in your organization, such as, for example, configuring the default VPC, configuring the subnets, the regions and so on.

### ⏱️ [00:57 - 01:44]

And to do so is going to use the underlying service called the AWS Service Catalog to provision these new accounts. So let's have a look in where an account factory will be very helpful. So we have a cloud computing environment, and then we have a data center with an ADFS and an Active Directory. And now we're going to establish a VPN or direct connection between the cloud and the corporate data center. And so therefore when we use Control Tower and a landing zone and we create accounts through account factory, then at the center of it is going to be IAM Identity Center. And we can set up in different ways. But if you wanted to integrate with Microsoft Active Directory on your corporate data center then you would create an AWS Managed Microsoft AD, which would be the source of authentication for your IAM Identity Center.

### ⏱️ [01:44 - 02:32]

And then you would create a two-way trust between Active Directory on your corporate data center and AWS. From there, any accounts created through your landing zone and through account factory will be properly configured to leverage authentication through IAM Identity Center, and therefore use underlyingly the Active Directory you have in the cloud and the one you have also on your corporate data center. So now let's talk about landing zones in AWS Control Tower. The idea is that you want to have a multi-account environment that's going to be based on AWS best practices. It's going to be automatically provisioned, secure, and compliant. So, what is in the landing zone? Well, we first have an AWS organization that's going to be used to create and manage multi-account structure.

### ⏱️ [02:32 - 03:18]

Then, we have account factory. This is going to be used to easily configure new accounts to adhere to configs and policies. Then, we're going to have our OUs. So, this is within the organization to group and categorize accounts based on purpose. We're going to have defined SCP, service control policies, that are going to be used to enforce fine-grained permissions and restrictions. We're going to have IAM Identity Center, set up already for you, used to centrally manage user access to accounts and services. And then we're going to have controls. So of two kinds, the preventive, so that could be SCPs and RCPs. Could have detective control as well, such as using AWS Config, and proactive control, such as CloudFormation hooks.

### ⏱️ [03:18 - 04:06]

And then you have a shared account. So you have the log archive account that's going to have all your CloudTrail data and also your config logs. And then you're going to have an audit account which is going to be used by the security team to audit everything happening in your account. As you can see, the landing zones do provide you a lot of things directly. They come from AWS-based practices and it's just a one-click in Control Tower to get all of this set up. And that's very helpful. So, a landing zone is a concept to talk about the combination of all these things. So, when we refer to a landing zone, we have the organization that is made up of the management account, different OUs, and within the security OU, we have, usually, a log and archive account and an audit account.

### ⏱️ [04:06 - 04:54]

We have an account factory facility within Control Tower to create new accounts and make sure they're properly configured. We have IAM Identity Center to make sure the users can log in into all the accounts securely using one login. And then, we have guardrails, so either preventive guardrails by applying SCP at the organization's level, or using detective guardrails by using Config and monitoring the compliance of everything across your organizations and accounts. Now there's another thing with Control Tower called guardrails. And this is used to detect and remediate policy violations. So it's going to give you ongoing governance. And then you have two kinds of guardrails. You have preventive guardrails where you use SCPs. And this is, for example, to have an action to disable or disallow the creation of access keys from the root user.

### ⏱️ [04:54 - 05:37]

That's one way. Or detective where you want to give all permissions to your accounts, but then you use Config to detect, for example, whether or not MFA is enabled for the root user and so on. And Config will be very helpful because it gives you compliance or non-compliance of resources. And so here's an example. We, for example, want to see which resources are untagged. So we have a detective guardrail in Control Tower using Config and it's going to monitor for untagged resources in your member accounts as part of your organization. It's going to trigger if it's non-compliant, an SNS topic, which can notify an admin, maybe invoke a Lambda function and that Lambda function itself can remediate to this and add tags where needed. So there are a few guardrail levels for a Control Tower.

### ⏱️ [05:37 - 06:11]

There is the mandatory guardrail, which is automatically enabled and enforced by AWS Control Tower. So for example, you want to disallow public read access to the log archive accounts and this is mandatory. Strongly recommended, which is based on AWS practices. And for example, you want to say you want to enable EBS volumes attached to EC2 instances. And then you have elective guardrails, which is commonly used by enterprises. This is optional as well, for example, to disallow delete actions without MFA in S3 buckets. Okay, so that's it for Control Tower. I hope you liked it. And I will see you in the next lecture.
