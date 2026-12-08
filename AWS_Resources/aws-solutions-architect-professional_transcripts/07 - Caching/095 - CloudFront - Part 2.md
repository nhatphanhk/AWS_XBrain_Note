# CloudFront - Part 2

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 07 - Caching  
> **Bài giảng (Lecture):** 095  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/18376524)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:49]

So let's keep on learning about CloudFront. So first we have geo restriction to restrict who can access your CloudFront distribution. So we have an allow list to say only users from these countries can access CloudFront, or we can have a block list to block users from banned countries or countries that you don't want to access your origin. So the country is determined by using a third-party Geo-IP database from within CloudFront. So the use case for geo restriction is to use copyright laws to control access to content. And on top of restriction, you can just customize your content as well per geolocation, because CloudFront automatically is going to add a header to the request called CloudFront-Viewer-Country, and that is going to be accessible to your origin or to a function such as Lambda@Edge.

### ⏱️ [00:49 - 01:33]

Now, CloudFront has signed URLs. So the idea is that you want to give a signed URL with an expiration to control access to content in CloudFront. So the idea is that, for example, we have CloudFront that is integrated with Amazon S3 through an OAC and an application server that wants to access some content on CloudFront, but it needs to be protected. So what's going to happen is that the clients will need to talk to an application server to generate a signed URL with a trusted signer. So the client will talk your application, will do authentication and authorization, and if it's all good, then your application server is going to generate a signed URL using the SDK onto CloudFront, and return that signed URL to the client.

### ⏱️ [01:33 - 02:21]

Then the client can directly access CloudFront by using this signed URL and getting the specific bit of content from your Amazon S3 bucket. So you would do this so that your Amazon CloudFront origin distribution, is not publicly accessible, doesn't have everything accessible to everyone, but instead, some files must be accessed or a signed URL for enhanced security. So you may ask me, what's the difference between using a signed URL and an S3 pre-signed URL? Well, CloudFront's signed URL allows you to access a path no matter what the origin is, so it doesn't apply only to S3. And then to sign this URL, there is an account wide key-pair that only the root accounts can manage. So you can filter by IP, by path, by date, you can add an expiration, so they can be quite complicated for the signed URL.

### ⏱️ [02:21 - 03:16]

And you can leverage caching features so that the signed URL may just access content cached on an edge location. The S3 pre-signed URL is just to issue a request as the person who pre-signed the URL. So in that case, you use the IAM key of the signing IAM principal. It has limited lifetime, and then you can use it to upload and download as well. So this is what a pre-signed URL looks like. Let's talk about field level encryption. So this is to protect sensitive information through the application stack and this adds an additional level of security alongside using encryption in flight using HTTPS. So the idea is that anytime sensitive information is sent by the user, the edge location is going to encrypt it and it will be only be able to be decrypted if someone has access to a private key, and therefore this will be using asymmetric encryption.

### ⏱️ [03:17 - 04:03]

So how does it work? Well, in the post request being made to Amazon CloudFront, then there will be a set of fields that we want to be encrypted up to 10 fields, for example, a credit card, and then we'll specify the public key to encrypt them with. So let's go through an example. We have a client talking over HTTPS to edge location, which will be forwarding it to the CloudFront service using HTTPS again and then it will go all the way to the origin using HTTPS to your application balancer, which will forward all the data using HTTPS to your web server. So everything is encrypted in flight, but we want to specify field level encryption. So say, for example, that our user is sending us some credit card information, and this is the one in orange right now.

### ⏱️ [04:03 - 04:48]

We specify that we want to have field level encryption for the credit card information and therefore the edge location will encrypt that field using a public key. So now the data being passed from the edge location to Amazon CloudFront to the origin will have the credit card information being encrypted thanks to the public key. And so the information will be passed all along until the web server, and then the web server will have access to the private key and will be able to decrypt that encrypted field using the private key to decrypt and get the credit card number. As we can see, all along the stack, none of the CloudFront location and application balancer will have the opportunity to decrypt that field.

### ⏱️ [04:48 - 05:32]

Only the web server will need to have some custom application logic to decrypt that field. So now let's talk about CloudFront Origin Shield. But first, let's look at CloudFront normal, which is without Origin Shield. So you have your edge location, they talk to your origin. For example, in this case it's Amazon S3. And so if you request the same file from different edge locations, each edge location is going to query for the file in Amazon S3, get it back, and cache it in its own edge location. So we know this and that makes sense. So here the edge locations may perform multiple times the same request to the origin. And for some origins that can be an overload or that could mean increased cost. So what's the solution? It's Origin Shield.

### ⏱️ [05:32 - 06:20]

That means that we're going to have an extra caching layer to help minimize the origin's load and improve its availability. So here we have added Origin Shield between our edge locations and Amazon S3. So just a setting and then Origin Shield will appear, but it's basically a cache for your cache. And so when the edge locations are requesting the same file, the file is going to be requested once from Amazon S3, and then it's going to be cached in the Origin Shield. And then any other edge location that requests this file from the Origin Shield, will just have access to it. So here we move the burden away from the origin into the Origin Shield, which is a scalable service by AWS that will allow multiple times the same request to be done and not overload the origin.

### ⏱️ [06:20 - 07:09]

So imagine Origin Shield as a cache for your cache to reduce the requests made to your origin. In CloudFront, you can run code at the edge. So this is an overview because we don't need to have such a deep dive on it. But the idea is that you want to change the requests and the responses close to users without having any servers to manage. So the use cases could be URL rewrites, redirects, you want to change headers, you want to do authentication checks, A/B testing, or have bots control. You have two options to do it. You have CloudFront functions or Lambda@Edge. So CloudFront functions are the cheapest. They're about one-sixth of the price of Lambda@Edge. They're going to be the default choice, and we'll see the difference of the two in a second. And Lambda@Edge is when you need more time, you need to do more network calls, or to change the request body.

### ⏱️ [07:09 - 07:53]

So these functions run on the edge location. So the request gets to CloudFront and then it gets modified or analyzed by these two functions or one or the other. So what's the difference? Well, the CloudFront functions run on the edge location. They're the closest to the users whereas Lambda@Edge runs directly on the regional edge caches. The code for CloudFront functions is going to be JavaScript, and it has to run under one millisecond. So it's just code that just does very simple things, and you can't do anything complicated that will take more than one millisecond. Whereas Lambda@Edge can be Node.js or Python, and it can be up to five seconds for a viewer request or up to 30 seconds for an origin request.

### ⏱️ [07:53 - 08:37]

In terms of triggers, the CloudFront function is going to be for the viewer request and response. Whereas for Lambda@Edge, you can modify both the viewer request and response, but also anything that comes to, that comes and goes to the origin, so the origin request and response. So more control here. You have no network access to the CloudFront functions and no body access, no access to the content of the request. Only, I would say, the headers, the URLs, the authorization, that kind of stuff. Lambda@Edge has access to everything. That's why it's a bit more powerful. So for CloudFront functions, you're going to pick it for any time you need to do manipulation or verification of the headers, URL rewrites, redirects, or check tokens.

### ⏱️ [08:38 - 08:50]

And Lambda@Edge is going to be for more complex logic whenever you want to call other services, change the request body or analyze it, or do heavy code transformation. And that's it, I hope you liked it, and I will see you in the next lecture.
