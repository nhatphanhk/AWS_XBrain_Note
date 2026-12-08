# CloudWatch Unified Agent - Troubleshooting

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 018  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35792528)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So you need to be able to troubleshoot issues with the Unified CloudWatch Agent. So, in case the agent fails to start, it might be an issue with the configuration file, in which case, you should go into this file logs at this place on your EC2 instance, which is going to give you some configuration validation, and information. If you cannot find the metrics collected by the CloudWatch Agent, of course, check whether or not you are in the correct namespace. The default for the CloudWatch Agent is CWAgent. And then you check the configuration of the agent itself, as a JSON document, and this is the kind of configuration it has. So you can check the region, you can check the debug mode, and you can check as well the run as user, because if these things go wrong, then the CloudWatch Agent may not work.

### ⏱️ [00:45 - 01:29]

On top of it, if the CloudWatch Agent is not publishing log events, then look at the CloudWatch Agent version, test connectivity from the agent into the logs endpoint of AWS. So that includes checking your security group rules, and your network ACLs. Please review your account, region, and log group configuration. Check your IAM permissions, of course, because you may need to have a custom policy if you're missing it, or you can just use managed policies as well if you want to use a shortcut. And verify that the system time on the instance is correctly configured, and in sync. Again, there's a debug file for the CloudWatch Agent logs that you can find on your EC2 instance to give you more information.

### ⏱️ [01:29 - 01:34]

Alright, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
