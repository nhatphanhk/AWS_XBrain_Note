# DDoS Simulation Testing on AWS

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 04 - Domain 2 - Incident Response  
> **Bài giảng (Lecture):** 052  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/38590116)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So here is a lecture on how you can actually perform a DDoS attack on your own infrastructure on AWS as a simulation. Of course, it must be controlled so you would do a controlled DDoS attack to make sure that your applications are resilient to this attack and also to practice event response. In that case, the only person that can do a DDoS is an AWS DDoS Test Partner. And in that case, the target can either be protected resources or edge-optimized API gateways that is subscribed to Shield Advanced. The attacks must not be originating from AWS resources, and on top of it, you must not exceed 20 gigabits per second.

### ⏱️ [00:43 - 01:03]

Finally, you cannot exceed 5 million packets per second for CloudFront and 50,000 packets per second for any other service. If you have all these requirements, then you're more than welcome to simulate a DDoS on AWS. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
