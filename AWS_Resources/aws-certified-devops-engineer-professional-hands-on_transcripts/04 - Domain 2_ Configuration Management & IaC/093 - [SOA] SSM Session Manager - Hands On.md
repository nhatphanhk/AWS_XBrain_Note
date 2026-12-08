# [SOA] SSM Session Manager - Hands On

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 04 - Domain 2: Configuration Management & IaC  
> **Bài giảng (Lecture):** 093  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37869544)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So on the left hand side, let's find Session Manager and we want to establish an SSH session into our EC2 instances. So if you have a look, MyDevInstance, in terms of security, the security group does not have any SSH security group rules inbound. Okay? Yet we're going to be able to start a session. And this session is going to be started, for example, on MyProdInstance, we can start a session right here. And as you can see, I am connected directly into my EC2 instance, so I can do echo hello world, and here we go, we have some information around well the hello world and we can run any command. So we can do ls and have a look at all the directories. So we can go to home, ec2-user, and we need to go sudo to be elevated, so sudo su is what I use to be elevated.

### ⏱️ [00:50 - 01:45]

And then we can do cd home, ec2-user, and now I am in my ec2-user directory and I can do whatever I want. We could see if HTTP is installed. So we can do sudo yum install minus y and httpd and obviously, it's going to be already installed because we did install it before using a run command. So pretty cool because this session entirely is going to be logged, because it is done from Session Manager, and also my instance does not have any SSH inbound security rule, yet I am able to run some commands within it. So this is the power of Session Manager, and I can just terminate this. And now if I go back into my Session Manager, I can look at session history and see that the history was being created right here. And finally, you could edit the preferences of Session Manager to have an idle timeout, to have KMS encryption for your sessions and to run the session as a specific user for your Linux instances.

### ⏱️ [01:45 - 02:25]

So put a username, could be, for example, ec2-user, if you wanted to, if it's relevant for your Amazon Linux 2. You can enable CloudWatch logging. So do you want to log all the sessions to CloudWatch Logs? Yes. And S3 logging, do we want to send all the logs data into Amazon S3. As well as some profile for Linux shell and Windows shell profile as well. So it's quite handy to be honest, and all this can be added in here. And I know a lot of companies and people who use Session Manager from within Systems Manager to do the executing actions onto your EC2 instances, because it is way more controlled and also has a lot more compliance around it. So that's it. I hope you liked it. And I will see you in the next lecture.
