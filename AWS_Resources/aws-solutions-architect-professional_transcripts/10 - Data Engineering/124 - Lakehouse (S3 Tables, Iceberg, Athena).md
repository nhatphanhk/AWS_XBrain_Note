# Lakehouse (S3 Tables, Iceberg, Athena)

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 10 - Data Engineering  
> **Bài giảng (Lecture):** 124  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881859)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Now let's look at an architecture called a lake house. The idea is that we want to build a data lake on Amazon S3 that updates the rows safely like a database. So therefore lake house is going to be a combination of data lake and data warehouse. So first of all, we're going to use a format called Apache Iceberg. It's an open data format for tables on Amazon S3. And you have ACID transactions. That means that you get the same level of durability that you get in traditional databases, which is all or nothing writes. You get upserts, you get schema changes and time travel. So you can query a past version of your data. The data has to be stored somewhere.

### ⏱️ [00:42 - 01:30]

And for this, this is called an S3 Tables. So they're table buckets specifically designed for Iceberg tables and they're maintained for you. So anything around compaction, snapshots, and cleanup is handled by S3 Tables. Then you use Athena to run your insert, update, deletes, and merge on these Iceberg tables. And these tables are going to be registered in the Glue data catalog for the table definition. And anything permissions related is going to be leveraging Lake Formation. And because we have Athena, we can get QuickSight on top of it to create dashboards. And because while this is a lake house, which is a data lake and a data warehouse together, you get one copy of the data because everything sits in Amazon S3 directly, S3 Tables.

### ⏱️ [01:30 - 01:54]

And so you can get many different engines to query this data as well, thanks to the registration within the Glue data catalog. So that means you can use Amazon Redshift, Amazon EMR or Glue ETL. And because we use Lake Formation, we can really get fine grain permissions on this data. So that's it. You know where the lake house is right now. I hope you liked it. And I will see you in the next lecture.
