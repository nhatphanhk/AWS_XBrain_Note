# S3 Batch Encryption

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 197  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36237896)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:55]

Okay, so another short lecture on how to update many objects at a time in an S3 bucket. So first, we use S3 Batch, and this will allow us to perform bulk operations on existing S3 objects in a single request. And for example, what we want to do is to encrypt unencrypted objects. To get the list of all the objects we must encrypt, we must first get the list of all the objects and their associated metadata. And for this we use S3 Inventory and there is a field called encryption status in the optional fields we can use. Then we want to filter that list and only return unencrypted objects. So for this, we can use Amazon Athena. And then finally, while these things together, we'll be able to encrypt everything. So to summarize, we have S3 Inventory giving us an object list that we filter with Athena, and then we send that object list into our S3 Batch service to do encryption of all the objects and get them processed.

### ⏱️ [00:55 - 01:10]

Now you must note that to be able to encrypt all the objects, of course the S3 Batch operations job must have access to the S3 bucket and of course the KMS key to perform that encryption. Alright, that's it, I hope you liked it and I will see you in the next lecture.
