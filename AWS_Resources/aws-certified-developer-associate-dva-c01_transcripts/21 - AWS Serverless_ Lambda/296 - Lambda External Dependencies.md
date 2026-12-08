# Lambda External Dependencies

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 296  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730644)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So, so far in this course we have been doing some pretty simple Lambda functions. Just some code, no external dependencies. In the real world, you definitely need to add more dependencies with the packages and so on. And so if your Lambda function depends on external libraries for example, the X-Ray SDK, the Database Clients, et cetera. Then you need to install the packages together alongside your code and zip it all together. So if you use Node.js, you can use the NPM and the node_modules directory. For Python, you can use the pip --target options. For Java, you can include the relevant .jar file. So each language has its own way of packaging dependencies. But what you need to remember is that you zip it all together. So the code and the dependencies together you zip it all together, and then you upload the zip straight into Lambda if it's less than 50 megabytes, otherwise first into Amazon S3 and then reference it from Lambda.

### ⏱️ [00:50 - 01:11]

What about native libraries? Well, they first need to be compiled on Amazon Linux and then they will work. And what about the AWS SDK? Well, by default, the SDK comes with every Lambda function. So if you're just using the AWS SDK, you don't need to package the SDK alongside your code. Okay, so let's go ahead and do a hands-on to see how that works.
