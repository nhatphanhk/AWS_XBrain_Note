# [SOA/DOP] CloudWatch - Unified CloudWatch Agent - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 03 - Domain 1  - Detection  
> **Bài giảng (Lecture):** 017  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35792500)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so in this lecture we're going to install the CloudWatch unified agent to collect metrics and logs for Amazon EC2 instances. So to do so, very simple we're first going to have to create an IAM role. And this role will allow us to send metrics and logs to CloudWatch. So to do so let's go into roles, let's create a role and this is going to be a role for an AWS service which is an EC2 instance. So we need to create an EC2 instance role and then we click on next. So EC2, just select EC2 here. Next, we need to find permission policies to apply to this role. For this I'm going to type CloudWatchAgent and we have two we have the Server Policy and the Admin Policy.

### ⏱️ [00:44 - 01:27]

The one we're going to use right now is the CloudWatchAgentServerPolicy. And the reason we do so is that we want to be able to put metric data into CloudWatch, also to send logs, and finally to get parameters from SSM because it is possible for us to retrieve a CloudWatch unified agent configuration directly from SSM as we will see in this lecture. So this is enough. Let's click on next. And then the role name should be, for example Amazon EC2 role for CloudWatch. Let's create this role. And we're done. So next what I have to do is to create an EC2 instance that will be leveraging this role.

### ⏱️ [01:27 - 02:14]

So to do so let's go into the management console into the EC2 console. And then I'm going to create an EC2 instance. So I'll go into launch instance and we'll configure it. So we're going to use Amazon Linux 2 AMI and then I will use t2.micro. We don't need to select a key pair if we don't want to, which is fine. We'll use EC2 Instance Connect to connect to our EC2 instance. Then we need to create a new security group and we'll allow SSH and HTTP traffic the third one, from the internet because we'll be launching a web server and we'll get the log from that server. So we allow SSH to SSH into our instance and HTTP to allow port 80 traffic on to our EC2 instance.

### ⏱️ [02:14 - 02:59]

This is good. And then we're good to go. Let's launch this instance. Okay. So let's click on it and we're gonna find the instance right now. So let me wait for it to be ready. Okay. So our EC2 instance is now created. Let's connect to it using the EC2 instance user connect interface. So we establish a connection directly into the instance and now I'm able to issue a few commands. So the first one I'm going to do is to elevate my privileges. So I will do sudo su and now I am a super user on my instance. And I will do yum install httpd. This will install a web server and that web server I say yes.

### ⏱️ [02:59 - 03:42]

That web server is going to have traffic coming from the internet. And we'll take the log out of HTTPD to connect to our instance to send that to CloudWatch Logs. So the HTTPD service is installed. And now we're just going to echo "hello world" into var/www/html/index.html. So now we have an index HTML file created. And we need to just start our HTTPD server. So for this, we'll do sudo systemctl start httpd. This will effectively start our HTTPD service. And if we wanted to allow also it to survive through restarts we will enable it.

### ⏱️ [03:43 - 04:34]

So now back into here, this is the public IP of my EC2 instance, which is great. And so if I visit it now I get the prompt hello world. So that means that we are indeed able to access our EC2 instance using this Apache web server. And now what I want to show you is that out of this, this created some log entries. So if we go into the file so I'll do cat /var/log/httpd and then we have access underscore log. This contains the request log of all the requests made into our server. As you can see, we can find the fact that yes we did do a get right now. So also, should there be any errors we can do slash error log and we'll get a list of all the errors that are happening for our HTTPD server.

### ⏱️ [04:34 - 05:20]

So these two logs, the error log as well as the access log are the logs that I want to send into CloudWatch Logs using the CloudWatch unify agents. So to do so, we can follow documentation but this is quite complicated. So it's to collect metrics and logs for Amazon EC2 instances and I've summarized all the instructions in the code. So the first thing we have to do is to install the agents on Amazon Linux 2 and for this we can just run this command a sudo yum install of the Amazon CloudWatch agent. So, I say, yes and it's going to be installed. The next thing we have to do is to run a wizard. And this is to configure the CloudWatch agent. This is something we have to do once and then we'll store the configuration in the SSM Parameter Store.

### ⏱️ [05:21 - 06:04]

And it will be retrieved at run time if we need to. So let's go ahead and clear this and we're going to run the wizard. So now it says on which OS are you planning to use the agent with? So Linux. Then is this EC2 or On-Premises? Host? This is EC2. We're going to run this as the root user. And do you want to turn on StatsD daemon? Why not? Yes. So I press one every time. What port do you want this daemon to listen to? So we'll just keep the default choice. Then what is the collect interval? We'll just keep it as default as well. So that means that the CloudWatch unified agent can also collect stuff from StatsD. Then we have, do we want to have aggregations?

### ⏱️ [06:04 - 06:47]

Yes. We'll aggregate them at 60 seconds interval which is the default. Do you want to collect metrics from CollectD? And it must be installed or the agent will fail to start. So it turns out that I don't have CollectD on this instance, but it is possible for us to enable this if we wanted to but because if we don't have it installed the agent will fail to start. We're just going to reply no to this answer. So I will enter two. Do you want to monitor any host metrics such as CPU, memory etcetera? Yes. And as you can see, using the CloudWatch unified agent I am able to have access to memory, so RAM. So RAM is a metric you can access from within the EC2 instance. We can also collect CPU metrics at the core level.

### ⏱️ [06:47 - 07:33]

Again, something that is only possible by doing metric collection from within the EC2 instance. Do you want to add EC2 dimensions? Absolutely. Yes. And do you want to aggregate them? Why not? Then we have the high resolution metrics. So in case we have that we have the ability to customize which resolution we want them. So one second, 10 seconds, 30 seconds or 60 seconds. Now to keep costs under control I will keep it as 60 seconds. As you can see we can have a resolution down to one second. Now, which default metrics config do you want? Do you want basic, standard, advanced or none? So we'll keep the default as basic. And here now I have an entire JSON document of the configuration we just did.

### ⏱️ [07:33 - 08:24]

Which summarizes all the answers we have selected for the configuration of this CloudWatch unified agent. So this is good enough. You can have a look. Are we satisfied with the config? The answer is yes. Now, do we have any existing CloudWatch log agents from configuration file for migration? The answer is no. So they used to be before the unified agent they used to be an old thing called the Amazon CloudWatch log agents. And if you had that we could import it but we don't have this right now. we'll say no. And as you can see now the unified agent does both metrics and log at the same time. Now, do you want to monitor any log files? We'll say yes. And now we need to enter the log file path. So for this is going to be var log HTTPD access underscore log, which is the first log file I showed you.

### ⏱️ [08:25 - 09:09]

And the group name is going to be access_log for it. And the log stream name is going to be perfect as well. And the log retention in days we could be minus one, for infinity or we could say, for example, five for seven day retention. And do you want to additionally specify other log files? The answer is yes. I want to. So we enter the path again. So var log HTTPD error underscore log. Default group name we'll keep. Default stream we keep. And then again, we'll have a seven day retention so I'll just enter number five. Okay. Do you want to specify any more logs? We've done, so just no. And now we have another config right here.

### ⏱️ [09:09 - 09:52]

So now this contains some configuration for the logs, for our instance. So this is good enough and I'm good to go. So do you want to store this config now in the SSM Parameter Store? We will answer yes. But it will not work until we have the correct permissions. So currently this config file has been located and stored at this address right here, which is great for us but we want to send this into the SSM Parameter Store so that it can be retrieved by other EC2 instances at run time. So to do so, we need to store the config. We need to store the config, this one in the SSM Parameter Store and to do so we need the right permissions.

### ⏱️ [09:52 - 10:33]

But if we go into the role we created the Amazon EC2 role for CloudWatch which by the way we did not attach to the instance. Now that I just remember it. So let's go back here. And of course, we'll do security and then modify IAM role and we'll need to attach this Amazon EC2 role for CloudWatch that I just created. So you see, comes full circle. So this is perfect. Even this role, if we look at the permission itself and we look at SSM it's allowed to get a parameter but not to send a parameter. So on one instance, we need to add the permissions okay, to attach a policy.

### ⏱️ [10:33 - 11:19]

And I will just type in CloudWatch agent again and this time we'll attach the admin policy which has sufficient permission to put the parameter into SSM. And this is only needed when you do the setup of the CloudWatch unified agents. So we'll attach this policy. Now we have two policies. And now my EC2 instance should be able to perform this next action. So I will say, yes. Do you want to store it into the SSM Parameter Store? So, yes. And then what parameter name do you want to use? So we can just use the default choice. Amazon Linux, Amazon CloudWatch, minus Linux, press enter. And then which region do you want to store it in? So eu-west-1, which was retrieved directly from the EC2 metadata by this wizard.

### ⏱️ [11:19 - 12:03]

Perfect. Now which credential should be used? So the one from the SDK. I press enter. And then it says successfully put config to Parameter Store as Amazon CloudWatch Linux and the program exits now. So that means that if we go into Amazon Web Services and then we go into the SSM Parameter Store. So let's go into Systems Manager. And then find the Parameter Store. As we can see now I have one standard parameter called the Amazon CloudWatch Linux. And if I click on it and I look at the value, as you can see the value is this entire JSON file that has been generated by this wizard. So it's amazing.

### ⏱️ [12:03 - 12:46]

So now the wizard is running and then this has been inserted into the SSM Parameter Store. And now we want to boot up from this parameter. So back onto our instance, let's clear this screen. So let's assume this is a whole new instance, okay? And what we want to do is to just boot up from this configuration from the SSM Parameter Store and start sending metrics and logs into CloudWatch. So to do so let's go back into our code. And for this, we have a few options. So this one can be deleted because we don't use the CollectD. So we have options here. So we can either start directly from the SSM Parameter Store. And this is this command right here.

### ⏱️ [12:46 - 13:32]

So the Amazon CloudWatch agent CTL to fetch a config from SSM at this address right here. And it's going to fetch the config we have inserted right here. So this should work. The other option is to instead provide a flat file. So a config.json file that has been generated using the wizard, for example and then the agent can start directly from this static configuration file. But if you plan having multiple instances start from the same file then it may be a good idea to store it into SSM. So I will use the command that boots up from SSM. I will paste it, press enter. And as you can see, it says that the configuration version has succeeded and then it should be good to go.

### ⏱️ [13:32 - 14:18]

So let's have a look and see if anything works. So let's go into the CloudWatch agents. So let's go into the CloudWatch service. So CloudWatch. Perfect. Let's make sure to use the same region my EC2 instance is in, which is eu-west-1. And then I will go into log groups and underneath we find access log and error log which are the two logs created by my unified agents. So under access log, I can find one log stream which represents my EC2 instance. And as you can see we have the two events we saw from before.

### ⏱️ [14:19 - 15:02]

Now the cool thing is that if I refresh this page right here one or two or three times at some point the events are going to end up in this log. So as you can see now the events have been written by the CloudWatch log agents a unified agent into this log right here, which is amazing. And again, if you went into the error log you will find the log stream right here that contains the error log stream, if we need to. So this is perfect. Now what about metrics? So if we go into all metrics, we can find a name space custom name space called CloudWatch agents, CW agents. And then we can go, for example, by instance ID and here find the memory used percent which represents how much RAM is being used by my EC2 instance.

### ⏱️ [15:02 - 15:45]

Or the disk use percent and so on. And you can explore the different metrics. Here we have the mem used percent again, but by image ID and with other dimensions and so on. And here we have six metrics available to us that are right here. And it's possible for you to explore the documentation. And here you can find at some point you can find all the metrics that are collected by the CloudWatch agents they're right here and the explanations are self explicit. But you can, just to summarize collect some CPU metrics, which are very handy. You can collect as well, some disk space and IO and so on for your disk. You can also get information around your RAM.

### ⏱️ [15:45 - 16:31]

So active, available, cached, free and so on. This is very helpful. Some network information. So number of packets in and out and so on. And then information about your processes running on your EC2 instances. So how many are idle, how many are running et cetera, et cetera, which is very, very helpful. And finally, the swap that you have on your machine free, used and so on. So that's it, we've successfully configured the CloudWatch AI unified agent. We stored the configuration in SSM and retrieved it and we're good to go. Okay. So just to be done, if you are in the DevOps course you need to keep this instance running. But if you are in the SysOps course then you can terminate this instance and you'll be good to go.

### ⏱️ [16:32 - 16:35]

All right, that's it. I hope you liked it. And I will see you in the next lecture.
