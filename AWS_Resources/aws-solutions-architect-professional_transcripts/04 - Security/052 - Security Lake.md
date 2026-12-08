# Security Lake

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 052  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881833)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about Amazon Security Lake. So it's going to be a place to get security logs of all your accounts in one place in one format. So it's going to be in your Amazon S3 with one open schema called OCSF, which is in the Parquet format. So it's going to log all the resources of security in a few clicks. So we have CloudTrail, VPC flow logs, Route 53, Security Hub, and WAF. And you can also implement custom sources, which are going to be converted to the OCSF format. For example, your own data centers, firewall logs. Then you have one security account.

### ⏱️ [00:43 - 01:08]

So it could be a delegated administrator if you use AWS Organizations. And is good to collect these logs from every account and regions. The subscribers of these could be Athena, for example, to run queries on this data, or your SIEM, which is your security monitoring tool, such as Splunk. So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
