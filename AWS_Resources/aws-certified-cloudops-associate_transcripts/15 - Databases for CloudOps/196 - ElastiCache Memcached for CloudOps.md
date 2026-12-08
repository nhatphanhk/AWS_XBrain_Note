# ElastiCache Memcached for CloudOps

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 15 - Databases for CloudOps  
> **Bài giảng (Lecture):** 196  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27515826)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Now let's have a look at what we need to know from a Memcached perspective regarding scaling. So we have a Memcached cluster and it has two cache nodes. And as we can know, Memcached cluster can have up to one between one and 40 nodes. Okay. This is a soft limit. That means that if you want to do horizontal scaling, then you need to add and remove nodes from the cluster. And then using auto-discovery that I will show you in the next slide, your app will be able to find these new nodes. That means that if you want to do horizontal scaling, well, you just add cache nodes to your cluster. And you're good to go with the auto-discovery mechanism. Now, in case of vertical scaling, we can scale up and down to larger or smaller node types. And the scaling process is as such, you're going to create a new cluster with a new node type.

### ⏱️ [00:43 - 01:35]

Then you're going to update your application to use the new cluster's endpoints. And then you're going to delete the old cluster. This is something you have to do manually. And then as you know, Memcached does not have a backup system. So that means that Memcached cluster or nodes will start out without any data. And that means your application has to fill the data yourself. Okay. So it's different than Redis that has a backup mechanism. So if you have a look at the old Memcached cluster, for example, it's running a smaller instance type, we're going to have the application connected to it right now, but we're going to create a new Memcached cluster, okay, with a larger cache type. And as we know, this cluster will be empty. So application side, we update the endpoints. I mean that we stop being connected to the old cluster and we start being connected to the new cluster and our application, if it's well programmed, will start populating data into this Memcached cluster.

### ⏱️ [01:36 - 02:29]

Okay. Now from Memcached auto-discovery, what it is? Well, we have a cluster, say for example, with four nodes and a client wants to connect to all of them. So typically we need to have the client reference each of these four nodes, okay, using a DNS endpoints to connect to them. But if we start adding new nodes over time, how does the client get updated with all these nodes? So there's auto-discovery and the idea is that all the cache nodes in the cluster know about all the other nodes. So that means that the client from a client perspective will seamlessly connect to all of them. So what that means is that the clients will connect to the configuration endpoint, will get back the IP address of cache node 1. Then it will connect directly into the cache node 1. And the cache node 1 will respond with the metadata of the IP addresses of all the nodes in the cluster and the client can use that to connect to any node to find the right data in your cluster.

### ⏱️ [02:30 - 03:15]

Okay. Finally, some metrics to monitor, which is very similar to Redis. So we have Evictions, which is the number of non-expired items that the cache evicted to allow space for new writes and so the solution is to use a new eviction policy or to set up a larger node types or to scale out by adding more nodes. CPUUtilization, which is if it's too high, well, you need to scale up to a larger node type or to scale out by adding more nodes. SwapUsage, same as before and CurrConnections as well, which is a number of connections, between your application and Memcached. So make sure that your application does not have a bad behavior to open too many connections. And then FreeableMemory, which is the amount of free memory on the host. Okay? So hopefully that makes sense. Hopefully you're good to go with Memcached now and I will see you in the next lecture.
