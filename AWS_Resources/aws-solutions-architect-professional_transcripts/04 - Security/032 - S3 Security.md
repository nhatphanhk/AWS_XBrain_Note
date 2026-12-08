# S3 Security

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 04 - Security  
> **Bài giảng (Lecture):** 032  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18287528)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:57]

Now let's get into S3 security. And first of all, we're going to look at S3 encryption. So many encryption schemes you need to know. First of all, SSE-S3 which allows you to encrypt S3 objects using keys handled and managed by AWS. And this is the default for all new objects since January 2023. Then we have SSE-KMS, where you leverage the KMS service to manage your encryption keys. Why would you do this? Well, first of all, any API call that is done through SSE-KMS will appear as an API call in KMS, and therefore, your key usage appears in CloudTrail, which is very helpful for audit purposes. The second thing is that it's a very good security in case your bucket is made public, because even if a bucket is made public, or an object is made public, and that object is encrypted with SSE-KMS, then it can never be read because a public anonymous user cannot have access to your KMS key.

### ⏱️ [00:57 - 01:44]

Finally, if you do upload objects with the SSE-KMS encryption scheme, you need to make sure that you have access to the IAM permission, kms:GenerateDataKey, because this is how the data key is being used to upload that object specifically. Then you have DSSE-KMS, which is a dual layer encryption with KMS key. So you encrypt twice. This is only needed when you need to have strict compliance requirements. You also have SSE-C. So, in that example, we want to manage our own encryption keys, but we pass them on to Amazon S3, and the encryption is done server side. Or, if you prefer to manage your own encryption keys and also do the encryption client side, then you use client-side encryption, and therefore you encrypt and you decrypt your data client side.

### ⏱️ [01:45 - 02:27]

Finally, if you use Glacier, all the data is going to be by default AES-256 encrypted, and the key will remain under the control of AWS. And in case you change the default encryption on Amazon S3, this will apply only to the new objects. In that case, you need to use S3 batch operations to re-encrypt the old ones to the new encryption mechanism. So first, we use S3 batch, and this will allow us to perform bulk operations on existing S3 objects in a single request. And for example, what we want to do is to encrypt unencrypted objects. To get the list of all the objects we must encrypt, we must first get the list of all the objects and their associated metadata.

### ⏱️ [02:27 - 03:15]

And for this we use S3 inventory and there is a field called encryption status in the optional fields we can use. Then we want to filter that list and only return unencrypted objects. So for this, we can use Amazon Athena. And then finally, while these things together, we'll be able to encrypt everything. So to summarize, we have S3 inventory giving us an object list that we filter with Athena, and then we send that object list into our S3 batch service to do encryption of all the objects and get them processed. Now you must note that to be able to encrypt all the objects, of course the S3 batch operations job must have access to the S3 bucket and of course the KMS key to perform that encryption. Now, you also have encryption in transit, and in that case Amazon S3 will expose two endpoints.

### ⏱️ [03:15 - 04:08]

You'll have the HTTP endpoint, which is non-encrypted, and that's not the default one your client uses, and the default one used by your client is the HTTPS endpoint to guarantee that you have encryption in flight using SSL or TLS certificates. So you can use whatever endpoint you want, but of course HTTPS is recommended, and it is actually mandatory if you want to use the SSE-C encryption scheme. Finally, if you wanted to force your users to use HTTPS, then you would use a bucket policy, and you would use the condition on the aws:SecureTransport condition. And we're good to go with encryption in flight. Next, we have events in S3 buckets, and so there are multiple ones. The first one is S3 access logs, which will give you a detailed record of all the requests that are made into a bucket, and it might take hours to deliver and it might be delivered to another S3 bucket, and it might be incomplete.

### ⏱️ [04:08 - 05:07]

This is from the documentation, this is best effort, but still a really good access log to get into S3. S3 event notifications now, which is to retrieve notifications whenever certain events happen in your buckets. For example, new objects are being created, objects are being removed, objects are being restored, or there is a replication event happening, and the destinations of these S3 events can be SNS, SQS queue and Lambda. And so, typically, these S3 event notifications are going to be delivered within seconds, but it can sometimes take a minute or two, and you will receive a notification for every single object if you have enabled versioning on your S3 bucket. But if somehow you haven't enabled versioning, and in the very rare occasion that you're doing two writes at the same time on the same object, then you may receive just one notification and not two, and that is outlined in the documentation, but, for the rest, you will receive a notification for every single object inserted into your S3 bucket.

### ⏱️ [05:08 - 05:53]

Now, for Trusted Advisor, check the bucket permissions. So this will be helpful, for example, to know if your bucket is being public. And you have Amazon EventBridge where you need to enable CloudTrail object-level logging on S3 first and then the target of Amazon EventBridge could be Lambda functions, SQS, SNS, etc. Next, S3 security, how do you secure a bucket? Well, first you have user-based security where you have IAM policies, and by setting up an IAM policy on one of your users, you allow it to access a specific bucket. And you have resource-based policy, which is bucket policies, so this is bucket-wide rules for the S3 console, and we've seen that it's very helpful when we have cross-account access, because it allows the account who wants to access the S3 bucket not to assume a and give up its permissions.

### ⏱️ [05:54 - 06:42]

Then we have object-ACL, finer-grained, and finally bucket access control list, which is less common, and the exam probably will not talk to you about the ACLs, only talk about the S3 bucket policies because this is the way forward for the exam. Okay, now let's talk about the S3 bucket policies in details. So you should use an S3 bucket policy in order to grant public access to the bucket, or force objects to be encrypted at upload, or grant access to another account, cross-account access, and you can get conditions on many different things, and this is very important to remember those. The first one is SourceIP. So this allows you to have a condition on the public or elastic IP. And we have a second one called VpcSourceIp, which allows you to get a condition on the private IP, but only if you are using a VPC endpoint.

### ⏱️ [06:43 - 07:29]

But there is another option. It's called SourceVpc or SourceVpc Endpoint. And this is when you define a VPC endpoint, we saw this in the next slide or the one after, and this is very helpful when you have a private access to your S3 bucket and you want to say, okay, only IPs coming from this VPC endpoint or this VPC are allowed. But again, this is not by IP, this is by VPC or VPC endpoint. Okay. Then we have CloudFront origin identity. So it's possible to have a condition on saying only a CloudFront distribution with an origin identity is able to access my S3 bucket policy. And finally, you can have conditions on multifactor authentication. If you want to see many different S3 bucket policies, please use this link and have a look, learn a little bit more, if these are not very familiar for you.

### ⏱️ [07:30 - 08:20]

So now pre-signed URLs, what are those? You can generate pre-signed URLs using the SDK or the CLI. And this is for downloads or for uploads, they are both valid. And the idea is that you sign these URLs with your IAM credentials. And so whoever has this pre-signed URL has the exact same right that you were given when you created that pre-signed URL. It's valid for a default of one hour, but you can change the timeout with the expires-in arguments, and users will inherit the permission of the person who created or generated the URL for get or put, GET is for download and put is for upload. So when we use pre-signed URLs? We would use them, for example, if we want to allow login users to only download a premium video on your S3 buckets on demand, or allow an ever-changing list of users to download files by generating URLs dynamically.

### ⏱️ [08:21 - 09:08]

Also, if you want to allow a user to upload a file temporarily to a very precise location in your bucket, and then make sure they don't have any rights after this. Okay, so now let's talk about VPC Endpoint gateway for S3. So let's say you have a VPC and, in it, you have an EC2 instance, it's in the public subnet, and it wants to access an S3 bucket. Now the S3 bucket has a public access and, therefore, you need to go through an internet gateway for the EC2 instance to get a public IP, go through the internet gateway and then get access through the public internet to the S3 bucket. Now, the S3 bucket can have a bucket policy, and we can filter, the have a condition for the bucket policy by using aws:SourceIp, and this must be a public IP or an elastic IP, which are public by the way.

### ⏱️ [09:08 - 09:54]

That's option one. Option two is we have an instance in a private subnet, and we want to access the S3 bucket policy. Now, there's a way where we could have this private instance go through a NAT gateway in this public subnet, go through the internet gateway and then go through the public route. So it will go like this up and then right, but there is a better way, right? Because here you go through the public internet, and you access your bucket publicly. Another way to do this is to use a VPC Endpoint gateway. And you define this VPC Endpoint gateway, and then all the traffic remains on the AWS network. It stays private. And now the idea is that you can access your S3 bucket directly through this VPC endpoint, and if you wanted to use an S3 bucket policy, you could have two conditions.

### ⏱️ [09:54 - 10:39]

The first one is aws:SourceVpce, where you can specify one or a few VPC endpoints that is allowed to go through to these buckets, or aws:SourceVpc to encompass all the possible VPC endpoints that belong to a specific VPC. And so these would be the two very important conditions to remember for your S3 buckets. Number one is SourceIP, which is for public IP, and the second is SourceVpc or SourceVpce, when you have a VPC endpoint to access your S3 bucket. I hope that makes sense and I hope this diagram is something that sheds a lot of light on these S3 bucket policies and networking conditions. Okay, finally, for S3 security. So let's talk about object locks and Glacier Vault Lock. So they're very similar.

### ⏱️ [10:39 - 11:22]

S3 object lock allows you to adopt a WORM, so write once, read many model, which is to block an object version deletion for a specified amount of time. So you have the certainty that will never, ever, ever be deleted. It's the same for Glacier Vault Lock, where you adopt the same model, and you lock the policy for future edits, so that it can no longer be changed and any object put into Glacier will never ever be deleted, which is extremely helpful if you have compliance and data retention requirements, and need to prove these to auditors, then it's a great way to show that, because you've set up an object lock or a Glacier Vault Lock, then the object will never ever be deleted. So very simple, take an object, put it in a vault and lock that vault, and the object can never ever be deleted.

### ⏱️ [11:23 - 12:06]

Now, there is the same option or something similar at least for the S3 buckets, but it's a bit more complicated. So for enabling S3 object lock, you must first enable versioning. And again, it allows you to adopt a WORM model, okay? But this time it's not a lock policy at the whole S3 bucket level. It is a lock you can adapt for each and every object within your bucket. So you can do an object lock on a single object. And the idea is that thanks to an S3 object lock, you want to block a specific object version to be deleted for a specified amount of time. So we have two retention modes.

### ⏱️ [12:06 - 12:54]

And the first one is the compliance mode. The compliance mode looks a lot like what we had for S3 Glacier Vault Lock. So the idea is that the object versions cannot be overwritten or deleted by any user, including the root user. So that means that once you are in compliance mode, no one can change anything. And also the retention modes themselves cannot be changed and the retention period cannot be shortened. So it's when you want to be super compliant. But if you want to be a bit more flexibility you have the governance retention mode. So in this case, most users cannot overwrite or delete an object version or alter its lock settings. But some users, the admin users, have special permissions and that's given through IAM and they can change the retention or delete an object directly.

### ⏱️ [12:54 - 13:38]

So compliance is very strict as a retention mode. Whereas governance is a bit more lenient and some users have admin powers and can change a few things. Now, in both these modes you have to set a retention period. That means that you can either apply the compliance or the governance mode with a retention period to say that you want to protect the object for a fixed period of time. And that period of time can be extended, if you wanted to. Now, there is one more thing you can do with the S3 Object Lock, it's to pull the legal hold on an object. So this is different from what we saw. So legal hold protects any object on your S3 bucket indefinitely and that's independent from the retention period.

### ⏱️ [13:38 - 14:22]

So once you place a legal hold on an object think of like, oh, this object is very important. We need to use it in a trial. Let's place a legal hold on it. Then the object is protected forever regardless of what retention mode and retention period you set on it from before. And then someone who has the IAM permissions S3 PutObjectLegalHold has the option to take any objects and put legal holds on them or to remove them. So this is a flexible mode where you can say, hey, when someone wants to protect an object an admin, they use the PutObjectLegalHold permission. And then once, for example, a legal investigation is over then it gets removed again using this PutObjectLegalHold IAM permission.

### ⏱️ [14:22 - 14:31]

Okay. So you need to know the differences of the S3 object lock going at the exam. So I hope you liked it. And I will see you in the next lecture.
