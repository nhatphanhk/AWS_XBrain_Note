# DynamoDB Operations

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 22 - AWS Serverless: DynamoDB  
> **Bài giảng (Lecture):** 331  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730810)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

Okay, so just a short lecture on two DynamoDB operations you may get tested on. So the first one is around how to do a table cleanup. So to do so you have two options. First, you can scan all the items in your table and then delete them one by one, which is very, very slow and can consume a lot of RCU on the scan operation and WCU on the delete operation, so it's expensive. The option two is much more quick, which is to drop the table, so drop it, remove it, and then recreate this table so it's fast, efficient, and cheap, and you just need to make sure you recreate this table with the correct settings, just like the one before. So if you wanted to copy a DynamoDB table, you could use AWS Backup, so you would have a source table, you would back it up and then restore it using that service in your account or in another account, for example.

### ⏱️ [00:48 - 01:17]

If you wanted to have an ETL service, you could use AWS Glue. So it's a service that's going to create a script and that script is going to read your source table and then write it anywhere you want. Or finally, last option is to write your own code and to use API calls such as scan and PutItem or BatchWriteItem. But that will be probably more difficult to do than using one of the two services made by AWS. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
