# Amazon ECS - Rolling Updates

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 16 - ECS, ECR & Fargate - Docker in AWS  
> **Bài giảng (Lecture):** 171  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/31788300)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

Now let's talk about how do you update an ECS service. And for this we have rolling updates. So when you update an ECS service from v1 to v2, you can control how many tasks will be started and stopped at a time and in which order. So when you have an ECS update, when you select a new task definition number and you want to update an ECS service, you will have two settings, the minimum healthy percent and the maximum percent. So by default they're 1 and 200 but let's see what they mean. So your ECS service, for example, this one is running nine tasks represents an actual running capacity of 100%. And then if you set a minimum healthy percent of less than 100, this is going to say, "Hey you're allowed to terminate all the tasks on the right hand side, as long as we have enough tasks to have a percentage over the minimum healthy percent."

### ⏱️ [00:51 - 01:35]

And then the maximum percent shows you how many new tasks you can create of the version 2, to basically roll updates your service. So this is how these two settings would impact your updates. And so you will go ahead, create new tasks, then terminate all tasks and so on. All to make sure that all your tasks are going to be terminated and then updated to a newer version. So let's discuss two scenarios. For example, we have min at 50% and max at 100% and we start with four tasks. In this case, we're going to lose four tasks to be terminated so that we're running at 50% capacity. Then two new tasks are going to be created, now we're back at 100% capacity.

### ⏱️ [01:36 - 02:19]

Then two old tasks are going to be terminated, we're back at 50% capacity. And two new tasks are going to be created, we're back at 100% capacity. And we have done a rolling update. In this case, we have been terminating tasks because we set the minimum to 50% and the maximum to 100%. If we're doing minimum at 100% and maximum at 150% then we start with four tasks. We cannot terminate tasks because the minimum is 100%. Therefore we're going to create two new tasks and this will bring our capacity to 150%. Then because we are above the minimum 100% we can terminate two old tasks and we're back at 100%. Then we will create two new tasks and finally, terminate two old tasks.

### ⏱️ [02:19 - 02:32]

And this will have performed our rolling update for our ECS service. So just something you should know, a theory lecture going to the exam this could be happening at one question only. All right, that's it. I will see you in the next lecture.
