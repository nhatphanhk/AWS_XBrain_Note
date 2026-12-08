# Aurora - Part 2

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 08 - Databases  
> **Bài giảng (Lecture):** 104  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34782540)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Aurora Serverless. So it's called Serverless v2 and it's a way for you to have an Aurora database that will be under the load of spiky or unpredictable workloads. So you don't need to do any capacity planning and you're going to pay per second. So how does that work? Well, we have our reader and our writer instances under Serverless 2.0. And they're going to share a storage volume just like Aurora itself. And the idea is that to access these Serverless instances, you're going to get writer endpoint and reader endpoint. So the capacity of these instances is measured in ACU and one ACU is about two gigabytes of RAM. And then each instance is going to scale in place.

### ⏱️ [00:44 - 01:31]

So the minimum ACU is zero ACU, which means that there is a pause when idle and you don't have any compute cost. So the cost can really go down to zero, at least on the compute side. And one cluster can mix. So you can have the writer and the reader to be on serverless 2.0 or you can also have some writer or reader instances to be provisioned. So you can have a mix to really have a good based on your workloads and the type of things you're going to do on Aurora. So you don't need a proxy fleet, again, to access all your readers and all your writer instances. Just use the writer endpoint or the reader endpoint. But the benefits of serverless is that you're going to get seamless scaling and you can go down to zero or go all the way up to, for example, 64 ACUs.

### ⏱️ [01:32 - 02:19]

Alternatively, if you do want to manage connections, you have RDS proxy for Aurora. So an Aurora primary instance, as you know, can do read and writes. And so it's possible for you to create an RDS proxy in front of that primary instance, and then have a traditional application architecture; for example, the users talk to the application load balancer, which talks to the Lambda function, and then the RDS proxy. But on top of it, RDS proxy for Aurora has the ability to create a RDS proxy only for the read-only endpoints of Aurora. So only for the read replicas. So that means that you have your primary instance that does read and writes, of course, but also read replicas 1 and 2 and so on. And you can create an RDS proxy, which is a read-only endpoint for your read-only replicas.

### ⏱️ [02:19 - 03:05]

And therefore your Lambda functions will have a read-only endpoint that is having the same feature of RDS proxy but for your read replicas. You also have the option to create a global database in Aurora. So if you create cross-region replications, then it's useful for disaster recovery, and it's simple to put in place. But then you can actually use the Aurora global database feature, which is the recommended way, in which you define a primary region, which takes reads and writes, and then up to 10 read-only secondary regions. And these are going to be replicated from the primary region. And the guarantee is that the replication lag is less than one second, which is really good performance. So you can get up to then 16 read replicas per secondary region.

### ⏱️ [03:05 - 03:53]

So this really allows you to scale. And the reason you would use a global database would be to be decreasing the latency. On top of it if the primary region goes down, then promoting another region as an RTO of less than one minute. So it's really, really, really helpful. And on top of it, there is one more setting for disaster recovery. It's the ability to manage the RPO in Aurora for PostgreSQL through a setting, therefore guaranteeing that you have less lag and so on. So let's have a look. We have applications that read and write to your Aurora database in its primary region, and then you have a secondary region. You have some replication. You can set up again an RPO setting for PostgreSQL version of Aurora, and then other regions can have read-only applications.

### ⏱️ [03:54 - 04:41]

But for global Aurora, there's also another feature you need to know about called write forwarding. So this enables actually your secondary database clusters to forward SQL statements that try to perform a write operation on the primary database cluster. So even though only the primary database cluster is accepting writes, your users can try submitting writes to a secondary region for your Aurora global database. And then this is going to be forwarded to the primary database cluster. So of course, the data is always going to be changed first on the primary database cluster. And then through the replication mechanism already in place, it is going to be replicated to the secondary database cluster. So the writes actually never happen directly on the secondary database cluster.

### ⏱️ [04:41 - 05:37]

Therefore, the primary database cluster is the one with the always up-to-date copy of all data. So why would you do write forwarding and not just write straight to the primary database cluster? Well, this has to do with reducing the number of endpoints to manage, because you can tell your applications in other regions to just connect to that secondary region, and they can do read and writes just as they want; and at some point, the write will be forwarded and replicated back, okay? You also need to know how to convert an RDS database into an Aurora database. So the RDS database instance, there are two ways: you can first make a database snapshot, and then from that snapshot, you can straight restore it into an Aurora database instance. So this is good, but in case your applications are still using the main RDS database instance, you're going to have some problems with the replication of the remaining data, or you would have to take the first database down, then take a snapshot, then restore it.

### ⏱️ [05:37 - 06:21]

But this has the benefits of being quite quick, the snapshot and restore feature. Now, the other option is to create an actual Aurora read replica on your RDS database instance. So it is completely possible to create an Aurora read replica on an RDS database instance. And this read replica is going to be replicated. And when the replication lag is close to zero, you can promote it into its own Aurora database instance and migrate your application from RDS to Aurora. So how do we get row-level security in a database? This way you can have multiple tenants. So you want each tenant in a shared table to only see its own rows. So you have the same table, but inside you're going to have a tenant ID for each row.

### ⏱️ [06:21 - 07:05]

And then you want to apply row-level security. So only the rows where the tenant ID is equal to the session tenant is what can be modified. So how does that work? Well, you're going to set upon the connectivity of users. You're going to set the app tenant ID to be equals to A. And then only the blue rows, thanks to row level security, are going to come back, okay? Even if the code forgets the where. So this is a policy we have to apply. This is some SQL code. And this is possible for Aurora, PostgreSQL, and RDS for PostgreSQL. But this allows you, by setting up the proper connection, to have row-level security in a shared table. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
