# CDK - Unit Testing

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 26 - Cloud Development Kit (CDK)  
> **Bài giảng (Lecture):** 382  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/36525914)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So here is a short lecture around testing in the CDK. Well, because you are using code with CDK you can actually test your code the same way you would test normal standard Python code or JavaScript code, and so on. So in the CDK apps you have what's called the CDK assertion modules, which will contain popular test frameworks such as Jest for JavaScript or Pytest for Python. And with this assertion modules, we can verify if specific resources are what we need or rules or conditions or parameters, and so on. So here is a sample test where we're going to have a look whether or not this synthesizes correctly. That means that the CloudFormation template that comes out of it contains what we need.

### ⏱️ [00:44 - 01:33]

So there are two types of tests in CDK. The first one is called a fine-grained assertion which is the most common, where we're going to test whether or not some specific resources have some specific properties. For example, in here we test whether or not our Lambda function has a proper handler and has a runtime of nodejs14.x. And then we look at whether or not our SNS topic subscription is only one, okay? So this is fine-grained assertions. And then we have snapshot tests where we test the CloudFormation template against a previously stored baseline template, for whatever reason, it's called a snapshot test. So, this is very interesting because now you can make sure that, of course, your DynamoDB table is still here with some, I don't know, common properties.

### ⏱️ [01:33 - 02:20]

Whatever you want really. And how do we test the templates? We have two options. The first one is to do template fromStack, MyStack, and this is what we do right here where we actually import a stack that we defined in CDK and so we do templates fromStack, MyStack, but the other way is if your template does not live in CDK yet, you can do an import by doing template dot fromString MyString. And the string is your file. And the stack is going to be built outside of CDK so your CloudFormation template is outside of CDK and you can still run test against an external CloudFormation template. And these two methods are very important to remember from an exam standpoint.

### ⏱️ [02:20 - 02:27]

So fromStack and fromString. All right, that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
