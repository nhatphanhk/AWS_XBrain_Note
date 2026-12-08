# On-Premise Redundant Connections

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 15 - VPC  
> **Bài giảng (Lecture):** 184  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18387238)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:50]

So the question is, how do you make your connection between data center and AWS redundant? So for this, we can use, for example, in terms of VPN connections, an active-active setup. So as we can see, we have two corporate data centers, 1 and 2, and they're both connected through a dedicated VPN connection into AWS. Now what happens is that also your corporate data centers and corporate data center 1 and 2, they are connected with each other with an internal connectivity. So what happens is that if, for example, this first VPN connection goes down, then your network can route from corporate data center 1 to corporate data center 2 into AWS, thanks to this redundant active-active VPN connection and vice versa if this connection is down. This happens as well when you use Direct Connect. So you have two Direct Connect connections on two corporate data centers, and then these are connected through internal networking.

### ⏱️ [00:50 - 01:42]

And therefore, if one of these Direct Connect locations goes down, then one corporate data center can still access AWS through the other data center location. And then finally, if you wanted to mix them up together, you could of course use a hybrid backup VPN location. For example, here your corporate data centers are connected with each other, as well as with AWS through a VPN and a Direct Connect. And so if one of these things either fail, then you have a failover route through corporate data center 1 or corporate data center 2. Also, another feature you need to know about is the Direct Connect gateway SiteLink feature, which allows you to send data from one Direct Connect location to another bypassing the AWS regions. So how does that work? Well, with this, you can create a private network connection between your on-premises data centers by connecting them directly to Direct Connect location, and the data will be sent over the fastest path within these Direct Connect locations.

### ⏱️ [01:42 - 02:27]

So we have two corporate data centers and they have routers and they're in different locations, so around the world of course. So we connect them to different Direct Connect locations around the world as well. And on the side of AWS, we create a Direct Connect gateway. What's going to happen is that if we do enable SiteLink, then this kind of traffic can happen where the corporate data center goes from Direct Connect to the gateway back to another Direct Connect to the customer router, and this happens to connect the corporate data center A with corporate data center B without being routed through the AWS regions. So, that's called SiteLink. Okay? So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
