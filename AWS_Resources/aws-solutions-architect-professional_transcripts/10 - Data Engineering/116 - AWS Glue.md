# AWS Glue

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 10 - Data Engineering  
> **Bài giảng (Lecture):** 116  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30991040)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

So now let's talk about AWS Glue. So it's a managed ETL service for doing extract, transform and load. It's very helpful when you want to prepare and transform data ahead of doing analytics. It's a fully serverless service and the way it works is, for example, you have Glue ETL here and you have data in an Amazon S3 bucket that you can extract or an Amazon RDS database that you can extract as well, and then you would transform it within Glue ETL, and finally load it where your target is. For example, it could be a Redshift data warehouse. So this is the Glue ETL service and then you have the Glue Data Catalog service. So the Glue Data Catalog service is a catalog of data. And it could be from many data sources.

### ⏱️ [00:41 - 01:39]

And this will be discovered by the AWS Glue data crawler. So the data sources for example could be Amazon S3, Amazon RDS, Amazon DynamoDB or maybe any type of JDBC connection. So in case your Glue crawler discovers information, it will write the metadata into the Glue Data Catalog, which will then create a database of all the tables that you have in your environments. So as I said, it can collect from databases, but also if you have Apache Iceberg tables in Amazon S3, these will also be registered in the Glue Data Catalog. From there, we can use Glue Jobs to transform and load our data, so to do ETL. And on top of it, the Glue Data Catalog has integration with other AWS services, such as Amazon Athena, Amazon Redshift Spectrum, or Amazon EMR, so that these tools can be used to also query our end databases or data where it sits.

### ⏱️ [01:39 - 01:45]

So that's it for Glue. You just need to know it at a high level. Hopefully that's enough and I will see you in the next lecture.
