# AWS Organizations - Overview

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 210  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935804)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so let's talk about AWS Organizations, which is a way for you to manage multiple AWS accounts at once. So within Organizations, we have, at the top, the Root Organizational Unit, or OU, and it will contain our management account, which is the account that will be used for all administration purposes. Then within the root OU, you can have different OUs. You can have an OU for your development environment, and this OU can have multiple member accounts. So you have to make a distinction between the management account that used to manage all the other accounts and organizations. And then the member accounts, which are just normal AWS accounts that are part of an organization. So we can have an OU for dev, we can have an OU for prod as well with other member accounts. And we can have OU within OU.

### ⏱️ [00:44 - 01:30]

So it's very possible to have an HR OU within the prod OU, which is, by the way, within the root OU. So you can have HR or finance and so on. So once we have all these accounts, how does Organizations perform its administration? Well, there is a very special role you need to know about for the exam called the OrganizationAccountAccessRole. So when we have the organization and the management account, if we happen to create a member account using an API from the Organization service, then, automatically, an IAM role within the member account is going to be created. And that IAM role is called the OrganizationAccountAccessRole. Now, the management account, when it needs to perform administrative duties onto the member account, will assume that administrative role using the AssumeRole API.

### ⏱️ [01:30 - 02:14]

So this IAM role grants full administrator permissions in the member account to the management account. And this is the magic of how AWS Organizations work. Now, this role is going to be used by the management account to perform admin tasks in the member account, for example, creating IAM users. This role can also be assumed by IAM users in the management account if they're authorized to do so. And, as I said, this role is automatically added to new member accounts created with the API of AWS Organizations. But in case you are inviting an account into an organization and that account already exists from out there, then you must manually create this role. Otherwise, things will not work. Now, we have an OU and multiple accounts. So we have multiple account strategy.

### ⏱️ [02:14 - 03:06]

And you can create accounts per department, per cost center, per environment, for example, dev/test/prod. You can create them based on the regulatory restrictions. You can get them for better resource isolation, for example, wanna have one account per VPC, or you want to have separate per-account service limits, or you want to have a separate account for logging and so on. So you have, you know, different strategies to look at. For example, do you want multi accounts or one account with a multi VPC in it? And then of course you're going to have multiple accounts. So you need to have tagging standards for billing purposes, as we'll see this. And then some things we may want to do is to enable CloudTrail on all accounts and then send all the logs of CloudTrail into a central account that will have an Amazon S3 bucket, or also maybe aggregate all the CloudWatch logs within all accounts into a central logging account, or maybe create a central account for security.

### ⏱️ [03:06 - 03:53]

So these are just strategies. There's really no guideline. It's up to you and your architecture to decide what you want to do. So you have a business unit type of OU. So we have management account, then a OU per business unit, and then maybe multiple accounts within each business unit. You can also get, for example, a management account and then dev/test/prod types of OUs. And then you can also get project-based type of OUs. It's really up to you to decide, but this just gives you a few ideas. So there are two feature modes you need to know for AWS Organization. The first one is a consolidated billing feature. So this is going to aggregate billing across all accounts and give you a single payment method directly from the management account. And the reason you do so is that you're going to get pricing benefits from the aggregated usage.

### ⏱️ [03:53 - 04:42]

You're going to get volume discounts for EC2, for Amazon S3, and so on because you are using more across all accounts. All the features are also going to be another feature mode for Organizations. So this, of course, includes the consolidated billing feature, but on top of it, it adds the SCP feature that we'll see in the next lecture. And in case you invite an account, it needs to approve enabling all features to be part of that mode. And then once you have the all features enabled, then we can use an SCP, so a service control policy, to prevent the member accounts from ever leaving the organization. And this is why the accounts that have been invited into an organization with all features must approve these features beforehand. And once you have enabled all features, you cannot go back to using Organizations only to consolidate billing.

### ⏱️ [04:42 - 05:38]

Okay. So talking about what is shared and savings, we have reserved instances in Organizations. So for billing purposes, the consolidated billing feature of AWS Organizations will treat all the accounts as one account that we know. That means that all the accounts in the organization will receive the hourly cost benefit of a Reserved Instance that is purchased by any other account. So that means that it will give you the maximum amount of a saving, even if a specific account is not using that Reserved Instance but another is. So the payer account of an organization, so the management account, can turn off the RI, Reserved Instance sharing, or savings plan discount sharing, for any account including the payer accounts. So it's possible for you to disable it and say, "Well, this RI or this savings plan only belongs to that specific account." That means that in that case, then the reserved instances and savings plan discounts will not be shared across accounts that have this turned off.

### ⏱️ [05:38 - 06:21]

And then, on the opposite side, for a Reserved Instance or a savings plan to be shared across two accounts, then both these accounts must have sharing turned on. So this is a little thing that the exam can test you on. You need to also know the process to move accounts between two organizations. So let's say we want to move a member account from an old to a new organization. First, we just send an invite to the member account, and then we're going to accept the invite from the member account. It's as simple as that. Before, we had to remove the member account from the previous organization, but now we don't. We just send an invite and it can be moved over across two organizations. All right. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
