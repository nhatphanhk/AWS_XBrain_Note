# Amazon ECS - Elastic Container Service

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 059  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376446)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about Amazon ECS. And first, what is Docker? Because Docker is at the center of ECS. Docker is a software development platform used to deploy apps. And apps are going to be packaged in containers. And these containers have the specificity that they can be run on any operating systems. So apps will run the same way, regardless of where they're run. That means that any machine can run Docker container, there will be no compatibility issues, and you will have predictable behavior. That means less work. They're easier to maintain, and it works with any language, any operating system and any technology. Thanks to this, we can control how much memory and CPU will be allocated to each container. And then that allows our container to use just the right amount of resources. These containers can be scaled up and down very quickly within seconds.

### ⏱️ [00:44 - 01:35]

Thanks to the Docker management system. They are therefore for running applications, more efficient than virtual machines. So Docker container management on AWS can take several forms. We need a container management platform. So we have either ECS, which is the Amazon Elastic Container Service, which is Amazon's own container platform. Or we can use EKS, which is Amazon Elastic Kubernetes Service. And this is Amazon's managed version of Kubernetes. And Kubernetes is an open source software that's widely accepted for managing Docker containers. And then we have Fargate, which is Amazon's own serverless container platform. And it works equally well with ECS and EKS. So let's do a deep dive into ECS. So ECS, the use cases are to run microservices, for example, to run multiple Docker containers on the same machine, or to have service discovery features to enhance communication between these microservices.

### ⏱️ [01:35 - 02:23]

We have a direct integration of ECS containers with the application balancer and the network balancer. We have Auto Scaling capabilities. It's also very helpful if you want to run batch processing or schedule tasks. So you can schedule ECS tasks to run on-demand on reserves or on spot instances. And then ECS is also very helpful when you migrate to the cloud because you first Dockerize your applications running on premises, and then you move these Docker containers to run on Amazon ECS. So, concepts you need to know for Amazon ECS, but hopefully this is not new. So we have an ECS cluster, which is a logical grouping of EC2 instances. We have an ECS service, which defines how many tasks should run and how they should be run. We have the task definition, which defines what is the JSON form of the definition of the task to allow and to tell ECS how to run a Docker container.

### ⏱️ [02:23 - 03:05]

So it could be, what is the image name? How much CPU, how much RAM, etc., etc. The ECS task itself is an instance of a task definition running within a service. And the ECS task is actually running Docker containers. And then you have the ECS IAM roles. So you have two types of roles. You have the EC2 instance profile that is used by the EC2 instance that will be managed by the ECS cluster. So this EC2 instance is going to make API calls to the ECS service, send logs, etc. But then for each ECS task, we can attach an ECS task IAM role, which allows each task to have a specific role. And these roles are allowing this task to make API calls to Amazon S3, DynamoDB, and so on.

### ⏱️ [03:06 - 03:59]

So if we look at all it in a diagram, we have a cluster here, we have an EC2 instance, and we run a service-A. Now, to run the service-A, we need to first provide a task definition. And when this task definition is instantiated, then we're going to get containers running on the EC2 instance for that specific service. So it's possible for you to scale the number of EC2 instances you have. So we can add one here and one there. And then the service may place also ECS tasks onto these EC2 instances. Well, because we have multiple EC2 instances, we can have as well an Auto Scaling group that will manage these EC2 instances. And to make sure that these are part of an ECS cluster, we need to define an EC2 instance profile that will be allowing our EC2 instances to be registered to the ECS service, and also send logs to the CloudWatch logs service.

### ⏱️ [03:59 - 04:46]

Now, in case my services and my tasks within my services need to access, for example, Amazon S3 buckets, then we need to make sure to provide the task IAM role for my task within my service. And if you wanted to have a second service within your ECS cluster, you could, and as well as a third and a fifth, et cetera, et cetera. And so each service will have different tasks and they will be placed all along your available EC2 instances if there is space for them. Next, we have IAM roles for ECS. So the idea is that you have an EC2 instance and it has an ECS agent on it that's run by Docker. And so you have an EC2 instance profile. So this is used only, of course, if you have an EC2 launch type. And so this is going to be used by the ECS agent to register the instance and talk to the ECS service.

### ⏱️ [04:47 - 05:32]

Next, we have the task execution role. So this role is going to be used by ECS or Fargate to start the task. That means that you want to be able to pull the image from ECR, send the logs and fetch secrets. Next we have the task role. So we have a couple of tasks but we need them to have roles. Why? Because sometimes the code in your application is going to make API calls to external services within AWS such as Amazon S3 or DynamoDB. And so you can have one task role per task definition. So all these roles together now you're supposed to be able to differentiate them and understand their differences. As a final rule of thumb, never put your access keys in containers.

### ⏱️ [05:32 - 06:25]

That's why you have IAM roles to do all these things. So now let's look at how ECS has an integration with the SSM Parameter Store and Secrets Manager. The idea is that all this sensitive data can be injected into containers as environment variables. So we can use either the SSM Parameter Store or Secrets Manager to store this sensitive data and then we just reference it in the container definition. How does that work? Well we have a secret for example in Secrets Manager and we have an API key or parameter in the Parameter Store. Now our ECS task is going to have a task execution role and a task role. The task execution role is going to be for the boot. So, it's going to be able to add boot of your ECS task to get the secret out of Secrets Manager and decrypt it by using the KMS decrypt operation for the CMK the secret was encrypted with.

### ⏱️ [06:25 - 07:12]

And it can also pull the API key directly from the Parameter Store and it will inject those as environment variables in the ECS task at runtime, which then, thanks to what code you put in your container, and thanks to the task role, the task will be able to connect, for example, to RDS or access any API key and so on. But the idea with this integration is that the secrets are never written directly as environment variables in the task definition. They're just references. And this is done automatically for you for pulling them at boot time. So then Amazon ECS has a great integration with an application load balancer. So for this, it's called the dynamic port mapping feature, which allows us to run the multiple instances of the same application, same Docker container, on the same EC2 instance.

### ⏱️ [07:12 - 08:08]

And the ALB, even though each container will have a different mapping port, is able to find the right port on your EC2 instance and map it to the load balancer. So let's have an example. So we have an ECS cluster running one service and we have four tasks across two EC2 instances. And so as we can see, each EC2 instance has two of the same task. Now, we have a user accessing our application through our load balancer, okay? And so each ECS task is going to get a different port. So the first ECS task is going to get this port and the application balancer is smart enough to find this port, thanks to the dynamic port mapping feature. Then the second ECS task is going to get a different port, but the ALB is smart enough to find it as well. And so on. So even though the port is not stable across all my ECS tasks, because the service of ECS is mapped to the ALB, this dynamic port mapping feature comes in and then the ports are mapped gracefully.

### ⏱️ [08:09 - 08:53]

So in terms of use cases, well, you get increased resiliency because even if you're running on one EC2 instance, you can have multiple Docker containers running on it. You're going to also maximize the utilization of your CPU and your cores on your EC2 instance. And if you want to perform rolling upgrades, you can do it, because now you have many Docker containers, ECS tasks, on the one instance, and therefore, you can take them down one by one without impacting your overall app uptime. Okay. So we've seen ECS with EC2 instances. And so we have to provide EC2 instances ahead of time to run ECS tasks on them. But it is possible for you to launch Docker containers on Fargate. And with Fargate, we do not provision the infrastructure, there are no EC2 instances to manage. Instead it's all serverless.

### ⏱️ [08:53 - 09:40]

We don't even know or see that there are some background hardware. So how does that work? Well, the Fargate service runs on ECS and you can submit Docker containers to the Fargate service. And the ECS tasks on Fargate, are going to be created automatically without you having to think about EC2 instances at all. So you just create task definitions and then you specify how much CPU and RAM you need per task, and then they will be created for you. And if you need to scale, just increase the number of tasks. Simple, you don't need to manage any EC2 instances in the backend, which makes it a very convenient way of running ECS services. Now let's look at task networking for Amazon ECS. So we have the bridge mode, and this is important when you have an EC2 instance to launch your tasks on.

### ⏱️ [09:40 - 10:28]

And the idea is that your tasks are going to share the EC2 instances ENI and the security group. So that means that both tasks are going to use the same network interface. And so how do you get access to these tasks? Well, on the opposite side, you have port mappings. So that means that if you have an ALB connected to your ECS tasks running in bridge mode, it's going to be smart and use dynamic host port with ALB to route traffic to your different tasks running on the same EC2 instance. But you also have another networking mode called AWS VPC. In this case, each task is going to get its own ENI, private IP and security group. So that means that everything is going to be visible in the VPC flow logs. And this mode is compatible with EC2 instance mode or Fargate.

### ⏱️ [10:28 - 11:10]

And for Fargate, this is actually the only kind of networking mode that you have. So remember, in this case, each task is going to get its own network interface. If you have host, this is not represented as a diagram, but you use the instance network and none, no network. So at the exam, if the exam is asking you to get per task security group for your ECS tasks, think that the networking mode has to be AWS VPC. Okay. Next, for Amazon ECS, we have service auto scaling. So this allows you to automatically increase or decrease the desired number of tasks of your service. And so for it in the backend, the ECS service is going to leverage the Amazon, the AWS Application Auto Scaling service.

### ⏱️ [11:10 - 11:55]

So as a general fact, CPU and RAM are tracked as metrics in CloudWatch at the ECS service level. And so therefore we can set up target tracking to scale based on the target value of a specific CloudWatch metric, or we can set up step scaling, or we can set up schedule scaling, and so on. Just like you would do for an ASG, but this time for an ECS service. So even though you can auto scale your ECS service at the task level and it works really great, if that ECS service is not running on Fargate but it is running instead on EC2 instances, then you need to make sure you also auto scale your EC2 instances to add more capacity to your ECS cluster. Therefore, Fargate auto scaling is much easier to set up because serverless and we don't need to think about the underlying resources to run your auto scaling.

### ⏱️ [11:56 - 11:59]

I hope you liked it, and I will see you in the next lecture.
