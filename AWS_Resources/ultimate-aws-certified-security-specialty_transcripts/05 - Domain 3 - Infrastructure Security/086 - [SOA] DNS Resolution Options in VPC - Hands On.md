# [SOA] DNS Resolution Options in VPC - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 05 - Domain 3 - Infrastructure Security  
> **Bài giảng (Lecture):** 086  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36154138)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

Okay, so now let's enable DNS resolution. So for this, I'm going to go into my VPC, right click, and then I can edit DNS hostnames and resolutions. So, we need to enable DNS hostnames. And this is to indicate whether instances with public IP addresses get corresponding public DNS hostnames. So if we go into our EC2 instances and look at the bastion host, which was a public instance, it has a public IPv4 address, as you can see right here. But there is no public IPv4 DNS. So what I need to do is just click on this enable DNS hostname and then save the changes. So now, if I go into my management console and refresh this and look at my bastion host again, as you can see now, there is a public IPv4 DNS that is available right here, which will resolve to my public IPv4 address.

### ⏱️ [00:49 - 01:34]

So the setting we just enabled, made it work. And also we can look at edit DNS resolution, as we can see DNS resolution is already enabled. That means that our instances will resolve DNS names within AWS. So that means that now we can go to the next stage and look at Route 53 hosted zones. So now we can create a private one. So what I'm going to do is go into hosted zones, and I'm going to create a hosted zone. Now this one is going to be called internal, demo.internal. And as you can see, this is a domain name that I don't own, but because this is a private hosted zone, I don't need to own this domain. This just allows my EC2 instances to resolve it. So I'm going to select a private hosted zone, and because this is a private hosted zone, we need to associate it with a specific VPC.

### ⏱️ [01:34 - 02:18]

So the region I'm in is eu-central-1 and the VPC ID is my demo VPC. So as you can see for each VPC that you associate with a private hosted zone, you must set the Amazon VPC setting, enable DNS hostname and enableDnsSupport to true, which we did in a few minutes ago. So just remember that if you create this hosted zone it's going to cost you 50 cents per month, just so you know. So let's create this hosted zone, okay. It is created. And within it I have two records, but let's create a new record. And this one is going to be google.demo.internal, and it's going to be a CNAME. And the value of it is www.google.com. And this is just to demonstrate us creating a quick record. So we'll choose a simple routing.

### ⏱️ [02:18 - 03:02]

Everything is good. Let's create this record. So this was created successfully. And now we need to see whether or not instances within our VPC can resolve this hostname. So let's go into the EC2 management console, and then I'm going to connect to my bastion hosts and connect to it. So this is an instance in my public subnet, so I can directly SSH into it and I need to install the dig command. So the dig command is already installed. So this is perfect. And I just need to do dig and then google.demo.internal. Press enter. And as we can see, we get an answer. So google.demo.internal is a CNAME and the value of it is google.com and google.com then corresponds to Google. And it's an A record with this IP address.

### ⏱️ [03:02 - 03:20]

So the really cool thing is that now we are able to create internal private records for our DNS, thanks to the settings we enabled. And this is a Stashure VPC, and this is really, really powerful because now we can start creating some very interesting domain names for our internal applications. So that's it. I hope you liked it. And I will see you in the next lecture.
