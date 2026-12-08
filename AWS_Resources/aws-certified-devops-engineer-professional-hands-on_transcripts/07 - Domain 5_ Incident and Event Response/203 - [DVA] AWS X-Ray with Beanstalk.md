# [DVA] AWS X-Ray with Beanstalk

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 07 - Domain 5: Incident and Event Response  
> **Bài giảng (Lecture):** 203  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37933086)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So here is a quick lecture on how to integrate X-Ray with Beanstalk. So the Beanstalk platforms include the X-Ray daemon, so we don't need to include it. And you can run the daemon by just setting one option in the Beanstalk console as we'll see in the hands-on. Or you can create as well an EB extensions file called xray-daemon.config. So again, in the dot EB extensions folder with a dot config extension that looks like this and it's just one line, it just enables the X-Ray daemon. So simple. Then once you do this, obviously you need to make sure that your EC2 instance has an instance profile with the correct IAM permission so that the X-Ray daemon can function correctly and write to the X-Ray service. And of course you need to make sure that your application code is instrumented with the X-Ray SDK to send these traces.

### ⏱️ [00:46 - 01:26]

And if you do run multi Docker container, you would need to manage the X-Ray daemon yourself as we'll see in the next lecture with ECS. Okay, so let's go ahead and create an application in which we're going to demo the X-Ray in Beanstalk. So we create a web server environment. We name our application, we scroll down, we choose Node.js, we keep everything as default, and we'll use single instance. We click on next, then we use an existing service role we select a key pair and we click on next. We don't need to do anything for VPC instance, so we just go and click on next.

### ⏱️ [01:29 - 02:15]

In terms of instance, traffic and scaling as well. We don't do anything, so we just go and click on next. And for monitoring, now we're going to scroll down and we have Amazon X-Ray under platform software. So here we're just going to activate the X-Ray daemon, and that's all we have to do. X-Ray will be enabled on our Beanstalk EC2 instances. So we're going to click on next. Now we have enabled X-Ray. And finally we just click on submit. And here we go. X-Ray is activated and Beanstalk is launching our environment. Okay, so we can have a look at one thing though, which is our configuration.

### ⏱️ [02:16 - 03:14]

And if we look at it, the EC2 instance profile is AWS Elastic Beanstalk, EC2 role. So if I go in the IAM console and then I go under roles and I search for our Beanstalk EC2 role right here and click on it, we can have a look at permission policies and one of them is called the Elastic Beanstalk Web Tier Policy. So we're going to click on it and then within it, as we can see, we have permissions for X-Ray already included called, if I click on it, actually we can have a look at the permissions. We have all these permissions right here, which are the necessary permissions for our daemon running on our EC2 instance to send data to Amazon X-Ray and to get some as well. So this is very important, because, well, if you launch a Beanstalk application and you use a role that is not this role right here, you create a custom role, then it's important for you to also make sure that this role will have the necessary permissions for X-Ray.

### ⏱️ [03:15 - 03:35]

So that's it. And if our application that is launched now had more than a congratulations page, but also was integrated with X-Ray, we would see the traces in the X-Ray console, but at least we've seen the option under Beanstalk. So that's it. Now you know how to integrate Beanstalk and X-Ray. I hope you liked it, and I will see you in the next lecture.
