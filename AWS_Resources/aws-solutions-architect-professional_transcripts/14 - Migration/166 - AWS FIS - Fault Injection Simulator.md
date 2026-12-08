# AWS FIS - Fault Injection Simulator

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 14 - Migration  
> **Bài giảng (Lecture):** 166  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/30991624)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

So now let's talk about AWS Fault Injection Service. So it's a way for you to prove that your workload will survive failure before a real outage happens in your workload. So this is called Managed Chaos Engineering. And the idea is that you're going to design an experiment, a fault, and then FIS is going to apply this fault to targets. So targets could be by tags, so it could be instances, could be whatever in your infrastructure. You can filter by tags, you can filter by AZ, you can say if you want it all, if you want a count, if you want a percentage. And that defines the blast radius of the outage you're trying to define on your own infrastructure. You also define a stop condition.

### ⏱️ [00:41 - 01:25]

So when is there a stop for the experiment in case things go wrong, for example. So you define a CloudWatch alarm, because otherwise FIS could destroy too many things of your infrastructure. So you can test the faults on many AWS services such as EC2, ECS, EKS, RDS, and even the network failures such as making the AZ go down or making a subnet fail. You can use pre-built templates that will also generate the desired disruptions. So how do you design chaos experiments? So you create a hypothesis. For example, you say, if one of my AZ fails, then the 99th percentile of the latency should stay below 500 milliseconds.

### ⏱️ [01:25 - 02:07]

So you define this, and then you define your steady state, so your CloudWatch metrics, your latency, your error rate, and then you would stop, so you create an alarm, to stop at 5% errors. Then you start your experiment, so you start in pre-production, then in production as the confidence grows, and you become more familiar with chaos engineering. And finally, you automate all of this in CI-CD. So that means that when there is a CodePipeline stage that happens, whenever you redeploy an application, you can retest every deployment with FIS. So here is an example. We want to test if failover is really happening within our RTO, our recovery time objective.

### ⏱️ [02:07 - 02:52]

So we have a primary region, two AZs, and we say that the FIS service is going to disrupt an entire AZ. So it's going to stop instances to block subnet traffic. And we set an alarm of course, as a stop condition. So this is one way to do it. Another one is a failover test. So we could fail the primary region entirely and we could test whether or not the DNS fails over to the secondary region. We can detect the time that it took for these things to happen. Is the detection fast enough? And is the failover fast enough? Is it within the RTO? If so, then we're good. But if not, then we have to improve. And we should rerun this after every major change. So this is chaos engineering, and this is why we do it. So I hope you liked it, and I will see you in the next lecture.
