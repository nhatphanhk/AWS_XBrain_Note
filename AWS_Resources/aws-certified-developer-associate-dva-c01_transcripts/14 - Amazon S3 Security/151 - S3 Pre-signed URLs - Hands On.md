# S3 Pre-signed URLs - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 14 - Amazon S3 Security  
> **Bài giảng (Lecture):** 151  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/23743668)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Okay, so let's demonstrate S3 pre-signed URL. And I'm just going to take one bucket that I know is not public. And so I click on my coffee.jpg for example, you can take whatever image you want. And so, let's have a look. So, we know that this image is private because if I go and click on my object URL right here, I get an access denied. So, this public URL right here is not working because my bucket is not public. But, I know that if I clicked on Open right here, it's going to open a new tab and my image is still showing, why? Well, because the beginning is exactly the same as before, but then in here all the way, you have what's called a pre-signed URL. And so the URL was pre-signed with my credentials which allowed me to access this image.

### ⏱️ [00:46 - 01:33]

And so the idea is how do we generate pre-signed URLs for everyone? So two options, number one, you can use a CLI and the other option is now to do it from the console itself. So, if you click on Object action, you can click on share a pre-signed URL. And now, it says that anyone can access the object with this URL until it expires, even if the bucket and object are private. So we're saying, "Hey, I want to have this image and I want to allow minutes or hours." So I will say, "Hey, it's going to be valid for the next five minutes." And then click on Create pre-signed URL. Now it has been created and I can share this URL with anyone and they will be able to enter it, press Enter and voila, get access to your image.

### ⏱️ [01:33 - 01:47]

So, it's very handy if you want to share access to some files in your S3 bucket very quickly and then make sure that the URL expires for maximum security. Okay, that's it. I hope you liked it and I will see you in the next lecture.
