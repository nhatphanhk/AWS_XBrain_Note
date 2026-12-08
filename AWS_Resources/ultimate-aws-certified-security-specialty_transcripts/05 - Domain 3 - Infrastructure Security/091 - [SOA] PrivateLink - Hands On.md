# [SOA] PrivateLink - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 05 - Domain 3 - Infrastructure Security  
> **Bài giảng (Lecture):** 091  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36154028)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:53]

So let's go on the left hand side under endpoint services to create a PrivateLink for one of our services. So if we do so, we have to name it we choose a load balancer type. So, we will choose network and then you will need to specify a network load balancer in here that you have created from before. So once the NLB is created, then you can specify additional settings for your endpoint whether or not you want acceptance. And then the supported IP you want for that PrivateLink. IPv4 or IPv6. So we can't do this right now but we would have here an endpoint service connected to our network load balancer. And then to link it to your VPC, you would go on Endpoints. You would create an endpoint. And this time, instead of choosing AWS services as the type of the endpoint, you would use a other endpoint services and you would type the service name you would have obtained from the previous step.

### ⏱️ [00:53 - 01:13]

Then you would deploy this in the VPC. For example, the demo VPC and voila. You would have a private connection from one service in another VPC to your own VPC privately without ever going to the public internet, okay? That's it for this lecture, very theoretical but I want to show you the options. I hope you liked it, and I will see you in the next lecture.
