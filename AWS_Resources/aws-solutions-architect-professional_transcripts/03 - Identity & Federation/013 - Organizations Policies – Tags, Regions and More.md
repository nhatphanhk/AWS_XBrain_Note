# Organizations Policies – Tags, Regions and More

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 03 - Identity & Federation  
> **Bài giảng (Lecture):** 013  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881815)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So these IAM SCP policies can be used, for example, to restrict tags, okay? So, if you want to restrict specific tags on AWS resources, you can use the aws:TagKeys condition key. Now, this will allow you to validate the tag keys attached to your resource against the tag keys in the IAM policy. And this is something that comes up in the exam. So if we want to only allow an IAM user to create an EBS volume if it has the Env the ENV and the CostCenter tags, then the policy would look like this. So we have a match all keys, okay? So for all values, string equal, tag keys, Env, and CostCenter, and this means that we want absolutely both the Env and the CostCenter tags to be present in the EBS volume when we create it.

### ⏱️ [00:48 - 01:32]

And you have an option to also use the value called ForAnyValue, which means that at a minimum, you must have either of these tags. So, on the second example here in this slide, here, if the EBS volume is created with the Env but not the CostCenter, it's going to work, and vice versa because we have the ForAnyValue condition key, okay? So this can come up in the exam using the aws:TagKeys condition key. Another example of SCP you can have is an SCP to deny an entire region using the condition named aws:RequestRegion. So the idea is that you would specify a deny effect, and then you would say that the region where everything is denied could be eu-central-1 and eu-west-1.

### ⏱️ [01:32 - 02:15]

You can specify different AWS services by specifying action, EC2 star, RDS star, and so on. And you can also have a bypass. For example, you can have ArnNotLike, so that two roles, for example, are allowed to bypass this SCP. So it can get quite complex, but the idea out of it is that SCP can be used to restrict member accounts to specific regions or from specific regions. Okay, so there's also a way using SCPs to restrict creating resources that don't have the appropriate tags, okay? So, this is to prevent IAM users and roles for performing stuff that they can't do. For example, we can restrict launching an EC2 instance if it does not have the project and CostCenter tags.

### ⏱️ [02:15 - 03:04]

So in this example, where the condition in your SCP is going to be a null for aws:RequestTag/Project true. That means that you're going to, and this is a deny, so that means that it's going to deny any request that does not contain the project tag in our EBS volume. And then in the second one, it is CostCenter as well. So the first example was using IAM policies directly to say, yes, please use these tags. And in the second example that I showed you, this is for SCPs only. Next we have tag policies. So, tag policies are defined at the organization level, and they help you standardize tags across all resources in an organization. So this is used to ensure consistent tags, audit tag resources, maintain proper resource categorization, and so on.

### ⏱️ [03:04 - 03:49]

So you define tag keys and their allowed values, and this helps with cost allocation tags, or if you wanted to do attribute-based access control. And then any non-compliant tagging operations will be prevented, okay, on these specified services and resources. And you can also have a report that lists all the tags or non-compliant resources. And then if you want to look for non-compliant tags, then use Amazon EventBridge. So in this example, on the right hand side, for the Secrets Manager service, we can only have the key, CostCenter, to have the value 100 or 200. So thanks to tags, you can have a tagging strategy for cost allocation. So the idea is that your finance team wants to be able to split the bill by team, project and environment.

### ⏱️ [03:49 - 04:32]

So we have mandatory keys, cost center, project, environment and owner. And then the tag policies defines the allowed keys and values and blocks any bad tags. So thanks to the tag policy, we're able to really enforce these tags. We can also, thanks to AWS Config, also check within each account the required tags and also fix them with an SSM automation in case they're not there. Finally, so once you have enforced these tags thanks to a combination of Tag Policy and AWS Config rule, you can activate those as cost allocation tags in the management accounts, which can be leveraged then in Cost Explorer and the Cost and Usage Reports dashboard.

### ⏱️ [04:32 - 05:15]

Another type of policy on organizations is called the AI Services Opt-out policy. So, the backtrack of the context of this is that well, the AI services in AWS may use your content that you're actually giving them to improve the Amazon AI or machine learning services. So for example, Amazon Lex, Amazon Comprehend, Amazon Polly, all of these services improve based on the data you give them. And so your data is used by AWS for improving the services, but you can opt out of having the content stored, used by AI services for improvement. And for this, you have to create an Opt-out policy, which will apply to all member accounts and all AWS regions.

### ⏱️ [05:15 - 06:02]

So you can opt out of all AI services using this, or you can opt out just for specific AWS services. For example, on the bottom right, I'm opting out of Rekognition and Amazon Lex. These policies can be attached to an organization root, specific OUs, or directly an individual member account. And then we have backup policies. So backup policies help you define backup plans using AWS Backup. And so we define these backup policies at the organization level with a JSON document and it's going to give you granular control over the backing up the resources, such as the frequency, the time window, the backup region, etc, etc. These can be attached to the organization root OU or specific OU or an individual member account.

### ⏱️ [06:02 - 06:21]

It's an immutable backup plan, so they will appear in the member accounts within AWS Backups, but this is a view-only type of view. They can only be managed within the management account of your organization. So that's it for all the policies on AWS Organizations. I hope you liked it, and I will see you in the next lecture.
