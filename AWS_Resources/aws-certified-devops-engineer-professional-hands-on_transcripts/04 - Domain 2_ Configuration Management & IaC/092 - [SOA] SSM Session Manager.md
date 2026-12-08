# [SOA] SSM Session Manager

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 04 - Domain 2: Configuration Management & IaC  
> **Bài giảng (Lecture):** 092  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37869538)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's talk about SSM Session Manager, which is a way for you to start a secure shell environment on your EC2 instances and on-premises servers, but you access it through the console, the CLI or the Session Manager SDK, and the real power of Session Manager is that you do not need to get direct SSH access into your instances. Neither using a bastion host or SSH key. So this is different from the SSH traditional SSH, or even the EC2 Instance Connect that is in the backend using SSH. Okay. So how does that work? Where our EC2 instance is running the SSM agent and is having the right permissions to be registered with the SSM service. And so our user is going to connect to the Session Manager service with the correct IAM permissions, of course.

### ⏱️ [00:45 - 01:35]

And then the Session Manager will be able to execute commands on our EC2 instance. So it's using the same mechanism if you want, as the run commands, service feature. Okay. But this time, the Session Manager is used to just have a common shell against our EC2 instance. The cool thing is that it supports Linux, macOS and Windows. Okay. And all the connections, to your instances, and the executed commands are going to be logged. So you can have them being sent to Amazon S3 or CloudWatch Logs. And the idea is that you have more control and more security. When someone does an SSH command into an EC2 instance, you do not have the history of all the commands that were run, and so less security, less compliance. And CloudTrail can also be used to intercept the StartSession event, which is when Session Manager is being used to start a session onto your EC2 instance.

### ⏱️ [01:35 - 02:26]

For example, again, for some automation, compliance and alerting. So Session Manager requires some IAM permissions, and this is allowing you to control which users or groups can access Session Manager and which instances, and you can use tags to restrict access to only specific EC2 instances. So in this example, this is an IAM policy that allows you to connect to any instance, as long as the resource tag of environment is named dev. So you also need access to SSM and write to S3 and write to CloudWatch to allow you to send the logs there. And optionally, you can restrict even restrict commands that a user can run in a session. If you wanted to go deep down the security route. So just for you to understand, using SSH, well we have to open up our security group and a user with a specific IP can just SSH into our instance and do whatever he wants there, but using Session Manager, we don't need any inbound rules.

### ⏱️ [02:26 - 02:45]

Okay. You just need an instance with the SSM agent and the right IAM role, and then a user with the correct IAM permissions can use the Session Manager to run commands against our EC2 instance. All the data of the session is going to be logged or could be logged into Amazon S3 or CloudWatch Logs. So it's quite a cool service. I hope you liked it. And I will see you in the next lecture
