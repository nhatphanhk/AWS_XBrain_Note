# AWS Config

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 043  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376414)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

And next we talk about AWS Config. So it's a service to help you audit and record compliance of your AWS resources. Why? Because you can record the configurations and their changes to configuration of your resources over time. Now, when you define rules to make sure that these resources configurations are compliant or not over time, these rules are just here to evaluate compliance. They're not here to prevent actions from happening on your resources. So for example, say you have a compliance rule to look at whether or not SSH is opened on any of your security group because you are not using SSH in your company, maybe using something like SSM Systems Manager.

### ⏱️ [00:42 - 01:27]

So in this case, if someone creates a change in your security group rule and allows SSH the Config rule does not prevent this from happening. There is no deny rule. This is a very good use case instead for something like an SCP. Instead, what the Config rule will be doing will be to look at the compliance of your security group. It will give you a notification to your admins through an SNS topic that, yes one of your security group has changed and it's not compliant anymore and you have to act upon it. Now, there are some automations you can build, but remember, Config rules are not here to prevent actions from happening. They're here to give you the compliance of your resources over time. Now, what types of questions can be solved by AWS Config? For example, is there unrestricted SSH access to my security group?

### ⏱️ [01:27 - 02:14]

Or do my buckets have any public access in S3? Or how has my ALB configuration changed over time? Maybe someone did a mistake and I want to backtrack that change. You can receive alerts on SNS topics for any kind of changes, and AWS Config is a per region service, so you need to enable it in every region where you need it to be. Also, there is a possibility to aggregate all the AWS Config data across accounts and regions into one central account, which is a very good use case for a security account where you have logging, Config and so on. Now, Config resource, you can view the compliance of a resource over time. So if some rules apply to that resource then you can see it's red when it's not compliant. And then as soon as you apply a rule it becomes green and becomes compliant.

### ⏱️ [02:14 - 02:57]

You can view the resource configuration over time so you can see when the changes happen and what changes happen. And finally, in case you have CloudTrail API calls enabled, you can view who made these changes, when the changes happened directly from AWS Config, which is very handy. So a bit more details on Config rules themselves. We can use hundreds of AWS Managed Config rules that are set up for us. And we can also create custom config rules, for example, using AWS Lambda or CloudFormation Guard. For example, we can evaluate if each EBS disk is a type GP2 or if each EC2 instance is a type T2 micro. Whatever config rule you want. The rule scope can be whatever you want. It could be on the resource type, an ID specifically, or a tag.

### ⏱️ [02:57 - 03:40]

For example, you want to only analyze the configuration of resources that are tagged and equals production. Then you can evaluate or trigger the rule for every Config change in AWS. For example, any time an EBS disk is created then do this rule. Or if you wanted to just at regular time intervals. So for example, every one day, scan all my EBS disks and make sure that they are compliant. It's up to you. You can also trigger Amazon EventBridge in case a rule is noncompliant. So thanks to EventBridge, you can catch any noncompliance and you can trigger any kind of destination that is a real destination of EventBridge which allows you a lot of different integrations.

### ⏱️ [03:40 - 04:27]

But Config rules also has a deeper integration with SSM automations, such as if a rule is not compliant. If a resource is not compliant, then you can trigger an auto remediation by triggering an SSM automation. So with SSM automation, you can do a bit more than what you could do with a Lambda function for example, you can change right away security rules or you can stop instances with non-approved tags and so on. So the actions can be directly written in an automation document in SSM. So now let's talk about conformance packs. So it's a collection of AWS Config rules and remediation actions, and we can deploy it to an account and region or deploy it across multiple accounts through an AWS organization.

### ⏱️ [04:27 - 04:59]

It's a prebuilt sample pack, or you can create your own custom conformance pack. You can include even custom Config rules to evaluate whether your resources are compliant within the Config rules, and you can designate a delegated administrator to deploy these conformance packs to your AWS organization. It can be a member account. So the idea is that in this pack, for example, this one, we're going to define a Config rule and who is the owner of this Config rule, for example, it could be AWS or it could be a custom rule. So that's it for this short lecture. I hope you liked it and I will see you in the next lecture.
