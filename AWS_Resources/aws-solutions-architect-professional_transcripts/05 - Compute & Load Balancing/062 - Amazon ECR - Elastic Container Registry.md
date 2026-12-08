# Amazon ECR - Elastic Container Registry

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 05 - Compute & Load Balancing  
> **Bài giảng (Lecture):** 062  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/34783186)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now let's talk about Amazon ECR. So the Elastic Container Registry is used to store and manage Docker images on AWS. And you have two kinds of repositories, you have the private and the public repositories. By the way, there is a whole repository you can see called gallery.ecr.aws, that has public images you can get. So you have an ECR repository, and for example, you have two Docker images, A and B and then you have an ECS cluster. And the instance is going to have a role that allows it to pull images from the ECR repository and therefore start containers on it. So the ECR is fully integrated with ECS in terms of pulling Docker images and the access to ECR is controlled through IAM.

### ⏱️ [00:46 - 01:31]

So in case you have any permission errors, you need to check the policies. Now, ECR has many features. We'll see those in a bit. We have vulnerability scanning, versioning, image tags, image lifecycle, and so on. So some features you must know, for example, is the cross-region replication. So this applies to the ECR private registry and it supports both cross-region and cross-account replication. And it's only the images pushed after the rule is created that will replicate, not the old ones. So you need to re-push the old one if you want them to replicate as well. Any policies on your registry is not copied for this. If you want to copy them you use the repository creation templates to migrate those over as well. So let's take an example. Say you have a pipeline to build images from CodeBuild.

### ⏱️ [01:31 - 02:13]

So CodeBuild will run container, will build images and will register and push these images to Amazon ECR. Then from ECR, if you've set up cross-region replication these images are going to be replicated directly into other regions. The advantage is that you don't have to rebuild these images into other regions and you can start launching, for example, your tasks on ECS from other regions as well, giving you a global application. Another feature is the image scanning. So Amazon ECR creates containers and it's important to scan these containers to look for vulnerabilities. So they can be either manual scan or automatic scan with scan on push.

### ⏱️ [02:13 - 02:56]

So whenever you push an image into your ECR repository then the image is going to be scanned. Now you have two types of scan. You have the basic scanning that looks for common vulnerability. So we push an image into ECR. ECR is going to scan the image through its service itself and then the results in case, for example, you have vulnerabilities. They can be triggered and sent as events into EventBridge. That's for the basic scanning. And then you have enhanced scanning, and that actually leverages the Amazon Inspector service, and it's going to do more than just looking for common CVE is going to look for operating system and programming language vulnerability. So it's a deeper scan, it's enhanced scanning.

### ⏱️ [02:56 - 03:43]

It happens on push or continuously. And your images can be re-scanned whenever new CVEs, new vulnerabilities will appear. You can also filter which repository will get scanned. For example, only prod is going to be continuously scanned and it will show which images are running actually on ECS or EKS. So you can fix and redeploy those first in case you find vulnerabilities. So again, we push an image into ECR but this time the Inspector service is going to scan our image. And then in case we have any results of that scan, it's going to be in EventBridge. But this time the trigger service is Inspector, it's not ECR. Also, you can view the scan results directly from the AWS console for both types of scanning.

### ⏱️ [03:44 - 04:26]

So let's have a look at a solution architecture so that we never deploy an image that has critical vulnerabilities. So we use CodePipeline and the idea is that using CodeBuild, we build and push an image to Amazon ECR. And Amazon ECR will do a scan on push. And so therefore we need to have a new step in our CodePipeline with CodeBuild that will wait for the scan to complete and then read the findings. So this is some code we have to write, but they will check the API of ECR. And then, in case it finds critical or high security findings in Amazon ECR, the build is going to fail, and so the pipeline will stop. And if the image is clean, then we can keep on deploying our thing to ECS or EKS.

### ⏱️ [04:27 - 05:15]

What about an architecture for a central registry for all accounts for ECR? The idea is that many accounts need to have the same approved image without copying them everywhere. So we create a shared services account in an organization that's going to have one ECR registry. So we build and we scan one. So our CodeBuild is going to push our images into Amazon ECR there. And then we're going to create a repository policy that's going to be resource-based. They will let anyone from our organization pull using the condition AWS PrincipalOrgID. And so any workloads in other accounts for your ECS task or your EKS nodes can pull cross-accounts. And so therefore, once the registry policy is set to allow cross-account and cross-region, we're good to go.

### ⏱️ [05:15 - 05:31]

And this policy would also be needed for anything where we want to replicate our ECR across accounts. So we would need to also have a registry policy to allow cross-account or cross-region replication. All right? Okay, so that's it for Amazon ECR. I hope you liked it and I will see you in the next lecture.
