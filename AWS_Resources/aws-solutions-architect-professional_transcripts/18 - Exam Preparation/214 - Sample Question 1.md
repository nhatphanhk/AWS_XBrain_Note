# Sample Question 1

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 18 - Exam Preparation  
> **Bài giảng (Lecture):** 214  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/19143840)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

Okay, so let's go ahead with question one. So an enterprise has a large number of AWS accounts owned by a separate business group. One of the accounts was recently compromised and the attacker launched a large number of instances resulting in a high bill for that account. So, by the way, that is a very common attack against AWS accounts to start a large number of instances and then, for example, mine for Bitcoins. Okay, the security breach was addressed, but management has asked the solution architect to develop a solution to prevent excessive spending in all accounts. Each business group wants to retain full control over its AWS account. Which solution should the solutions architect recommend to meet these requirements?

### ⏱️ [00:41 - 01:25]

So here, the important bits of that question is that number one, we want to prevent excessive spending. And number two, we want to retain full control over the account. Those are the two important things about this question. So let's look at the architecture. So we have three AWS accounts in this example. And then we launch various type of EC2 instances, so T2, C5, X1e. And this is also the case in another account, so we're pretty free. But one of these accounts was attacked, and there were a lot of instances launched into that account. And this was the problem with excessive billing. So we want to be able to prevent that problem while making sure all these accounts still have control over the type of stuff they do.

### ⏱️ [01:25 - 02:08]

So option A is to use Organizations to add AWS accounts to the master account. And then create a service control policy, SCP, that uses the EC2 instanceType condition key to prevent the launch of high cost instances in each account. So let's have a look again. So we have this account and now we have created an organization and we have added all the accounts into the organization. Now we also have an SCP, so service control policy, and this is helpful to prevent at the account level some API calls from being made. OK, so here the SCP is defined at the organization level and it is applied to each and every single AWS account.

### ⏱️ [02:08 - 02:57]

But this SCP, what it does is it restricts us from launching high cost instance types. So that means that all these X1e instances, they're not authorized to be launched because they are too expensive. But in that case, even though that would work in preventing the bill from being high, we are also preventing the accounts from operating normally. Because for example, account one and account three in this example, still would need to launch that very expensive instance type if there was a use case for it. So even though that helps us prevent the billing, it does not give us full control over our accounts and so we have to let go of this option. Option B is to use an IAM policy into an IAM group in each account and we use the same condition as before, and then we place all the IAM users in each group.

### ⏱️ [02:57 - 03:43]

So we have these accounts, and now this time we put users in a group, and then we add a policy, an IAM policy to the group, and all of a sudden, same as before, we cannot launch these instances. And we do the exact same thing in the other accounts. So this is a problem because, again, we are preventing our users from operating normally into each account, so they don't retain full control over the accounts. But also, this could be a problem because now a tricky user could have a role and the role would not have a policy attached to it and the user by assuming the role would probably be able to still launch some accounts, some instances that are high cost. Just a little tip here, but it doesn't matter for this question, just something I want to give you an insight into.

### ⏱️ [03:43 - 04:24]

So again, this option right now, it does not work because we don't have control over our accounts. And personally, I would prefer to use an SCP and an organization than using users in a group and attached policy. Okay, option C. Enable billing alerts on each AWS account. Create an Amazon CloudWatch alarm that sends an SNS notification to the account administrator whenever their account exceeds the spending budget. So very simple, same architecture, but now we create a billing alarm which is a CloudWatch metric alongside an alarm and this alarm, because it is a CloudWatch alarm, can send notifications into an SNS topic and we would apply the exact same into every account.

### ⏱️ [04:24 - 05:08]

So here, as soon as the billing alarm goes over a certain threshold that would define, for example, the average spending, then we would receive an SNS notification. And if the administrator is up, then they can go ahead and look into the account and see what's happening. Or if you wanted to automate stuff, we could have the SNS notification trigger a Lambda function that would automate some of the tasks that the administrator would do to look at the billing. So this looks like a feasible option. Just note that in AWS, you cannot limit the spending. You can only create billing alarms, and then you would receive notifications based on that. But you cannot say to the AWS accounts, you cannot spend more than 500 dollars each month.

### ⏱️ [05:08 - 05:55]

That does not work and that is not an option in AWS. So this option C is something I really like, so we'll keep it in mind. And then option D, enable AWS Cost Explorer in each account and regularly review the Cost Explorer reports for each account to ensure spending does not exceed the planned budget. So we would enable Cost Explorer in each account. So Cost Explorer is a dashboarding technology. It uses the same underlying data as the billing alarm, but the difference is the billing alarm is going to send a notification to you. So you are going to be alerted as soon as possible. But with the Cost Explorer, the administrator has to go into each account and then explore the reports and then find anomalies. So in this example, it's going to take a lot longer to find any spending anomalies and any attacks happening in your in our accounts.

### ⏱️ [05:55 - 06:45]

And so therefore, Cost Explorer is not something that we would be looking into. Okay, lastly, I just want to offer, so option C is obviously the right answer in this question, but I just want to offer some more insights to what could be done in a real world scenario. So if you know, for example, that your instances are being launched, you can use limits to make sure that these high cost instances are not launched at greater scale. You could also create a Lambda function that would be triggered pretty often to generate a report to how many instances of each type are launched and if there's any anomaly. So there's a bunch of things you could do. Obviously, there are not answers in this question, but it could be a way for you to control your spending onto AWS. And that is such an important topic. So please make sure to review your cost once in a while, understand what's happening in your account, and make sure to create these billing alarms to be alerted in case anything goes wrong.

### ⏱️ [06:45 - 06:48]

All right, that's it. I will see you in the next lecture.
