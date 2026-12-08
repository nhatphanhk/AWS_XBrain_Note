# Launching an EC2 Instance

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 03 - EC2 for CloudOps  
> **Bài giảng (Lecture):** 008  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27512500)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so let's go ahead and start launching instances so that we can do our tutorials. So let's name this one MyFirstInstance. I will choose Amazon Linux, and then I will scroll down. I have a t2.micro. For a key pair I can use one I already have, but I can just also create a new key pair. Call this one DemoKeyPair. I'll have type RSA pem, and I will create it. This way I can show you the complete steps to making sure the key pair is properly configured. Then for network settings, I can edit this and I will create a new security group. I will call it AWSSSH, and then I will make sure to only have SSH on port 22 allowed from anywhere, so that's good.

### ⏱️ [00:44 - 01:28]

Storage looks good. And then I will go ahead and launch my instance. Okay, so my instance is now launched and I'm going to perform the SSH on it. So I will copy the public IPv4 address. From there I'm going to go into my downloads directory. This is where my key pair is. So I'm going to change the permissions of my DemoKeyPair.pem, and then I will run the ssh utility. So hopefully I'm not teaching you anything right here, and then ec2-user@, and then the IP of the instance. And then if everything's good I will say yes. And then it will directly SSH into my instance. And I am in my instance. So that's good.

### ⏱️ [01:28 - 02:02]

I could SSH and now I can do any command such as echo "hello world." And as you can see, it's working. The other way I can connect to my instance is using EC2 Instance Connect. So to do so, I just click on EC2 Instance Connect. The username is suggested by me as ec2-user which is good because we're using Amazon Linux. Let's click on connect. And yet again, I am in my instance and I can issue any kind of commands. So that's good. We have created our instance. We have connected to it in two different ways. So that's it. I hope you liked it. And I will see you in the next lecture.
