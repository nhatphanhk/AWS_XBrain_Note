# History Sets the Ceiling

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 009  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129361)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:41]

Alright, so now let's have a look at the importance of historical data. So a model can only generalize and learn from the patterns that it has seen in its training data. So if you have a model and you have past product launches, from 2023 to 2025, you're going to learn the patterns from this history, from this training data. And so therefore, if you want to launch a new product, that is also a circle in 2026, then you're going to get an accurate forecast because, well, it's the same category as the past product launches and we learn from historical data, so we can make an educated guess and most likely if the model has been well-trained, then you're going to get an accurate forecast.

### ⏱️ [00:41 - 01:22]

But if you have a never seen kind of product category, segment or channel with no history at all, for example, here a triangle, then because there's nothing like it in the history of your model, so in your training data, then you're going to do an unreliable guess. And so therefore you're going to get a bad prediction. So whenever you have any training data, you need to ask yourself two questions. Number one is which period does it cover? And number two is which population, which segment, which type of category does it cover? So what happens if you want to make a reliable guess, about this new triangle type of data? How can you fix this?

### ⏱️ [01:23 - 02:07]

So running more inference could be an answer, but no, it does not add knowledge. To run inference means that you create more outputs, and more outputs does not add knowledge to the inputs. So you do not do that. Switching to another algorithm does not change the fact that you have the same data as before, which has been trained only on the circles. So that means that you cannot, even if you change your algorithm, start to predict for a triangle. The predictions are unreliable for the new products accept that could be also saying, "Hey, we don't do anything about it." But no, actually you can fix the problem. The answer to fixing the problem, the remedy is to add new data in the historical data that will cover the case and then you retrain your model.

### ⏱️ [02:07 - 02:35]

So we have the old data, we keep it because it's important, and we add new data that's going to be relevant for the new case. We retrain, we rerun the entire training process, and then we're going to get a new model. But this new model knows about the old and the new data, and therefore can make educated guess. That is most likely very intuitive, but good to know and the exam can test you on this as well. So that's it for this lecture. I hope you liked it and I will see you in the next lecture.
