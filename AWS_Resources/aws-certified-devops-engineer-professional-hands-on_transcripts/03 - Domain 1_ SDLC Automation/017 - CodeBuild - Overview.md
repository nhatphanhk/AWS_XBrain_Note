# CodeBuild - Overview

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 03 - Domain 1: SDLC Automation  
> **Bài giảng (Lecture):** 017  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37858406)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:58]

So now let's talk about CodeBuild. So CodeBuild is how you take a source of code, for example, CodeCommit, Amazon S3, Bitbucket or GitHub. And then in that source, there will be some build instructions. Now, from an exam perspective, you need to know the name of that file. So it's buildspec.yml, and that file needs to live at the root of your code. And I will show this, what it means, in the hands-on, or you can also insert these instructions right in the console, but the best practice is to use buildspec.yml. And this is what the exam will test you on. So once the application is built, the output logs can be stored into Amazon S3 and CloudWatch Logs for later analysis, you can use Metrics to look at the build statistics, EventBridge to detect failed builds and trigger notifications, CloudWatch alarms in case you have too many failures, for example, and then the build projects themselves can be, and this is a bit confusing, defined either within CodeBuild of course, or also within CodePipeline, but CodePipeline can also invoke an existing CodeBuild build project.

### ⏱️ [00:58 - 01:44]

So, if we look at CodeBuild, what can it test? Well, if you have a Java, Ruby, Python, Go, Node.js, Android, .NET Core, PHP application, then there is a prebuilt image for you to run your test in CodeBuild. And if you want to have any other environment, well, you can extend a Docker image, and by extending it, you can test for whatever language you want. But again, this is up to you, to support your own environment. So how does CodeBuild works? Well, we have our code, and in this example, it's in CodeCommit. So we have our source code, a bunch of files, and then there's this very important file that lives at the top of your repo, which is buildspec.yml. Now CodeBuild is going to fetch this code and then, CodeBuild itself, will have to have a container.

### ⏱️ [01:44 - 02:29]

So, as I said, there is going to be a build environment. So Java, Go and so on. And this container is going to load all the source code and the buildspec.yml, and is going to run all the instructions that are inserted into this buildspec.yml file. Now to build this container CodeBuild will pull a Docker image. So either it's pre-packaged by AWS for the environments I just told you before, or you provide your own Docker image to run whatever code you need. Okay, so CodeBuild will run all the instructions from buildspec.yml and sometimes they can be quite lengthy. So there is a feature in CodeBuild to be able to cache a bunch of files in S3 buckets. If you want to reuse some files from build to build, okay, this is an optimization, but there's a way for you to cache some files.

### ⏱️ [02:29 - 03:18]

This is optional though. Then all the logs are going to be into CloudWatch Logs and Amazon S3 if you enable it, and then once CodeBuild is done, to build your code or even test your code, it can produce some artifacts, and these artifacts will be extracted out of the container, put into an S3 bucket, and this is where you can find your final output of CodeBuild. So the buildspec.yml file is super important. This is what it looks like, we'll have a look at it, obviously in this course. But so some very important things that the buildspec.yml file must be at the root of your code. So at the very, very top of your code directory. Environment allows you to define some environment variables for the execution of buildspec.yml. So you have variables that can be plain text or you can pull them directly from the SSM Parameter Store, or you can pull secrets directly from Secrets Manager.

### ⏱️ [03:18 - 04:03]

This would allow you, for example, to get a password or for database, and so on directly from some places, that of course you wouldn't want to store these passwords in plain text into a file like buildspec.yml. Then phases, which is actually going to define what CodeBuild is going to be doing, so it's a bunch of installs, for example, to say, "Hey, what commands do we want to do", to install some pre necessary packages and so on. Pre-build, which is the commands to execute just before the build. Build, the actual build commands, very important. Then we have post_build, which are the finishing touches. For example, once it's built, maybe create a good zip output and so on, and then the artifacts. So which files at the Docker container should be extracted and sent into Amazon S3.

### ⏱️ [04:03 - 04:48]

That is also going to be encrypted. And finally, there's this cache block, to say which files your dependencies are going to be cached in Amazon S3 for speeding up the future builds. Okay, so this could be a high level, but from this file, just remember, you know, to me, the most important thing is the name of the file, where it sits. And again, just understand the general idea of how CodeBuild works and you should be good to go. Now CodeBuild is something that runs on the cloud, but it is possible for you, if you need to do some deep troubleshooting beyond the logs to run CodeBuild locally on your desktop. First you need to install Docker, obviously, and then you leverage the CodeBuild Agent, the instructions are here, and this allows you to reproduce a CodeBuild build, on your machine and really see what's going on when you have failures. Also CodeBuild can be launched within a VPC.

### ⏱️ [04:48 - 05:37]

So by default, your CodeBuild containers, instances are launched outside your VPC. That means that it's going to run fine, but it cannot access some resources that are within your VPC. So you can specify a VPC configuration for CodeBuild with a VPC ID, some subnet IDs, security group IDs, and so on. And then thanks to this then CodeBuild containers will be able to access resources in your VPC, such as RDS, ElastiCache, EC2 instances, ALBs and so on. So in this example, I have RDS database in a private subnet in my VPC, and I can directly launch my CodeBuild container in here. And then my CodeBuild container could access my RDS database instance if it needed to. So the use cases to have CodeBuild inside your VPC, is to do integration testing, data query, to talk to internal load balancers and so on.

### ⏱️ [05:37 - 05:40]

So that's it for CodeBuild, I hope you liked it and let's go into the next lecture for some practice.
