# AWS Final Cleanup

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 32 - AWS Final Cleanup  
> **Bài giảng (Lecture):** 438  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/11851498)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now we are done with all the hands on, and congratulations, this is a lot of things we just saw. What we need to do now is to just clean up our entire AWS so we don't overpay, and it's always best practice to clean up. So for you, you need to be a bit methodical. You need to go over the regions you've been into, so for me it's been Paris and it's been US East, North Virginia. And what I have to do is go over all the services and see what we've used or not. I think now is a great time as well, to figure out and look at what you learned, so let's go by one by one. EC2 for sure you should look at it, and make sure to delete any remaining instances or the scaling group load balancers that you have. Lambda, we need to delete all the Lambda functions, they don't cost you anything if they stay there but it's always best practice to clean up after yourself.

### ⏱️ [00:43 - 01:27]

Beanstalk, you need to make sure you remove all your applications you've created, as well as the environments. S3 you need to look at your buckets, make sure you don't have any left over buckets or files too big. You're not going to pay for S3, again it's for a free tier, but it's always good to clean up. RDS, delete your database you created, DynamoDB make sure you delete all your tables, indexes, etc. And make sure that your total capacity does not go over 10, otherwise after 10 RCU and 10 WCU you're going to go over budget and start paying for DynamoDB. In terms of migration, we haven't used it. For VPC you can go in Route 53 and delete things that you have there. But remember you've paid for domain maybe, so you won't be able to get your money back for this. API Gateway, make sure you remove all the APIs we've created. I believe there were three APIs.

### ⏱️ [01:28 - 02:16]

In terms of developer tools, we've seen CodeCommit, CodeBuild, CodeDeploy CodePipeline, so all these things can be removed and you should look at it. CloudWatch we've set up multiple alarms, events, dashboards, so make sure you clean that up. CloudFormation is great, because to just clean up CloudFormation you click on a CloudFormation stack, right click, delete, and you're done. Then in terms of Systems Manager, we have created some few parameters, so we can also remove them from there. We haven't seen any Media Services nor Machine Learning nor Analytics. Oh yes, we've seen Kinesis, I don't know why they put it in Analytics, but we've definitely seen Kinesis, so make sure you delete any Kinesis stream you have, they are very expensive and they are not in the free tier. In terms of security, we have Cognito we've used, and we've also used IAM, although I would suggest you delete IAM stuff last, because everything depends on IAM.

### ⏱️ [02:16 - 02:59]

We haven't used any Mobile Services nor AR. In terms of Application integration, we've definitely used SNS and SQS, and here you can just see quickly, Step Function, SWF as well, you can go ahead and play with those if you wanted to. And that's it in terms of all these things we haven't seen on the right side. But what we've seen is, I think, an impressive overview of all the tools from AWS. Obviously there is a ton we have left out, but they're not included in the exam, which is good enough for us. So make sure you clean it up after yourself, go in there, delete everything you've created, just so you have no surprises. And then make sure you do it in the region you're in for me it's Paris and I'm going to have to do it in North Virginia as well. So that's it. I hope you enjoyed it and I will see you in the next lecture.
