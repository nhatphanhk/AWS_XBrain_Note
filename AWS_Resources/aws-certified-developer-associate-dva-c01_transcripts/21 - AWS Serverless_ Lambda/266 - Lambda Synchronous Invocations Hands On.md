# Lambda Synchronous Invocations Hands On

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 21 - AWS Serverless: Lambda  
> **Bài giảng (Lecture):** 266  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19730412)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

Okay, so let's have a look at synchronous invocations. And actually when we had our code of a function, and we just did test, then this was a synchronous invocation because we are waiting for the results of the invocation, and we got it here in this window. If it took maybe two minutes for this invocation to complete, we would have waited two minutes to get the execution results. Very simple, this is what goes on through the UI. The other thing we can test the synchronous invocation with is using the CLI. So I'm going to open AWS CloudShell which is available in my region, otherwise you can just use the CLI for this use case your terminal, and in here, as you can see the AWS command line is available to us. So if I do aws --version we get the fact that it is version 2.1. So this is perfect. Okay.

### ⏱️ [00:44 - 01:29]

So let's use the CLI to list our functions. So aws lambda list-functions and this should list the functions within my region. Make sure to add the region flag if you're using the CLI so for me, it's eu-west-1. If you're using the CLI in your terminal and not using CloudShell, but here we go, we have found that we have our function name our function ARN, the runtime and so on of the function that is right here. So next we want to do a synchronous invocation from the CLI of our Lambda function, and for this let's just go into our code and under synchronous.sh we have the different commands. So I'm on Linux Mac because this is CloudShell and this is using the CLI V2 version. So if you have CLI version one version is going to be slightly different for the command line but you should have version 2 by now.

### ⏱️ [01:29 - 02:14]

So use this command and then you paste it. And this is going to invoke my function name hello world is going to pass in this payload. And then it's going to write the response.json as a result. And I can remove this region argument right here. Otherwise it's not going to work. So I press enter. And it says a function has not been found, for some reason. So yes, the name is not hello world. It is demo Lambda in this example. So I'm going to go in here and change the function name to demo lambda. As we can see now this is working, we get a 200 result back. And then if I do go into response.json we get the value 1 as a response. So that means that, my synchronous invocation has worked. So that's it for this lecture.

### ⏱️ [02:14 - 02:16]

I hope you liked it. And I will see you in the next lecture.
