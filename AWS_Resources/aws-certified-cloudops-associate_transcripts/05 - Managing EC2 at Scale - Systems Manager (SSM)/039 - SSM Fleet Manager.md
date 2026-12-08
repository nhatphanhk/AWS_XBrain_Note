# SSM Fleet Manager

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 05 - Managing EC2 at Scale - Systems Manager (SSM)  
> **Bài giảng (Lecture):** 039  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218447)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about SSM Fleet Manager. So it's just a way for you to centrally and remotely manage all your nodes on AWS or on-premises. So that includes your EC2 instances, your on-premises servers or virtual machines, your Edge devices, and IoT devices. It supports different operating systems such as Windows and Linux, and all nodes must have the SSM agent installed for them to communicate with the SSM service. So the idea is that if you have an EC2 instance, that's mostly gonna be the use case. You must have an EC2 instance role with a proper permission called the AmazonSSMManagedInstanceCore permissions so that they can communicate with a Fleet Manager service.

### ⏱️ [00:43 - 01:42]

Or you can use a feature that prevents you from using this that makes it even easier called the Default Host Management Configuration feature. And so the use case for Fleet Manager on top of seeing all your instances and manage them all at once is that you can track the node status, health and performance. You can perform troubleshooting and management tasks and you can perform Windows RDP or use Session Manager for CLI access to your Linux based instances. And Fleet Manager is going to be at the core of using all the other features of SSM to apply actions to your instances at scale. So for the IAM permissions of SSM, the AmazonSSMManagedInstanceCore policy will provide the necessary permission to your EC2 instances for registering them with Systems Manager in Fleet Manager, for accessing Session Manager, SSM documents and SSM parameters, for receiving commands such as the Run Command, and for allowing patch operations such as using the Patch Manager feature of SSM,

### ⏱️ [01:42 - 01:57]

as well as reports as data to inventory, compliance and the configuration status to SSM. So as you can see, attaching these permissions to your EC2 instances is very important. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
