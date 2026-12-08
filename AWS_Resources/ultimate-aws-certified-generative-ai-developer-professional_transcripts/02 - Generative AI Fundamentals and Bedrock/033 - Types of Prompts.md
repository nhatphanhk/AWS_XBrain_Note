# Types of Prompts

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 033  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53543115)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:01 - 00:46]

There are three types of prompts you should definitely know about that Amazon covers. And this isn't just an Amazon thing, these are pretty widely recognized. One is the zero shot prompt and this is a prompt where no examples are given. So in the previous lesson we gave an example of where we gave it some cases to go by of what sentiment analysis should look like. We gave it an example of a positive and a negative sentiment and how to label that. You don't need to do that though, all the time. So if you have enough information in the training of the model itself, sometimes you don't need to give examples at all. You can just say classify this as positive or negative sentiment, and it will just go off and do it. So that just relies on the model being large enough to have enough training information to know what you want, to actually understand what you're asking for, without any explicitly given examples handed to it.

### ⏱️ [00:46 - 01:35]

Again, sentiment analysis being the example I want to use for that one, you could just say determine the sentiment of the following sentence and not give it any any examples. That would be an example of zero shot prompting. However, few shot prompting is the opposite of that, where you do give it some examples. So in a few shot example you could give it some examples of the desired responses to given prompts. So you could say again, determine the sentiment of the following sentence using these examples. I had a great time at the park today. Should be positive that restaurant had terrible service. Should be negative. Give it as many as you want. The more you give it, the more you'll sort of train the system. As to both examples of what you consider to be positive and negative sentiment, and also what the output should be. So it's not only learning how to classify things through these examples that you're giving it, it's also learning the format that you want the response in, in this case positive or negative.

### ⏱️ [01:36 - 02:18]

Finally, there's chain of thought. And I mentioned this again in the previous slide too. If you tell it to think step by step, you can get it to try to, um, break things down, break down large problems into their subtasks. So an example would be describe how to solve a quadratic equation using the quadratic formula. Think step by step, starting with the standard form of a quadratic equation, identifying the coefficients and then applying the quadratic formula. Make sure to include an example equation and solve it. So we've done a couple of things here. First of all we said think step by step. That's telling you to break this down into a few subtasks. So don't try to tackle this problem all at once. I'm forcing you to go back and break it down into some specific subtasks here.

### ⏱️ [02:18 - 03:02]

And often that can result in a better result and one that's more explainable as well. I've also told it explicitly what to do, so I'm not trusting it to do that. Reasoning by itself on how to break down the solving of a quadratic equation. I'm giving it explicit guidance on what those steps should be. So I'm saying start with the standard form of a quadratic equation so it can go off and retrieve that from its training data. Then identify the coefficients. It can try to figure that out on its own. Maybe it needs to write its own code to figure that out I don't know. And then actually apply the quadratic formula again. It might go off and write some Python code to figure that out, but we've given it guidance on how to break this complicated problem down into more straightforward subtasks. And this is what the output of that might end up looking like in the real world. I think this is an actual capture that I did.

### ⏱️ [03:02 - 03:14]

So here's an example of where it actually took that example and broke it down, like I said, and actually solved it for the specific problem. It might have a harder time doing that if I did not tell it to think step by step.
