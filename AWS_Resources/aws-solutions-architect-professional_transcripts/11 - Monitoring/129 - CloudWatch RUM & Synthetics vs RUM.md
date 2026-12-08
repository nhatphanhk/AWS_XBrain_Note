# CloudWatch RUM & Synthetics vs RUM

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 11 - Monitoring  
> **Bài giảng (Lecture):** 129  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881865)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about CloudWatch RUM, or Real User Monitoring. The question you want to answer is how fast and error-free is my website for real users in every browser and country? So the idea is that your app is deployed, but now you add a JavaScript snippet into your web applications that your users are using. And what's going to happen is that it's going to collect the real user sessions data, such as the page load times and any JavaScript and HTTP errors. It's going to break down everything by browser, device and country and send all of those to CloudWatch. The idea is that now we have actual usage data of our application once it's deployed. And so we get information around the errors.

### ⏱️ [00:42 - 01:27]

And in case there are issues, we can correlate a very slow page with a backend using X-Ray traces. So it's all integrated together. But this is the monitoring of the actual user's browsers. So what's the difference between CloudWatch Synthetics and CloudWatch RUM, you may ask me. So one is used, so Synthetics, is used to have scripted canaries. So you want to make sure you have the canaries run on a schedule from chosen locations, whereas RUM is a JavaScript snippet in your web applications to collect real user sessions. So Synthetics is going to be before launch with zero traffic 24/7 and you can just test traffic and RUM is going to be only when the real users actually visit your website.

### ⏱️ [01:27 - 02:09]

So Synthetics is going to allow you to find downtime, broken user flows, latency or expiring certificates whereas the CloudWatch RUM is going to help you find slow pages or find JavaScript and HTTP errors by browser, device and country. So the exam keyword you want to look for is whenever you want to detect issues before the customer's notice and you want to be proactive, use Synthetics. And whenever you want to have a real user experience monitoring and to be reactive, use CloudWatch RUM. So of course, these two things are complementary. Many architectures use both. So Synthetics for availability and RUM for real user experience. So that's it for this lecture.

### ⏱️ [02:09 - 02:12]

I hope you liked it. And I will see you in the next lecture.
