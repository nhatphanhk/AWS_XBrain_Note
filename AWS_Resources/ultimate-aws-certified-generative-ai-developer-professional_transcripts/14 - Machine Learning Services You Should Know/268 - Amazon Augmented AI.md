# Amazon Augmented AI

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 14 - Machine Learning Services You Should Know  
> **Bài giảng (Lecture):** 268  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53642475)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So now let's talk about Amazon Augmented AI or A2I. So the idea is that your machine learning models are making predictions in production, but you want to have human oversight to make sure that your models are working as they should. So you have your input data, and then you have an AWS AI service, or you make your own custom machine learning model that will make prediction, and then something will happen with Amazon Augmented AI. Either it's a very high confidence prediction and therefore, they return immediately to the client application because your model can grade how confident they are about the outputs, or it's a low confidence prediction and then it's sent to a human review.

### ⏱️ [00:42 - 01:27]

In that case, actual humans will consolidate all these predictions and create risk-weighted scores, these scores will be stored in Amazon S3, and then the client application will be able to get the prediction, and these kind of things, these kind of predictions that have been reviewed, will then be fed back into your machine learning model to improve its quality. So who are the humans that will review well these predictions? It can be your own employees or it could be over 500,000 contractors from AWS, or it could be anyone working on the service, AWS Mechanical Turk, and some vendors are going to be pre-screened as well for you, for confidentiality requirements.

### ⏱️ [01:27 - 01:55]

So you have access to a wide array of contractors that can work for you with maximum confidentiality. Finally, this model can be based on AWS. It could be, for example, an AWS service, such as Rekognition, or you can build it yourself on SageMaker, for example, or you can even host it elsewhere. There will be an integration with Amazon A2I. So that's it, I hope you liked it, and I will see you in the next lecture.
