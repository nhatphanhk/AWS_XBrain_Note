# CodePipeline Multi Region & Cross-Account

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 17 - Other Services  
> **Bài giảng (Lecture):** 204  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881959)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

There's also a way for you to do multi-region deployments with CodePipeline. So, it's actually the fact that any or many actions in your pipeline can be in different regions. So, for example, the use case for this would be to deploy a Lambda function through CloudFormation into multiple regions, all from one CodePipeline. So, to make this work, it's very important for you to remember that S3 artifact stores must be defined for your CodePipeline for each region where you have actions. So, artifact stores is where the artifacts of CodePipeline are being stored. And, of course, we know there's one for your main CodePipeline wherever it is located. But in case you have actions in multiple regions, you must define these artifact stores.

### ⏱️ [00:45 - 01:38]

So, if you are doing so, then, of course, your CodePipeline service role must have read and write access into every artifact buckets to be able to read and write the artifacts. And if you're using the console to define your CodePipeline, by default you're going to be using the default CodePipeline buckets. So, they're the ones that are shown in the bottom graph. But if you are using, for example, the CLI, or the SDK, to create your CodePipeline, then you must create these artifact buckets ahead of time, and make sure CodePipeline has proper permissions. Very important for you to understand this. And then the magical thing is that whenever we have cross-region action, we just reference the input artifacts we want, and CodePipeline is going to automatically copy them from one region to the next, which makes it super easy to configure the cross-region actions.

### ⏱️ [01:38 - 02:33]

To make this a little bit more simple, and a bit more clear, I have created a diagram. So, let's assume we want to deploy a Lambda function into two regions. The way we're going to do this, is that first of all, we define our CodePipeline, we have multiple regions, so we will have multiple artifacts store. The first one is eu-west-1, this is where our pipeline is located. So, the code is in CodeCommit, it gets sent to CodeBuild, and CodeBuild is going to build our code, and also create the output yaml file that will be used by CloudFormation to deploy the Lambda function. And so, because we are deploying into multiple regions, we need to create multiple templates to make sure we have one template per region we're deploying to. So, once this template is done, then we can have a CloudFormation action in the region of our pipeline, which is going to reference as an input the template we have created from before from CodeBuild, and deploy a Lambda function.

### ⏱️ [02:33 - 03:18]

So far so good. This is just a normal pipeline we've seen in one specific region. But because we are deploying cross region, we can also define a CloudFormation action in another region. So, this one is us-east-2. And so, because we have multiple regions now for CodePipeline, we must create an artifact store in us-east-2 as well, an S3 bucket. And this artifact store is going to get the input artifacts copied automatically by CodePipeline so that, for example, my template us-east-2 file, is copied, and then what's going to happen is that CloudFormation is going to take that file as an input, and then use that file automatically from the correct artifact store.

### ⏱️ [03:18 - 04:07]

So, from a configuration perspective, we just told CodePipeline to define a CloudFormation action in another region, and that the input artifact was this template-us-east-2.yaml, the location of which is going to be automatically handled and copied behind the scenes by CodePipeline. And so, therefore, a Lambda function in another region will be deployed. So how do we do cross-account deployments with CodePipeline? Well, the idea is that you want from a tooling account to deploy to dev, staging, and prod accounts without sharing access keys. So does it work? Well, in the tooling account, we're going to have our pipeline, and then the S3 artifact bucket and the target accounts are going to have a deploy role that is trusting the pipeline's role so that the pipeline can assume the role that it needs.

### ⏱️ [04:07 - 04:48]

And then thanks to these temporary credentials, it's going to be able to run actions on all the other accounts, for example, run CloudFormation. On top of it, you need to have a customer-managed KMS key plus a bucket policy that will let the target roles read the artifacts within the tooling account. And of course, if you want to deploy to prod, you could, for example, add a manual approval step before deploying. This way, you make sure that the dev and the staging accounts do act as you want before doing a final deployment. All right, and that's it. So, now you know more advanced concepts for CodePipeline. I hope you liked it, and I will see you in the next lecture.
