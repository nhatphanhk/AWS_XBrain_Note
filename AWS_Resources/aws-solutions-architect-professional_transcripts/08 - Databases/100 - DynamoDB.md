# DynamoDB

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 08 - Databases  
> **Bài giảng (Lecture):** 100  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376556)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so let's get into DynamoDB. So DynamoDB is going to be a NoSQL database, fully managed, serverless, and can provide massive scale. It can go up to 1 million requests per second. It's going to have a similar architecture to Apache Cassandra, and users of Cassandra can migrate to DynamoDB, for example. There's no disk space to provision, and the max object size is going to be 400 kilobytes. And a way to store bigger objects into DynamoDB is to actually store the objects into Amazon S3 and store a reference to that object in DynamoDB. In terms of capacity, you have two modes. You have provision capacity, where you specify how many write capacity units and read capacity units and if you want autoscaling on. Or you can use on-demand, where you're going to have to pay for every single write and read.

### ⏱️ [00:46 - 01:34]

And this is better when you're going to have a more unexpected, unpredictable type of workload. So provision is going to give you the smoothest type of scaling and a better cost, whereas on-demand is going to be very helpful if you don't know your patterns in advance, or you're doing some development, etc. etc. It supports CRUD, so create, read, update, delete. And the read can be eventually or strongly consistent. And it supports transactions across multiple tables. So it is possible to get ACID support with DynamoDB. You get backups available and point-in-time recovery. For storage classes, you have Standard-IA, which gives you infrequent access, so it's going to be cheaper storage, but pricier reads and writes, but the same performance for your table. And also you can reserve capacity for RCU and WCU when you have provisions with a one or three year commitment.

### ⏱️ [01:35 - 02:18]

So everything I said, you should already know, but let's go back over the basics real quick. A DynamoDB is made of tables. And each table has primary keys that must be created at decided at creation time. Each table can have an infinite number of items, which are called rows, and each item will have attributes. They're like columns that can be added over time, and they can be null. As I said, an item cannot be bigger than 400 kilobytes. And in terms of data type supported, you have scalar, so string, number, binary, Boolean, null. You get document types such as list, map. And you get set types such as string sets, number sets, and binary sets. Okay, primary key is more important. So option one, you get just a partition key, and it's called a hash. And in this case, the partition key must be unique for each item.

### ⏱️ [02:18 - 03:04]

The whole idea behind the primary key is the uniqueness. And so the partition key must be diverse enough so that the data is going to be distributed. For example, if you have a users table, user_id is going to be a great partition key. So we'll have the partition key, and then we'll have a bunch of attributes such as first name and age. And this gives us the kind of users like this. So for John, there will be user ID, and for Katie, another user_id. And so this user_id is great. We only have one. It's unique. So it's a great choice for a partition key. The other option is to use a partition key that's going to be a primary key that's going to be composites. And so it's called a partition key plus a sort key, in which case what must be unique is the combination of the two. So the partition key itself can be repeated as long as the sort key associated with it is going to be different every time.

### ⏱️ [03:04 - 03:50]

The data is going to be grouped logically on the tables by partition key. And it's also common to see the sort key being called a range key. For example, if you have users in games table, user_id would be great for the partition key, and game_id would be great for the sort key. So it's possible that a user has multiple games, but each game_id and user_id combination is going to be unique, hence it's a great choice. Another good choice for a sort key is usually a timestamp. So you're trying to describe something that happens over time for a specific user_id and so on. You will choose user_id for partition key, and you will choose a timestamp column for the sort key. So here's the example for user_id and game_id. We have the partition key and the sort key. And together, as a composite key, they are unique, and the result can be some of the attributes.

### ⏱️ [03:50 - 04:37]

So again, here's an example, for this user_id, 12 something 45. Then there's two games that have been played. One was won, and one was lost. And so we can see that the combination of the user_id and the game_id in this case is unique. Okay, hopefully all this is not new to you. Then we have indexes. Object is made of a partition key, a sort key that is optional, and some attributes. And so we can define some indexes on top of it. So the first one is an LSI, or local secondary index. You need to make sure the partition key is kept. And you will just select an alternative sort key. And this LSI, or local secondary index, must be defined at table creation time. It cannot be defined afterwards. The other index you have is in case you want to change the primary key.

### ⏱️ [04:37 - 05:22]

Then it's called a GSI for global secondary index. In this case, you can change the primary key, and you can also optionally have a sort key. And it can be defined after the table is created. So the idea in DynamoDB is that you can only query by primary key plus sort key on the main table and the indexes. So it's not like RDS, where you can query any single column and any single rows. In DynamoDB, you need to think about what your queries are going to be and create the right indexes for these queries for it to work. So this is a major difference between a traditional RDBMS such as RDS and a NoSQL database such as DynamoDB. In our case, in DynamoDB, if you want to query something, you need to make sure an index has been created for it in advance.

### ⏱️ [05:22 - 06:10]

Now, DynamoDB is a point of focus on the developer exam, a little less on the Solutions Architect Pro. So you don't need to know all the details, but remember, between the LSI and the GSI, but remember that you need an index if you want to query a specific attribute in DynamoDB. Okay, so some important features of DynamoDB. Number one is TTL, which is to make a row expire after a specific amount of time. We have DynamoDB Streams where we want to react to changes to DynamoDB tables in real time. So this is a very common architecture, and this stream can be read by Lambda, very commonly, or EC2. You get 24 hours retention of data in that stream. So here's a very common architecture. You have create, read, update, delete are done to a table and anything that modifies the table. So create, update, and delete will be put into a DynamoDB stream.

### ⏱️ [06:10 - 06:53]

And that stream can be read by Lambda. And then from Lambda, you can, for example, put the data into Amazon OpenSearch, or Kinesis if you want to have some downstream, maybe Kinesis analytics application on top of it. So this is a very, very common solution architecture. We also have global tables, which are basically a table that is going to be replicated across all your regions. And this is active-active type of replication, so you can have many regions. And for this, you need to enable DynamoDB Streams first. And it's very useful if you want to have low latency access to data into different regions, or you want to create a disaster recovery strategy that's going to have a very, very low RTO. So here's the example. We have two tables, one in us-east-1 and the other one in ap-southeast-2.

### ⏱️ [06:53 - 07:47]

And whatever we do to the table on us-east-1 is going to be replicated to the table in ap-southeast-2. And similarly, whatever we do in ap-southeast-2 is going to be replicated back into us-east-1. Okay. And so how do we do this, this fine-grained access control? Well, we have a federated login to get temporary credentials, then we can create an IAM role, and this IAM role will have a condition. And this condition will lead on to what the user can do. So here is a sample policy. So in this policy, the user can do get item, batch get item, query, put item, update item, delete item and batch write item on a specific table. But there's a condition here. And the condition is saying, hey, only if the LeadingKeys is corresponding to DynamoDB and then the Cognito identity pseudo variables, which will be replaced at run time by the specific user.

### ⏱️ [07:47 - 08:31]

And so effectively what we're saying is that with LeadingKey, we only limit row level access for users based on what the primary key value is. And so therefore we make sure that the users can only modify and access their own data. And you can also specify conditions on attributes and this would be to limit the specific attributes a user can see in your DynamoDB table, okay? To summarize, you have fine-grained access control by using a federated login and by specifying a condition on LeadingKeys, if you wanted to limit at the row level or attributes, if you wanted to limit at the column level, the attribute level. Then we can do multi-tenant isolation in DynamoDB. So you have a SaaS and say many tenants share one table, but you don't want any tenants to ever read each another's data.

### ⏱️ [08:31 - 09:18]

So the idea is that you have one pool table and you'll have a partition key in it. And it has to start with the tenant ID. For example, tenantA and then tenantB. And then you'll have the orders, order one, order two, order seven, and so on. And each user's token is going to carry the tenant ID. So the app, whenever you enable an IAM role, is going to get tagged with this tenant ID. So it's going to be a session tag within the IAM role. Now on the role IAM policy, we'll make sure that it only has access to the DynamoDB table with a condition saying that the DynamoDB leading keys must start with the tenant tag. This makes sure that IAM role only can modify exactly what is possible.

### ⏱️ [09:18 - 10:03]

So here, because we have user as tenant A that logs into our Cognito and gets an IAM role, then using DynamoDB, it can only modify the green row. So tenant A and not tenant B, which will be denied by the IAM role policy. But still, we can also apply a table resource policy. The idea is how do we protect our table? And so we also apply a resource policy so that we can only allow the IAM roles of the app to write to the DynamoDB table. That means that any other role or account, even those who have DynamoDB star permissions, cannot write to the table. And therefore, we have protected our table two-way and we make sure that the tenants are really isolated. So we have two layers here.

### ⏱️ [10:03 - 10:51]

The role policy isolates the tenants, and the table policy will block other writers. Okay, you can use Kinesis Data Streams with DynamoDB Streams. How does that work? Well, we know that DynamoDB Streams will capture item-level changes, but we can now send these changes directly into a desired Kinesis data stream. Why would you do that? Well, we only have 24 hours of data retention in DynamoDB Streams. But with Kinesis Data Streams, we can get longer data retention period up to 365 days. Also, we could use the Kinesis-related tool suite to analyze the data. So how does that work? So DynamoDB tables will push item-level changes in Kinesis data stream, and then we can use, for example, Kinesis Data Firehose to read this data and store it into the usual places, so Amazon S3, Redshift, or OpenSearch.

### ⏱️ [10:51 - 11:36]

Or you could use Kinesis Data Analytics to analyze this data in real time and do some real-time computation such as some filtering, aggregation, transformation, and send that later on to Kinesis Data Streams, Kinesis Data Firehose, or Lambda. So now let's get into solution architecture. So we know that Amazon S3 is not a great way to search for objects, because it doesn't have any indexing capabilities. And so what we want to do is store some metadata information into DynamoDB. So the way it works is that we will have to write to an Amazon S3 bucket to add objects or update objects, and we'll have a Lambda function being triggered by the S3 events. This Lambda function is going to take the metadata of the objects we're trying to insert into Amazon S3 and insert this into a DynamoDB table.

### ⏱️ [11:36 - 12:20]

And the cool thing about it is that now we can create an API to search for object metadata by creating the right indexes, the LSI and the GSI. So some things we can do thanks to this architecture is now we can say, okay, give me all the objects by date in Amazon S3. Or give me the total amount of storage used by a certain customer. Or give me all the objects that have a certain attribute. So by having these objects into S3 only, we could never answer these kind of queries. But by having it into DynamoDB table, it becomes quite trivial. So finally, let's talk about caching in DynamoDB. So DAX, as you may know, is DynamoDB Accelerator. And it is a seamless cache for DynamoDB. You don't need to rewrite your application.

### ⏱️ [12:20 - 13:04]

And all the writes will go through DAX to DynamoDB. And what this gives you is micro-second latency for cached reads and queries, which is very handy. It solves the hot key problem. So if there is, in DynamoDB, a specific row that is being read too many times because it is very popular, then you're going to get a throttling issue in DynamoDB, in which case, creating a DAX cluster in front of DynamoDB is going to solve that problem for you by caching that row and making sure it doesn't ever reach DynamoDB. By default, your data is going to be cached for five minutes in your DAX, and there will be the TTL. Then the data will have to be re-fetched from DynamoDB. You can get up to 10 nodes in the cluster. And it can be Multi-AZ, in which case, AWS recommends you three nodes minimum for production.

### ⏱️ [13:04 - 13:56]

It's also secure. You get encryption at rest with KMS, VPC integration, IAM, CloudTrail, and so on. And this is a default choice for a cache in DynamoDB. But we'll have a bit of a discussion into the right strategy right after. So the idea is your application wants to write to DynamoDB tables and read from them, and in the middle is going to be DAX. And it's going to be seamless for us. And it's going to cache the right rows and make sure we get the right performance where we need it. So the question is, from an architectural point of view, should you use DAX or ElastiCache for DynamoDB? So as a very simple problem, when you have your clients who want to directly access DynamoDB, then the right answer is to use DAX. Because you will scan, you will have the individual objects being cached in DAX directly, and even the results of your query and your scan will be in DAX.

### ⏱️ [13:56 - 14:39]

But let's assume that your client, after retrieving a lot of the data, performs some heavy computation. And this computation can take, I don't know, 10 seconds, 30 seconds. It can take a long time. Then you will want to be able to cache the results of these computations somewhere. And that somewhere may be ElastiCache. So for example, ElastiCache in this example could be a place where you want to store your aggregation results, and make sure other clients can look into ElastiCache before getting the data from DynamoDB to get the aggregation results. So it is one kind of architecture. You could also swap ElastiCache for DynamoDB itself and have a table act as a cache, it is possible.

### ⏱️ [14:39 - 15:11]

But I want to show you here that DAX and ElastiCache can serve very different purposes, DAX is going to be for individual object cache and for query and scan caches in DynamoDB, whereas ElastiCache is for whatever you want to put in it. So it's very possible for you to perform some heavy computations and cache them centrally in ElastiCache to avoid going back to DAX and DynamoDB and do some expensive computations again. Okay, so that's it into DynamoDB. Remember, it's from the architectural point of view. This is all you need to know for the exam. And I will see you in the next lecture.
