# Lambda and CloudFormation - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 299  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26101828)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So in this lecture we're going to create a CloudFormation template upload it that will create a Lambda function for us. So let's open the lambda-cloudformation and lambda-xray.yaml and let's have a look at this CloudFormation template. So first of all, we see that there are three parameters available to us. The S3 Bucket parameter, the S3 Key parameter and the S3 object version parameter. And these will be helpful to tell CloudFormation where to get the function zip from in Amazon S3. Next we create resources. And the first resource we create is a Lambda execution role. So it's an IAM role. There is a policy document which allows Lambda functions to assume this IAM role as well as the policy itself. And the policy contains multiple statements.

### ⏱️ [00:43 - 01:24]

The first one is actions on CloudWatch logs. The second one is action on X-Ray to be able to send traces to X-Ray and finally some allow operations on S3, Get star and List star to be able to read from Amazon S3. Next the function itself, Lambda with X-Ray. So it's a function in which we have to specify the handler, so index.handler the role which is the Lambda execution role ARN that we get and retrieve thanks to this interesting function get attributes that will get gotten from this Lambda role right here. The code itself, which is having three inputs the S3 bucket, the S3 key and the S3 object version.

### ⏱️ [01:24 - 02:18]

And all of these are references to the parameters we have specified at the beginning of the templates. Okay so we are good to go with this. The runtime is nodejs14.x, the timeout is 10 seconds. And then we enable X-Ray by having tracing config mode active. So as we can see, the entire configuration of our Lambda function can be done through CloudFormation which is really awesome. So next we need to just set up things to run these CloudFormation templates. So the first thing is that we can go into Amazon S3 and I need to create a new bucket. So let's create a bucket and I call this one S3 CloudFormation Lambda Demo Stephane and in the same region, as I am with my Lambda functions and I will enable bucket versioning so that we have a bucket so we have an object version necessary for uploading this file through CloudFormation.

### ⏱️ [02:18 - 03:06]

So, okay. So we're good to go. We create this bucket. It has versioning enabled and I need to just go in it. So let's open this CloudFormation buckets right here and I need to upload my function.zip. So if you're going to go to CloudShell or wherever you were having this, let's go into the Lambda folder and have created a function.zip file. So let's just get the full path to it and I'm going to download it. So I copy this, I do actions, download file and I copy the entire path to my function.zip within my CloudShell environment. So I download this file. And now the file has been downloaded. So now I can reuse this function.zip and I can just directly upload it into my S3 buckets.

### ⏱️ [03:06 - 03:47]

So it's going to be uploaded upload and we're good to go. So now we are able to reference this function.zip directly from our CloudFormation template. So very good, now let's go into CloudFormation. So let's open the CloudFormation Console. And create a stack. The template is ready and I will upload the template and I will choose the template from before. So let's take the code, go into the lambda section lambda-cloudformation and lambda-xray.yaml. Okay. So next I click on next.

### ⏱️ [03:48 - 04:45]

This stack name is demo LambdaCF. And now we need to specify three parameters the buckets parameter the S3 key parameter and the object version. So the bucket name is right here. So let me copy this and paste it. The key is the name of the zip file so function.zip and the object version I can get by just clicking on the object. And because we have enabled versioning before on the buckets the object version should be somewhere around here versions in here, and here is the object version which I will just copy like this and then paste it here. Okay so everything looks good here. And then I'm going to click on next and I will scroll down, click on next and then acknowledge the fact that CloudFormation will create an IAM role for us, which is necessary for our Lambda function and then create stack.

### ⏱️ [04:45 - 05:32]

So my stack creation is in progress and I'm going to wait for it to be done. Okay so my CloudFormation stack is now completed. So my Lambda function was created. So if we go back into Lambda, refresh this I have now nine functions and this one was created by CloudFormation. So really cool though. As soon as we open this function we get an information message. This function belongs to an application because there was an integration between CloudFormation and Lambda that was detected by the Lambda console. So it knows that it is managed by a CloudFormation template. And so, as you can see the function zip was uploaded correctly and then you could test your function as with a simple events, click on create and then test. And obviously the function would succeed because it has the necessary permissions and it returns a list of the buckets.

### ⏱️ [05:32 - 06:04]

And if you took your time and went into the X-Ray console you should see the X-Ray traces as well appearing. Thanks to the integration we have with X-Ray. As we can see, if we go to configuration we can see that active tracing is enabled for our Lambda function. So that's it. You can just leave things as is or if you wanted to clean up, you could take this stack and then delete it to clean up the Lambda role as well as the Lambda function within your accounts. But that's it for this lecture. We've seen a lot of different moving parts in here, but really cool. I will see you in the next lecture.
