# AWS Data Transfer Terminal

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 14 - Migration  
> **Bài giảng (Lecture):** 163  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881901)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about the AWS Data Transfer Terminal. This is something you use when you have too much data to be sent over the network. So it used to be Snowball, but now it's something different. So you have AWS physical sites, for example, in Los Angeles, New York, London, Tokyo, you book a time slot, and then you bring your own storage device there, and you upload over a high speed link up to 400 gigabits per second. So you upload it basically in this site. And then, this site will take care of sending the data straight into Amazon S3 or any other AWS endpoints in the region. Of course, if your network is fast enough to upload the data, you should use DataSync.

### ⏱️ [00:43 - 01:05]

And if you want to have a PrivateLink, you should use Direct Connect. But if you wanted to replace Snowball and use something different to just have all the data uploaded somewhere in AWS and AWS will take care of the upload, then you want to use AWS Data Transfer Terminal. All right that's it for this lecture I hope you liked it and I will see you in the next lecture.
