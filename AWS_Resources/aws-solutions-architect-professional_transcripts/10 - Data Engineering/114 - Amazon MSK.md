# Amazon MSK

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 10 - Data Engineering  
> **Bài giảng (Lecture):** 114  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34791238)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Another analytics service you will see is Amazon Managed Streaming for Apache Kafka, also called Amazon MSK. And what is Kafka? Well, Kafka is an alternative to Amazon Kinesis. Kafka and Kinesis both allow you to stream data. So, MSK is the ability to get a fully-managed Kafka cluster on AWS. And it allows you to create, update and delete clusters on the fly. And MSK is going to create and manage Kafka broker nodes and ZooKeeper broker nodes in your cluster for you and you deploy the cluster in your VPC, across multiple AZ, up to three for high availability. You also have automatic recovery from common Kafka failures and the data is stored on EBS volumes for as long as you want.

### ⏱️ [00:44 - 01:35]

So, from personal experience, I know it's very difficult to set up Apache Kafka and the fact you can just do one click and then deploy Kafka on AWS is great and this is the Amazon MSK service. So on top of it, you have the option to use MSK Serverless. And this is that you run Apache Kafka on MSK, but this time you don't provision servers, you don't manage capacity, automatically MSK will provision resources and scale, compute and storage for you. So what is Apache Kafka then? Apache Kafka is a way for you to stream data and a Kafka cluster is made of multiple brokers and then you will have producers that will produce data and so they will have to ingest data from places, such as Kinesis, IoT, RDS, etc, and they will send the data directly into a Kafka topic that is going to be fully replicated into other brokers.

### ⏱️ [01:35 - 02:19]

Now, this Kafka topic is having real-time streaming of data and consumers will pull from the topic to consume the data itself and then your consumer can do whatever he wants, process it or send it to various destinations, such as EMR, S3, SageMaker, Kinesis and RDS. So now let's talk about Kafka topics, partitions and ordering. The idea is that within a partition you want to keep events in order while scaling out. So a topic is going to be split into multiple partitions and these partitions are going to be spread across your Kafka brokers. And the order is going to be guaranteed only inside one partition. So we have the rule in Kafka that says that the same key goes to the same partition and therefore you get ordering by key.

### ⏱️ [02:19 - 03:07]

So this is the same concept as the Kinesis partition key. So if the data has the same key, it goes to the same partition and then it's in order. So as you can see in my diagram, for partition 0, we have the truck ID 1, 2, 3 that has offsets 0 and 2. That's the place of the data in the partition. And truck ID 1, 2, 3 is always going to go to partition 0. Same for truck ID 2, 3, 4, always going to go to partition 0. And then you can see that other truck IDs will go to partition one, the second partition. So the idea is that as long as your producer sends the truck ID, then you're going to have ordering for the truck ID itself. The more partitions you have, the more parallel consumers you can have, because in Kafka you have one consumer per partition in a consumer group.

### ⏱️ [03:07 - 03:53]

So what I want you to remember here is that to get ordering in Kafka, make sure you add a partition key to your data. So the idea is that Kafka is quite similar to Kinesis, but there are differences to look out for. So what are the differences between Kinesis Data Streams and Amazon MSK? Well, in Kinesis Data Streams, you have a one megabyte message limit, which is the default in Amazon MSK, but you can configure it for a higher message retention. For example, 10 megabytes. You can have data streams with shards in Kinesis Data Streams or in MSK, it's called Kafka topics with partitions, but the concepts are sort of similar. To scale a Kinesis data stream, you need to do shard splitting and to scale it down merging.

### ⏱️ [03:53 - 04:36]

But in Amazon MSK to scale a topic, you can only add partitions. You cannot remove partitions. You have in-flight encryption for Kinesis data streams and then you have either plain text or TLS in-flight encryption for MSK. You get at-rest encryption for both of these clusters and, at the exam level, this is enough. Just so you know, a few differences. And also for Amazon MSK, you can keep data for as long as you want, it can go over one year, as long as you pay for the underlying EBS storage, you're good to go. So to produce to MSK you need to create a Kafka producer and then to consume from MSK, you have multiple options. The first one is to use Kinesis Data Analytics for Apache Flink.

### ⏱️ [04:36 - 05:20]

So you run a Flink application and you make it read directly from the MSK cluster. You can use Glue as well to do streaming ETL jobs and they're powered this time, by Apache Spark Streaming. You can use Lambda functions to directly have Amazon MSK as an event source or you can write your own Kafka consumer and you can make it run on whatever platform you want, for example, your Amazon EC2 instances, or an ECS cluster or an EKS cluster. And once you know this, you know pretty much everything there is to know for Amazon MSK at the exam. But you also need to learn about MSK security. So how do we get your trusted clients to read and write to your Kafka topics? Well, you have your clients and they want to connect to your Kafka brokers.

### ⏱️ [05:20 - 06:05]

So in terms of encryption, what do you have? Well, the data and the brokers are going to be KMS encrypted at rest. And we're going to get TLS encryption transit. That means that from the client to the brokers and between brokers, data is also going to be encrypted. What about authentication? Well, you have mutual TLS. This is a way for you to get certificates, private certificates from the AWS Private CA feature of ACM. And the idea is that using these certificates, the clients are going to be able to authenticate to the MSK brokers. We have another way, which is called SASL/SCRAM, which in the backend uses Secrets Manager. This is pretty much username, password type of thing. And then you also have IAM access control to log into your broker.

### ⏱️ [06:05 - 06:33]

So you have different authentication mechanisms. And then for authorization, you can either use the native Kafka ACL. This is a Kafka feature. Or IAM policies if you're using IAM authentication. And for the network, well, your brokers are going to be in your VPCs behind security groups. So you can just configure the security groups to control networking access to your MSK brokers. So I hope you liked it and I will see you in the next lecture.
