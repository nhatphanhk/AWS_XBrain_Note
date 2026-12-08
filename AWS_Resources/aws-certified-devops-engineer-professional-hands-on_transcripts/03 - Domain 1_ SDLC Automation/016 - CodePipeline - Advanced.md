# CodePipeline - Advanced

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 03 - Domain 1: SDLC Automation  
> **Bài giảng (Lecture):** 016  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37858394)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So, let's have a few more slides on CodePipeline. So, the first one is around best practices of CodePipeline. So, in this example, we have one CodePipeline, one CodeDeploy, and from CodeDeploy, we do parallel deployments into multiple deployment groups. So, you would want to do this, for example, if you wanted to deploy into multiple environments at a time, or multiple deployment groups. So, instead of creating two CodeDeploy deployments, you would create one with multiple groups. There is also a way for you to speed things up in CodePipeline using parallel actions. So, if you have, for example, CodeCommit, and you want to run two kinds of build, or some build and some test, or whatever you want, then instead of having one after the other, if you specify the same RunOrder value, then they will be run in parallel.

### ⏱️ [00:49 - 01:34]

So, this is very helpful when building, for example, this is very helpful when deploying into multiple regions, and so on. Also, you can deploy to pre-prod before deploying to prod, and have a manual approval before deploying to prod. This is a very common pattern in CodePipeline. Any kind of events happening in CodePipeline are going to be detected in EventBridge. So, this is for any state's execution changes, or, for example, to intercept failures. So, if we have this CodePipeline and CodeBuild fails, we can, for example, intercept it in EventBridge, and then invoke a Lambda function to, for example, diagnose the code, or trigger an SNS notification to notify some users by email, for example.

### ⏱️ [01:35 - 02:20]

If you wanted to run an API call from CodePipeline, the best way for you would be to invoke, and to invoke, you would use Lambda functions, and Lambda functions can be invoked, and from there we can run whatever code we want, such as calling a REST API. There is no way to have CodePipeline directly do this, so invoking a Lambda function does extend the capability of CodePipeline by a lot. Also, if you wanted to start Step Functions, you can now do this thanks to the Invoke action. So, we can start a state machine within the pipeline. So, Step Functions allow us to do whatever we want, such as, for example, inserting items into a DynamoDB table, or starting a task in ECS, and having a graph, a workflow to show all these things happening one after the other.

### ⏱️ [02:20 - 03:06]

And so, it's possible thanks to Step Functions. Then we can, for example, once the Step Functions is executed to go and start a CodeBuild build, and, for example, CodeBuild could have a script to retrieve some value out of some DynamoDB table. Again, I don't have a precise example in mind, but it just gives you an idea of how we can combine Step Functions into a CodePipeline. And finally, well after CodeBuild, you deploy into CodeDeploy. There's also a way for you to do multi-region deployments with CodePipeline. So, it's actually the fact that any or many actions in your pipeline can be in different regions. So, for example, the use case for this would be to deploy a Lambda function through CloudFormation into multiple regions, all from one CodePipeline.

### ⏱️ [03:06 - 03:51]

So, to make this work, it's very important for you remember that S3 artifact stores must be defined for your CodePipeline for each region where you have actions. So, artifact stores is where the artifacts of CodePipeline are being stored. And, of course, we know there's one for your main CodePipeline wherever it is located. But in case you have actions in multiple regions, you must define these artifact stores. So, if you are doing so, then, of course, your CodePipeline service role must have read and write access into every artifact buckets to be able to read and write the artifacts. And if you're using the console to define your CodePipeline, by default you're going to be using the default CodePipeline buckets.

### ⏱️ [03:51 - 04:41]

So, they're the ones that are shown in the bottom graph. But if you are using, for example, the CLI, or the SDK, to create your CodePipeline, then you must create these artifact buckets ahead of time, and make sure CodePipeline has proper permissions. Very important for you to understand this. And then the magical thing is that whenever we have a cross-region action, we just reference the input artifacts we want, and CodePipeline is going to automatically copy them from one region to the next, which makes it super easy to configure the cross-region actions. To make this a little bit more simple, and a bit more clear, I have created a diagram. So, let's assume we want to deploy a Lambda function into two regions. The way we're going to do this, is that first of all, we define our CodePipeline, we have multiple regions, so we will have multiple artifacts store.

### ⏱️ [04:41 - 05:25]

The first one is eu-west-1, this is where our pipeline is located. So, the code is in CodeCommit, it gets sent to CodeBuild, and CodeBuild is going to build our code, and also create the output yaml file that will be used by CloudFormation to deploy the Lambda function. And so, because we are deploying into multiple regions, we need to create multiple templates to make sure we have one template per region we're deploying to. So, once this template is done, then we can have a CloudFormation action in the region of our pipeline, which is going to reference as an input the template we have created from before from CodeBuild, and deploy a Lambda function. So far so good. This is just a normal pipeline we've seen in one specific region.

### ⏱️ [05:25 - 06:23]

But because we are deploying cross region, we can also define a CloudFormation action in another region. So, this one is us-east-2. And so, because we have a multiple regions now for CodePipeline, we must create an artifact store in us-east-2 as well, an S3 bucket. And this artifact store is going to get the input artifacts copied automatically by CodePipeline so that, for example, my template us-east-2 file, is copied, and then what's going to happen is that CloudFormation is going to take that file as an input, and then use that file automatically from the correct artifact store. So, from a configuration perspective, we just told CodePipeline to define a CloudFormation action in another region, and that the input artifact was this template-us-east-2.yaml, the location of which is going to be automatically handled and copied behind the scenes by CodePipeline.

### ⏱️ [06:23 - 06:34]

And so, therefore, a Lambda function in another region will be deployed. And that's it. So, now you know more advanced concepts for CodePipeline. I hope you liked it, and I will see you in the next lecture.
