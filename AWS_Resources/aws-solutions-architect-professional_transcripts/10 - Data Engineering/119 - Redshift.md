# Redshift

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 10 - Data Engineering  
> **Bài giảng (Lecture):** 119  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376608)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so now we're getting into data warehousing. And for this we have Amazon Redshift. So Redshift, as you may know, it is based on PostgreSQL, but it is not used for OLTP. OLTP is Online transaction processing. And RDS is a much better choice for this. For Redshift, it is OLAP. So Online analytical processing, and this is obviously when you want to do analytics and data warehousing. The idea with Redshift, the sell point, at least it has better performance than other data warehouses and it can scale to petabytes of data. The particularity of Redshift is that the data is not stored as a row, it is stored as a column. So it's called a columnar storage of data. And the reason it is so is that if you want, for example, to sum or do the average of a column, then it can read all the values at once.

### ⏱️ [00:46 - 01:30]

And so it's very efficient in that regard. So this is why Redshift is great for OLAP and not OLTP. There is an engine called Massively Parallel Query Execution or MPP, which allows you to perform queries and distribute them across so many Redshift nodes in your cluster and get the best performance out of it. You now have two modes to run your Redshift cluster. You can have a provision cluster, which is on demand servers that you provision ahead of time, or now you have a serverless cluster. If you don't want to manage any of the infrastructure, it has a SQL interface for performing the queries. So it is standard and you can plug in some tools such as AWS QuickSight, or Tableau to integrate with Redshift and create some dashboards.

### ⏱️ [01:30 - 02:20]

And Redshift will be running the queries very, very quickly. So your dashboards are very responsive. Okay, so Redshift, how do we load data into it? Well, number one, you can load it from S3 using a copy command. We can use Kinesis Data Firehose to load data into Redshift near real time. We can integrate with DynamoDB or use DMS database migration service to load data into Redshift. Cluster can be really really big. So you can have hundreds of nodes. Okay, the number is 100 plus. It can change over time, obviously you can increase but what it means is that you can get really massive scale for your Redshift clusters. You can provision multiple nodes and you have single AZ support for most of Redshift clusters. But for some types of cluster, you now have a Multi-AZ option, which gives you failover capabilities in case you experience a disaster in one specific AZ.

### ⏱️ [02:21 - 03:06]

So you have two types of node in Redshift, you have the leader node, which is here for doing query planning and aggregate any results from the compute node. And the compute nodes are gonna be here for performing the queries and they're going to send the results back to the leader. Redshift is a managed service and therefore we get backup and restore facility. It's launched within the VPC. So we have VPC enhancements, IAM security for accessing the cluster, KMS security for encryption of the data and monitoring through CloudWatch. There is this thing called the Redshift enhanced VPC routing, which is to make sure that your copy and unload goes directly through the VPC. So it gives you better performance and lower cost. You can use provision mode for Redshift. And this is very helpful when you have steady usage.

### ⏱️ [03:06 - 03:58]

And there is a node category called RA3, which are really cool because they use managed storage. Well, that means that you can scale the storage separately from the compute. But if you have a sporadic or unpredictable workload, then you have Redshift serverless as an option. Remember, this is different from Athena. Athena just allows you to do ad hoc queries on Amazon S3, but doesn't have the full capability of Amazon Redshift for queries. So Redshift has a serverless feature. The idea is that you want to run Redshift without paying for an always-on cluster. So how does that work? Well, your namespace, which is your data and users, and your workgroup all consume compute and RPUs, which is the Redshift processing unit. And using the serverless feature, you can scale automatically from a base capacity, and the default is 128 RPUs, all the way down to 0 RPUs when you're idle.

### ⏱️ [03:58 - 04:42]

You're going to pay per second while the query is run, and you can also cap the cost by defining a max RPU-hours. So in case you have an intermittent and unpredictable type of workload, then serverless is going to be the answer. But if you have a steady 24-7 type of workload, then provisioning RA3 instances and reserve nodes is going to be the way to go. Okay, now let's talk about from an architectural perspective, the snapshots and disaster recovery. This is very important, you know this going into the exam. So snapshots are going to be point in time backups of a cluster and they're going to be internally stored into Amazon S3. And anytime you redo a snapshot, it's going to be incremental. So only what has changed in your Redshift cluster will be saved.

### ⏱️ [04:42 - 05:30]

And the cool thing is that you can restore a snapshot into a new cluster. So it's not an old cluster that you can restore a snapshot into. You have to create a new cluster from a snapshot. Or you can restore a cluster snapshot into a new kind of Redshift cluster. For example, the Redshift serverless type of cluster or an RA3. So taking a snapshot and restoring one counts as a migration. So we have two kinds of snapshots. The first one are automated snapshots, and they happen every eight hours or every 5 gigabytes of data is changed in your cluster or on the schedule that you set. And you're going to set a retention for your snapshot, for example, 30 days. And after 30 days, your snapshot will be automatically removed. And then if you want to have very long term storage of your data as a snapshot, then you create a manual snapshot.

### ⏱️ [05:30 - 06:15]

And in that case, the manual snapshot is retained until you delete it. So this is very, very similar to how RDS works. There's one cool thing though with Redshift is that you can configure Redshift to automatically copy your snapshots either automated or manual to another AWS region. And that is really, really cool because in case you are creating a disaster recovery strategy and you're saying, okay, my Redshift warehouse needs to be recovered into another region very quickly, then you know you can copy automatically your snapshots across regions such as whenever a disaster strikes your first region, you can restore very quickly into the other region. So how do we do a cross region snapshot copy for KMS-encrypted Redshift snapshots? So you have the source and your snapshot is in your source region.

### ⏱️ [06:15 - 07:03]

It's encrypted using the KMS key A, and you want to copy it into destination KMS key B. So what we need to do is call a Redshift snapshot copy grant. And what this is, is that it will allow Redshift the service to perform encryption operations in the destination region. When this is done, then you can copy your snapshot from the region one into the region two, and then it will be encrypted by Redshift with the correct KMS key. So the really magical thing here that happens is that you need to have and create a snapshot copy grant. Okay, Redshift Spectrum is a way for you to query data in Amazon S3 without first loading it into Redshift. For this, you must have a Redshift cluster available to start the query, and then the query is then submitted to thousands of Redshift Spectrum nodes.

### ⏱️ [07:03 - 07:47]

So how does that work? Well, we have our existing Redshift cluster has a leader node and has a bunch of compute nodes. But then if we do a query on data on Amazon S3 that would look like this, then what's going to happen is that Redshift is going to spin up a lot of Redshift Spectrum nodes that will do the computation and the query over our dataset in Amazon S3. And then once the result is there, it's going to be sent back to the compute nodes for aggregation and then it will be rolled back into the leader node. You also have a feature called Redshift Workload Management, WLM. So it enables you to flexibly manage queries priorities within workloads. And the use case for this is to prevent short fast running queries from getting stuck behind long running queries.

### ⏱️ [07:47 - 08:40]

You can define multiple query queues. You can define, for example, a super user queue, user defined queues, and so on. And then you route your query to the appropriate queue at runtime. So in this example, I have Amazon Redshift and I have three queues. I have the super user queue, the short running queue, and the long running queue. The names are pretty explicit and say we have two kinds of users. We have our admin and our user. So the admin, they want their queries to be done as soon as possible. Right so they will do system queries, and then these queries will go directly into the super user queue. And this will have priority, the user may have some short running queries, and these we want to have into the short running query queue. This way we are sure that it will just be a lot of short running queries, but if the user is submitting a longer running query and we know it's gonna take a lot of time, then we should send it directly into the long running queue to make sure not to block the short running queries.

### ⏱️ [08:40 - 09:31]

So we have two kinds of workload management. The first one is automatic WLM, where the queues and resources are managed by Redshift. And the second one is manual WLM, where the queues and resources are managed by you, the user. Okay, then we have Redshift concurrency scaling. So this enables you to provide constantly fast performance with virtually unlimited number of users and queries by adding Redshift capacity on the fly. So this additional cluster capacity is called concurrency scaling cluster and allows you to process an increase in requests. So let's say we have a normal Redshift cluster with a few nodes and then this sustains you know a bunch of users that we have normally, but say tomorrow we get a lot more users submitting queries into Amazon Redshift, then automatically the concurrency scaling cluster will add nodes automatically to accommodate for this number of users.

### ⏱️ [09:31 - 09:47]

Now we get the ability to decide which queries get sent to the concurrency scaling cluster using the WLM feature we just saw before. And this feature is charge per second. Okay, so that's all you need to know about Redshift. I hope you liked it and I will see you in the next lecture.
