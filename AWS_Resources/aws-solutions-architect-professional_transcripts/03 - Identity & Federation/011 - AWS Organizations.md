# AWS Organizations

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 03 - Identity & Federation  
> **Bài giảng (Lecture):** 011  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376348)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so let's talk about AWS Organizations, which is a way for you to manage multiple accounts at once. So within Organizations, we have, at the top, the Root Organizational Unit, or OU, and it will contain our management account, which is the account that will be used for all administration purposes. Then within the root OU, you can have different OUs. You can have an OU for your development environment, and this OU can have multiple member accounts. So you have to make a distinction between the management account that used to manage all the other accounts and organizations. And then the member accounts, which are just normal AWS accounts that are part of an organization. So we can have an OU for dev, we can have an OU for prod as well with other member accounts. And we can have OU within OU.

### ⏱️ [00:44 - 01:30]

So it's very possible to have an HR OU within the prod OU, which is, by the way, within the root OU. So you can have HR or finance and so on. So once we have all these accounts, how does Organizations perform its administration? Well, there is a very special role you need to know about for the exam called the OrganizationAccountAccessRole. So when we have the organization and the management account, if we happen to create a member account using an API from the organization service, then, automatically, an IAM role within the member account is going to be created. And that IAM role is called the OrganizationAccountAccessRole. Now, the management account, when it needs to perform administrative duties onto the member account, will assume that administrative role using the AssumeRole API.

### ⏱️ [01:30 - 02:14]

So this IAM role grants full administrator permissions in the member account to the management account. And this is the magic of how AWS Organizations work. Now, this role is going to be used by the management account to perform admin tasks in the member account, for example, creating IAM users. This role can also be assumed by IAM users in the management account if they're authorized to do so. And, as I said, this role is automatically added to new member accounts created with the API of AWS Organizations. But in case you are inviting an account into an organization and that account already exists from out there, then you must manually create this role. Otherwise, things will not work. Now, we have an OU and multiple accounts. So we have multiple account strategy.

### ⏱️ [02:14 - 03:06]

And you can create accounts per department, per cost center, per environment, for example, dev/test/prod. You can create them based on the regulatory restrictions. You can get them for better resource isolation, for example, you want to have one account per VPC, or you want to have separate per-account service limits, or you want to have a separate account for logging and so on. So you have, you know, different strategies to look at. For example, do you want multi accounts or one account with a multi VPC in it? And then of course you're going to have multiple accounts. So you need to have tagging standards for billing purposes, as we'll see this. And then some things we may want to do is to enable CloudTrail on all accounts and then send all the logs of CloudTrail into a central account that will have an Amazon S3 bucket, or also maybe aggregate all the CloudWatch logs within all accounts into a central logging account, or maybe create a central account for security.

### ⏱️ [03:06 - 03:53]

So these are just strategies. There's really no guideline. It's up to you and your architecture to decide what you want to do. So you have a business unit type of OU. So we have management account, then a OU per business unit, and then maybe multiple accounts within each business unit. You can also get, for example, a management account and then dev/test/prod types of OUs. And then you can also get project-based type of OUs. It's really up to you to decide, but this just gives you a few ideas. So there are two feature modes you need to know for AWS organization. The first one is a consolidated billing feature. So this is going to aggregate billing across all accounts and give you a single payment method directly from the management account. And the reason you do so is that you're going to get pricing benefits from the aggregated usage.

### ⏱️ [03:53 - 04:42]

You're going to get volume discounts for EC2, for Amazon S3, and so on because you are using more across all accounts. All the features are also going to be another feature mode for Organizations. So this, of course, includes the consolidated billing feature, but on top of it, it adds the SCP feature that we'll see in the next lecture. And in case you invite an account, it needs to approve enabling all features to be part of that mode. And then once you have the all features enabled, then we can use an SCP, so a service control policy, to prevent the member accounts from ever leaving the organization. And this is why the accounts that have been invited into an organization with all features must approve these features beforehand. And once you have enabled all features, you cannot go back to using Organizations only to consolidate billing.

### ⏱️ [04:42 - 05:27]

Okay. Next we have the delegated administrator pattern. So it's a way for you to run security services for the whole organization from a dedicated account. The idea is that you have your organization and you're going to register a member account as a delegated administrator for a specific service. And we'll see the list of services that support this in the next slide. So, the idea is that the account is going to run the service for every other account. And any new ones as part of your organization are going to be auto-enabled to be managed by the delegated administrator. So this works for example for GuardDuty, for Security Hub, for Config, but we'll see it has over 30 services.

### ⏱️ [05:27 - 06:12]

The exam will ask you a lot about delegated administrator patterns so it's good for you to understand it as a whole. This is the same set of steps for each and every one delegated admin. You first enable trusted access and then you just register the delegated administrator account from your organization and you're good to go. So what are the supported services? Well on the security side you have for example, GuardDuty, Security Hub, Inspector, Macie, Detective, Access Analyzer, Firewall Manager, Security Lake, and Incident Response. For Audit and Governance, we have CloudTrail, Config, Audit Manager, Identity Center, IAM, Organizations, Service Catalog, and Resource Explorer.

### ⏱️ [06:12 - 07:00]

For Operations, we have StackSets, Backups, Systems Manager, CloudWatch, Health, Trusted Advisor, Resilience Hub, User Notifications, and Transform, MGN. And then for Networking and Cost, we have VPC IPAM, Network Manager, Reachability Analyzer, Compute Optimizer, and S3 Storage Lens. So what I want you to understand out of this slide is that we have a lot of services. Sometimes there will be new ones, I won't include them in the slide, but the idea is that most likely if the exam is asking you about a delegated administrator as an option and an answer, there is probably one because as you can see, all these services support it. Now, when it's important in each of these services, I will talk to you directly about the delegated administrative feature again and what it provides for that specific service. All right.

### ⏱️ [07:01 - 07:56]

So talking about what is shared and savings, we have reserved instances in Organizations. So for billing purposes, the consolidated billing feature of AWS Organizations will treat all the accounts as one account that we know. That means that all the accounts in the organization will receive the hourly cost benefit of a reserved instance that is purchased by any other account. So that means that it will give you the maximum amount of saving, even if a specific account is not using that reserved instance but another is. So the payer account of an organization, so the management account, can turn off the RI, reserved instance sharing, or savings plan discount sharing, for any account, including the payer account. So it's possible for you to disable it and say, "well, this RI or this savings plan only belongs to that specific account." That means that in that case, then the reserved instances and savings plan discounts will not be shared across accounts that have this turned off.

### ⏱️ [07:56 - 08:39]

And then, on the opposite side, for a reserved instance or a savings plan to be shared across two accounts, then both these accounts must have sharing turned on. So this is a little thing that the exam can test you on. You need to also know the process to move accounts between two organizations. So let's say we want to move a member account from an old to a new organization. First, we just send an invite to the member account, and then we're going to accept the invite from the member account. It's as simple as that. Before, we had to remove the member account from the previous organization, but now we don't. We just send an invite and it can be moved over across two organizations. All right. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
