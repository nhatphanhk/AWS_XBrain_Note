# Amazon S3 - Replication - Notes

> **Khóa học (Course):** AWS Certified Data Engineer Associate 2026 - Hands On!  
> **Chương (Section):** 03 - Storage  
> **Bài giảng (Lecture):** 033  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-data-engineer/learn/lecture/40285944)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:54]

Narrator: Hey, so just a few notes about Amazon S3 replications. So after you enable replication, as you've seen, only new objects are going to be replicated. And if you want to replicate existing objects, then you need to use the S3 batch replication feature. So this will replicate the existing objects and the objects that have failed replication. And in case you have delete operations, you can replicate these delete markers from the source bucket to the target bucket. It's an optional setting. But if you have a deletion with the version ID, they are not replicated. So it's a permanent deletion. Because you want to avoid malicious deletes happening from one bucket to another. Finally, there's no chaining of replications. So that means that if bucket one has replication to bucket two, and then bucket two has replication to bucket three, then the objects of a bucket one are not replicated into the bucket three.

### ⏱️ [00:54 - 00:58]

So that's it. I hope you liked it and I will see you in the next lecture.
