# Solution Architecture on AWS

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 053  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376426)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:52]

Now let's talk about solution architecture on AWS. At a very high level, because there are so many combinations, but it all looks a little bit similar if you look at it from a high level. So we have our users, and they need to get access to our application, so the first thing they do is talk to a DNS. And the DNS layer is usually going to be your Route 53. Then they have two possible routes from there. They have to find some static content and some dynamic content. Usually the static content is going to be spread all around the world. It's going to be cached by having a CDN layer, a content delivery network, and usually there's going to be CloudFront. And CloudFront is going to source this data, usually in a static form from S3 or Glacier, but we all know that CDN of CloudFront can also get it from custom sources and we'll learn all these topics one by one.

### ⏱️ [00:52 - 01:51]

What I want to expose to you right now is all the possibilities we have and the kind of architectures we have to get into and the choices we have to make. Okay. So, on the static asset layer storage, we have S3, which is going to be perfect for CloudFront, or Glacier for archives and it doesn't work directly with CloudFront. Okay, on the web layer now, which is the more dynamic content, we have to set up a load balancer or a gateway. So we have classic load balancer, application load balancer, network load balancer, API Gateway, or even an elastic IP, if we don't need that amount of layer, for example if you have a very simple solution in the backend. Then that web layer has to talk to a compute side, and that compute side may be something like EC2, or an Auto Scaling group, AWS Lambda, ECS, Fargate, Batch or EMR, and obviously you cannot connect EMR with a web layer but I want to show you that if there is no web layer, then we can still have a compute layer that does some batch computations.

### ⏱️ [01:51 - 02:51]

It's really hard to represent all the solutions architecture in AWS into one slide, but I want to be able to divide you into different categories so you get a better understanding of all the kind of things we're going to do a deep dive on in the future lectures. Okay. By the way, the CloudFront layer can also be in front of your web layer, as you can see in the arrow from the CDN to the web layer so it is possible to get different directions as well. Okay, next your data needs to be somewhere so usually you have a database, and that database can have multiple forms, it could be RDS, Aurora, DynamoDB, Elasticsearch, S3 is considered as a database as well, or Redshift if you have more analytical type of workloads. It's also very possible that you will need a caching layer, and so you can cache stuff or you can have a session layer for caching your session data, so it could be ElastiCache, DAX if you have in front of DynamoDB, DynamoDB itself can also be a session layer, and RDS, it's very possible to put your sessions in RDS, even though ElastiCache is probably going

### ⏱️ [02:51 - 03:49]

to be a little bit more scalable and faster. Okay, next there's possible that your instances will need to fetch static data as well, so this data can be on EBS, EFS or directly on the instance stores. Again, it depends on the kind of requirements you're going to have for your solution architecture and you need to be able to decouple your solutions if you have a microservices type of architecture. And so it could be using SQS, SNS, Kinesis for having streams of data, Amazon MQ, Step Functions for orchestration, and so on. Finally, it is possible that your compute layer also needs to be accessing some static assets, so S3 and Glacier is a definite option. So these are all some kind of combinations, and if you try to permutate them all of them, you can get really an infinite number of solution architecture, but I want you to realize at this high level is that as we get into solution architecture discussions based on what you choose for your database, your compute, your caching, your orchestration, your storage, your static, your web layer, your CDN,

### ⏱️ [03:49 - 04:23]

everything, it will have some impact into the cost, into the availability, the durability, the scalability, and so on, so it's really up to you as a solutions architect to understand which type of technology is going to be the best for which moment, and this is what the exam will be testing you on. Now in this section, we're going to do a deep dive into everything in this slide, so don't worry, there'll be specific solution architectures for each of these components, and we'll get a better discussion to which one is more appropriate and when and why. Okay, so that's it for a small introduction. I hope you're excited, and I will see you in the next lecture.
