# ElastiCache Strategies

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 08 - AWS Fundamentals: RDS + Aurora + ElastiCache  
> **Bài giảng (Lecture):** 087  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/15300184)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so now let's go one step deeper and talk about the different caching strategies you can implement and the considerations you have coming with it. So if you want to have a read, I recommend this link. All the information is from this link with a little bit of bonus, but I'm going to try to explain and summarize everything to you in this lecture. So, is it safe to cache data? In general yes, but sometimes your data may be out of date. And so you may have eventually consistency. So it's not for every type of data set. Some data, you want to make sure that you only cache it, if it's okay to cache it. Is caching effective for that data? It's also another question you need to ask yourself. So for example, if your data is changing slowly, and few keys are frequently needed, then that could be great.

### ⏱️ [00:46 - 01:30]

But for an anti pattern for example, if your data is changing very, very quickly, and you need all the key space in your data set, then maybe caching will not be as effective. Then you need to ask yourself the question is the data structured correctly for caching? For example, if you have key value, or if you want to store your aggregations results, caching is great. But you need to make sure the data is structured accordingly before caching it, okay, because caching is about saving time, it's about optimizing. It's about getting the data faster. So you wanna make sure the data is structured the correct way for your queries, okay? And then the final question, which is, the more important one is, which caching design pattern is going to be the most appropriate for us?

### ⏱️ [01:30 - 02:13]

And this is the discussion we're going into right now. So there is the first one called Lazy Loading, but it may come up at the exam under Cache-Aside or Lazy Population. The three things mean the same thing. So let's have a look. So we have our application. We have Amazon ElastiCache and Amazon RDS, and there are three distinct components. So if your application goes and wants to read something, first, it's going to ask the cache, and so ElastiCache it would be Redis or Memcached, would say, yes, I have something and it's called a Cache hit. That's the greatest case. Now, if there is no Cache hit, it's called a Cache miss. So the application makes a request to ElastiCache.

### ⏱️ [02:13 - 02:57]

ElastiCache does not have the data, so we get a Cache miss. So we need to be able to find the data where it is. So we go and read the data from your database, in this example, Amazon RDS, then the application has the correct data. And what it's going to do is that it's going to write that data to the cache to make sure that any other application who requests the same data will go directly into a Cache hit. So this architecture is great, because only the requested data is going to be cached, okay? If there is no data that is requested from RDS, it will not end up in the cache. So it's very efficient. And in case, somehow your cache gets wiped or you have a node failure, then it's not fatal.

### ⏱️ [02:57 - 03:43]

It will increase latency because the cache needs to be warmed and by warmed, it means that all the reads have to go to RDS and then be cached. So that's what the warm up is called. But there are some cons. First of all, if we get a Cache hit is great. But if we get a Cache miss, that means there's 3 network calls being done from your application to ElastiCache, which is a Cache miss from your application to RDS, which is the read from the database. And finally, another write to the cache. And so for your users, when they are reading something, and they're seeing some latency, they're not used to it. And so, that three round trips may be a bad user experience. And finally, stale data. So if your data is updated in RDS, then it will not be necessarily updated in ElastiCache.

### ⏱️ [03:43 - 04:27]

And so it's possible to have outdated data in the cache. And that's what you need to ask yourself is my data okay to be out of date and eventually consistent? So that's the first case, and so the exam does expect you to understand how to read a Cache-Aside or Lazy Loading type of structure. So I'm using Python, which is I think, an easy language to read, to have a look. So we need to look at this code and understand that it is indeed a Lazy Loading strategy. So let's have a look, and this is very easy to read. So def means definition and it's a function definition to get a user and the argument is the user ID. And so we call it from line 17.

### ⏱️ [04:27 - 05:10]

We want the user equals get_user id 17, okay. And now how does the user get. So first, we do record equals cache.get user_id. So here, we're going to check in ElastiCache, if somehow that user ID is already cached. And so if we get a Cache miss, so if record is none, we go in this loop, else, that'd be a Cache hit, and we just return the record. So we see that if we get a Cache hit, here, it would go directly into the response. Now if you get a Cache miss, then we run a database query to find that user in our database, so we do database.query and we have a SQL query that goes past to RDS and say, okay, we get the record, then we populate the cache with the results.

### ⏱️ [05:10 - 06:09]

So we do cache.set user_id, record so that the next time someone does cache.get it will be a result, it will be a Cache hit. And then finally, we return the record, which is exactly the same strategy as what I showed you in the diagram. So from this code, it appears to be indeed, Lazy Loading, okay. Again, you don't need to know how to write code, but reading code and understand what the code does. It's very little at the exam, but for ElastiCache, it is necessary, okay. The second type of strategy is called Write Through. And write-through, is when you add or update the cache when your database is updated. So let's have a look. Same thing application ElastiCache and RDS. And when our application talks to ElastiCache we get a Cache hit which is great, and when there is a write happening to RDS, so when our application modifies the Amazon RDS database, then on top of it, it's going to write to the cache.

### ⏱️ [06:09 - 06:56]

So this is why it's called the Write Through, because we write through ElastiCache to RDS. So what do we get out of this architecture? Well, the data in the cache is never stale. Whenever there is a change in Amazon RDS, then automatically, there will be a change in your cache. And this time, you get a Write penalty versus a Read penalty. So before when we had a Cache miss, we had to do three network calls in total, and that was a Read penalty. But now when we write to the database, we have a Write penalty. Each write now requires two calls one to the database and one to the cache. And from a user perspective, a user is expecting more a write to take longer than a read.

### ⏱️ [06:56 - 07:45]

For example, if you were on the social media and you post something then you expect that post to last maybe a second or two. But if you fetch a profile, you expect it to take a split second. So here, the users understand that any write, any changes to database may take a little bit longer. So that may be better from a user perspective. Now, what about the cons? Well, there is missing data until the Amazon RDS the database is updated or added. That means that your ElastiCache or your cache in general, will not have all the data it needs until the data is written to RDS and so that may be a problem. And so for this, you can combine the Write Through strategy with Lazy Loading such as if your application does not find the data in ElastiCache then it also does Lazy Loading into RDS.

### ⏱️ [07:45 - 08:27]

And so we can combine the two strategies together. And here we get a Cache Churn. That means that as we add a lot and a lot of data in RDS, there will be a lot and a lot of data in ElastiCache, but there is a chance that this data will never be read. So that could be a problem if your cache is very small, okay. Likewise, we look at some Pseudocode. So this time, we have the function called save_user so before it was get_user because it was a read optimization on the cache, but now it's a write optimization on the cache. So it's save_user and in here, we just look at this function save_user and the first thing we do is to save to the database. So we do record equals db.query update users and we update the users with the values.

### ⏱️ [08:28 - 09:25]

And then we push it into the cache. So cache.set user_id, record and then we return the record. So this is the Write Through strategy that's been defined in Pseudocode. And you can as you see, combine the Write Through and the Lazy Loading because this is a function called save_user and the other one was a function called get_user so these two can be used together. Then there is Cache Evictions and Time-to-live or TTL. So your cache has a limited size. And so there can be something called Cache Eviction, to remove data out of your cache. So for example, it can happen if you delete an item explicitly from the cache, or if the memory of the cache is full. And then your item has not been used recently, and therefore is going to be evicted, it's called LRU for Least Recently Used, or we set an item time-to-live or TTL, which is saying, hey, you can live only for five minutes, and in five minutes, I want the cache to evict you.

### ⏱️ [09:25 - 10:09]

And the TTL are very helpful for really any kind of data would it be Leaderboards, Comments, Activity streams etc etc. And depending on your application, your TTL can range from a few seconds, so this is a very short TTL, to hours or days. But even a TTL of a few seconds for some data that is very, very requested can be extremely effective for a cache. So TTL is a great strategy to keep a balance between having data stay in the cache and also being evicted, so that new data takes place and replaces it. So if somehow you have too many evictions though, because your cache is always at full memory, then you should consider updating your cache size by scaling up or out.

### ⏱️ [10:09 - 10:51]

So that means making your cache bigger. Okay, final words of wisdom because caching is hard. So the Lazy Loading and Cache-Aside strategy is very easy to implement and it works with many situations as a foundation, especially to improve the read performance. So this is something that's very easy to do, and that you recommend I recommend you to do in many applications. The Write-through is a bit more hands on involved, and it's more of an optimization that comes as an after effect on top of the Lazy Loading, than a cache strategy on its own. So make sure that Write-through is not your first priority. Think out how it works for your use case and implement it if necessary, to improve your cache staleness.

### ⏱️ [10:51 - 11:37]

And then finally, the TTL is usually not a bad idea, except when you're using Write-through, okay. And you should set it to a sensible value for your application. Finally, also only cache the data that makes sense. So it'd be user profiles, blogs, but maybe not pricing data. And finally, or maybe not someone's bank account value. And then finally, just one last thing on cache. So there's this quote that says, "There are two hard things in Computer science: cache invalidation, and naming things." So that means that caching is really, really hard. This was just an introduction there's a whole field of Computer Science on caching. But as you can see, for the exam, you need to know about the different caching strategies, their Pseudocode and their implications. So I was hope that was helpful and I will see you in the next lecture.
