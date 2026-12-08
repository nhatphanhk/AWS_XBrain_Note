# AWS CloudShell

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 04 - IAM & AWS CLI  
> **Bài giảng (Lecture):** 024  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26100786)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay. So I would like to talk to you about an alternative to using the terminal to issue commands against AWS. And this is using CloudShell. So CloudShell is this icon right here on the top right corner of your screen. And if you don't see it, just make sure you check out the CloudShell availability regions because it's not available everywhere. And so if you go to the AWS CloudShell FAQ, you can see that there are some regions that's not available. So let's have a look right now with the regions. Here we go. Question three. Right now, as I'm recording, it's only available in one of these regions. So by the way, I would recommend if you want to follow along to just use one of these regions, then so you can use CloudShell, but if you don't use CloudShell in this hands-on, that is completely fine. If the terminal was working for you, do not worry. You're good to go. Okay.

### ⏱️ [00:44 - 01:31]

So we have CloudShell in here and within CloudShell, it could take a minute maybe to launch your environment. You can issue commands. For example, you can issue the AWS command. So as you can see it is installed, if I do aws --version, as you can see I'm on version 2.1 right now using CloudShell. So CloudShell is basically a terminal in the cloud of AWS. That's free to use. So the cool thing about CloudShell is that whenever you are using the CLI, so for example aws iam list-users. This is going to return for you an API call as if the credentials being used, were the credentials of the accounts of you using the cloud right now which is why the API calls are working. And by default, you can specify any kind of region you want to do.

### ⏱️ [01:31 - 02:16]

The API call using the --region argument, but in CloudShell, the default region is going to be the region you're currently in logged in right now in CloudShell. So this is another thing that's good to know. Okay. Other things that you should know about CloudShell is that you have a full repository. So for example, right now, as we can see we have zero files within CloudShell. But if you just do echo test into demo.txt, this is going to create a text file that contains the word test. And so it turns out that if you happen to restart your CloudShell then this file will stick. So all the files you are creating within your CloudShell environment, for example this demo.txt are going to stay. And the other cool thing you can do about CloudShell is that you can configure it.

### ⏱️ [02:16 - 03:00]

So you can say what font size you want, smallest, medium, large, and so on, the theme you want, so light or dark if you want safe paste or not. So this is like a bigger CloudShell for me right now. And also you have the possibility to download and upload files. So for example, if I want to get the full path to my file, so this is demo.txt. I can just copy it right now. Action and download file, and then do demo.txt. And this will go ahead and download the file for me. And alternatively, you could upload your own files into your CloudShell environments. So I want to show you these handy options because for me, they are lifesavers. And finally, if you wanted more tabs into this environment you could have a new tab. You can split into columns for example, and there you go.

### ⏱️ [03:00 - 03:48]

You have two terminals into CloudShell connected at the same time. So really I want to show you the power of CloudShell in this hands-on again, you don't need to know, all the commands I just did. I just wanted to show you. If you're a power user, that you could do these commands and how they would work with CloudShell. So the bottom line for this lecture again, is number one CloudShell is only available in some regions. So maybe try to choose one of the regions where CloudShell is available. If you want to use it, if you don't want to use CloudShell or CloudShell is not working for you. This is completely fine. As long as you use a terminal, the way we configured it from before, this will work just fine. And you will be fine in the course to either use CloudShell or your terminal to perform the commands with the CLI against AWS. And also remember that I really like the upload and download feature of CloudShell to the upload files and download files from it.

### ⏱️ [03:48 - 03:52]

So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
