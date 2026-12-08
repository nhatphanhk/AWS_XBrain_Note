# CloudFront - Origin Shield

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 14 - CloudFront  
> **Bài giảng (Lecture):** 172  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218247)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about CloudFront Origin Shield. But first, let's look at CloudFront normal, which is without Origin Shield. So you have your edge location, they talk to your origin. For example, in this case it's Amazon S3. And so if you request the same file from different edge locations, each edge location is going to query for the file in Amazon S3, get it back, and cache it in its own edge location. So we know this and that makes sense. So here the edge locations may perform multiple times the same request to the origin. And for some origins that can be an overload or that could mean increased cost. So what's the solution? It's Origin Shield. That means that we're going to have an extra caching layer to help minimize the origin's load and improve its availability.

### ⏱️ [00:44 - 01:32]

So here we have added Origin Shield between our edge locations and Amazon S3. So just a setting and then Origin Shield will appear, but it's basically a cache for your cache. And so when the edge locations are requesting the same file, the file is going to be requested once from Amazon S3, and then it's going to be cached in the Origin Shield. And then any other edge location that requests this file from the Origin Shield, will just have access to it. So here we move the burden away from the origin into the Origin Shield, which is a scalable service by AWS that will allow multiple times the same request to be done and not overload the origin. So imagine Origin Shield as a cache for your cache to reduce the requests made to your origin.

### ⏱️ [01:32 - 01:36]

And that's it, I hope you liked it, and I will see you in the next lecture.
