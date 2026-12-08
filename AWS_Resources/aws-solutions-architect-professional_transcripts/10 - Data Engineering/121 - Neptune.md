# Neptune

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 10 - Data Engineering  
> **Bài giảng (Lecture):** 121  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881855)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Amazon Neptune. So the idea is that you get a fully managed graph database. That means you can, for example, build a social network where users have friends and they have posts and likes and you can do links between all these things. This is what a graph is and this is Aurora style. That means you're going to get all the scaling features of Aurora or the management feature into this graph database. So this is how you should remember. So you can query with something called Gremlin, openCypher or SPARQL. You have Aurora style, so you have three AZs, up to 15 read replicas and shared storage. On top of it, if you wanted to have a stream of all the changes happening to your graph, you can enable Neptune streams.

### ⏱️ [00:44 - 01:32]

And this allows you, for example, to do custom replication or change data capture CDC. For example, to sending data from Amazon Neptune into OpenSearch or Amazon S3. Because we have Aurora style again for this managed graph database, you have a global database feature. So you have one primary database you can define and up to five read-only secondary regions. And typically with less than one second of lag for replicating the data. And in case you have a failure, then you can fail over to one of these regions as a disaster recovery procedure. And if you wanted to replicate data into Amazon Neptune, then you can use the DMS service of AWS, which supports Neptune as a target, but not as a source.

### ⏱️ [01:32 - 01:44]

Therefore, Neptune streams are going to be the way for you to source data from Neptune and send it outside. Okay, so that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
