# [SOA] CloudFormation - Delete StackSets - Hands On

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 04 - Domain 2: Configuration Management & IaC  
> **Bài giảng (Lecture):** 062  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/42314498)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:53]

Okay, so we'll go ahead with deletions of stacks within our StackSet. So, I want to show you two options. To delete the StackSet, you first need to delete all the stacks within your StackSets. So, we have two options to delete the instances. For example, say, "I wanted to detach this stack right here in eu-central-1, because I wanna keep it, regardless of whether or not I delete my StackSet. So, to do so, I'm going to go into Actions and then I will delete stacks from the StackSets. I will paste the account number and it will say, "Hey for this region. For the Frankfurt region, you're going to delete the stack from the StackSet, but I want you to actually retain the stack." So, the idea is that it's going to remove this stack from the StackSets, but the stack will still exist in my account. So, let's verify that. Currently, we have three stacks in my account, but if I do next and then Submit, what's going to happen in this operation is that it will detach this stack from the StackSet.

### ⏱️ [00:53 - 01:37]

So, if I refresh this well, the stack is still here, but now, if I go under Stack instances, we can see that it is not managed. And we should see it right now. Yeah. There are only two stacks. So, it is not managed anymore by my StackSets. Very, very nice. Now, if I wanted to delete really everything. I could do Actions and then delete stack from StackSets. So, same account number, and I will add all regions, and I will say, "You can do it in parallel." And this time I will choose to delete the stack. So, I will not enable this button right here. Click on Next. Submit. And now this is actually going to go through the deletion of the underlying stacks in CloudFormation StackSet. So, this can take a little bit of time to run, obviously, because now we are actually deleting the stacks.

### ⏱️ [01:39 - 02:11]

Now that all my stack instances are gone from my StackSet, what I can do is Action. Delete StackSet. Press Yes. And we're good to go. If you wanted to truly clean up again you also need to delete all the execution roles you have created from before. So, let's delete the StackSet that was just detached from my StackSet. And then I can delete all the execution roles that we created from before, as well as the admin role. And this is good to go. Now we have a full cleanup of StackSets, and I hope you liked this lecture. And I will see you in the next lecture.
