# S3 - Performance

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 06 - Storage  
> **Bài giảng (Lecture):** 087  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881847)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Now, let's talk about S3 performance, how we can optimize it? The first one is multi-part upload. So, it is recommended to use multi-part upload for files that are over 100 megabytes, and it must be used for files that are over 5 gigabytes. And what multi-part upload does is that it parallelizes uploads and that will help us speed up the transfers to maximize the bandwidth. So, as a diagram, it always makes more sense. So, we have a big file, and we want to upload that file into Amazon S3. We will divide it in parts, so smaller chunks of that file, and each of these parts will be uploaded in parallel to Amazon S3. In Amazon S3, once all the parts have been uploaded, it's smart enough to put them together back into the big file. Okay, very important.

### ⏱️ [00:44 - 01:33]

Now, we have S3 transfer acceleration, which is for upload and download and it is to increase the transfer speed by transferring a file to an AWS edge location, which will forward then the data to the S3 bucket in the target region. So, edge locations they're more than regions. There are about 200, over 200 edge locations today, and it's growing, and let me show you in the graph what that means? And that transfer acceleration is compatible with multi-part upload. So, let's have a look. We have a file in the United States of America, and we want to upload it to an S3 bucket in Australia. So, what this will do is that we will upload that file through an edge location in the United States, which will be very, very quick, and they will be using the public internet. And then from that edge location to the Amazon S3 bucket in Australia, the edge location will transfer it over the fast, private AWS network.

### ⏱️ [01:33 - 02:21]

So, this is called transfer acceleration, because we minimize the amount of public internet that we go through and we maximize the amount of private AWS network that we go through. So, transfer acceleration is a great way to speed up transfers. So how does it work for multi-part? Well, it's the same idea. So you want to upload big files from a browser fast and secure. So you're going to talk to your API Gateway, which has a Lambda function in the backend. And that one is going to create a multi-part upload into an S3 bucket. And so you're going to get a URL. But the URL is going to use transfer acceleration endpoints. And the idea is that the parts, the multi-parts upload using this pre-signed URL are going to use the transfer acceleration service. Therefore, you're going to upload directly at the edge locations in parallel.

### ⏱️ [02:21 - 02:52]

And then, the backend is going to complete the upload once all the parts are uploaded. So no file traffic goes through your server and no AWS credentials are in the browser with this architecture. So it's a mix of using API Gateway and Lambda to generate these pre-signed URLs and then leveraging those to have fast global browser uploads. And as a reminder, you can use lifecycle rules to abort any incomplete multi-part upload. And I will see you in the next lecture.
