# AI, Machine Learning and Generative AI

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 03 - Domain 1: AI Fundamentals and Literacy  
> **Bài giảng (Lecture):** 007  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129355)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So as this is a course about AI, we should start with defining what AI, machine learning, and generative AI are. So AI is artificial intelligence, and that is an umbrella term for all the systems that will perform tasks associated with human intelligence. Machine learning is ML. It's a subset of artificial intelligence in which it's going to learn the patterns from the data instead of explicit rules. And generative AI is a subset of machine learning that is used to create new content. Could be text, images, code, and so on. So every generative AI system is a machine learning system, and every machine learning system is an AI system. So what is true for machine learning is also true for GenAI, so you need training data.

### ⏱️ [00:44 - 01:31]

You're going to run inference. We'll learn what this means in a second, but it means you're going to get predictions based on the new inputs of data. And things can drift as the world changes. Again, we'll define drift later on. But drift means that, things can change, and so you're going to have to retrain over time. So how does AI work overall? Well, you have a training data set, and you're going to have your data. And then a data scientist is going to train a model. And so the training dataset could be, for example, a bunch of pictures around the fruits, so bananas, apples, peaches, and so on. And the AI model, could be a classification type of model, is going to group these things based on their likeness. And so it's going to group the peaches together, the bananas together, and the apples together using some complex mathematics formula.

### ⏱️ [01:31 - 02:21]

And then you as a user are going to submit a new image to the AI model, which is going to compare it to what it knows on the diagram and say, "Well, based on where I put it on this diagram, I classify this as an apple." Of course, there are more than two dimensions. It's a bit more complicated than this, but you get the idea visually. So now what is machine learning? Well, ML is a type of AI for building methods that allow machines to learn, therefore the name machine learning. The data is going to be leveraged to improve the computer performance on the set of tasks, and you're going to make predictions based on the data that's going to be used to train the model. So you have different kinds of machine learning algorithm. You have a regression, in which you have a bunch of data points, and you're trying to find, for example, a straight line that will sort of describe what the data points look like.

### ⏱️ [02:21 - 03:05]

Or classification, where you have a bunch of data points and you're trying to find another line to say that mostly on the left, it's going to be orange, and mostly on the right, it's going to be blue. I'm just showing you two dimensions, but when you do complex machine learning, you have more than two dimensions, and so therefore these algorithms are a bit more complex than the ones I'm just showing you right now. You don't have to learn them, but it's just good for you to know that you have different kind of machine learning algorithms. You don't explicitly program the rules. The idea is that the machine is going to find on its own what is the best regression, what is the best classification, to describe your data. Now, generative AI within machine learning is going to be used to generate new data that is going to be similar to the data it was trained on.

### ⏱️ [03:05 - 03:49]

So you can train a generative AI model on text, images, audio, code, video, and so on. And the idea is that you're going to feed a lot of training data. So here are a bunch of dogs but also some cartoons. And then automatically with some complex, a lot of data and some complex models, you're going to be able to ask it, "Can you generate me a cartoon dog?" Even if it didn't see before a cartoon dog, it's seen a cartoon and it's seen a dog, so it can generate a cartoon dog. This is the simplistic idea behind it. So, you have a bunch of unlabeled data that could be audio, video, text in free format and so on, and it's going to be training a foundation model, and we'll view them a bit in this course.

### ⏱️ [03:49 - 04:32]

And so based on this foundation model and what it can do, it has capabilities to do a broad range of general tasks, such as text generation, text summarization, information extraction, image generation, chatbots, and question answering. So these are just some examples, but if you've been using tools like ChatGPT or Claude or other tools, you know that the capabilities are great. So how do we know if it's machine learning or GenAI? Well, you need to read the output in the question of the exam, not the verb. So look what comes out of the system. If it's a number, a label or a ranking, it's going to be machine learning. So because you have scores, you have sorts and you have classifiers.

### ⏱️ [04:33 - 05:20]

If it's something new that is being created, for example, text, summary, image, or code, it's going to be a generative AI type of model because it creates things. If it says "generate a ranked list," of course you have the word "generation," but also you have the word "a ranked list." Actually, it's not GenAI, even though it says generate. So it's going to be sometimes misleading at the exam. And of course, you need to understand that the output is the rank list, not the fact it was generated. So at the exam, I have a look, really at the exam scenario to understand what it means. So if it's, for example, what is the probability that a customer churns, that means leaves our company as a client, that means it's machine learning because you compute the probability. If it's the ranked list of the best leads to call, again, machine learning because you look at the data set and you rank things.

### ⏱️ [05:20 - 06:05]

But if it's a summary of a support call, it's going to be GenAI, or a draft of a production description is going to be GenAI. So I'm doing a mini quiz for you. So if a system predicts next month's demand per store, is it GenAI or is it machine learning? Well, we ask ourselves the question: what is the output? The output is just a number. And so because it's a number and we predict a number, we're going to be as a machine learning algorithm. Now, if we draft a reply to a customer email, the output is going to be this time new text that is being generated, and so therefore we are in the GenAI type of situation. If you want to look at a transaction and flag it as suspicious, what is the output here?

### ⏱️ [06:05 - 06:50]

Ask yourself the question: well, it's a label, is it suspicious or is it not suspicious? And therefore, because you only have two categories of things to look at, you're going to have to define what is the correct label for this transaction, and therefore it's machine learning. If it's summarizing a 40-page contract, the output is going to be new text, and so therefore we are in the GenAI case. If it's ranking leads by likelihood to buy, what is it, the output? It's a ranking, and so therefore it's going to be, as we saw before in this section, machine learning. And finally, to create a product image from description, the output is going to be a new image, and therefore we are in a GenAI type of model. Things may look very easy right now.

### ⏱️ [06:50 - 07:06]

That's because it is. I'm just trying to align everyone on the knowledge here, but to get the understanding of GenAI, machine learning, and so on from now is the basis to having this course run properly. All right, so that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
