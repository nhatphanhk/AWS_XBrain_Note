# Amazon MSK - Connect

> **Khóa học (Course):** AWS Certified Machine Learning Engineer Associate: Hands On!  
> **Chương (Section):** 02 - Data Ingestion and Storage  
> **Bài giảng (Lecture):** 051  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-machine-learning-engineer-associate-mla-c01/learn/lecture/45356761)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So here is a feature about MSK, called MSK Connect. The idea is that in the Kafka world, you have something called Kafka Connect. And Kafka Connect is a framework to take data from Kafka and put it somewhere else, or vice versa, to take data from somewhere else and put it in Kafka. And when you use the Kafka Connect framework in MSK, what you can do is to use MSK Connect, which is going to give you a managed Kafka Connect workers on AWS with auto-scaling capabilities. That means that you can deploy the infrastructure of Kafka Connect on MSK Connect and then you can deploy any Kafka Connect connector to the MSK Connect as a plugin. And so these plugins can be for example, sending data into Amazon S3, Amazon Redshift, Amazon OpenSearch, Debezium and so on.

### ⏱️ [00:46 - 01:29]

And so here's an example. You have the MSK cluster up and running. Then you're going to create your MSK Connect workers thanks to the MSK Connect service. And you will deploy the plugin, being the Amazon S3 Kafka Connector. And then the Connect workers are going to pull the topic data from your MSK cluster. And then the data will be written to Amazon S3 as a result. And we haven't managed any infrastructure. It's all done by MSK Connect and it's just configuration on our end. So there's a pricing, here's an example. You pay 11 cents per worker per hour. And of course the more data you have the more workers you're going to need. So that's it for MSK Connect, just introduction in case you see it in the exam, I hope you liked it. And I will see you in the next lecture.
