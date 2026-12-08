# CloudWatch Logs

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 131  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34786598)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Now let's talk about the more important topic for you to remember, which is CloudWatch Logs. CloudWatch Logs is going to be very important going into the SA Pro exam. And so first you need to know how to get data into CloudWatch Logs. So the first way to get data is through the SDK, or the CloudWatch Logs agent, or the CloudWatch Unified agent. Now we can also get data in CloudWatch Logs through some integration with AWS services. So for example, Elastic Beanstalk can help you collect all the logs from your application and send that to CloudWatch Logs directly. ECS also has a log driver to collect log from the containers and send that into CloudWatch Logs. Lambda has a direct integration with CloudWatch Logs and will give you all the function logs.

### ⏱️ [00:43 - 01:29]

The VPC flow logs can be sent to CloudWatch. API Gateway access logs, and CloudTrail based on the filter you want to set. So good to know the CloudWatch Logs agent can be installed on EC2 machines, but not only it can be installed on your on-premise VMs or on any server you want as long as it has logs and you want to send them into CloudWatch Logs. Finally, you can also get DNS queries logged from Route 53 into CloudWatch Logs. So next, how does CloudWatch logs really work in details? So we have log groups and their arbitrary names, they usually represent an application. And within log groups you have log streams. They're instances of logs within your application so they could be representing logged files or containers or any log that you want.

### ⏱️ [01:29 - 02:13]

Then you set log expiration from one day to 10 years or you set it to never expire. They are encrypted by default. The KMS key is optional so you can set your own but by default every log is encrypted in CloudWatch Logs. You're going to pay per gigabyte ingested. That's going to be the main cost and then per gigabyte month of data stored. You have a cheaper data tier, so it's called infrequent access. This is a log class, it's going to be cheaper, and you use it usually for rarely queried logs. Then CloudWatch Logs can have multiple destinations. It can send logs to Amazon S3 through data exports, or Kinesis Data Streams, Amazon Data Firehose, AWS Lambda, or Amazon OpenSearch Service.

### ⏱️ [02:13 - 03:00]

So now let's talk about CloudWatch Logs data protection. The idea is that you want to detect and mask sensitive log data that's ingested directly into CloudWatch Logs at-rest or in transit. So the idea is that your Lambda function will send logs to your CloudWatch log group and you may have a data protection policy based on email. That means you want to mask all the email addresses sent and say your Lambda function will send a piece of log in which the log says that the user has signed in with the email address foobar at example.com. In that case, you will want and you will have masked this data thanks to the data protection policy in CloudWatch log group. So this behind the scene will use machine learning to detect and protect sensitive logs.

### ⏱️ [03:00 - 03:54]

So the data protection policy, you must specify the data identifier, for example, your email address, but you have about 100 plus data identifiers for common sensitive data patterns, such as emails, passwords, credit card details, social security numbers, etc. etc, or you can create your own custom data identifier. So this is pretty good, because now you have protection of sensitive data in CloudWatch Logs and on top of it you can send audit reports to another log group or Amazon S3 or Kinesis Data Firehose. You can also get alerting whenever sensitive data is detected using a metric called LogEventsWithFindings. So here the idea is that we create a metric filter on top of our CloudWatch log group that has a data protection policy in place, and then whenever findings are found, for example, email addresses, then a CloudWatch alarm will be triggered and an alert will be sent into Amazon SNS.

### ⏱️ [03:54 - 04:46]

So the sensitive data that's protected is going to be masked for your CloudWatch Logs Insights, your metric filters, or your Logs subscription filters. Only users with the unmask permission can view the unmasked data. But now let's talk about CloudWatch Logs metric filters and Insights. So CloudWatch Logs can use a filter expression, and this filter expression can result in creating a metric, hence the name Logs metric filter. So for example, say you are looking for a specific IP inside of a log and you want to have an alarm or a metric at least based on how many times that has been found, then you would create a metric filter. Or if you wanted to count the number of occurrences of the word error in your logs, for example, if you wanted to get alerted in case your application goes crazy and has too many errors, then that could be a very good use case for CloudWatch Logs metric filters as well.

### ⏱️ [04:46 - 05:31]

And these metric filters can be used to trigger CloudWatch alarms, and from this you have all your automations you need. And if you wanted to analyze your logs within CloudWatch Logs, you could use something called CloudWatch Logs Insights to query logs directly, and even keep these queries and add them to a CloudWatch dashboard. So the cool thing about CloudWatch Logs Insights is that it has also sample queries of what you can do directly from within CloudWatch. For example, you can have the number of exceptions logged every five minutes, or the list of log events that are not exceptions. Or something specific to Lambda or Route 53 or VPC flow logs, etc, etc. Then we have Contributor Insights. So this one is to analyze logs and create time series that display contributor data.

### ⏱️ [05:31 - 06:14]

So for example, you want to see the top N contributor or the total number of unique contributors and their usage. So we'll go quickly into an example so you understand what this means. So this helps you find, for example, top talkers on your network and understand who is impacting system performance. So you can run it on any logs generated by AWS. For example, VPC logs, or DNS logs, and so on. And let's take an example. You can identify bad hosts. So we are going to look at the network logs, the VPC logs. And we're going to find the heaviest network users or we can find, for example, if you look at DNS, the URLs that generate the most errors. So let's have a look at how to identify the heaviest network users.

### ⏱️ [06:14 - 07:02]

So we look at the VPC flow log, which is the log of all the network requests made within your VPC, which is then passed to CloudWatch Logs, and then analyzed by the CloudWatch Contributor Insights. And out of it, we can find the top 10 IP addresses that are generating traffic on our VPC and understand if they are good actors or bad actors. So anytime, you see a top 10 contributors or whatever, this is the CloudWatch contributor insight. So you can look through logs and find who are the top whatever. So you can build rules from scratch or you can also leverage simple rules that AWS has created. And behind the scenes, again, it leverages CloudWatch Logs. And to finish, there are also built in rules that you can use to analyze metrics coming from other AWS services.

### ⏱️ [07:03 - 07:44]

Okay, so say you wanted to not analyze your logs within CloudWatch Logs, but you wanted to analyze them with your own tools. And so for this you need to export the data of CloudWatch Logs. So the first thing we have to know is the S3 export. Very simple, we take the CloudWatch Logs and we send it into Amazon S3. There is a feature directly made for that. And to send these logs to Amazon S3 you must encrypt them. And so this feature supports SSE-S3 and SSE-KMS as encryption mechanisms. On top of it, log data can take up to 12 hours to become available for an export. So this is definitely not real time, and this is not automated.

### ⏱️ [07:44 - 08:30]

You have to use the API call named CreateExportTask to get the data from CloudWatch Logs into Amazon S3. So it's not near-real time, it's not real time. For this, we can use CloudWatch Logs Subscriptions instead. So let's talk about CloudWatch Logs Subscription now. So your CloudWatch Logs can get a subscription filter and you can filter the type of logs you want out of CloudWatch Logs. And this subscription filter can send data to many different outcomes, outputs. So the first one is a managed Lambda function by AWS, and that Lambda function is meant to send data to Amazon Elasticsearch in real time. But it's very possible for you to define your own Lambda function and do whatever you want in real time on top of the subscription filter.

### ⏱️ [08:31 - 09:16]

Then you have the option to also use a subscription filter with Kinesis Data Firehose. And we know Kinesis Data Firehose now, so we can send data near-real time into Amazon S3, or into Amazon Elasticsearch. So the question is, should we use Kinesis Data Firehose or Lambda to send data to Amazon ES or Amazon S3? Well, it really depends on your requirements. If you have a real-time requirement, you have to use a Lambda function. But if you're willing to have one minute of lag, for example, and you are okay with near-real time, then Kinesis Data Firehose is going to be a better choice probably, a bit less expensive, and more scalable. Finally, it is possible for you to take these logs from the subscription filter into Kinesis Data Streams, and from it we can use whatever tool we need.

### ⏱️ [09:16 - 10:08]

So Kinesis Data Firehose, Kinesis Data Analytics, EC2 instances that are running the KCL, or Lambda functions. Another good architecture to know with CloudWatch Logs is that you can do it for multi-account and multi-region log aggregation. So say you have an account A, region 1, you create your CloudWatch Logs and a subscription filter. And then this sends it into a Kinesis Data Stream in a central logging account. Same for another account. So account B, region 2. We have CloudWatch Logs, and subscription filter, and send this into a Kinesis Data stream in the central logging account. And for account B I just showed that it has another region, so it could be multi-account and multi-region. And from this it has to be into Kinesis Data stream. You can define your own Kinesis Data Firehose and sync that data near-real time into Amazon S3, and this will be into your central security or logging account.

### ⏱️ [10:08 - 10:16]

So this could be very good, and this is a very, very common architecture. Okay, so that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
