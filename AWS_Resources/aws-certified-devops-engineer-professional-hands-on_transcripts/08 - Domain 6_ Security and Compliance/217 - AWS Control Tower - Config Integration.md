# AWS Control Tower - Config Integration

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 217  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935860)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:48]

So now, let's talk about how AWS Config is integrated with Control Tower. So in Control Tower, you can implement detective guardrails and behind the scenes, these are Config rules that are deployed to all your member accounts. So, whenever they are not compliant or compliant, all that configuration history and the compliance history is going to be sent into a log archive account. And this is where we can see all the compliance across all your accounts, and that's why it's called detective guardrails. So, this is going to be enabled for all the enabled regions in Control Tower, and then all the snapshots and history of your configuration will be delivered into a central account. Now, to deploy Config across all these accounts, we can use CloudFormation StackSets and we can also enable Config Aggregator, CloudTrail, and centralized logging.

### ⏱️ [00:48 - 01:32]

You can also deploy conformance packs across your Control Tower. So, conformance packs allow you to create many rules and remediations for easy deployment at scale as part as a YAML template, and you can deploy them either in your organization or to individual accounts. So, the process is that if a new account is created in Control Tower, then EventBridge will maybe send a message into an SQS FIFO queue, which will invoke a Lambda function. And this Lambda function is going to add a deployment region or account to CloudFormation, which will enforce a StackSet and deploy all these conformance packs into new accounts such as in us-east-1, eu-west-2, and so on. So, that's it for the Config integration with Control Tower.

### ⏱️ [01:32 - 01:35]

I hope you liked it and I will see you in the next lecture.
