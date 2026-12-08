# How a Model Comes to Exist: Training, Inference and Their Costs

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 008  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129359)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now we're going to talk about how a model comes to exist. So first of all, to create a model, you need to have an algorithm. The algorithm is going to be the method or the recipe that's going to be used to learn from the data. So therefore you need data. And so when you have data, it's historical data and you're going to do a training. That means that you're going to run the algorithm on the historical data. And the output of this training is going to be the model itself, the learned patterns from the data. Then once the model is there, you're going to do what's called an inference, which is to use the model on new data. And what we get out of the inference is a prediction. That is the output of the inference.

### ⏱️ [00:44 - 01:29]

So it could be a score, a label, a text and so on. So this is the whole chain. So from historical data, you apply an algorithm which gives you a model that's been trained on the historical data. And then by adding new data, you're going to infer, based on this new data, to get a prediction. And the prediction could be whatever your algorithm, your model will output, a score, a label or text. So let's make sure you understand these terms because the exam will test you on that. So the algorithm is the recipe and the model is going to be the result of applying the algorithm on historical data. The inference is the action of generating a prediction. The prediction is the output. So you don't have a model if you haven't trained it first. You cannot handwrite a model, you need training data and an algorithm.

### ⏱️ [01:29 - 02:11]

There is no inference before you have trained a model and the data does not become a model by itself. You need training thanks to an algorithm. So the exam is going to test you on the sequence of data to algorithm, to training, to model, to inference, to the prediction. But hopefully these terms make sense. So now let's talk about the training cost and the running cost. So when you have a model, to create it, you depend on the algorithm, the amount of data and the number of time, the number of cycles you're going to do of training because it's not only one cycle, it's multiple cycles of training to adjust your models over time. So there is a cost and the cost of course is compute.

### ⏱️ [02:11 - 02:58]

So the cost is going to depend on the algorithm, the amount of data you have and the number of cycles. So the more data, the more detail, the more complex the algorithm, the more it's going to cost you. But it's a one-time cost and you can evaluate it, and we'll talk about it later in this course. And then you have inference. Every time the system, the model is going to be used all day, every day, for every single request, you're going to have a cost, and this is the running cost. So request one is going to cost you one and then request two is going to cost you two, et cetera, et cetera. So the more requests you have, the more it's going to cost you. And so the cost is going to be linearly correlated to the number of inferences. That means that the cost is going to follow your usage. If you don't use your model, it doesn't cost you anything to run it because you have no inference.

### ⏱️ [02:58 - 03:20]

But if you use the model a lot, it's going to cost you a lot. Finally, you need to know that a model can be correct at launch and then six months later be less correct or even wrong. And that's called drift. And we'll see drift later in the section, but I wanted to add this here. All right, so that's it for this lecture. I hope you liked it and I will see you in the next lecture.
