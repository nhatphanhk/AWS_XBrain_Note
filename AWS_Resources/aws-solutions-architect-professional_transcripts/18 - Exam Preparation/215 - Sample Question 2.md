# Sample Question 2

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 18 - Exam Preparation  
> **Bài giảng (Lecture):** 215  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/19143852)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so question two. A company has multiple AWS accounts and the company has integrated its on-premises Active Directory, AD, with AWS SSO, so single sign-on, to grant AD users least privileged abilities to manage infrastructure across all the accounts. So that is a classic use case of SSO. A solutions architect must integrate a third-party monitoring solution that requires read-only access across all AWS accounts. The monitoring solution will run in its own AWS account. How can it be given the required permissions? Okay, so here we have a separate account with a monitoring solution that needs read access into all the AWS accounts. But this is special because we have an AD integrated with SSO for this.

### ⏱️ [00:46 - 01:38]

So let's have a look at the architecture. On-premises AD is integrated with SSO. SSO manages multiple AWS accounts, and then we have a separate AWS account from a third-party monitoring solution that we don't have control over right now. And it looks like this account wants to access the other AWS accounts with read-only permissions. So let's look at the options. So we create a user in AWS SSO directory and assign a read-only permission set, assign all AWS accounts to be monitored to the new user, and provide the third-party monitoring solution with the username and password. So we have the same architecture as before but now in SSO we are going to create a new user and this user is going to be used by AWS Cloud, the new account, the third-party monitoring solution, to access all my other accounts.

### ⏱️ [01:38 - 02:29]

And to be fair, this would work, but there's one problem with this solution. With SSO, you can only have one identity source. And in this example, we are already integrating our on-premise Active Directory with AWS SSO. And as such, we cannot create users directly within SSO. And so here, this is what happens in the console. As you can see when you go into the SSO configuration, you need to choose where your identities are sourced and it could be either SSO, in which case we can create users and groups within SSO directly, or we can integrate with Active Directory, or we can integrate with an external identity provider. But in no case, in no situation right now, can you use SSO with the on-premise AD and its own internal database for user management.

### ⏱️ [02:29 - 03:22]

So this is where I want to draw your attention. This is why it's super important for me to review this with you in the sample PDF that you download from the AWS website. It says that the option A is incorrect because credentials supplied by SSO are temporary. So the application will lose permissions and have to re-login. And that is just wrong. And I wish I didn't have to say this. I wish they were more due diligent on these answers, but this is wrong. Users created in SSO have a password. It doesn't change. And it must respect a password policy that you've defined in advance. And you can go ahead and try it on your own. You'll see it's very easy. And you can use this username and password as many times as you want. You don't have to re-login, okay? You won't lose permissions. So in this example, as I said, option A is wrong because you cannot have both users defined in SSO and in Active Directory at the same time.

### ⏱️ [03:22 - 04:05]

SSO only allows for one identity source, would be SSO, AD, or IdP. And these question sets are new. They just came out, so I'm recording videos on them. So it's very possible that AWS in the future will correct their explanation on the question. But right now, I believe you have the correct explanation, which is mine and not the one provided by the sample PDF. Okay, so option B, create an IAM role in the organization's master account. Allow the AWS account of the third-party monitoring solution to assume the role. So we have the same architecture as before, but now we have a role, and that role is being assumed by our third-party monitoring solution. So what does it give us? Well, it gives us our third-party monitoring solution, a way to read into our master accounts.

### ⏱️ [04:05 - 04:56]

But in an organization, whatever the master account can do does not grant it access to the other AWS accounts. So in this use case, yes, we have access to monitor one account, the master account, but we're not monitoring the other AWS accounts. So this is just wrong. It would be very possible if we had a role in the other accounts as well, but we don't. So right now, this is an incomplete answer. Next, invite the AWS account of the third-party monitoring solution to join the organization and enable all features. So we have an organization now and we need to enable all features. So what this gives us is service control policies. It gives us a way, for example, to have consolidated billing, all these kinds of things, but it does not give us read-only access into all the other accounts.

### ⏱️ [04:57 - 05:43]

So organization, remember, is a way for you to organize your accounts with organizational units, to apply service control policies, to consolidated billing, to share reserved instances for cost saving, but it does not give you read-only access into all the other accounts. They're still very much independent. And so as such, this answer just does not work. So let's look at option D to see if it's correct. Create an AWS CloudFormation template that defines a new IAM role for the third-party monitoring solution with the account of the third party listed in the trust policy. Create the IAM role across all linked accounts by using a StackSet. So this looks good. So we have our accounts and we're going to use CloudFormation StackSets to deploy the same stack into all of the accounts.

### ⏱️ [05:43 - 06:30]

So what is this stack going to deploy? It's going to deploy an IAM role, and that will give us read-only access within the account. And that role has a trust, and that trust allows the third-party monitoring solution to assume the role, thanks to the trust. So here we have managed to create a role into every single AWS account that we wanted to monitor. And that role was deployed thanks to a CloudFormation StackSet, which shows the right way to deploy a CloudFormation stack across many accounts and many regions. Obviously roles are not region specific, so we don't need to specify a region in this instance, but StackSets do allow you to also deploy across many regions and many accounts. So this is a great solution. This is the standard solution and recommended way in solution architecture to do these things.

### ⏱️ [06:30 - 06:36]

So this is the correct answer. And that's it for question two. I hope you liked it and I will see you in the next lecture.
