# [SAA/DVA/SOA] Amazon S3 - Replication

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 05 - Domain 3: Resilient Cloud Solutions  
> **Bài giảng (Lecture):** 151  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37904436)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Now let's talk about Amazon S3 Replication, and there are two flavors of it. So CRR is for Cross-Region Replication and SRR is for Same-Region Replication. The idea is that we have an S3 Bucket in one region and a target S3 Bucket in another region, and we want to set up asynchronous replication between these two buckets. So, to do so, we first must enable Versioning in the source and the destination buckets. And if we do CRR, so Cross-Region Replication, the two regions must be different. If we do SRR, the two regions are the same. Now, it's possible for you to have these buckets in different AWS accounts and copying happens asynchronously. So the replication mechanism happens behind the scenes, in the background.

### ⏱️ [00:44 - 01:24]

And to make replication work, you must give proper IAM permissions to the S3 service so that it has the permission to read and write from specified buckets. So the use cases for replication are manifold. The first one is that if you use Cross-Region Replication, this can be helpful for compliance or for providing lower latency access to your data because it's another region, or to replicate data across accounts. For SRR, or Same-Region Replication, this can be very helpful to aggregate logs across multiple S3 Buckets or to perform a live replication between a production and test accounts, so, you have your own test environment. Okay, so that's it about replication. I will see you in the next lecture
