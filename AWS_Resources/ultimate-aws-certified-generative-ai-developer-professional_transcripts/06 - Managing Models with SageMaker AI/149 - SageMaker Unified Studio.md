# SageMaker Unified Studio

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 06 - Managing Models with SageMaker AI  
> **Bài giảng (Lecture):** 149  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684621)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

Want to introduce the concept of SageMaker Unified Studio. In case you see that term, you'll know what it is. So SageMaker has a very long history, and it's grown extensively over time and has a lot of different features. So for a while it was a little bit fragmented. You know, there was SageMaker studio over here where you could run notebooks. Everything else was in another UI, and SageMaker AI was this different thing. So SageMaker Unified Studio is what it says. It's a unified studio for all the stuff that SageMaker does all across the entire machine learning or AI lifecycle. So whether you want to do data processing and analytics, whether you want to do AI stuff or ML stuff or deploying or whatever it is, whether it's bedrock stuff or Q stuff or QuickSight integration, even you can use that for, you know, querying your data and analyzing your data all in one place.

### ⏱️ [00:47 - 01:30]

And it also has all the old SageMaker studio stuff built in as well, like just running Python notebooks and all the stuff that was in the SageMaker studio, if you remember that stuff from earlier days. So it is basically a single interface for a building, deploying, executing, and monitoring your machine learning stuff. It's explicitly built for teams. So administrators will manage the users and groups and what they can access within the SageMaker Unified Studio. And that will consist of domains that will connect assets, users and projects together. And also it has a connectivity with Visual Studio Code. So if you want to just develop with Visual Studio Code and write Python code for AI and ML locally, you can connect to that securely over the web using Visual Studio Code integration with Unified Studio.

### ⏱️ [01:31 - 02:17]

Here's what it looks like to make it real. So you can see here on the left hand panel, there's a whole bunch of stuff that SageMaker Unified Studio can do. And what I've done here is spun up a notebook to do some customer usage analysis. It's one of the sample notebooks they provide, but you can see you have this built in Jupyter notebook environment here where you can do SageMaker stuff or data analytics stuff, or machine learning stuff or AI stuff, whatever it is. And you can use that to actually, you know, develop your SageMaker resources and train models, deploy models, measure those models, whatever it is. And separately, there are a bunch of stuff you can do from that left hand menu pane there too. In addition to notebooks, you can also set up workflows. You can do query editors and visual ETL for actually processing your data and analyzing your data, and set up data processing jobs.

### ⏱️ [02:17 - 02:59]

So, you know, that's kind of where SageMaker Data Wrangler might live these days. You can also keep track of your AI and ML models that you've got set up. You can integrate with MLflow to create workflows around your machine learning stuff using MLflow if you prefer. That has tight integration into SageMaker as well. You can look at your training jobs that you've spun up, which can, you know, be pretty intensive. So you want to keep an eye on those for sure. And you can also keep an eye on the inference endpoints that you spun up as well for accessing your SageMaker models. And you can see it has a built in IDE support for both JupyterLab and for VSCode like we talked about. So that's just the beginning of it all. But that's what SageMaker Unified Studio is. It is what it says a unified studio for SageMaker stuff.
