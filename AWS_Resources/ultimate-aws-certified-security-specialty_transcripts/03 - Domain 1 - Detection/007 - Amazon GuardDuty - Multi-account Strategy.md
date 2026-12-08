# Amazon GuardDuty - Multi-account Strategy

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 007  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35751648)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about Amazon GuardDuty with more advanced details. Number one, you can have a multi account strategy with GuardDuty because you can manage multiple accounts from it and you have to use an organization. And the idea is that member accounts can be managed through the administrator accounts. So you send invites through GuardDuty, and then the admin accounts can add and remove member accounts, and they can manage GuardDuty within the associated member accounts. It can also manage any findings that GuardDuty resurfaces. It can manage suppression rules, trusted IP lists, and threat lists. So in an organization you can also do something else. The administrator of GuardDuty doesn't have to be the administrator of the organization.

### ⏱️ [00:42 - 01:33]

There's the feature called the delegated administrator where a member account can become the administrator for GuardDuty. So how does that work? Well, we have an organization, maybe two OUs and member accounts, and we create, and we designate an administrator account for GuardDuty, which is going to manage the GuardDuty in all the other member accounts. So let's talk about some architectures, because now we've seen that we can automate findings. So let's take an example of an EC2 instance in a VPC, and GuardDuty is going to analyze the VPC flow logs, take it in, and then it will generate findings. And these VPC flow logs are managed by GuardDuty. So GuardDuty is going to have a finding and say, well, it looks like from the VPC flow log, someone is performing the SSH brute force type of attack on my EC2 instance.

### ⏱️ [01:33 - 02:15]

So EventBridge is going to generate an event for this, we can hook it up to SNS to get notifications by email so that the security operators know about it. But also we can use a Lambda function, and that Lambda function can do two things. It can create a web ACL to block suspicious requests. This is when you use WAF attached to, for example, a load balancer or something. But for an EC2 instance, for example, we can also automatically update the network ACL to make sure that we block the malicious IP. Another architecture we can look at is, for example, we have a firewall subnet, because we're using the AWS Network Firewall feature. So again, we have an EC2 instance. We enable VPC flow logs to detect suspicious behavior in GuardDuty.

### ⏱️ [02:15 - 03:06]

And the finding is that there is a backdoor in our EC2 and there is some weird activity. So EventBridge can this time trigger a step function workflow and we can have multiple Lambda functions. Number one, making sure that is the IP of the attacker in our database of malicious IPs? If not, we'll block the traffic. And by blocking traffic, maybe the Lambda function can call the network firewalls API to add the IP in the rule group for a firewall policy that gets applied to a network firewall endpoint. And as a result of this, while the EC2 instance, traffic will go through the firewall subnet and the EC2 instance cannot connect to the suspicious host, it is completely blocked. Now the block traffic can go into a success SNS topic to indicate that yes, the IP was successfully blocked or a failure, and then maybe we need some manual intervention.

### ⏱️ [03:06 - 03:11]

So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
