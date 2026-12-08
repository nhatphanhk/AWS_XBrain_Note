# CodeCommit Overview

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 24 - AWS CICD: CodeCommit, CodePipeline, CodeBuild, CodeDeploy  
> **Bài giảng (Lecture):** 356  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/11851320)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So let's talk about AWS CodeCommit now. So the concept we need to introduce is version control. It's the ability to understand the various changes that happen to code over time and possibly roll back. So to have version control, that means that you can see what happened in the past, who committed some code, what changed, what was added what was removed and so on, and then roll back. And so to get version control, there is an underlying technology that's very, very popular nowadays called Git, and a Git repository can be synchronized on your computer, but it's also very usually uploaded onto a central online repository. And the benefits of having a central online repo for a git repo is that you can collaborate with other developers. So it allows, organizations up to maybe hundreds of thousands of developers to work on the same code at the same time, which is amazing.

### ⏱️ [00:45 - 01:35]

Make sure that also the code is backed up somewhere. So the code lives on the cloud and not on just someone's computer, make sure it's fully viewable and auditable so we can see who committed what line of code when, and we can revert them. You can roll back. You can do a lot of good things with code repositories. And so with CodeCommit, well, we have a code repository in AWS and our developers. For example, Emma and John can collaborate and push and pull code from our code repo. So why do we want to use CodeCommit? Well, Git repository can be quite expensive. And so there is like some industry, that offer, third party services, such as GitHub, GitLab, Bitbucket and so on, but the bill could be pretty high, but by using CodeCommit, which is on AWS, you get a private git repository that's because your code actually lives and stays within your VPC on AWS cloud.

### ⏱️ [01:35 - 02:20]

There's no size limit on the repo. That means that you can scale to, gigabytes of code, if you wanted to it's fully managed it's highly available. And the code, as I said, is only in the AWS cloud. So that means there is increased security and compliance, and maybe for example, unacceptable for you to have your code elsewhere than on AWS also CodeCommit has security. So it's encrypted, you have access control using IAM and so on, and you have integrations within CodeCommit and industry standards for such as Jenkins or CodeBuild or other CI tools, which make it a great choice to store your code. If you wanted to now CodeCommit has very, very good security. So interactions are done using the standard Git command line, but then you have authentication on top of it. It could be using SSH keys.

### ⏱️ [02:20 - 03:10]

In which case, as a user, you can configure your SSH keys to be able to go into a Git repo or HTTPS. If you wanted to get access using standard login and password to your Git repo. For authorization, you have IAM policies that are used to manage users and roles permissions to the specific repos, which is nice because that means you only have one way of managing security in AWS. Encryption. So your code is automatically going to be encrypted using KMS. That means that no one else, but you can retrieve it. And also while you push your code to CodeCommit, you have encryption in transit because you use HTTPS or SSH protocols, which are both secure. And then in case of cross account access, of course you would not share your SSH keys or your credentials with someone else. Instead, you would create an IAM role in your account and then use STS the AssumeRole API to get access to a CodeCommit repo.

### ⏱️ [03:11 - 03:53]

So just to finish the high-level overview, because you may be very well familiar with GitHub. So CodeCommit versus GitHub is almost a one-to-one comparison in some ways, but so CodeCommit and GitHub support code reviews, also called pull requests. There is both integration with CodeBuild and there is authentication with SSH and HTTPS for both CodeCommit and GitHub. In terms of security. Now it's very different. So GitHub supports GitHub users and SSO if you have enterprise level, but CodeCommit is fully integrated with AWS. So you have IAM users and roles for hosting while your code is only on AWS for CodeCommit, whereas for GitHub, you can host it directly on GitHub itself, or if you have GitHub enterprise, you can host it on your own servers.

### ⏱️ [03:53 - 04:11]

The UI for CodeCommit, may I say is quite minimal. Whereas I really like GitHub UI it's fully featured, but again, if you're just using it as a code repo, then maybe you want to go towards CodeCommit for many reasons that I've just said from before. Okay. So that's it for an overview of CodeCommit. I hope you liked it. And I will see you in the next lecture
