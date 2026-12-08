# AWS Wavelength

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 178  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53642299)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Now let's talk about AWS Wavelength. So, Wavelength Zones are infrastructure deployments, embedded within the telecommunications provided data centers at the edge of 5G networks. The idea is that whenever you see 5G in your questions, this is most likely going to be Wavelength, but let's go a little bit deeper in this. So the idea is that you're able to deploy some AWS services directly to the edge on the 5G networks. For example, you can deploy EC2 instances, EBS volumes, even VPC to a Wavelength Zone. So, say you have for example a telecom carrier, has a 5G network and you're going to have a Wavelength Zone and through a carrier gateway, you're able to actually deploy an EC2 instance on that Zone.

### ⏱️ [00:45 - 01:32]

But that zone belongs to the 5G network itself, so that whenever a user on 5G for a mobile device accesses your Wavelength Zone, they have really, really low latency because the application is really deployed at the edge. So, this is the whole idea behind Wavelength it is to give ultra-low latency to applications through 5G networks. The traffic, for example, in this case example, never leaves the Communication Service Provider, the CSP network. It actually never reaches AWS, but in case you do need to have a secure connection to AWS, you can. So, the Wavelength Zone is connected to the parent region. In case, for example, your EC2 instances in your Wavelength Zone need to access a database. For example, RDS or DynamoDB, within your main parent, AWS Region.

### ⏱️ [01:32 - 01:56]

There is no additional charges or service agreements for using Wavelength. And the use cases for this are multiple. This is to have Smart Cities, ML-assisted diagnostics, Connected Vehicles, Interactive Live Video Streams, AR and VR, Real-time Gaming. Anything that requires really low latency and to be very, very close at the edge to your users. And this is a use case enabled by 5G. So, I hope you liked it and I will see you in the next lecture.
