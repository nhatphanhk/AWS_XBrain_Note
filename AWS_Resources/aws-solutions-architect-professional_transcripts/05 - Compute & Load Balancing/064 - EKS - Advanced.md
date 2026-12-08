# EKS - Advanced

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 064  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881837)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's talk about Amazon EKS Pod Identity. The idea is that you want to give your pods access to other services by giving them information so that they can, for example, talk to DynamoDB or the S3 service. So the idea is that you have a service account and the service account within Kubernetes is the Kubernetes identity upon will run as. So one service account per app. And so you want to associate that service account with an IAM role. So one IAM role corresponds to one service account. That means that every pod within the service account will get the role's temporary credentials and will be able to make API calls, for example, to Amazon S3 or DynamoDB. The way for the linkage to work is to install the pod identity agent on every node.

### ⏱️ [00:46 - 01:33]

And this is what is going to make the bridge and hand out the AWS credentials to the pod's service account. We have the EKS Horizontal Pod Autoscaler or HPA. The idea is that the traffic grows in your app, but you want more copies of your app. So this is an autoscaler. And so we currently have, for example, two pods with two replicas and we want to go to five because we can scale on CPU, memory or custom metrics, thanks to different ways of checking metrics, such as a metric server, CloudWatch or Prometheus. And so the HPA service is going to say, okay, target CPU should be 60%. So we need to have five replicas now. What's going to happen is that a new pod is going to be created and scale automatically.

### ⏱️ [01:33 - 02:17]

So this is scaling pods, not nodes. So if there's no room, then the two new pods you see on this diagram are pending. There is no free capacity. And so we need a node auto scaler to first add nodes and then these pods will be created and added. If you use Fargate because you don't manage any nodes, then the HPA is enough to just, you know, deploy and scale your deployment. But if you had nodes, then you need a node autoscaler. Now let's talk about autoscaling in Amazon EKS. So the legacy, the old way of doing things is to use cluster Autoscaler, which is going to adjust automatically the number of nodes in your cluster. Each of these nodes will be used, managed by an Auto Scaling group, and they will have the same size.

### ⏱️ [02:17 - 03:05]

That means that if you have, for example, m4.xlarge, that's where you're going to scale on more m4.xlarge instances if you need to launch pods and you don't have the capacity for that. There is a project called Karpenter, which is used to launch right sized instances using EC2 instances, spot instances, Fargate, in response to load changes in under a minute. So it's more flexible and it's not necessarily going to be the same kind of instances. It's supposed to be fast with less than a minute. And so your EKS cluster is going to have a wide mix of different types of instances and resources, but it's okay because you launch, again, your containers on them. And so this is a project that now has a managed mode on AWS, so it's called EKS Auto Mode.

### ⏱️ [03:05 - 03:53]

It's the newer kind of autoscaling mode. So it's an AWS managed version of Karpenter. So you don't have to deploy Karpenter yourself, just AWS will do it for you. And so again, it will automatically scale your cluster based on what you need with different resource types. And so this is what is totally recommended nowadays on newer EKS deployments. So, as a summary, you use HPA to scale your pods and add pod replicas on your pod layer, which will create pending pods. And then, to have them run, you need to have a Cluster Autoscaler on your ASG, on the node layer, or a Karpenter, or the auto mode, which will make your compute scale as well. So, we may want to run a load balancer controller on EKS. The idea is that we want to expose our apps with a load balancer without creating them by hand.

### ⏱️ [03:53 - 04:37]

So we have a cluster and we're going to create an ingress and this is going to create an ALB. So there's a Kubernetes ingress and then it's going to use the load balancer controller in EKS to create and manage an ALB or an NLB. So you can choose the service type that you want, could be application load balancer or network load balancer. And then it's going to register your pods directly as targets in your ALB. And the idea is that now your app can be exposed to users through this ALB. So remember, if you want to have a load balancer in your Kubernetes cluster for your apps, you need to just install and use the AWS load balancer controller for EKS. Okay, that's it. I hope you liked it and I will see you in the next lecture.
