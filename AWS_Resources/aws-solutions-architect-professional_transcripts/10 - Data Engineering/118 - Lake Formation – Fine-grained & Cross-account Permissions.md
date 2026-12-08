# Lake Formation – Fine-grained & Cross-account Permissions

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 10 - Data Engineering  
> **Bài giảng (Lecture):** 118  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881853)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So let's talk about data filters in Lake Formation. The idea is that you have a table, you want to share it, but you want each consumer of the table to only see the rows and the columns it's allowed to see. So we can have column permission, first of all, and we can hide columns altogether. For example, the name or the social security number. You can also have row filters. So you can write specific rows with an expression. For example, you want only to show the rows where a constant is equal to yes. And a data filter is both together. When you have a row filter and a column filter, this gives you cell level security. So that means that some cells are going to be visible and others hidden thanks to this level of security. So how do we define those?

### ⏱️ [00:43 - 01:31]

Well, the data owner accounts is going to define those and then the user's roles and other accounts are going to be inheriting these roles. So how do we have access control then and cross account sharing? So say you have hundreds of tables, many teams and accounts, and granting them one by one doesn't scale. So for this we can use Lake Formation tags. So you can tag your data in your data catalog, even though it's backed by an S3 data lake. So for example, some are going to be tagged domain equals sales. And then we introduce a grant to your consumers of this data based on tags. So for example, new tables that will have the same tags are going to be shared automatically. Then to have it cross-account, we need to share those using AWS RAM.

### ⏱️ [01:31 - 02:12]

And the consumers are going to create a resource link, which is going to allow, for example, their querying tools such as Athena to go in the data catalog, see what they can see, and then find the data in the producer account. And what's going to happen is that Athena is going to query directly the data in place in the producer account without any copy. And this type of architecture is called a data mesh. That means that each team is going to keep its data in its own account and decide who can query it. So now you have all the elements in place to really understand how to share data using Lake Formation. Alright, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
