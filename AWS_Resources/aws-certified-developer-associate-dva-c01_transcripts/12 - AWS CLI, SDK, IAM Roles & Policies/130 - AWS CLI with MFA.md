# AWS CLI with MFA

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 12 - AWS CLI, SDK, IAM Roles & Policies  
> **Bài giảng (Lecture):** 130  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19729342)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So one question that can come up at the exam is how to use Multi-Factor Authentication with the CLI or with the SDK. So if you want to use it with the CLI, you must create a temporary session. And to do so, the API you have to use is STS GetSessionToken. So you have to remember it. GetSessionToken is the API you want to call to get credentials with a Multi-Factor Authentication device. So we'll do the CLI in a second, which is aws sts get-session-token and then we pass the serial number of our MFA device. The token code from our MFA device and the duration we want for our credentials. This gives us back a result which presents a new AccessKeyId, SecretAccessKey, Session Token that we can all use in API calls to AWS.

### ⏱️ [00:46 - 01:31]

So let's have a look at the hands-on, it's going to be a lot clearer. So first things first let's go to IAM, and by the way this is a pretty involved hands-on with MFA, you don't have to do it if you don't want to. This is just to demonstrate the API call which is STS GetSessionToken. So I'm going to go to my user, find Stephane and then under security credentials I need to assign an MFA device. So I'm going to manage this and I'm going to assign a virtual MFA device, click on continue, and I'm using Authy so I'm going to use my Authy application to scan this QR code. So I'm going to show the QR code right now, and then I'm going to add the account, scan it and I'm going to scan my account. Perfect, this is done.

### ⏱️ [01:31 - 02:19]

Then I enter again my two MFA codes I am getting from this, so the first one is 902495. The second code I am getting is 865515 and then I click on Assign MFA and my device has successfully been registered. So what's important here is to get this Assign MFA device. This ARN right here represents what I need to do for the next command. So next I'm going to go into my console, my CLI and I'm going to type aws sts get-session-token. And then I need to look at the help because I forgot what's the name of the argument, so it is serial number and token code.

### ⏱️ [02:19 - 03:10]

So --serial-number, and then I paste what I got just from the console, --token-code, and here I enter the code I get directly from my authenticator or of the app and press enter, and what I get out of it is credentials. Now these credentials are temporary and they're obtained through multi-factor authentication. So I have an AccessKeyId, a SecretAccessKey, a Session Token which is right here all of this, and an Expiration date which is one hour from now. So as we can see this is temporary credentials so I don't mind showing it to you because it's not going to be valid at some point. Okay so now I want to show you how we can use these credentials, so I just regenerated some for this hands-on, so I'm going to copy those into a text file on my other screen.

### ⏱️ [03:10 - 04:00]

Here we go. And now I'm going to use these credentials. So what I can do is do aws configure --profile MFA. So I'm going to configure a new profile named MFA which corresponds to these credentials I just obtained. So, my AWS AccessKeyId is the one I just got from the output so I'm going to paste it here. Then my SecretAccessKey, one more time I need to copy it from what I got. Excellent and my Default region name is fine, output format is fine. So next what I have to do is to open the file at aws/credentials and so I need to open it using your favorite tool. So for example for me I'm going to use VS Code for this and so I've opened my file and I need to add the session token.

### ⏱️ [04:00 - 04:53]

For this I type aws_session_token = and I copy the entire token that I got from before, so this could be a very, very long token and then I click on save. And now this means that anytime I do an API call using this profile, it's going to use my temporary credentials. So if I go back here and do now aws s3 ls and I do --profile MFA, then this is going to issue an API call against Amazon S3 using my profile MFA. And you can see a lot of S3 buckets is because I'm re-recording this lecture right now. So you see a lot more extra buckets than what you have right now, but don't worry about it. Okay? So this is pretty cool because now I've been using the MFA device and I used a session token in here, so this has been temporary credentials and so that's it for this lecture.

### ⏱️ [04:53 - 05:13]

So it's okay if you couldn't follow along with me, it's pretty complicated, but the one thing you have to remember is that the API we use to generate these temporary session tokens is called STS GetSessionToken and that gave us an Access Key, a Secret Key and a Session Token that was temporary. And that's it I hope that was helpful and I will see you in the next lecture.
