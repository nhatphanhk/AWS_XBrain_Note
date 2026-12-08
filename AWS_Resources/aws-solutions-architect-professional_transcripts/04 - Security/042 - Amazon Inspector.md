# Amazon Inspector

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 042  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376410)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Amazon Inspector. So Amazon Inspector is a service that allows you to run automated security assessments on a couple of things. First of all, on EC2 instances. So you are going to be leveraging the Systems Manager agent on your EC2 instances and Amazon Inspector is going to start to assess the security of that EC2 instance. It's going to analyze against unintended network accessibility and also analyze the running operating system for known vulnerabilities. This is done continuously. And if you don't run an agent, you can do agentless scans of your EBS snapshots. Then we have also an Amazon Inspector for your container images push to Amazon ECR.

### ⏱️ [00:44 - 01:28]

For example, your Docker images. So as your container images are being pushed to Amazon ECR, they will be analyzed by Amazon Inspector against known vulnerabilities. And we also have Amazon Inspector for Lambda functions. So Lambda functions, when they are deployed, will be analyzed again by Inspector for software vulnerabilities in the function code and the package dependencies. And this assessment happens as the functions are being deployed. So once Amazon Inspector is done doing its job, it can report its findings into the AWS Security Hub and also send findings and events of these findings into Amazon EventBridge.

### ⏱️ [01:28 - 02:20]

This gives you one way to centrally see the vulnerabilities running on your infrastructure and with EventBridge you can run some kind of automations. So what does Amazon Inspector evaluate? You have to remember, Inspector is only for your running EC2 instances, your container images on Amazon ECR and your Lambda functions. And it's going to do a continuous scanning of the infrastructure only when needed. So it's going to look at a database of vulnerabilities, so CVE, for package vulnerability for EC2, ECR and Lambda. And it's going to look at network reachability on Amazon EC2 and in case the database of CVE gets updated, then Amazon Inspector is going to automatically run again to make sure that all your infrastructure is tested one more time.

### ⏱️ [02:20 - 03:04]

Every time it will run, a risk score is going to be associated with all the vulnerabilities for prioritization. So let's have a look at an architecture around vulnerability scanning in CI/CD, also called shift-left. Why? Because it catches vulnerabilities in the pipeline before they reach production. So the first one is CodePipeline, and you're going to set up CodePipeline such as you have an Amazon Inspector scan action. The idea is that you're going to scan the source code or an ECR image. And in case you have critical findings, for example, that there is a severity threshold of critical or high, then you're going to fail the pipeline. And then if it doesn't fail, then you can deploy, of course.

### ⏱️ [03:05 - 03:43]

Or you can also run the same in CodeBuild. So in CodeBuild, you can scan the image before the push and also fail on critical. So two stages where you could fail the pipeline before it reaches production. Also, these findings of Amazon Inspector will go into EventBridge and then you can be notified by SNS. But EventBridge cannot be used on its own to stop your CI/CD pipeline, your CodePipeline. This is asynchronous. This is only used to notify. So again, the places where you can actually fail in this CodePipeline is going to be CodeBuild or Amazon Inspector. So that's it for Amazon Inspector. I hope you liked it and I will see you in the next lecture.
