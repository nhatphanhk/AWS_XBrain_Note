# AWS Services for Domain 3

> **Khóa học (Course):** [NEW] Ultimate AWS Certified AI Business Strategist AIB-C01  
> **Chương (Section):** 05 - Domain 3: AI Governance and Responsible AI Leadership  
> **Bài giảng (Lecture):** 052  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-ai-business-strategist-aib/learn/lecture/58129463)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So, let's have a look at the different AWS services that are going to be good for this domain. The first one is the AWS Well-Architected Framework. So, it's a set of questions, this Well-Architected Framework, and within it, there's a lens, a responsible AI lens. And this lens has many questions. For example, is it fair across groups? Can we explain an output? How do we monitor it? Who can stop it? So, this AI lens gives you responsible AI dimensions as design questions to answer before and after a launch. It tells you what to monitor for, but it doesn't do any monitoring itself. So, you really need to use it whenever the team is asking the question, "Well, which questions should we ask at design time or at launch time?" So, it's a framework.

### ⏱️ [00:47 - 01:30]

It's for you to apply, but then, it's not a service on its own, as in, it doesn't do anything for you besides just asking you these questions and giving you recommendations. You need to implement everything yourself. And then, you have a feature of Amazon Bedrock named Guardrails. So, there are safeguards applied to the prompts and the answers of a model on Amazon Bedrock. So, thanks to it, you're gonna be able to filter harmful categories, deny topics, mask sensitive data, or block attempts to subvert the model. So, they're applied both on the inputs and the outputs. You also have the option to have contextual grounding checks. This is for you to ensure that any answer that is given by the model can prove the basis of what it says by checking the source documents.

### ⏱️ [01:31 - 02:14]

So, this feature is good against hallucinations. Next, for Amazon SageMaker, you have two features, Clarify, and then Model Monitor. So, Amazon SageMaker Clarify is a way for you to report on bias. It's going to analyze your data set and give you the bias within. It's also able to analyze your model outputs. And also, when you make a prediction, it's able to give you the explainability around which inputs did drive a prediction. For Model Monitor, it's allowing you to watch your deployed model against a training baseline. So, we have the live data coming out of the deployed model and the training baseline, and then the model is going to compare both. It's going to give you data quality issues.

### ⏱️ [02:14 - 02:56]

It's going to alert you on drift and on bias drift. The evidence is going to be great for the council and the regulator, and the alert for the named owner. Remember that with this, you're building everything. So, you use them to explain the model's decision and to detect a gradual decline in quality over months. And then, you have the Shared Responsibility Model diagram. So, it looks like this, and it's very complicated. I'm going to give you a simpler version, but you can check this link. The idea is that AWS is going to be in charge of the security of the cloud. So, that means that all their data centers, their hardware, the hypervisor, the operations of their managed service is their responsibility.

### ⏱️ [02:57 - 03:39]

But you are sharing responsibility with AWS. That means that you're responsible for the security in the cloud. So, the security of your data, the classification, who has access to it, how you configure the service is your responsibility, not the responsibility of AWS. So, when you use a managed service from AWS, such as Amazon Bedrock, it's going to reduce the configuration work, but never the responsibility. How you use Bedrock, how you train Bedrock is your responsibility. AWS is just responsible for the security of Bedrock on their internal systems. So, whenever you have a managed model of service, you still own whatever, for example, customer data goes inside the prompts. AWS is not responsible for securing that.

### ⏱️ [03:40 - 03:45]

All right, so that's it for AWS services on this domain. I hope you liked it, and I will see you in the next lecture.
