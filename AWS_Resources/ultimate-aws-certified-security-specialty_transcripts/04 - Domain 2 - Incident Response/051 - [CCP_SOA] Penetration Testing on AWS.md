# [CCP/SOA] Penetration Testing on AWS

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 04 - Domain 2 - Incident Response  
> **Bài giảng (Lecture):** 051  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/35752772)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

Okay, so now let's talk about penetration testing on the Cloud. So, penetration testing is when you're trying to attack your own infrastructure to test your security. A customer of AWS is welcome to carry out these security assessments and penetration testing against your own infrastructure without prior approval for eight services. So, our Amazon EC2 instances, NAT Gateways and Elastic Load Balancers, Amazon RDS, CloudFront, Aurora, the API Gateways, Lambda, and Lambda@Edge functions, Lightsail resources and Elastic Beanstalk environments. The list can increase over time, but this is not something that you will be tested on at the exam. Just remember that you don't need an authorization for these eight services, but if you wanted to do other types of activities they could be prohibited.

### ⏱️ [00:50 - 01:44]

For example, you cannot do a DNS zone walking via Amazon Route 53 Hosted Zone. You can not perform a distributed attack on your system, so you cannot perform a DoS or a DDoS or a Simulated DoS or a Simulated DDoS. You cannot just attack your own infrastructure with a denial of service. You can not do port flooding. You cannot do protocol flooding, request flooding, which are, variants of an attack. And for any other events, you need to contact the security team at AWS to ensure that they can approve it. If you wanted to read more, you can read more here. So, from an exam perspective, yes, you can do pen testing on your Cloud. Remember that some are authorized, but anything that looks like an attack such as a DDoS attack or a DNS zone walking or a port flooding is not authorized because for AWS, it will seem like you're trying to attack their infrastructure and they wouldn't like it.

### ⏱️ [01:44 - 01:47]

So, I hope that was helpful and I will see you in the next lecture.
