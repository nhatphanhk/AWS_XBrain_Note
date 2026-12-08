# Customizations for AWS Control Tower (CfCT)

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 216  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935856)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:55]

So now let's talk about a framework called Customizations for AWS Control Tower, or CfCT. So it's a GitOps-style customization framework created by AWS. And I will show you what this means in the next slide, but that means that you can commit code such as you can commit your CloudFormation templates and your SCPs and they will be automatically applied to all the accounts within Account Factory, the existing ones, as well as the new ones. So the idea is that you want to manage some kind of deployment across all your accounts, such as you want all your Control Tower accounts to have the same SCPs and the same baseline CloudFormation templates. Then you could use a CfCT framework to do this. Now, it is very similar in feature to the account blueprint, but it is different because the account blueprint allows you to just send one CloudFormation template, whereas this allows you to do many CloudFormation templates, as well as service control policies.

### ⏱️ [00:55 - 01:38]

And it's all integrated within a pipeline. I've seen both at the exam, but they rarely appear next to each other. So let's talk about it. So all the CloudFormation templates and your SCPs can be deployed either in Amazon S3 or CodeCommit. Then it will start a pipeline with CodeBuild, which is going to wrap this up and invoke a step function. Now this step function is going to make sure that all the CloudFormation templates are deployed as part of StackSets in CloudFormation and deployed to all the managed accounts, and for the service control policies, again, because they are managed via code, they can be deployed automatically in the organizations to all the managed accounts based on their OU.

### ⏱️ [01:39 - 02:38]

Now, what happens if you have a new account? Well, when you have a new account, we know that this actually generates an event in Control Tower and this event can be intercepted by EventBridge and so we can have some kind of automation out of it. So the automation we can have is to send a message into an SQS FIFO queue so that we have a Lambda function handle these events one by one, and this Lambda function will take this event and invoke CodePipeline. So CodePipeline, again, will build all the templates and all the SCPs for that account. And if you look again at my graph on the right hand side, it will apply all of these as well to your new account and we have full automation. So it's a bit more work. This is an architecture that is deployed as part of what AWS provides you as CfCT, but this gives you a full pipeline to manage all your CloudFormation templates and your SCPs as code and have them deployed to all the accounts in your Control Tower,

### ⏱️ [02:38 - 02:46]

either new accounts or existing managed accounts. Okay, so that's it for this lecture. I hope you liked it and I will see you in the next lecture.
