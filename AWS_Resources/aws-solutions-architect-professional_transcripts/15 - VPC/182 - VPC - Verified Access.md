# VPC - Verified Access

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 182  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881919)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So now let's talk about AWS Verified Access. The question is how do we make your employees reach internal apps without using a VPN? So the way it works is that every request is going to be checked. So who the user is and if the device the user is using is healthy. And then we're going to have the users sit either in IAM Identity Center or any OIDC identity provider. And the device is going to be checked from third parties such as Jamf or CrowdStrike or JumpCloud. So now that the user is checked and its device is checked, we give it access per app and not to the whole network. So with a VPN, you could access the entire VPC, but now with the Verified Access, you can access, for example, just that one specific app, that one specific ALB.

### ⏱️ [00:50 - 01:03]

And so this is of course way more secure. On top of it, every request is going to be logged and that is the whole principle behind AWS Verified Access. All right, that's it. I hope you liked it and I will see you in the next lecture.
