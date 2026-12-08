# AWS Control Tower - Account Factory for Terraform

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 218  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935866)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's discuss Control Tower Account Factory for Terraform or AFT. So this allows you to deploy and customize accounts in Control Tower by using Terraform from your deployment pipeline. So the idea is that you're going to create an account request Terraform file, and it's going to trigger an AFT workflow. I will show you this in the next slide for automated account provisioning. And there are some built-in feature options that are disabled by default but you need to know them at the exam. So there is an option to enable CloudTrail data events. There is an option to enable the enterprise support plan and there is an option to delete the AWS default VPC in all the regions. Now this Terraform module is maintained by AWS. That's why it's taught in this course and asked for at the exam.

### ⏱️ [00:46 - 01:34]

And this works with the open source version of Terraform as well as the enterprise and the cloud version. So let's go into a bit more concrete things. So you're going to push an account request file into CodeCommit, CodePipeline is then going to take care of sending it to CodeBuild and CodeBuild is going to analyze it and use Terraform to actually provision the account and the resources in Control Tower. Now, what goes into this account request Terraform file? Well, if you have a look at it there is a source saying, Hey what is the source of the module that is going to be deploying this Terraform file? Then we have the required parameters for your account such as what is the management account, what is the log archive account, what is the audit account, what is the management account the home region and the backend region.

### ⏱️ [01:34 - 01:52]

And then we have these optional feature flags that are very important, as in do you want to delete the default VPC? Do you want to enable CloudTrail data events and do you want to enable enterprise support? So that's it for this lecture. I hope you liked it and I will see you in the next lecture.
