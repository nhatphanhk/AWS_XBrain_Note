# AWS Clean Rooms

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 17 - Other Services  
> **Bài giảng (Lecture):** 208  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881963)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's have a look at AWS Clean Rooms. So this is a niche service that allows you to analyze data with a partner without either side seeing the other's row. So how does that work? Say you have a collaboration of two or more members, for example, an advertiser account and a publisher account. And all of them have data, a customers table and an ad impression table. Now each member is going to add a table into the Clean Room collaboration and an analysis rule. For example, what columns are allowed and what types of aggregates are necessary and allowed as well. And then clean room is going to run the query on both tables and joined on the shared key. And it's going to create a result out of it.

### ⏱️ [00:42 - 01:10]

And the results only pass are passed to the members who are allowed to receive them. So for example, if you're looking at counts, then only the advertiser can see it. The publisher sees nothing. And for either the advertiser and the publisher, no raw rows were shared and that allows you to do a clean data analysis. So this is the concept of clean rooms. This is enough to go into the exam, I assure you. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
