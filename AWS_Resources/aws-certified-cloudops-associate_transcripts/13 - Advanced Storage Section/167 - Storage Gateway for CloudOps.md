# Storage Gateway for CloudOps

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 13 - Advanced Storage Section  
> **Bài giảng (Lecture):** 167  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27513936)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So here are some additional bits and pieces of information that could be helpful for the SysOps exam regarding the Storage Gateway. So the File Gateway is what is POSIX compliant, because it is a Linux file system. That means you get information around the metadata ownership, permissions, and timestamps stored in the object's metadata in S3. If you wanted to reboot your Storage Gateway VM for maintenance, you have two ways of doing it. If it's a File Gateway, you simply restart the Storage Gateway VM, but if it's a Volume or a Tape Gateway, you need to stop the Storage Gateway service from the console or from the VM local console or using the Storage Gateway API. Then you reboot the Storage Gateway VM, and then you start again the Storage Gateway service, okay, using the APIs or the console.

### ⏱️ [00:43 - 01:43]

So this is something to know. Then around how to activate your Storage Gateway. So there are two ways to get an activation key for your Storage Gateway. The first way is to get it using the Gateway VM CLI. And so when you start it, there is an option to just do 0: Get Activation Key, and you pass this activation key directly into the Storage Gateway console. Or the older way of doing it is to make a web request directly into the Gateway VM on port 80. And for this, you need to open the port 80. So this is a diagram of how it looks like. So once the File Gateway has port 80 open and you can access it from the console, then you can activate it. Okay, two ways of doing it. And so activation failures can come up in the exam. So when would an activation failure happen? Well, for example, if you're using the second method, you need to make sure that the Gateway VM has the port 80 opened, and then in case, and it's a very edge case, but you need to make sure that the Gateway VM also has the correct time and it's synchronizing its time automatically using a Network Time Protocol server.

### ⏱️ [01:43 - 02:30]

And this is to ensure that the File Gateway time is not too far off from the actual NTP server. So let's talk about the Volume Gateway cache mode. So in cache mode, only the most recent data is stored on your Volume Gateway, Storage Gateway. And so you need to look at your cache efficiency. So the idea is that there is a metric in CloudWatch called the CacheHitPercent metric, and you want it to be super high because if you have a very high metric, for example 80%, that means your cache is efficient and that you're using it a lot and you get lower latency. If it's very low, then it could be a problem. And you also need to look at the CachePercentUsed okay, you don't want it to be too high. So you want your cache to be filled accordingly, but if it's too high, then you need to do something about it. So let's take an example, so there is a cache Volume Gateway in your servers.

### ⏱️ [02:30 - 03:19]

And so when you have a cache hit, then your traffic stays within your corporate data center. But if, it's a cache miss, then you need to get the data back from the S3 bucket, and that could be a bit longer. So obviously when the Volume Gateway is in cache mode, you need to make sure that you are efficient at using the cache. So in this example, in my diagram, the CacheHitPercent is going to be 30%. Okay? And so an option to increase the cache is going to be, the cache efficiency, is to create a larger cache disk. In this case, you need to clone the volume to a volume of larger size. So first take the cache volume and you clone it. And then you select the new disk as the cache volume on to the Volume Gateway. So it's a small operation, you need to clone the volume and then take the new volume and assign it as the cache volume for your Gateway.

### ⏱️ [03:19 - 03:26]

So that's it. A lot of details you need to know for this SysOps exam but you have no choice around it. So remember those and I will see you in the next lecture.
