# DynamoDB - Time To Live (TTL)

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 09 - Other Services  
> **Bài giảng (Lecture):** 272  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/39305466)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's talk about Time to Live, or TTL, in DynamoDB. So it's a feature that allows you to automatically delete items after an expired timestamp. And this timestamp must be an attribute from within the item, and it should be a number. And that number represents a timestamp in Unix epoch format. And so what happens is that whenever the current time goes over that number, then the item will be marked for expiration and then deleted within a few days after expiration. So here we have an example of a SessionData table where we have User_ID and Session_ID as attributes. And then we've created an extra attribute called ExpTime for expiration time. And so we enter some data there, and this data is representing a timestamp in the Unix epoch format.

### ⏱️ [00:47 - 01:31]

So over time, the current time will be evaluated and the epoch timestamp of course, is going to increase of the current time. And so at some point the table will be scanned and for each items where the expire time column is less than the current epoch time, then the items will be marked for expiration. And then there will be a second process, a deletion process that's going to scan the table again and delete the items that have been marked for expiration. So this Time to Live feature is really great and has a few use cases. The first one would be to reduce stored data by only keeping current items or to adhere to regulatory obligations or to have security features and guarantees that, for example, no data can be older than 30 days in your table.

### ⏱️ [01:31 - 01:37]

These kind of things. So this can come up in one question in the exam. I hope you liked it and I will see you in the next lecture.
