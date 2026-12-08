# Bedrock Guardrails Automated Reasoning Checks

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 02 - Generative AI Fundamentals and Bedrock  
> **Bài giảng (Lecture):** 024  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53995271)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

Another interesting feature in guardrails is automated reasoning checks. And it's more than what it sounds when you hear reasoning in the context of gen AI, sometimes you just think about chain of thought prompts and things like that. But there's more to it here. The idea here is to enforce complex policies you might have around how your application works, and enforcing that in the guardrail stage here. So. So maybe it's stuff like a mortgage approval or a medical information, stuff like that, where you might have some complex policies that really need to be enforced. And this can help to detect hallucinations in complex scenarios like that. So looking at this diagram on the right here, as an example, let's say you have a policy that says full time employees who have worked for at least one year are eligible for parental leave. The bedrock guardrail automated reasoning check would break that down into this set of logic here, where we actually extract variables.

### ⏱️ [00:43 - 01:29]

For example, a boolean that indicates whether or not the employee is full time or not. If so, it can then check the years of service that it extracted from that employees records. Check if that's greater or equal to one year. If not, then they're not eligible for parental leave. If they are than they are. And there's a output variable there eligible for parental leave that was just created automatically along the way. That's a boolean value set to true. So what automated reasoning checks does is take your policies just as a plain text, and breaks it down into these logical diagrams that it uses to enforce at the guardrail stage. You provide that policy as just a PDF file, and you just have to make sure it's clear and well organized and well structured so it can work as best as it can. The only API here is create automated reasoning policy, where you basically give that policy a name and attach the PDF to it, and that's all there is to it.

### ⏱️ [01:29 - 01:51]

Bedrock will then try to break out your policy from that file and construct these structured rules and logic that you can see on the right here as an example, that can then be applied to the guardrail stage. AWS recommends starting simple and working your way up in complexity to make sure that the guardrail is working as you intended. Obviously, there are opportunities for things to go wrong if it interprets your document incorrectly. So start simple and work your way up.
