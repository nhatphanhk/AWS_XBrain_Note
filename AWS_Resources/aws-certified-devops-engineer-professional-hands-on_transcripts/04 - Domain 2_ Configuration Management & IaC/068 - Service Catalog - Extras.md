# Service Catalog - Extras

> **Khóa học (Course):** AWS Certified DevOps Engineer Professional 2027 - DOP-C02  
> **Chương (Section):** 04 - Domain 2: Configuration Management & IaC  
> **Bài giảng (Lecture):** 068  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/learn/lecture/37859032)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's have a look at a few more Service Catalog concepts for the exam. So the first one is to use StackSet constraints to configure how you want your product to be deployed using CloudFormation StackSets. So you can actually restrict by accounts, you can restrict by region and you can define which IAM role should be used to deploy the StackSet into the target accounts. So let's say we have a product and we apply some StackSet constraints around the regions. For example, we say only eu-west-1 and us-west-2 are authorized. Then we cannot deploy, for example, to us-east-1. And that's very important because CloudFormation StackSet itself doesn't give you any kind of control about where you can or cannot deploy.

### ⏱️ [00:42 - 01:30]

But if you put a product as part of Service Catalog, you have this kind of guardrails that you can create for accounts, regions, and permissions. So it's very important going into the exam to know the differences between them two. Next we have launch constraints. So this is how you want a product to be launched and which IAM role is going to be used to launch that product. So the idea is that if you have a user that doesn't have the required permission to launch a product because they don't have, for example, permissions to use the EC2 service or the RDS service but the product itself uses EC2 and RDS, then you use a launch constraint, and this launch constraint is just an IAM role that has full CloudFormation permission, that has all the services that you're defining in the CloudFormation template to be able to create them.

### ⏱️ [01:30 - 02:14]

And then the S3 bucket to be able to read the CloudFormation templates. And from that, this IAM role is assigned to the Service Catalog product and therefore any user who has the right to launch the product will be able to launch the product because the product will be launched thanks to that role. So how can we have version control on Service Catalog? For example, we want to synchronize everything from a CodeCommit code repository into Service Catalog. Well, for example, when we push a new product into CodeCommit and we can maintain a file called mapping.yaml, which says which products corresponds to which templates, then we have some kind of version control over these templates. All we need to do now is to apply them into Service Catalog.

### ⏱️ [02:14 - 02:47]

So for this, we can invoke a Lambda function and this Lambda function will be invoked on every commit or every push into CodeCommit. And this Lambda function will be able to read all this information from the template, such as the data itself, so the YAML templates and the mapping.yaml. And then the Lambda function will have some logic to update or create the products in Service Catalog, and you have effectively created a synchronization between CodeCommit and Service Catalog. Okay, so that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
