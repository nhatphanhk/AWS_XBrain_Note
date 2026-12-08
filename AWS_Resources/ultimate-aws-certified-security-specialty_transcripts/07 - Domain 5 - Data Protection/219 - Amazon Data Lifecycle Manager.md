# Amazon Data Lifecycle Manager

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 219  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/38590032)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

Next, there is a service within EBS called Amazon Data Lifecycle Manager, which is used to automate the creation, retention and deletion of EBS snapshots and EBS-backed AMIs. So it's a way for you to schedule backups, do cross-account snapshot copies automatically or to delete outdated backups using policy. You use resource tags to identify the resources you want to back up, for example, EC2 instances or EBS volumes. And so here's an example. We can tag an EBS volume with environment prod to make sure that it automatically gets backed up by Amazon Data Lifecycle Manager. Or we can tag directly an EC2 instance with this environment prod. And then the instance itself will be and its EBS volumes will be backed up. So it goes into Data Lifecycle Manager and we can create snapshots and AMIs out of it.

### ⏱️ [00:45 - 01:00]

It cannot be used to manage snapshots or AMIs created outside of DLM. So everything has to be contained within Data Lifecycle Manager and it cannot be used to manage instance-store backed AMIs. Okay, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
