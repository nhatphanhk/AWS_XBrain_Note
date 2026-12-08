# Cost Allocation Tags

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 13 - Cost Control  
> **Bài giảng (Lecture):** 150  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376644)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's talk about AWS cost allocation tags. So we know we can tag resources and the reason we do so is that we can compare which one relate to one another. But we can also use these tags for cost allocation standpoint. So using cost allocation tags, we can enable detailed costing reports. They're just like tags, but now when we look at billing reports, they will show up as additional columns, which will allow us to divide our data more specifically. There are two types of cost allocation tags. The first one is AWS Generated cost allocation tags, which is automatically applied to a resource you create and it starts with a prefix AWS. For example, aws:createdBy.

### ⏱️ [00:43 - 01:30]

They're not applied to resources created before the activation of these tags. Now you also have user tags. Those are the tags that you create, you, your user, and they start with a prefix user. Now cost allocation tags just appear in the billing console, not anywhere else. And if you use AWS Organizations, then only the management account is able to activate the AWS cost allocation tags. Okay, so how do we split cost allocation data, but this time for EKS or ECS? So we have one shared cluster, one EC2 bill, but how much did each team actually use? So we can actually do this. So we can split the cost between the EKS pods or the ECS tasks by CPU and by memory. For this, we turn it on in billing and cost management preferences.

### ⏱️ [01:30 - 02:13]

And what's going to happen is that you're able to set which pods belong to which teams and they will show in CUR as container level cost lines. And then you can group them by tags or cost categories to give them a chargeback by team. So this is a way and this is a feature of EKS ECS with the cost usage report to split cost allocation data. And it takes about 24 hours for the tags to show up in the reports. So it is important for you as a solution architect to have a tagging strategy in your AWS accounts, in cross accounts, so that when you look at your billing reports, you can group all the data by the tags that you need. And that's it, very simple, but it's all you need to know for the exam. I will see you in the next lecture.
