# Lambda Limits

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 306  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/11851392)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So you need to know a few Lambda Limits before going into the exam, because the exam likes to see if you know these limits and these limits are per region. So we have some execution limits and then we'll have some deployment limits. So execution is that the memory allocation is between 128 megabytes to 10 gigabytes. And this is in one megabyte increments. And when we increase the memory, then we have more vCPU, you understand this now. The maximum execution time is 900 seconds which is 15 minutes. So anything above that is not a good use case for Lambda. Environment variables, we can only have up to four kilobytes of environment variables, so a limited amount of space. But there is a temp space if you want to pull in some big files while we create another function.

### ⏱️ [00:46 - 01:40]

And so this is disk capacity in the /tmp folder and we have up to 10 gigabytes there. We can have up to 1000 concurrent executions over Lambda functions. This can be increased as well if we do a request. Okay? But it's good to use reserved concurrency early on. Finally, for deployments, the max size for your compressed zip is 50, uncompressed, it is 250 megabytes. So anything above that, for example, big files, you should use a /tmp space instead. So as I said, in case you need to have big files at startup, please use that directory. And finally, again, the environment variables is four kilobytes. So once you know all these limits, when the exam will ask you a few questions such as we need 30 gigabytes of RAM, or we need 30 minutes of execution time, or we need a big file of three gigabytes, then you will know that Lambda is not the right way to run this workload.

### ⏱️ [01:40 - 01:43]

I hope that was helpful, and I will see you in the next lecture.
