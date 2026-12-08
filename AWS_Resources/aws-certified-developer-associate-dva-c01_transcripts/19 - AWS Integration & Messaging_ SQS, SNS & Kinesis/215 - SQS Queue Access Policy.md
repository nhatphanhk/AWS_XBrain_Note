# SQS Queue Access Policy

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 19 - AWS Integration & Messaging: SQS, SNS & Kinesis  
> **Bài giảng (Lecture):** 215  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/26101944)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:53]

Now let's talk about SQS Queue Access Policies. And there are two good use cases for SQS Queue Access Policies. They're similar to S3 Bucket policies in terms that they are resource policies, so JSON IAM policies that you're going to add directly onto your SQS Queue. So the first use case is to allow cross account access. Say you have a queue in an account and another account needs to access that queue. Maybe it has an EC2 Instance. So for that EC2 Instance to be able to poll message across accounts, what you need to do is to create a Queue Access Policy that looks like this, and you attach it to the SQS Queue in the first account. What this Queue Access Policy will do is that it will allow the principal of AWS to be 111122223333, which represents the account on the right hand side on the SQS ReceiveMessage on this resource right here.

### ⏱️ [00:54 - 01:52]

So this Queue Access Policy is really what will allow your EC2 Instance to poll from the Queue in another account. Another use case for Queue Access Policy is for example, when you have an S3 Bucket, and it will publish event notifications to an SQS Queue. So for example, you upload an object into an S3 Bucket, and what you want is to get automatically a message sent to the Queue. As you can see the SQS Queue, will need to give permission to the S3 Bucket to write a message to it. And therefore we need to create our own SQS Queue Access Policy that looks like this. And if you look at the details for example, the action is sqs:SendMessage, the principal, AWS star, so from any account, as long as the condition is that the SourceArn of the bucket represents the S3 Bucket named bucket1, and that the SourceAccount needs to be the account owner of the S3 bucket.

### ⏱️ [01:52 - 02:43]

So once you have this, then the S3 bucket is allowed to write to an SQS Queue. That's something important because the exam will test you on, for example, what is needed to write to an SQS Queue for cross account access or for publishing S3 event notifications. So there you have it. So let's create a queue and set up an SQS Queue Access Policy. So I'll call this one events from S3, because we're going to set up an S3 event notification to go into this SQS Queue. I will keep everything else as the default. And as we can see, the SQS Access Policy is here. And so here we can define what kind of services can send data into our SQS Queue. So if we choose the basic method, then we can select only the queue owner to send data into our SQS Queue which would represent this, or we can select only the specified accounts, IAM users and roles specified right here.

### ⏱️ [02:43 - 03:28]

So this is one that you get cross accounts access for who can send messages to the queue. We have the same dialogue for who can receive messages from the queue. Okay. But this is not going to help us for Amazon S3. Or we can do advanced and write our own Queue Access Policy for this. So in the meantime, I'm just gonna choose Basic. Show you that things don't work in the beginning, and then we're going to modify it and then see that things will work afterwards. So we're going to create this queue right here and I'm going to go now into Amazon S3, okay? And I'm going to create an S3 Bucket. And from that S3 Bucket, set up event notification to send data into our SQS Queue. So let's create a bucket I'll call it Demo SQS queue access policy.

### ⏱️ [03:31 - 04:10]

And I will click on create bucket. Okay. So here it is. Then I'm going to go into Properties, scroll down, find our event notifications. And I'm going to create an event notification. I'll call it new objects and for all prefix all suffix and for event types, we're gonna choose All objects create events. So perfect. Scroll down, and the destination is going to be an SQS Queue. We need to choose from the Queue, so we find EventFrom S3, click on Save changes.

### ⏱️ [04:14 - 04:57]

And as we can see, we get an error because right now it is unable to validate the following destination configurations. So what we need to do is to go into this access policy and we need to modify it to allow our S3 Bucket to write into our SQS Queue. So for this, we can go directly into the documentation and see if we can find this policy for us. So we'll just do a simple Google. So S3 event into SQS access policy. And this should give us access to what we need. So, okay, perfect. We have event notifications. And then I'm going to go into Amazon SQS.

### ⏱️ [04:57 - 05:47]

So granting permissions. Here we go. Configuring SQS and SNS. And then we're going to add this. And here is the policy document that we need to set up for our SQS Queue. So I'm going to copy it, edit this, and I'm going to paste it. And so we need to change to have the queue ARN. So let me just do a small, dirty edit right here. But the resource queue ARN I have to copy from here and paste it there. Okay. And then we need to say that the condition is that ArnLike, the source bucket has to be named just like our source bucket, so let's find the name of our source bucket right here, that we will copy into this policy.

### ⏱️ [05:48 - 06:31]

And the SourceAccount owner is the account we have right now. So I'm going to go right here, find my account ID which is right here, copy it and paste it. So this policy, and I need to delete the old one. So this policy allows our S3 Bucket to send a message into our SQS Queue. Fairly good. We'll save this. And it is not valid JSON because I'm missing a comma. Click on save. And here we go. So now with this new policy, let's see if we can save our event notification. And yes we can. So this was completed successfully.

### ⏱️ [06:32 - 07:08]

And actually if you go into Amazon SQS and you're going to send and receive messages, there's one message that is available, we can poll for it, look at it and see that the test event was sent by Amazon S3 into our SQS Queue. So that's it, really for this hands-on we could, if we wanted to upload a message, upload a file into Amazon S3 and see it into SQS. But what I want to show you here is that the fact that by modifying an access policy, we did provide access from our S3 Bucket into our Queue, and this is the effect we wanted. So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
