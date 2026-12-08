# Exponential Backoff & Service Limit Increase

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 12 - AWS CLI, SDK, IAM Roles & Policies  
> **Bài giảng (Lecture):** 132  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19729346)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:58]

Okay, so now let's talk about AWS limits, or called as well quotas. So you have two types of limits. You have the API rate limits, which is how many times you can call an AWS API in a row. So for example, the DescribeInstances API for Amazon EC2 has a limit of 100 calls per second. And the GetObject on Amazon S3 has a limit of 5,500 get per second per prefix. So when we go over, we are getting into an intermittent error because we'll be throttled. And so we should use an exponential back-off strategy, and I'll describe this in the very next slide. And in case we are getting these errors consistently because we are having heavy usage of our application and we consistently go over these limits, then instead we should request an API throttling limit increase to make sure that we can, for example, issue more than 100 calls per second for DescribeInstances, maybe we need 300, okay?

### ⏱️ [00:58 - 01:43]

And so we would ask AWS for this. So this is for the API rate limits. And the other kind of limits we have is service quotas, which is service limits, which is how many resources we can run of something. For example, for your on-demand standard instances, we can run up to 1,152 virtual CPUs. And if you want to run more vCPUs in your accounts, then you can request a service limit increase by just simply opening a ticket. And you can request a service quota increase by using the Service Quota API as well to do this programmatically, okay? So we have API rate limits, and as well as service quotas for your resources. Now what did I say? If we get intermittent errors, then we should use exponential backoff.

### ⏱️ [01:44 - 02:27]

So when do we use exponential backoff? Well, when we get a ThrottlingException. And so this is an exam question. Anytime you see that there is a throttling exception, because we do too many API calls, usually the answer is to do exponential backoff. So if you're using the AWS SDK, then this retry mechanism is already included into the SDK behavior. But if you are using the AWS API as is yourself, then you are the one responsible for implementing the exponential backoff. So how does exponential backoff work? Well, we are trying the first request, say for one second, then we're going to double the time to wait until the next request, so two seconds maybe 'cause we're doubling.

### ⏱️ [02:28 - 03:02]

For the next retry, we're going to double again. So four seconds, and we double again. So for the next retry, we're going to go to eight seconds. And then for the next retry, we're going to go to 16 seconds. So the idea is with this exponential backoff, the more we retry, the more we wait. And so if many clients are doing this at the same time, the result of this is that there's going to be less and less load on your server, allowing your server to serve as many answers as possible. And this is the whole concept of exponential backoff. So that's it. I hope you liked this lecture and I will see you in the next lecture.
