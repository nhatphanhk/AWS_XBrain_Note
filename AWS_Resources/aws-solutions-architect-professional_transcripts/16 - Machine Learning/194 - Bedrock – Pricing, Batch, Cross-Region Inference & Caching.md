# Bedrock – Pricing, Batch, Cross-Region Inference & Caching

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 16 - Machine Learning  
> **Bài giảng (Lecture):** 194  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881935)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:46]

So now for pricing on Amazon Bedrock, so you have the on-demand mode and this is where you pay as you go, there is no commitment, and you're going to get charged for text models based on every input and output token processed. For embeddings model, again, for every input token processed. And for image models, you're going to be charged for every image generated. And this works with the base models and the custom models you will have created out of Amazon Bedrock. If you want to have some cost savings, you can use the batch mode. So in the batch mode, you can make multiple predictions at a time and the output is going to be a single file in Amazon S3. And by using batch mode, you're going to get responses a bit later than in real time, but at least you're going to get discounts of up to 50%.

### ⏱️ [00:46 - 01:32]

For provision throughput, this is when you want to purchase model units for a certain time, for example, for one month or six month, and you're going to get a guaranteed throughput. That means that you're going to get a maximum number of input and output tokens processed per minute as a guaranteed. And the idea is that you're going to maintain capacity and performance, which is very important, but it does not necessarily provide you with cost savings. It works with base, fine-tuned and custom models. So some important features for Amazon Bedrock. So as we know, on-demand is going to be great for unpredictable workloads and gives you no long-term commitments. But you can also get your outputs in batches. And that provides you up to 50% discount at the cost of waiting a little bit.

### ⏱️ [01:33 - 02:18]

If you use provision throughput this is not going to be a cost-saving measure but it's gonna be great to reserve capacity. The temperature top K and top P parameters do not have an impact on pricing. The model size usually if you go for a smaller model it will be cheaper so make sure to use the model that is going to be the right one for you. But the main driver of cost is going to be number of inputs and output tokens. You can do prompt caching. This allows you, for example, if a prompt is repeated over and over, to decrease the cost by just caching the response from it. And there is a super cool feature of Bedrock called cross-region inference. The idea is that if you have a region but it runs out of capacity, you can send your request automatically to a different region with spare capacity.

### ⏱️ [02:19 - 03:01]

That gives you more throughput at no extra cost. But what region does it send to? Well, you can set global to send to all regions. Or if you want your data to stay within your area for compliance reasons, then you can set a geographic profile. For example, US, EU, or Asia Pacific. So how does batch inference work? Well, the idea is that you want to process thousands of prompts cheaply and you don't need to have the answers right away. So you put all your prompts in the JSON file in Amazon S3, and then you run through a batch job, and you will get your results in Amazon S3. So for example, say you collect your requests all along during the day. All of this goes into one big file in Amazon S3.

### ⏱️ [03:02 - 03:26]

Bedrock is going to run overnight a batch job, and when it's done, all the results are going to be in the S3 buckets. So why would we do this? Well, because we don't need to get the answers right away, maybe. And so we have 50% discounts compared to on-demand. So this is going to be great for nightly summaries, offline classification, or catalog description. So that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
