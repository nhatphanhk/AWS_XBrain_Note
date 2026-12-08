# Amazon S3

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 06 - Storage  
> **Bài giảng (Lecture):** 086  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376504)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Okay, so now let's get into S3, S3 is gonna be for object storage, it's serverless, you get unlimited storage, it's pay as you go. We already know this, it's good for static content. You access objects using a key and there is no indexing facility, we can use DynamoDB for that. It's not a file system, it cannot be mounted natively on EC2, so it's good to know. As an anti-pattern, what is it? It's not good to have lots of small files. It's not good if you want to have a POSIX file system, you need to use EFS instead for POSIX. It's not good if you want things such as file locking. It doesn't have a search feature, queries, and it's not good for rapidly sharing data. And it's not good if you have a website that has a lot of dynamic content, okay? For the rest, it's a great tool. So here is a comparison of all the storage classes on Amazon S3.

### ⏱️ [00:45 - 01:30]

So you have Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, and then we have three for Glacier, we have Glacier Instant Retrieval, Glacier Flexible Retrieval, and Glacier Deep Archive. So you should know all of them by then. If you don't, I would suggest you look at the documentation or a video, for example, in my associate courses that will describe all of these. Now, the one thing you should know though around these storage classes is that, of course, you can transition objects between different tiers or even delete them using the S3 Lifecycle Policies. So S3 has a replication feature, for this you need to enable versioning on your buckets and you have two kinds of replication. You have the CRR, Cross Region Replication and SRR, Same Region Replication.

### ⏱️ [01:30 - 02:15]

The idea is that an S3 bucket in one region, for example, for Cross Region Replication is going to be replicated to another region, that happens very fast. You can combine this with Lifecycle Rules, for example, so that in the target bucket, you have a Lifecycle rule to transition data into the S3 Glacier tier. But as a default, the S3 replication does not take into account tiers. So you need to manage tiers and Lifecycle Rules directly on the target bucket. So this helps to reduce latency when you want to access your data globally, this helps with disaster recovery, and this helps with security. There's also a feature called S3 replication time control or S3 RTC. The idea is that you want the guarantee that you replicate most objects to Amazon S3 in seconds.

### ⏱️ [02:15 - 02:59]

And 99.9% of the objects within 15 minutes no matter what. So this is a guarantee. If you have late objects that fall out of this guarantee, you're going to get S3 event notifications for it, plus CloudWatch replication metrics, so you can monitor whether you fall outside of this replication time control. This is very helpful for compliance or disaster recovery. Then we have S3 event notifications. So it is for you to react to events happening within your S3 buckets such as S3 object created, S3 object removed, S3 object restored or S3:Replication. You can filter by object name, for example, you say only the JPEG files I want and the use cases, for example, would be to automatically generate thumbnails of images uploaded to Amazon S3.

### ⏱️ [02:59 - 03:47]

You can create as many S3 events as desired and these notifications are typically delivered within seconds, but sometimes can take a minute or longer. So the events happen to Amazon S3 and then you can trigger SNS, SQS, or a Lambda function. But there is also a second feature with S3 event notifications that it was going to be leveraging Amazon EventBridge. So the idea is that all your events in Amazon S3 are going to be shared with Amazon EventBridge and this is a feature you can enable and once they are in EventBridge, then you can set up any kind of very complex rules within EventBridge to send to over 18 AWS service destinations. So that means that thanks to EventBridge we can really increase the power of the S3 event notifications feature.

### ⏱️ [03:47 - 04:34]

So thanks to EventBridge, we can have advanced filtering options with JSON rules, so before, for just normal S3 event notifications, you cannot filter by metadata, object size, object name and so on, but you can with EventBridge because all that information is available within EventBridge. You can also set up multiple destinations for one rule. For example, one rule can send data to Step Functions and trigger a workflow. You can send data directly into Kinesis Streams or Firehose and so on. And because it is using Amazon EventBridge, then you get more visibility into the archive feature, you can replay events, and you get more reliable delivery. So it's definitely an enhancement of S3 notifications. So that's it for this lecture, I hope you liked it and I will see you in the next lecture.
