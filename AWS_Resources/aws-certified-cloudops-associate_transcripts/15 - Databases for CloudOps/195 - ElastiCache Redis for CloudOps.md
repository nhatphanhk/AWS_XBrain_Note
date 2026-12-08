# ElastiCache Redis for CloudOps

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 15 - Databases for CloudOps  
> **Bài giảng (Lecture):** 195  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27515816)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so now let's do a little bit of dive into how Redis is going to be seen for the SysOps exam. And first of all, you need to know how to scale Redis. So there are two modes for Redis, there's a cluster mode disabled, and the cluster mode enabled. So in case of cluster mode disabled, then we just have one node group with a primary node and up to zero and five replica nodes. So if you want to do horizontal scaling, that means adding instances or removing instances, well, it's as easy as adding and removing read replicas from your node group, and as you know, you can have a maximum of five replicas. The other kind of scaling you can do for Redis is going to be vertical scaling. In this case, you're going to scale up or down to larger or smaller node types, okay?

### ⏱️ [00:46 - 01:39]

So that means you're going to change the instance type behind your ElastiCache cluster. And so to do so it's going to be a one-click operation in Redis as well. But you need to know that internally what's going to happen is that ElastiCache will create a new node group. And then there will be a data replication from the old node group to the new node group. And then finally, once this replication has happened, then there's going to be a DNS update being done by ElastiCache service so that it's transparent for your application and they can connect to the new node group directly. So that's for cluster mode disabled, now for cluster mode enabled it gets a little bit more complicated. So there are two kinds of scaling, the first one is online scaling where your cluster is still up and running during the scaling process, I mean, there is no downtime and you may get some degradation in performance, but your Redis cluster is up and running.

### ⏱️ [01:39 - 02:28]

And offline scaling, which is that, you will take your entire cluster offline. So you will not be able to serve requests during the scaling process, okay. But then you can do more configuration changes for example, node types or upgrading the engine version. So if we have a look at horizontal scaling for cluster mode enabled, then you can do resharding, that means scaling in and out by adding and removing shards, so in cluster mode enabled, remember we have multiple shards, so we can horizontally scale by adding more shards, or you can do shard rebalancing to distribute the key space among the shards as much as possible. And this horizontal scaling is supported for both online and offline modes, so you can keep it up or take it down if you wanted to add horizontal scaling.

### ⏱️ [02:28 - 03:20]

Now for vertical scaling, which is to change the node types, to change the read/write capacity. So you want to change to a larger or smaller node type, and this supports online scaling, and again, this is a one-click thing, and this is going to happen behind the scenes. Okay, now for Redis metrics to monitor. So we have a few metrics that should make sense for a cache technology. So the first one is eviction, so this is the number of non-expired items that the cache evicted to allow space for new writes, so that means that you have memory being overfilled. So the solution is to choose an eviction policy to evict expired items, that means that for example, you want to evict automatically the least recently used items to make sure that you don't have too many evictions, or you want to have a larger node type, for example, to have more memory or you want to scale out by adding more nodes, for example, if you're using Redis in cluster mode enabled.

### ⏱️ [03:21 - 04:09]

Then you want to monitor obviously the CPU utilization, that means that if it's too high, then you want to scale up to a larger node time, or you want to scale out horizontally by adding more nodes and SwapUsage should not exceed 50 megabytes, and if so, if it does, please make sure you look at your memory settings. Then we have current connections, so this is a number of current and active connections to your Redis cluster, and if it's too high, then maybe your application is having some bad behavior and initiating a connection every single time to Redis. In that case, this is bad, and have a look at the application behavior, the database memory usage percentage, which is a percentage of memory utilization, and then network in and out and replication bytes or replication lag, which is giving you some information around the replication of the data within your Redis cluster.

### ⏱️ [04:09 - 04:27]

And so obviously you want the replication bytes to be high and replication lag to be low, so that there is no lag between the replica, the re-replica and the main nodes, okay? So that's it, that's all you need to know for Redis, obviously hopefully everything should be quite intuitive, okay. But it's good to see it once. And I will see you in the next lecture.
