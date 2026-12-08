# Amazon Comprehend Medical

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 052  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53995197)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

There's also a variation of Amazon Comprehend called Amazon Comprehend Medical. You should know about. And this is a HIPAA certified version of comprehend specifically for medical use. HIPAA is basically a framework about patient privacy and a strict set of laws and rules about maintaining patient privacy. We don't want your medical information getting out there without your authorization. Comprehend medical is pre-trained for extracting health data from your documents, and that includes things like prescription information, medical procedures, diagnoses, basically any protected health information. And when you see the acronym Phi, that's what that means. And it will extract all of those as entities in comprehend. It does have a separate API for Phi in order to, well, keep the phi separate, you would call detect Phi instead of detect entities for specifically getting protected health information.

### ⏱️ [00:45 - 01:30]

It can also search for specific medical ontologies. Those are basically sets of different types of medical terminology that you can search for. And it can accept input either as individual documents passed directly into the Comprehend Medical API, or you can give it a batch of documents that sit in S3 somewhere and have it do it all at once. From a privacy standpoint, of course, that's important for Phi. You can either integrate with VPC endpoints and also with Privatelink for security. And why is this relevant for AI? Well, if you have a medical AI application, you might use Comprehend Medical to scrub your data at some point. So you could use it as a post-processing step to detect and redact Phi after the fact. You might use it to scrub the input prompts, or scrub the data that's being used for context in your retrieval augmented generation system with your knowledge bases.

### ⏱️ [01:30 - 01:34]

So that's all relevant information for Comprehend Medical with generative AI.
