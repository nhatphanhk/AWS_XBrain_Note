# Cost and Usage Report and Cost Categories

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 13 - Cost Control  
> **Bài giảng (Lecture):** 151  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881897)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Now let's talk about AWS Cost and Usage Report. So this is a report that gives you access to who spent what down to each resource, hour, and tag. This is the most detailed billing data you're going to get in AWS. You're going to get hourly data or daily line items per resource. And it's created in AWS Data Exports. So it's a data export that you're going to send into Amazon S3 daily, for example, in parquet format. And then because it's in S3, you can read it using Athena, using SQL queries. You can even plug in, for example, QuickSight to build a dashboard on top of it. You're going to get a column in this report for any activated tags, any cost categories, and even your split cost allocation data if you've defined this elsewhere.

### ⏱️ [00:44 - 01:29]

You can create it in the management account for the whole organization and you're going to get data, of course, for the whole organization. We can also define AWS cost categories. The idea is that even though your bill shows accounts and services, your finance team may want to get cost by team. So we have to define cost grouping, cost categories. So here's an example. We have cost category team and we create rules. So rules are whatever you want. For example, you say all the charges for the account web prod will go to the team category for the web stuff. So this is one cost line. You can say by tags, for example, anything that is tag team equals data will go to the data cost category.

### ⏱️ [01:29 - 02:05]

And then you can also say, for example, for the network, you can split the charges. So this is a shared cost of 9,000, but we can split in proportion to the spend. And so these 9,000 is going to be split over the web and the data proportionally. So this is the idea. And so the idea is that you can create at the end, a cost report that is going to be better understood by your finance team. So you define all these rules and then these cost categories will show up in Cost Explorer, AWS Budgets, as well as the cost and usage reports. I hope you liked it and I will see you in the next lecture.
