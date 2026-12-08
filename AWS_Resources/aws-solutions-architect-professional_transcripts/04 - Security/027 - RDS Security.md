# RDS Security

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 027  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376384)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So, another quick lecture, but this time on RDS security, that you hopefully should know, but maybe there's a thing or two you'll learn here. So you can get KMS encryption at rest for your underlying EBS volume and snapshots. You have the option to use something called TDE, Transparent Data Encryption, if you have an Oracle or a SQL Server database, managed by RDS. And you are able to define in-flight encryption, SSL encryption, for all the databases. As well, you can force TLS in the parameter group using the parameter rds.forceSSL equals 1. And that applies to PostgreSQL and to SQL Server. And you can, for MySQL and MariaDB, use the setting require_secure_transport equals on.

### ⏱️ [00:44 - 01:31]

You are able to use IAM authentication for MySQL, PostgreSQL and MariaDB, but that's just for the authentication, the authorization itself still happens within RDS, not in IAM. But still, it's good for user management to be done through IAM. You can copy an un-encrypted RDS snapshot into an encrypted one, this is a very common DevOps feature to do, and CloudTrail cannot be used to track queries made within RDS. For this, you can use database activity streams and we'll see this feature in the next slide. So just a very short lecture, to be honest. We'll have a more deep dive into RDS in another section, but here you need to remember all the security options for RDS, because the exam may trick you into thinking TDE is for MySQL, or IAM authentication is for Oracle, okay?

### ⏱️ [01:31 - 01:33]

So that's it. I will see you in the next lecture.
