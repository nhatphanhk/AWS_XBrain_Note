# SSM Hybrid Environments - Hands On

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 04 - Domain 2: Configuration Management & IaC  
> **Bài giảng (Lecture):** 098  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37869570)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Okay, so let's practice hybrid activations. And as you can see right now under Fleet Manager, there is nothing. So I'm going to go on the left-hand side panel and under Node Management I have Hybrid Activations. So I'm going to create an activation and this is for one instance. We're going to create an IAM role that is going to be the default role to allow us to manage these instances and then click on Create Activation. As you can see now we have an activation code and an activation ID. Now under EC2 instances, I'm going to launch an instance. So this one is going to be an on-premises server and I will choose Ubuntu just to make a difference. So Ubuntu is nice because it comes pre-bundled with one EC2 instance connect, and two the SSM agents.

### ⏱️ [00:45 - 01:29]

So I scroll down, we have t2.micro, we don't need a key pair. And then under network settings we're going to create a security group and then we launch our instance. So as you can see, this is an on-premises instance. And so as such, we don't have any IAM role for it. So if you go under security, there's no IAM role. And of course because we have disabled any kind of default host management it is not going to appear under my managed nodes. So let's wait for it to be started. So my instance is now started and I can connect to it using EC2 instance connect. So I'm now connected and we need to check whether or not the SSM agent is running. So these are commands for Ubuntu.

### ⏱️ [01:29 - 02:10]

So you can run a sudo systemctl status to see if the SSM agent is running. So it is running. That's perfect. Then we can stop it because we're going to register it. And next we have to register our instance. So I need to copy this entire command right here. And then we're going to replace with what we need. So we have a sudo command and I just need to remove this. So sudo command, we need to have the activation code. So I will just get it from this window right here. This is my activation code. Then the activation ID, so I'm going to paste in the activation ID I found right here.

### ⏱️ [02:14 - 02:58]

And finally, the region for me is eu-central-1. And if I'm good, I press enter and says, okay now my instance has been successfully initialized with the managed instance ID this. So finally I can just start my agents. So I do sudo snap start amazon-ssm-agent. It is started. And if I go now under my Fleet Manager and refresh this it took one second, but now we can see that my managed node MI here is located, and if I click on it we see its operating system, Ubuntu we can see the SSM agent version and so on.

### ⏱️ [02:58 - 03:14]

So we've successfully performed a hybrid node activation. So just to finish this, I can go into my instance and I can just simply terminate it and we're good to go. Okay, that's it for this lecture, I hope you liked it and I will see you in the next lecture.
