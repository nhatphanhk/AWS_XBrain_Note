# API Gateway CORS

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 23 - AWS Serverless: API Gateway  
> **Bài giảng (Lecture):** 348  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19731672)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

So, API Gateway supports the browser security cross-origin resource sharing. So, CORS must be enabled if you want to be able to receive API calls from another domain. So for this, API Gateway works without an, we create an OPTIONS pre-flight request and that must contain the following CORS headers. Access control allow methods, access control allow headers, allow origins, and so, these methods can be set from the console. And so, to summarize how CORS are and how they work, here is a very concrete example. So, our web browser goes to our S3 bucket to get our static website content which is at example.com, www.example.com. And the JavaScript that we've launched and launched from the S3 bucket is asking us to make API calls into our cross-origin api.example.com.

### ⏱️ [00:51 - 01:24]

So as such, our web browser as a security, will make an OPTIONS pre-flight request into our API Gateway. Then, our API Gateway will give us a pre-flight response if the origin is allowed to make a cross-origin request. And finally, if everything goes well, then the web browser and the API Gateway can talk to one another. So from an exam perspective, all you need to know is that CORS can be enabled on the API Gateway in case you're doing cross-origin types of requests. All right, that's it. I hope you liked it and I will see you in the next lecture.
