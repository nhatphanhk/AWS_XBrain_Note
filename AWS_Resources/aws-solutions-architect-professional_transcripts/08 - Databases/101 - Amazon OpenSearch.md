# Amazon OpenSearch

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 08 - Databases  
> **Bài giảng (Lecture):** 101  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376558)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's talk about Amazon OpenSearch Service. This used to be called Elasticsearch, but now it's called Amazon OpenSearch Service. So OpenSearch is an open source project still from Amazon. Kibana also used to be called Kibana, now it's called OpenSearch Dashboards. And what is OpenSearch Service? Well, it's a managed version of OpenSearch, which is the fork of Elasticsearch. So you have two modes. You have the managed cluster or the serverless cluster. The use cases for using the open source service is going to be log analytics, real-time application monitoring, security analytics, full text search, clickstream analytics, and indexing. Now you have storage tiers for the data on your clusters you need to know about.

### ⏱️ [00:45 - 01:32]

For example, you have the hot. The hot data is going to be for recent data. It's going to give you fast queries. This is the most expensive one. Then we have ultra warm. This is going to be warmer. So it's for older data. It's going to be read-only and it's going to be backed by S3. Therefore, it's going to be cheaper. It's not a cache. It's just a cheaper storage tier for the older data. And then you have the cold data level. So this is for your archive. It's going to be the cheapest and it's going to be, of course, the slowest to query as well. But this allows you to move data between storage tiers and make sure you optimize your costs in OpenSearch. So you can use the full suite of OpenSearch, OpenSearch Dashboards, and Logstash.

### ⏱️ [01:32 - 02:18]

So OpenSearch provides you search and indexing capability. OpenSearch Dashboards, which used to be named Kibana, provide you realtime dashboards on top of the data that sits in OpenSearch. And it's going to be an alternative to using CloudWatch Dashboards, which gives you more advanced capabilities for dashboarding and Logstash is a log ingestion mechanism. For this, you need to use the Logstash agent, and it's going to be an alternative to using CloudWatch Logs where you decide on retention and granularity. So here is an architecture sample by using DynamoDB and OpenSearch. So we want to search on top of DynamoDB. So for this, all the create updates and delete in DynamoDB are going to end up into a DynamoDB stream. We can create a Lambda function that will send all the data into Amazon OpenSearch.

### ⏱️ [02:18 - 03:01]

Please note that this flow can now be changed as you've seen in the previous lectures from DynamoDB table to Kinesis Data Streams, to Kinesis Data Firehose, to Amazon OpenSearch, because now we have this capability from within DynamoDB to send data into Kinesis Data Streams. Anyway, once the data is in Amazon OpenSearch, then you can create your own API, for example, your own application to search items. And this application can be hosted on say, an EC2 instance behind a load balancer. And then once the items are being searched, then they can be retrieved directly from the DynamoDB table. So DynamoDB table we know is really good for very simple row level operations, but then OpenSearch is good for search.

### ⏱️ [03:01 - 03:37]

So the two together gives you an API to search items and then retrieve them from the DynamoDB table. Another pattern is using CloudWatch Logs. So we can send the logs from CloudWatch into a subscription filter, into a Lambda function that is managed by AWS that will send data in real time to Amazon OpenSearch. Another way to do it would be to have your CloudWatch Logs send in again into a subscription filter into Kinesis Data Firehose, and this time in near real time into Amazon OpenSearch because, well, Kinesis Data Firehose has some batching capability. Okay, that's it for Amazon OpenSearch. I hope you liked it and I will see you in the next lecture.
