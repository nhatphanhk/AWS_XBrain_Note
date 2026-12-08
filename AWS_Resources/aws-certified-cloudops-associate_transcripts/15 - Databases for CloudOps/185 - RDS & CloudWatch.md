# RDS & CloudWatch

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 15 - Databases for CloudOps  
> **Bài giảng (Lecture):** 185  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/12993856)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So, let's look at RDS with CloudWatch. And so as we know, CloudWatch is going to be obviously deeply integrated with RDS. And so we're going to get from the hypervisor some basic metrics, such as number of DatabaseConnections, SwapUsage, ReadIOPS, and WriteIOPS, ReadLatency and WriteLatency, ReadThroughput and WriteThroughput, DiskQueueDepth and FreeStorageSpace. So from these, obviously we could do a lot of troubleshooting. For example, if the latency is high, something is wrong, if the ReadIOPS are peaking, maybe we've reached our IOPS for our EBS volume. If the DiskQueueDepth is too high, that means that a lot of operations are waiting to be executed. We can also look at the CPU, ensure that it's not too high. All that stuff, right?

### ⏱️ [00:42 - 01:24]

So this is provided by CloudWatch basic metrics and you can enable enhanced monitoring and we'll do this right away. And enhanced monitoring is, usually, metrics that are gathered from an agent that runs on the DB instance. So, it is more special, more specific, and what you get with it is that you get a lot of information around the processes and the threads that use the CPU, and you get access to over 50 new CPU, memory, file system, and disk I/O metrics. So let's go have a look at how we can enable enhanced monitoring right now. So let's go to mydb, modify, and in there we're going to be able to enable enhanced monitoring. Because if you remember, when we first created our database we did not enable it.

### ⏱️ [01:24 - 02:10]

So I'll just scroll down, and as you can see, all the way at the bottom we can enable enhanced monitoring. In there, you're able to basically get more information and you need to define a monitoring role. We'll just create default and RDS will create a role for us. And then, you can say how granular you want your monitoring to be. I'll leave it at 60 seconds, but as you can see, you can get per second granularity, which is quite awesome. And now, you click on continue and apply immediately to apply the changes right away. And here we go, it's working so it's just going to give you a little bit of a weird error message but you just have to wait until everything is created. And now, we're done. So if we go to monitoring, in there, you're going to get CloudWatch so we can look at what CloudWatch gives you.

### ⏱️ [02:10 - 02:57]

So it gives you CPU utilization, the number of connections that we have, the storage space, the WriteIOPS, the ReadIOPS, the memory that's free. But then using basically enhanced monitoring, we're going to get a lot more. And so to view enhanced monitoring, pretty tricky, monitoring, and then there's a drop down. And here, you can choose CloudWatch, so this will just give you the CloudWatch information. But also, you can choose enhanced monitoring and this will give you all the enhanced monitoring. So we have to wait a little bit until the agent starts up. And you can also get the OS process list if you wanted to. So let me just wait a little bit for enhanced monitoring to kick in and I'll be right back. Okay, so now if I go to enhanced monitoring I start seeing some data. So as you can see, we have free memory, active memory, CPU user, load average, use file system.

### ⏱️ [02:57 - 03:33]

We have more graphs as well available number of tasks running, etc. So, enhanced monitoring does give me access to more metrics, and if you go to OS process list, you get some information around which processes using whatever of memory and RAM. And so this gives you a lot more information around what is happening on your database thanks to this enhanced monitoring. So, that's it. Just wanted to show you this, but overall, the idea is that the exam will ask you questions around how maybe a metric can impact your database and just use your common sense and just troubleshoot using your brain, basically. So, that's it. I will see you in the next lecture.
