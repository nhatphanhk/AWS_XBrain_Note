# EC2 Graviton-based instances

> **Khóa học (Course):** AWS Certified Data Engineer Associate 2026 - Hands On!  
> **Chương (Section):** 06 - Compute  
> **Bài giảng (Lecture):** 119  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-data-engineer/learn/lecture/41056782)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

Instructor: Quick note about AWS Graviton, kind of a big deal within Amazon 'cause it's their own processor, their own family of processors that they came up with. And this powers several EC2 instance types that you might wanna know about. There are general purpose, compute optimized, memory optimized, storage optimized, and even an accelerated computing family that's used for Android game streaming, in particular, and also for a machine learning inference. I wouldn't worry too much about the specific letters and numbers here. You know, wouldn't hurt to know them, but wouldn't worry about it too much. But they do brag about this offering the best price performance ratio. Of course, this does come at the expense of running on a proprietary processor type, and you need special software that will run on it, right, so it can't just run anything. However, a lot of the data engineering services that are covered in this course can run on AWS Graviton instances.

### ⏱️ [00:47 - 01:21]

So internally, their own services can run on it. And Graviton can be a very cost-effective choice for what kind of instance type to run it on. For example, MSK, RDS, MemoryDB, ElastiCache, OpenSearch, EMR, Lambda, and Fargate are all available to be deployed on AWS Graviton-based instances, the ones listed above. So just keep in mind, Graviton is Amazon's own family of processors. It offers very good price performance ratios, and a lot of the data engineering services that we've listed here can run on top of them with no extra effort on your part.
