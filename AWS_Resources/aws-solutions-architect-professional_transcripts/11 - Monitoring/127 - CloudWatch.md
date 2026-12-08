# CloudWatch

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 127  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376620)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so next let's get into CloudWatch. So CloudWatch has been everywhere through our discussions, but now it's time we take a deeper look at CloudWatch in specifics. So the first part is CloudWatch metrics. And we already know that all the AWS services many of them provide you CloudWatch metrics out of the box. And for EC2 in particular, by default the resolution is 5 minutes for EC2 standard monitoring. But you can enable detailed monitoring for EC2 which gives you EC2 metrics every 1 minute. We know the EC2 metrics are CPU network disk in case you have an instance store. But we know that RAM is not a built-in metric. So if you want to get the memory usage of your EC2 instance out of your EC2 you need to create a custom metric.

### ⏱️ [00:44 - 01:28]

Maybe use the CloudWatch unified agent to send that metric back into CloudWatch. Okay, in terms of custom metrics we can create them ourselves. The standard resolution of a custom metric is one minute but you can enable high resolution mode for your custom metric and get that down all the way to one second. Now the CloudWatch alarms can trigger three things and you need to remember it absolutely. So you can trigger an EC2 action. And your EC2 action can be to reboot, stop, terminate or recover your EC2 instance. You can have auto-scaling actions or SNS. And finally, alarm events can be intercepted by Amazon EventBridge, opening up many possible integrations for CloudWatch alarms.

### ⏱️ [01:29 - 02:17]

Finally, your CloudWatch dashboards can display metrics and alarms and can show the metrics of multiple regions. So CloudWatch alarm, is extremely important when we understand the integrations. So the CloudWatch alarm can be set to do an EC2 action which is to stop, terminate, reboot, or recover. And so a very common use case is for you to monitor a critical EC2 instance. And with the CloudWatch alarm, if the status check of that instance fails then we will trigger a recover action to recover our EC2 instance which will keep its private IP, its public IP, and so on. Okay, other thing is auto scaling. So we have an Auto Scaling group and we want to scale based on different CloudWatch alarms. This is a perfect use case. And finally, in case any alarm is triggered, we may want to have some emails being sent some alerting being done.

### ⏱️ [02:17 - 03:03]

And so SNS is a great way to do it. And from SNS, we can even send this to one or many SQS queues through fan-out or use a Lambda function to react to it. As I said, from CloudWatch alarm you can send events to Amazon EventBridge. So that means that you can enable any kind of integration you want from there. For example, you can send data into Kinesis or you can trigger a step function workflow or you can trigger a Lambda function as well. So as you can see, there's not only one way of doing things in AWS, and Amazon EventBridge really opens up a way to intercept any alarm in your account. So now let's talk about composite alarms, because we know that CloudWatch Alarms are on a single metric, but then if you wanted to have multiple metrics, you would need to use composite alarms.

### ⏱️ [03:03 - 03:46]

So because composite alarms are actually monitoring the states of multiple other alarms, and these alarms can be each relying on one different metric. So the composite alarm is the action of combining all these other alarms together, and you can use AND or OR conditions to be able to be very flexible in terms of the condition you're checking for. So it's very helpful to reduce alarm noise because you can create complex composite alarms and saying, for example, if the CPU is high and the network is high, then don't alert me because I only want to know when the CPU is high and the network is low, these kind of things. So let's take an example, we have an EC2 instance, and we're going to create a composite alarm on top of it.

### ⏱️ [03:46 - 04:32]

So therefore we create a first underlying alarm called the alarm A, which is going to monitor the CPU of the EC2 instance. Then you create alarm B, which is going to monitor the IOPS of the EC2 instance, and then the composite alarm is defined as the junction of alarm A and alarm B. And therefore, if alarm A is in alarm and alarm B is in alarm, and this is something we have to define ourselves, then the composite alarm itself will be in alarm and can trigger, for example, an SNS notification. So as you can see, you can get quite creative with the composite alarms. So just a short lecture on CloudWatch anomaly detection. So this allows you to analyze your metrics, and you can determine normal baselines.

### ⏱️ [04:32 - 05:22]

And then, any anomalies will be surfaced using machine learning algorithms. So it's going to create automatically, based on your normal values, what is the expected values. And then, based on that past data you will know if some values are out of the normal range. So here's an example, we have several metrics in CloudWatch and, as we can see, we can expect that whenever the value goes too high, or too low out of what we would expect it to happen then, we would have an anomaly. And so these anomalies can be triggering CloudWatch alarms if you wanted to so instead of defining, hey, there's a static threshold, and then do an alarm, you can create an alarm based on a metric's expected value and anomalies. On top of it, you can exclude specific time periods, or events from being trained if you think that initially your data was not correct.

### ⏱️ [05:23 - 06:13]

Next, we have CloudWatch Synthetics Canary which is a way for you to run a script. And that script is going to monitor your APIs, your URLs on your websites. So you want to run some sort of health checks from within Synthetics Canary. And the idea is that the script is going to reproduce what your customers actually do with some code to find issues before your customers are actually impacted. And then based on these health checks, run regularly by CloudWatch, then you can check the availability and the latency of your endpoints, and you can store the load time data and the screenshots of the UI directly from within CloudWatch Synthetics Canary. So this is great to check on your API against real workflows. So let's say we developed an API on an EC2 instance in us-east-1 and the users are accessing our instance using Route 53.

### ⏱️ [06:13 - 07:07]

Then we're going to create a CloudWatch Synthetics Canary, which is going to monitor our EC2 instance. For example, every one minute it's going to send an API call or a few API calls or execute a series of actions. Now if the EC2 instance does not respond well then we can say that one of our users may encounter the same problem, and therefore something is wrong with our application. So it doesn't detect, not only if our application is down but also if something is wrong with our application. Meaning if the answer provided by our app is erroneous in that case from CloudWatch Synthetics Canary, you can trigger a CloudWatch alarm. And of course then you can talk to your Lambda function from the CloudWatch alarm, which could update the DNS record in Route 53 to link all traffic to a second EC2 instance, that may not be buggy.

### ⏱️ [07:07 - 07:52]

So these scripts that are running on CloudWatch Synthetics Canary can be written in Node.js or Python. And from this you get access to a Google Chrome browser that's headless, meaning that you don't actually get the UI you just have access directly to the API of Google Chrome. And this script can be run once or on a regular schedule. So it's actually a full blown test against your EC2 instances, or your applications, or your websites and APIs and so on. But with a dashboard and summary within CloudWatch, which is great. So of course to get you started on CloudWatch Synthetics Canary, you have blueprints which allow you to, for example, run a heartbeat monitor to load a URL, store a screenshot, and then do an HTTP archive file.

### ⏱️ [07:52 - 08:34]

Or API Canary to do basic test read, and also write functions for your REST APIs, or broken link checkers to check that if all the links inside of your URLs that you're testing are correct. Visual monitoring to compare, if a screenshot taken during a canary is similar to a baseline screenshot. Canary recorder, which is used to actually record your own actions on the website, and then it will generate a script for that that you can run on CloudWatch Synthetics Recorder. Or the GUI Workflow builder to verify that the action is taken on your webpage, for example, you can test a webpage with a login form using this. Okay, so that's it for CloudWatch, I hope you liked it and I will see you in the next lecture.
