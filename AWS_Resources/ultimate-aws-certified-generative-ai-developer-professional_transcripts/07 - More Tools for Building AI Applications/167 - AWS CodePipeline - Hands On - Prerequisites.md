# AWS CodePipeline - Hands On - Prerequisites

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 167  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53642277)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So before we go into the CodePipeline hands-on, we just need to recreate our Beanstalk application because we'll be using it in this lecture. So let's create a web server environment. The application name is my first web app, Beanstalk and then the environment is going to be this one. My first web app, Beanstalk, and this is good enough, managed platform we'll choose Node.js, and the latest is fine. We'll use a simple application and single instance. Just click on next. And then we don't define a key so we can use whatever, no options for the key pair. This is fine. We click on next, and then we can just skip to review.

### ⏱️ [00:50 - 01:42]

And then we'll go ahead and submit this. So this is going to create a Beanstalk environment and we'll be using CodePipeline to deploy some updates into this Beanstalk environment. Okay, so this environment is done and successfully deployed and we get this congratulations message. And I'm just going to create a second environment. So back into my environments right here, I'm going to create an environment and it's going to reach for my application. So the quickest way is to do application and then create new environment. Okay, here we go Web server environment. And this time, the app, the environment name is going to be prod. And then we'll just again do the exact same thing, Node.js and then sample application next, and then skip to review and finally at the bottom, submit.

### ⏱️ [01:42 - 02:05]

And so this is going to create your two Beanstalk environments because we'll be deploying to both of them using CodePipeline. And at the end of this section, when you're done, please don't forget to delete your environments otherwise you're going to pay some money for the running EC2 instances, okay? So that's it for this prerequisite lecture. I hope you liked it and I will see you in the next lecture
