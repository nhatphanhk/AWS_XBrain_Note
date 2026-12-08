# AWS DMS - Database Migration Services

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 14 - Migration  
> **Bài giảng (Lecture):** 164  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376666)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:54]

Okay, so now let's talk about DMS, which is Database Migration Service. So this is a way for quickly and securely migrate databases to AWS. It's going to be resilient and self-healing. The source database will remain available during the migration and it supports different kinds of migrations. The first one is a homogeneous migration. For example, from Oracle to Oracle. So the same engine. The second one is a heterogeneous migration. For example, when you migrate from Microsoft SQL Server into Aurora. So two different kinds of engine here. It supports as well continuous data replication using CDC, change data capture, and the task run on the DMS replication instance that is provided by the DMS service or on DMS serverless, in which case the capacity is going to be auto-provisioned.

### ⏱️ [00:54 - 01:41]

So source database goes into the DMS replication instance and then is replicated to the target database. Now what are the sources for DMS as well as the targets? Well, for sources, we have on-premises and EC2 instance databases such as Oracle, Microsoft SQL Server, MySQL, MariaDB, PostgreSQL, MongoDB, SAP, and DB2. So a wide variety of databases. Azure, so any Azure SQL Database. Also, you can migrate all Amazon RDS databases, including Aurora. Amazon S3, and then MongoDB running on DocumentDB. In terms of targets, we have any database running on-premises or on EC2 instances.

### ⏱️ [01:41 - 02:25]

So you could host them yourself. So it could be Oracle, Microsoft SQL Server, MySQL, MariaDB, PostgreSQL, or SAP. Any database on RDS, including Aurora, Amazon Redshift, Amazon DynamoDB, Amazon S3, OpenSearch Service, Kinesis Data Streams, MSK, DocumentDB, Timestream, or Neptune. So a few things to note is that Amazon Redshift, and Kinesis Data Streams, and OpenSearch Service are not sources, they are targets of DMS. So hopefully, that helps you for your exam. So AWS SCT, for schema conversion tool, which is to convert your database schema from one engine to another.

### ⏱️ [02:25 - 03:12]

For example, if you're doing an OLTP, for example, from SQL Server or Oracle into MySQL, PostgreSQL, or Aurora, then you have to change the database engine. And, so, you're going to use SCT. For OLAP, for example, you want to migrate from Teradata or Oracle into Redshift. So here's the example. In this example, SCT will be running alongside DMS to convert the schema from the source database to the target. The one thing you have to remember is that you do not need to use SCT if you are migrating the same database engine. For example, if you're doing on-premise PostgreSQL to RDS PostgreSQL, this is the same DB engine. This is still PostgreSQL, and RDS is the platform. And if you remember, this migration from on-premise PostgreSQL to RDS PostgreSQL is called a re-platform type of migration.

### ⏱️ [03:13 - 04:01]

Okay, some good things to know about DMS. First of all, it works over VPC peering if you want to move from one VPC to another. It works over VPN, either site to site or software, or it works for Direct Connect. It supports three kinds of load. Full load, which is a one-time full load extract and load. Full load plus CDC. So you have some continuous data replication after the first initial load. Or CDC only to just stream changes. For Oracle, it supports TDE for the source using something called a BinaryReader. And for the target, it supports binary large objects, or so BLOBs, in tables that will have a primary key, and it also supports TDE. So the idea here is that if you are migrating a blob data into an RDS Oracle, then you need to make sure that there is a primary key associated alongside that blob.

### ⏱️ [04:01 - 04:44]

For OpenSearch, as I said, the source does not exist, and for the target, it's possible to migrate from a relational database to OpenSearch using DMS. So that means that DMS cannot be used to replicate OpenSearch data. You cannot have OpenSearch as a source and so, therefore, if you wanted to replicate OpenSearch data somewhere else, you would need to get some tools specific to OpenSearch, maybe to export it into Amazon S3, and then being able to send it wherever you want. But DMS is only used to have the target being OpenSearch. So that means, for example, you can have MySQL migrated into OpenSearch through DMS. So that's it for it.

### ⏱️ [04:44 - 04:47]

I hope you liked it, and I will see you in the next lecture.
