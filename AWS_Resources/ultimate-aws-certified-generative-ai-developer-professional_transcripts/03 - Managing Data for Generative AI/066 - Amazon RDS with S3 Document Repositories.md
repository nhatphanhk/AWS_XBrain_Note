# Amazon RDS with S3 Document Repositories

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 066  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684237)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So why are we talking about DDS at all in this course? Well, that does have a place in generative AI as well. And there's a specific pattern called out by the exam guide involving S3 document repositories together with DDS. But before I get into that, just remember that DDS can serve as a vector store. So there is an RDS SQL server vector store that's also an option for storing your vector embedding values there. Now, one pattern that the guide calls out is using RDS for querying your structured data. And then that in turn points to something like S3 for large unstructured data that it might refer to. So one idea is to use RDS as kind of a catalog. And the for the metadata for stuff that's stored in an unstructured manner in S3 under the hood for really large bits of data.

### ⏱️ [00:43 - 01:17]

So one thing you can do is you could use a vector store backed by RDS for your Rag system. And then what you get back from that vector store is actually just pointing you to content in S3. So the idea here is that RDS is going to be my vector store, and instead of just returning the actual data itself that that vector is associated with, it's going to be returning back a pointer to S3 where you get the actual data from. So that is one pattern you should be aware of in the back of your head. Using RDS as a vector store backed by an S3 document repository where it's pointing to data in S3.
