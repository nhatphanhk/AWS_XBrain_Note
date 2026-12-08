# Lambda and CloudFormation

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 298  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/15300288)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So we can use CloudFormation to upload Lambda function. And so the way we do it, we have two ways. Number one is inline. And so we would define our Lambda code inline of our CloudFormation templates. So as you can see in this screenshot, the code of my Lambda function is right here, so that is possible. This is for very simple functions. We use the Code.ZipFile property but the thing is with this inline function, we can not include function dependencies. So this is just for very simple use cases where you want your Lambda function code without dependencies to be in your CloudFormation template. The other way to do it is to use a zip file and do it through S3. So this is what the CloudFormation template would look like and we'll look at it in the hands-on right now. And so for this, we must store the Lambda function zip in Amazon S3.

### ⏱️ [00:47 - 01:36]

You must refer the S3 zip location in the CloudFormation code. It could be the S3Bucket attribute, the S3Key which represents the full path to your zip in S3, the S3ObjectVersion if you have a version bucket and this is recommended in case you overwrite a file. And so if you somehow update the code in S3 but you don't update either S3 buckets, S3 key or S3ObjectVersion in your CloudFormation templates, then CloudFormation will not update your function. And this is why versioning is recommended because if you enable versioning and you overwrite the file and you specify a new S3ObjectVersion then CloudFormation will pick up the change and update your Lambda function. Finally, if you wanted to deploy a Lambda function through CloudFormation in multiple accounts, say you would have an account which contains an S3 bucket with your Lambda code.

### ⏱️ [01:36 - 02:20]

Now you want to deploy this Lambda code into account two and account 3. So how do we do this? Well, first of all, we need to launch CloudFormation in account two and the S3 bucket is going to be referencing is the S3 bucket in account 1. Now you need to ask yourself, how do we make sure that account 2 has access to the Lambda code in account one? Well, we can use a bucket policy and a bucket policy on the S3 buckets in account 1 should allow CloudFormation to access the code. But also we can define an execution role on your CloudFormation service for the template itself which will allow to get and list to the S3 bucket in account one.

### ⏱️ [02:21 - 02:55]

And the two things combined is going to allow CloudFormation to retrieve the code from the S3 bucket, and therefore create your Lambda function. And similarly, if we have an account 3, with a bucket policy on account one, and an execution role in account 3, we are able to read the code from the S3 buckets and access the code and deploy a Lambda function in account three. So just a bit of security around it you need to know, but it should all make sense, it's just a matter of putting things together. So that's it for this lecture, I hope you liked it and I will see you in the next lecture
