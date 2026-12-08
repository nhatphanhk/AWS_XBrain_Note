# [SAA/DVA] Secrets Manager Hands On

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 19 - Security and Compliance for CloudOps  
> **Bài giảng (Lecture):** 273  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27516390)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:47]

So now let's look into a service called Secrets Manager. And the name is extremely obvious for one AWS services that will be easily storing secrets into AWS. And so with this, you can rotate them, manage them, and you retrieve them with API calls for their lifecycle. So the big difference of Secrets Manager you'll have with something like Parameter Store with an encrypted value, like a secure string, is that with Secrets Manager, you can set up some rotation and you can link it to a Lambda function that will allow you to rotate your credentials. On top of it, it has a very tight integration with RDS, Aurora, Postgres, and so on. And so the idea is that it will be a little bit more easy to use and more secure with this.

### ⏱️ [00:47 - 01:33]

But the idea is the same. You're going to store secrets into a store and retrieve them at runtime. So the pricing is that you have 40 cents per secrets per month and 5 cents for 10,000 API calls. And you get a 30-day free trial available for the Secrets Manager, okay? So it's all obviously managed by IAM for access to the secrets. So this is kind of like the similar thing to Parameter Store. So let's go ahead and store a new secrets. And so as we can see, we get different type of secrets and I'm pretty sure they will add secrets over time to make this even more integrated with other AWS services, but we can do a credential for an RDS database, a credential for a Redshift cluster, for a DocumentDB database, for an other database, or an other type of secret.

### ⏱️ [01:33 - 02:21]

And this is, for example, an API key. So here, this is really important. Whenever you have a database, it will prompt you with like a username and a password and pretty much a username and password for everything here, okay? But if it's an other type of secret, then you will have key value pairs that you can place and you will have secrets placed in here. So you can say, for example, API key and then you would have the secret value of the API key, right? And this would be your key and value pair. But you could have multiple ones. You can just store not just one API key, you could store, for example, a secret key for the API and you have a second value, a secret secret value, right? So you're really free to have as many key value pairs and that's also a little bit of a difference versus something like the Parameter Store.

### ⏱️ [02:21 - 03:05]

So you can do this in secret or you can also do it in plain text and you pass in a JSON. So this would be a way to copy and paste a JSON if you prefer this to entering things manually in this UI. Then you select the encryption key. So do you want a default encryption key or do you want to use a KMS key you have created and so on to encrypt these secrets? So I'll use my KMS key for example, and then I'll click on next. Then you need to give your secret a name. So I'll call it prod my secret API. And then you can have a description, you can have tags, and then you click on next. And then here we can configure automatic or not automatic rotation. So that means that if you have automatic rotation, automatically your secrets will be rotated.

### ⏱️ [03:05 - 03:52]

And so that means that for example, here, I can say every 60 days, I want you to rotate my secret, but you could have a custom value if you wanted to, the max being one year. And so that means that after 60 days, there will be a Lambda function that will be invoked. And so you would need to create that Lambda function. And that Lambda function needs to have the role to rotate that secrets. So that means, for example, generating a new username or refreshing the API key credentials with a third party. And so you're free to do whatever you want with your Lambda functions. But the idea is that after 60 days, it will be invoked automatically by Secrets Manager, to rotate the secret we have just stored. And that makes it a really powerful secret management solution. So right now, disable the automatic rotation, and I'll click on next.

### ⏱️ [03:52 - 04:39]

And so we're good to go. And we can have simple code in any of our languages that we commonly use to retrieve that secret. For example, with Python, if we look at it, there's a get secret function, and you pass in the secret name, the region name, and then you just initiate a Boto client to do API calls. And then to get the value, you do client.get_secret_value. You pass in the secret ID, which is the secret name, and then you get the response. And in the response, then you can just look at the keys that you need. For example, in the key value pair we had. And here, secret string is the value of the key you want to retrieve. And that's it. Very, very fairly simple. And you have this for the language you are. So if you're more of a Go person, here's Go, JavaScript, Java and so on okay, and that's as easy as it is to use the Secrets Manager.

### ⏱️ [04:39 - 05:23]

And so this is just a normal key value pair secret. And let me just show you how to do a RDS database. So I'll call this admin and then super secret password. And then we would encrypt those as well. And similarly, you can also link this to an RDS database that the secret will access. So the idea is that with these special integration with RDS or Redshift or DocumentDB, you would have to select a database to integrate this with. So that makes it a little bit more powerful because now the Secrets Manager will hold the value of the username and the password. But on top of it, it will also set these values on the linked RDS database automatically. And you can also enable rotation as well to make sure that the secret rotates every so often.

### ⏱️ [05:23 - 05:48]

So this one is just to show you this, but you are not going to create an RDS database just for the sake of linking the secret to it. But you get the idea. So that's it in a nutshell for Secrets Manager. When you're done, you can just delete that secret and you'll be good to go and you can have a waiting period as well just to make sure that it doesn't get deleted hastily. So that's it for this lecture. I hope you liked it and I will see you in the next lecture.
