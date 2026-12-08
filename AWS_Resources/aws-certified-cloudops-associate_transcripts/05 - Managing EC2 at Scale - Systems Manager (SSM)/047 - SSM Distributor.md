# SSM Distributor

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 05 - Managing EC2 at Scale - Systems Manager (SSM)  
> **Bài giảng (Lecture):** 047  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/53218433)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about SSM Distributor. So the idea is that you want to package and deploy software to your managed instances. So you're going to create what's called a Distributor package. So it's an SSM document. And you're going to deploy it to different platforms, such as Windows and Linux. So this package, for example, I'm going to want to install it on EC2 instances. So for doing this, I need to create a Distributor package, and the contents of the package are stored in Amazon S3. And I create one zip file per target operating system platform. So in it, I will have an install script, an uninstall script, and an executable file. There's also going to be a JSON manifest file that will describe the package content.

### ⏱️ [00:42 - 01:27]

Okay, so I can create my own packages or I can use AWS-provided packages or third-party packages. And the idea is that you can leverage those and install updates to your EC2 instances regularly through this feature. So to install these packages, you have two options. Either you do a Run Command. It's a one-time thing. So you have a Run Command, and you will install a Distributor package directly on your EC2 instance. Or if you wanted to do so on the schedule, you can use State Manager, and then the document you're going to use is AWS-ConfigureAWSPackage. And this will make sure that your EC2 instance will regularly receive your packages from Distributor. All right, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
