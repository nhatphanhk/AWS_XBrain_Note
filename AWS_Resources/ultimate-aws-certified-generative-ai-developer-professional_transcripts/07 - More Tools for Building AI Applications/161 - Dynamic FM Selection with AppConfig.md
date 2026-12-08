# Dynamic FM Selection with AppConfig

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 07 - More Tools for Building AI Applications  
> **Bài giảng (Lecture):** 161  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684677)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So what is app.config have to do with generative AI? Well, a lot. It turns out. So. A very common problem in generative AI applications is that you have new models coming out all the time, and you want to try them out. So how do I switch between different underlying foundation models without actually pushing out new code in the process? Well, if you want to use App.config to store what model you're using, this might be a way to do it. So you can use feature flags and configuration profiles in App.config to specify which model you want to use. So as models come and go as they do, you can just change that in one spot and have that picked up right away without redeploying things. You could store that configuration profile. By the way, in S3, App.config is integrated with S3. So one potential approach would just be to have a file in S3 that specifies which model you want to use. Point App.config edit.

### ⏱️ [00:44 - 01:16]

And that becomes a way of changing your model dynamically without pushing out new code. And it can not only be used for rolling out new models, it can also be used for things like a B, testing or rolling back models that you don't like. And there are other tools for doing this as well, like SageMaker and bedrock. Evaluations can do all that as well. CloudWatch evidently was a way of doing that too for a B tests at least, although CloudWatch evidently is being deprecated by AWS. Modern usage I would probably look at bedrock evaluations, but in the context of the exam, Appconfig is a legitimate choice for a dynamic foundation model selection coupled with S3.
