# CodePipeline CloudFormation & StackSets

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 17 - Other Services  
> **Bài giảng (Lecture):** 205  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881961)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's talk about using CloudFormation as a target for a CodePipeline. So CloudFormation is a deploy action and it can be used to deploy any kind of AWS resources and including Lambda functions, either as pure CloudFormation or using the CDK framework or using SAM. So the idea is that from CodePipeline, you have your code in CodeCommit. The code could be directly the template itself. You can create a change set from the CloudFormation, then a manual approval to make sure that the change set is what we want it to be. And then execute the change sets. This is one option. You can just go ahead also and deploy things right directly without doing a manual approval.

### ⏱️ [00:42 - 01:20]

From CodePipeline you can also deploy as StackSets that means you can target many accounts and regions. So you have one action called CloudFormationStackSet to create and update the StackSet itself and then CloudFormationStackInstances to add accounts, OUs, and regions to the deploying of a StackSet. On top of things, you can configure multiple settings, such as the stack name, the change set name, the template input, the parameters if you want to overwrite them, the IAM role, the action mode, and so on. So that's it for CodePipeline and CloudFormation. I hope you liked it and I will see you in the next lecture.
