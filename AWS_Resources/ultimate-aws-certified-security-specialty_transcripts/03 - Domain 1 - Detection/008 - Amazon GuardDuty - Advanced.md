# Amazon GuardDuty - Advanced

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 008  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503481)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:01 - 00:41]

GuardDuty also has the concept of trusted and threat IP lists. So this only works for public IP addresses. And you can define a trusted IP list, which is a list of IP addresses and CIDR that you trust. In that case GuardDuty is not going to generate findings for these trusted lists. So for example, this allows one of your developers to perform some tests on your EC2 instance without generating security findings. Now, you have also a threat IP list. So it's a list of known malicious IP addresses and CIDR ranges and GuardDuty will generate findings based on these threat list. So it can be supplied by either a third party intelligence provider, or you can create them yourself custom.

### ⏱️ [00:43 - 01:28]

Therefore, a hacker trying to access your EC2 instance from a malicious IP will be detected and GuardDuty will generate a finding. Now, if you have a multi account setup, only the GuardDuty administrator can manage those lists. Next, we have the suppression rules in Amazon GuardDuty. So suppression rules are a way for you to automatically filter and archive new findings. So why would you want to archive new findings because there are security findings in GuardDuty? Well, for example, there can be low value findings or false positive findings that you've investigated and you know you don't want to see ever again or threats that you don't intend to act on. In that case, you can suppress them by setting up a suppression rule.

### ⏱️ [01:28 - 02:17]

So you can suppress entire finding types, or you can define a more granular criteria, for example, you only want to suppress a finding on a specific EC2 instance. So when you suppress a finding, then they will not be sent to Security Hub or Amazon S3 or Amazon Detective or EventBridge. But you can still view them in the archive of Amazon GuardDuty. So for example, if we suppress this finding, we're saying that, "Hey, for this AMI and the port scan type of finding, suppress it, and I don't wanna see it." Or if you have the SSHBruteForce for a tag value DevOps, that means that for your DevOps instances, don't generate a finding in case someone is trying to brute force on SSH.

### ⏱️ [02:17 - 03:04]

So hopefully now you see the value of suppression rules. Next, we have a troubleshooting question that can come up in the exam where GuardDuty is activated, but it doesn't generate any DNS based findings. So it turns out that GuardDuty only processes DNS logs if you use the default VPC DNS resolver. Any other kind of DNS resolver that you set up within AWS will not generate DNS based findings for GuardDuty. So something to know. Also, of course, if you disable or suspend GuardDuty, then no finding types will be generated, and finally, as a best practice, it is better to enable GuardDuty even in the regions you don't use, just in case you start being attacked in regions other than the one you actually use.

### ⏱️ [03:04 - 03:09]

Okay, so that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
