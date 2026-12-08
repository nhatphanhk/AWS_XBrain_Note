# S3 Website with Route 53

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 21 - Networking - Route 53  
> **Bài giảng (Lecture):** 303  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27516520)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So a question that can come up is how to enable an S3 website with Route 53. So say your website, wanted to be acme.example.com and you own the domain name example.com. So for this, you want users to access your website through acme.example.com, with the HTTP protocol. And so first you need to create an S3 bucket with the exact same name. And this is very, very important to have the exact same name as the target record. So acme.example.com has to be created. Then we enable the S3 bucket to be websites and also make sure that the objects are public. Then, we're going to go into Route 53 and we're going to create an alias record to the S3 website endpoint of type A with the IPv4 address.

### ⏱️ [00:45 - 01:28]

So in here, we're going to specify the record name, acme.example.com. Type is A, and the value is going to be s3-website dot, then the region name, dot amazonaws.com. And then because we are matching the record name to the S3 bucket name, then automatically the users are going to be able to access our S3 bucket through that URL as you'll see. Just a note that this only works for HTTP traffic, not for HTTPS. For this, you will need to use a CDN solution such as CloudFront first. So let's go into the hands-on to practice this. Okay, so we would like to have an S3 bucket to be at, blog.stephanetheteacher.com and to just display some information.

### ⏱️ [01:28 - 02:10]

So what I'm going to do is go into Amazon S3 and I'm first going to create an S3 bucket being public. So I'll call it, blog.stephanetheteacher.com and it has to absolutely match the name you're going to give in the record in Route 53. Otherwise it's not going to work. So this is an exam question. You need to make sure that bucket name matches the record in Route 53. Okay. So now we display a region. We're going to allow public access and acknowledge this is okay. And then I'm going to click on Create buckets. Now I need to go into my buckets and I will go ahead and upload some files. Let me click on add files and then find my S3.

### ⏱️ [02:10 - 02:58]

And I'm going to add my index and my coffee files. Okay. So we're good to go. Now, in terms of permissions, I can just grant public access to these objects and we should be good to go. And click on Upload. So my objects are now public in my bucket. And so if I click on Properties now and look for the website settings. Then at the very, very bottom, I can find static website hosting. I will enable it. And then we're going to host a static website, okay. And the index document is index.html. Let's save our changes. And we're good to go. So now, if I go into my file right here and look at the URL itself.

### ⏱️ [02:58 - 03:44]

So this URL shows me that this file is public. So this is great. And we are, if I go into now the website settings at the very bottom, we have this website right here available to us and we can see that, yes, we are able to access it at blog.stephanetheteacher.com.s3-website.eu-central-1, and this is a very long URL. So now we want to just shorten this URL to just be, blog.stephanetheteacher.com. And so to do so this is just not done yet. To do so I need to go into Route 53 and I need to create a new record. Now the record name is going to be blog. The record type is going to be an, A record and then the value is going to be an alias. Now we're going to route the traffic to, an S3 website endpoint.

### ⏱️ [03:44 - 04:28]

We need to choose the region. So, eu-central-1. And then the endpoint itself has to be blog.stephanetheteacher.com, which is the name of my bucket name. Okay. It has to be the exact same. As you can see it says s3-website.eu-central-1.amazonaws. And so it understands that it should find this bucket right here. This bucket right here. Because the name of my record is exactly the same as my bucket name. So this is the trick part here. But when we're good to go, we click on Create record. Now this record has been created. So we have blog.stephanetheteacher.com. And let's wait a little bit for things to be replicated.

### ⏱️ [04:28 - 05:03]

And then try to go to that URL. So let me open a new tab, paste the URL, and now using blog.stephanetheteacher.com, I am able to access my S3 website hosted on S3. And so, this is pretty cool. We don't have HTTPS enabled. We can not enable HTTPS with S3 websites. For this we would need to use something like CloudFront to use a custom domain and an S3 website. But at least we have seen how to do it. How to link Route 53 alias record into your S3 buckets. So I hope you liked this lecture and I will see you in the next lecture.
