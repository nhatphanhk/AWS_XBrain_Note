# Amazon Kinesis vs. Amazon MSK

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 02 - Data Ingestion and Storage  
> **Bài giảng (Lecture):** 053  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/45356767)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Okay, so in the exam, most likely you will have to choose Kinesis data streams over Amazon MSK because AWS likes you to use their products. But it is important that maybe in one or two edge cases, you will have to say that Amazon MSK is the right answer. And for you to know it, you need to know the differences between Kinesis data streams and Amazon MSK and the main ones. So in Kinesis data streams, there is a limit of 10 megabytes per message. So in Amazon MSK, though, it's one megabyte by default, but you can configure for higher, for example, 10 megabytes, and that's going to be a huge difference. So if you see a large message in the exam, this is going to rule out any Kinesis data streams answers or Firehose answers, and go straight into Amazon MSK.

### ⏱️ [00:44 - 01:34]

Now in Kinesis data streams, it's called data streams with shards. And in Amazon MSK, it's called Kafka topics with partitions, but they're pretty similar. In data streams though, you can do shard splitting and merging, so increase or decrease the throughput of your data stream. Whereas in Amazon MSK scaling is a little bit harder and you can only add partitions to a topic. You cannot remove partitions from a topic. In terms of encryption, Kinesis data streams has TLS in flight encryption by default enabled. Whereas for Amazon MSK, you have the option to choose to send the data over plain text, so no encryption or TLS in-flight encryption as well. You get KMS at rest encryption for both services. And in terms of security, you have IAM policies for authorization and authentication on the Kinesis data stream side.

### ⏱️ [01:34 - 02:01]

And for security on the Amazon MSK, you can get mutual TLS for authentication and Kafka ACLs for authorization, that's combo number one. Or SASL/SCRAM for authentication and Kafka ACLs for authorization, that's number two. Or IAM access control to do both authorization and authentication within MSK as well. So you have to choose one of these options. So that's it for this lecture. I hope it will help you gain some valuable points at the exam and I will see you in the next lecture.
