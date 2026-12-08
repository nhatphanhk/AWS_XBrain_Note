# AWS CLI Setup on Linux

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 04 - IAM & AWS CLI  
> **Bài giảng (Lecture):** 022  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/11851276)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so let's proceed with installing the AWS CLI on Linux. So for this I'll just google it, and I will choose installing the AWS CLI Version 2 on Linux because this is the latest one, and I'm going to scroll down. And to install the CLI let's go to installing. We just have to run these three commands. So the first one is to get a Zip file. So I copy this, go into a terminal, and then I will paste it. And here we go. So this has been pasted, and it is downloading currently the installer. The next thing you have to do is to unzip it. So I copy this command and paste it, and this will unzip my installer. Great. And the last thing is to run the installer as root, so I'll do sudo and then install.

### ⏱️ [00:46 - 01:29]

This should prompt me for my password, which I enter right now, and then the install should proceed. Now it says you can run, "/usr/local/bin/aws minus minus version," or there is simply, "AWS minus minus version" if your user local bin is in your path, and there we go. The AWS CLI has been installed as you can see. It says AWS CLI slash two point. And then you are getting a different version based on when you do this. And then you get Python and Linux and botocore, so you're good to go. When this works we can run any command on the AWS CLI and you can go ahead, with the rest of the lectures. If you get any issues please read this and this will tell you what's going on and that's it, I will see you in the next lecture.
