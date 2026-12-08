# AWS Config - Configurations Recorder and Aggregator

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 08 - Domain 6: Security and Compliance  
> **Bài giảng (Lecture):** 207  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37935770)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's talk about the configuration recorder in AWS Config. So the idea is that Config is going to record all your configuration as configuration items. And a configuration item is a point in time view of all the attributes of an AWS resource. So, whenever there's a change in the resource or whenever there's a change in a relationship or whatever, there is going to be a new configuration item. So, all of this is part of the configuration recorder but you can create the custom configuration recorder to only record the resource types that you specify. For example, you may only want to record the EC2 service. And to be able to use Config you must first create a configuration recorder and it's automatically created if you use Config using the console or the CLI, otherwise, you have to enable it.

### ⏱️ [00:47 - 01:40]

And so, one common way of enabling configuration recorder, and therefore Config, in all the accounts of your organization is to use a StackSet. So this StackSet is going to deploy a configuration recorder of AWS Config in all the member accounts, and Config will be enabled everywhere. Now, to make sure that Config stays enabled you can attach an SCP to your organization at the root of it to prevent users from disabling Config or deleting the configuration recorder, which is going to apply to all the member accounts. Now, to aggregate the data back into your one Config accounts, you can use aggregators. So the idea is that some of these accounts will be sources of data and some will be an aggregator, and the aggregator aggregates data from all the other accounts and you get an aggregate view out of it.

### ⏱️ [01:40 - 02:27]

So this could be aggregating rules, resources across multiple accounts and regions. So, if you use organization there is no need to do authorizations, but if you don't use organization, then you need to create authorizations to authorize the aggregator to collect data from other AWS accounts. Once this is done then the aggregator is going to collect data from all the accounts and you're good to go. Now remember, the collecting data is good but the management of the rules to make sure that compliance is attributed to an account or another, must be deployed in each individual account. Finally, if you wanted to deploy a rule to multiple target accounts, you could use CloudFormation StackSets, which would allow you to manage these rules easily.

### ⏱️ [02:27 - 02:39]

Okay, so that's it. We've seen how to use Config in multiple accounts in terms of enabling it, and in terms of aggregating data back. I hope you liked it, and I will see you in the next lecture.
