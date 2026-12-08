# Amazon ElastiCache

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 07 - Caching  
> **Bài giảng (Lecture):** 098  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376542)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:54]

Hello and welcome to this lecture on Amazon ElastiCache. So the idea is that the same way that with RDS we get managed relational databases in AWS, with ElastiCache we're going to get a managed cache. So we have three technologies, we have Valkey, Redis OSS and Memcached. Just so you know, Valkey is pretty much the same as Redis, it's an open source Redis fork, it's recommended cheaper, and the reason it exists is that AWS created a fork of Redis when the project stopped being fully open source. So what's a cache? Caches overall are in-memory databases that have really high performance and really low latency, and they help reduce load off of databases for read intensive workloads. So the idea is that anything that is frequently queried or very expensive to compute, you would cache it into an ElastiCache database, so Redis or Memcached, and then the database itself will receive a lot less queries.

### ⏱️ [00:54 - 01:39]

They also help you make your application stateless. So if you have session stores, all these kind of things, ElastiCache is a great place to have this data in. Now because this is a managed service, AWS will take care of all the OS maintenance, the patching, any optimizations, setup, configuration, monitoring, failure, recovery, and backups. You do have to set up your own settings, and you do have to set up your own security groups to get access to ElastiCache. But overall this is a managed service. So we get all the things we already know from AWS. Overall using ElastiCache does involve heavy application code changes. This is not something you get for free. So even though you do set up a Redis or a Memcached, your application code itself has to be refactored to use ElastiCache.

### ⏱️ [01:39 - 02:27]

So this is something you have to take into account when answering a question in the exam. Next, so ElastiCache can be used as a DB cache. So the idea is that we have our application, ElastiCache, and for example, a database such as Amazon RDS. And the application when they're refactored, will query ElastiCache. And if not available, they will get the data from RDS and store in ElastiCache. That is one caching strategy. So it's called lazy loading. So if we get a cache hit, that's perfect, we get the data back from ElastiCache. Otherwise, if you have a cache miss because the data is not in ElastiCache, then we're going to read it from the database, and then write it to cache. This helps relieve any kind of load in RDS in case there is some hot keys or something that reads very, very often. And you must have a cache invalidation strategy to make sure that only the most current data is used in there.

### ⏱️ [02:27 - 03:16]

Otherwise there would be a consistency problem between the state of your cache and the state of RDS. And this is a big problem when you have caches. This is a very hard problem to solve. Okay, the second thing you can use ElastiCache for is to be a user session store. So say you have your application, and they're on two different EC2 instances. And your users, they're accessing it through a load balancer, but you haven't enabled session stickiness. So it's possible that your users are talking to any of the applications. Now, what the application will do is that it will write the session data back into ElastiCache, such as if your users hits another EC2 instance of your application, then your application can retrieve the session from ElastiCache. And know who the user is if it's logged in, its state, and that kind of things. And so we have this way achieved statelessness in our solution architecture regardless of if we hit one application or another.

### ⏱️ [03:16 - 04:00]

And that is a very common pattern for using ElastiCache to have user session store. So let's compare Valkey or Redis OSS with Memcached. So for the Redis type of cache, what do we have? We have Multi-AZ capability with auto failover, and that is a very important distinguishing feature. You can get read replicas to scale reads and have high availability. You're going to have persistence and also backups. So the use cases are going to be usually for leaderboard and sessions. Remember that there is a replication that is happening and that is very handy. From Memcached, here you have multi-node for partitioning of data, it's called sharding. It's non-persistent. You still have backup and restore options for the serverless option.

### ⏱️ [04:01 - 04:29]

And you have a multi-threaded architecture. So here you need to remember there is a sharding that means that things are divided over multiple instances. Whereas the replication is just for like active passive type of thing of course, Redis also has clustering capabilities. Hopefully that gives you a good idea of the differences between these two engines and whenever to choose them at the exam. Okay so that's it. Hope that makes sense for the differences between Redis Memcached and ElastiCache overall. I hope you like this lecture, and I will see you in the next lecture.
