# CloudTrail - Data Lake

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 031  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503435)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So, now let's talk about CloudTrail Lake. So, it's a managed data lake that will let you aggregate, store and query events, and all these are stored in a central data store. So, what events do we have? Well, we have CloudTrail events, we have CloudTrail Insights events, we have AWS Config configuration items, we have AWS Audit Manager and third-party events. So, all these are going to be stored in one central place. And the cool thing about it is that you can query your data using the SQL query language. The store is immutable, that means you can't change anything, can't remove it, and you have retention up to 10 years of data in there. You can store events from multiple accounts and regions through AWS Organizations, and you can attach a resource-based policy to your data store.

### ⏱️ [00:51 - 01:37]

Finally, you can also have a feature to make sure that the query results you have have not been altered. It's called the query results validation within CloudTrail. On top of this data lake, you can also build dashboards. So, these are dashboards directly from within the CloudTrail Lake console, and you have, for example, different kinds of dashboards. You have the ones from AWS, no setup, no SQL experience needed, or you can use AWS managed dashboards or create your own custom dashboards within CloudTrail Lake. For example, you could track the deletion of trails, you can get access denied errors in a dashboard and so on. So, all these are now features of CloudTrail and all these are done within CloudTrail Lake. So, I hope you liked it and I will see you in the next lecture.
