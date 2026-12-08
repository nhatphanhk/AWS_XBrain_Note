# AWS Control Tower - Account Factory & Migrating Accounts

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 215  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935844)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now, let's do a deep dive on Account Factory. So we know that Account Factory allows us to create accounts from within the AWS Control Tower service but there is a way to customize these accounts and it's called Account Factory Customization or AFC. So, the idea is that you wanna customize the resources for the new and existing accounts created through Account Factory. And for this, we'll use a blueprint. So, you can use a custom blueprint, which is a CloudFormation template that will define all the resources and configurations that you wanna customize in the account. And this blueprint is defined in the form of a Service Catalog product. So, everything is stored in Service Catalog and it's recommended to store this product in a hub account for Service Catalog.

### ⏱️ [00:45 - 01:29]

So, that means that all your custom blueprints will be in that hub account and not in the management account. This is just a recommendation from AWS. You can also use pre-defined blueprints created by partners of AWS, but there's a caveat, only one blueprint either pre-defined or custom can be used to deploy to the account. So, bottom line is the management account will be using the hub account, and in Service Catalog, we will be creating the blueprints we need for deploying them to new accounts in Control Tower. Then we'll create a necessary IAM role which will be assumed by the management account. And so whenever we create a new account from Control Tower, this blueprint will be deployed from Service Catalog as a CloudFormation template.

### ⏱️ [01:29 - 02:16]

But remember, there's only the possibility to deploy one blueprint in an account, only one. On top of it, whenever you create an account in Account Factory, there's going to be a new event in EventBridge. And so this would allow you, for example, to perform some kind of automation such as giving notifications through SNS or code through Lambda functions. On top of it, we can migrate accounts to Control Tower. There's a process for it you need to know about. So here is your organizations and you have your management accounts and you want to include a new account in your organization. So, you're going to define an OU. The target OU you want your account to be in is going to be the dev OU but first you're going to move it into an unregistered OU.

### ⏱️ [02:16 - 03:05]

That is going to be a safe zone. Then you move the account into your organization. And so the account is now part of your organization and is part of your OU. You're going to create an IAM role which will allow Control Tower to manage this account. So, it's called the AWSControlTowerExecution role. And then once there, we can deploy the Config conformance packs to this account to make sure that we have an account that is compliant with how we want it to work within our organization. So, we evaluate the result of the conformance packs so all the rules and the compliance and the remediations in this new account. And if we're good, we can move this account into our dev OU and then set up Control Tower successfully to have Control Tower manage this account as well.

### ⏱️ [03:05 - 03:10]

And that's it. So, I hope you liked it and I will see you in the next lecture.
