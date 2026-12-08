# Amazon Neptune Analytics and Vector Search

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 12 - Database Services You Should Know  
> **Bài giảng (Lecture):** 255  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53684849)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So why is Neptune relevant to generative AI? Well, it turns out there's a system called Neptune Analytics as well as the Neptune database. And this is built on top of it to provide an analytics engine that you can use to interact with your data in Neptune. And one feature of that is basically treating Neptune as a vector database. So if the information you want to use as context in your AI application lends itself to a graph data structure, maybe Neptune is a good place to put it, and you're still going to have the problem of finding semantically similar stuff within that graph database in Neptune. So that's why Neptune Analytics offers this. Vectors top k by embedding call you can do. And that is basically a vector query. So you pass it in an explicit embedding vector with vector values that you want to find the top vectors that are close to it.

### ⏱️ [00:45 - 01:19]

Right. So just like any other vector store, it will allow you to filter those results by vertex attributes as well. So kind of a way to do a bit of a hybrid search potentially if you have tags on those vertices that you might want to use for filtering purposes during that search, the top results that come back k is whatever value you want. We'll return the top nodes as well as your scores. So if you do want to use a graph database as your vector store and as your context for a knowledge base or retrieval, augmented generation Neptune Analytics could fit the bill paired with its vectors top k by embedding call.
