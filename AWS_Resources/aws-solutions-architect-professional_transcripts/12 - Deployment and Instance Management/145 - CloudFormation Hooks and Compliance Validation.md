# CloudFormation Hooks and Compliance Validation

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 12 - Deployment and Instance Management  
> **Bài giảng (Lecture):** 145  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881891)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about CloudFormation hooks. The idea is how do we block anyone from creating resources that would be non-compliant with our rules. So these hooks will apply to anything created within CloudFormation. So even if you use the console, the CLI, the CDK, SAM, or StackSets, everything is covered. The idea is that these hooks are going to be run as guard rules or Lambda function or custom codes, and they're going to make sure that each resource operation is authorized. For example, say you want to apply a rule that said that any S3 bucket deployed through CloudFormation must have versioning. So there is a hook and this hook will be applied regardless of how a CloudFormation template is created or updated.

### ⏱️ [00:44 - 01:31]

So you have a failure mode. You can say if the hook fails, then you block the operation altogether within CloudFormation. Warn creates a warning and pass means that the resource is created. So within Control Tower, any proactive control are actually CloudFormation hooks. So now you know how it works. So how do we set CloudFormation hooks in the organization? Well, the idea is that you can use the organization feature to deploy a hook everywhere, but you can also, for example, have an exclusion. So you can say, hey, one of my accounts should not be concerned by this hook. But other than that, then a StackSet is going to deploy the hook in all the members' accounts. And then anytime CloudFormation is used in the member accounts, then the hooks will make sure that the change is authorized.

### ⏱️ [01:32 - 02:22]

So in case a resource is deployed outside of CloudFormation, of course, it could still be deployed. So in that case, you need to, for example, set up AWS Config with rules to detect them. And again, you can be warned about noncompliance or you could set automations in AWS Config to address these rules and address these noncompliance and, for example, remove or fix the resources. Now, how do we have infrastructure as code with built-in compliance validation? So, for example, within CloudFormation, to make sure that everything is compliant, you could create a custom resource backed by Lambda, which is going to run some code and check whether or not everything that was deployed is working correctly. So in case of success, the stack is deployed, but if the custom resource runs some code and returns failed, then the whole stack fails and we'll have an automatic rollback.

### ⏱️ [02:22 - 02:53]

So in the CDK app, you could also create rules directly within so that you don't even deploy a bad template. So before you synthesize it into a template that you deploy on CloudFormation, you could have checks and rules in your code. And CloudTrail is going to log every deployment, so who changed what and when. So all of this stack plus the hooks give you a full compliance framework to make sure that CloudFormation is working as it should for you. Alright, that's it for this lecture, I hope you liked it, and I will see you in the next lecture.
