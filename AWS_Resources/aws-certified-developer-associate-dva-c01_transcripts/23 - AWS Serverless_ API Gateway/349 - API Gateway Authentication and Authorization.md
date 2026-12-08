# API Gateway Authentication and Authorization

> **Khóa học (Course):** Ultimate AWS Certified Developer Associate 2026 DVA-C02  
> **Chương (Section):** 23 - AWS Serverless: API Gateway  
> **Bài giảng (Lecture):** 349  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-developer-associate-dva-c01/learn/lecture/19731690)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:51]

Now here is a pretty heavy lecture around API Gateway security, but one you should master, so I've tried to include as many diagrams as possible. So the first one is to use IAM permissions to access your API Gateway. That makes sense, this is what we've been doing so far, we use an IAM policy and we attach it to user and role and we're able to invoke our API Gateway. So in this case the authentication is done through IAM and the authorization is done through an IAM policy. So this is the optimal way to protect your API Gateway if it's being accessed within your AWS accounts, so that includes if you're using EC2 instances, Lambda functions, or IAM users, et cetera et cetera. In order to pass your IAM credentials to the API Gateway, there is a leverage of the signature V4 capability where the credentials are going to be signed and then placed into headers.

### ⏱️ [00:52 - 01:44]

So let's take an example, the API Gateway is deployed into a stage and secured with IAM permissions, and there's a backend of a Lambda function. So first our client is going to do a rest API call and we'll pass the SigV4 headers, then gateway knows how to decrypt those, so it will check with IAM if the user is authorized and so there will be an IAM policy check, and so as soon as this is done the API Gateway will, if it's authorized, talk to the Lambda function in the backend and return the result to the clients. So that is the first permission mode and it is very simple. Now this can be combined with resource policies. So, resource policies sound a lot like Lambda resource policies because they are for the exact same purpose, they allow you to set a JSON policy on your API Gateway to define who and what can access your API Gateway.

### ⏱️ [01:44 - 02:38]

So the main use case of resource policies is to use cross account access, so we would define a JSON policy just like this and combined with IAM security, we are able to give access of users or roles in other accounts directly into our API Gateway. So this is for cross account access, but you could also use resource policy to filter for specific IP addresses, or to allow only for a VPC Endpoint. So that is the first category of security. The second category is around Cognito user pool, so we'll see Cognito in its own section, but Cognito at a high level it's a database of users. So Cognito will manage fully the user lifecycle and the token of connection to Cognito will expire automatically, and so the API Gateway will verify the identity of the people connecting to our API Gateway with Cognito.

### ⏱️ [02:38 - 03:32]

There's no custom implementation required, so in this case the users have to authenticate with the Cognito User Pools, and then the authorization is set at the API Gateway methods level. So, if we have a look here our API Gateway is talking to a Lambda function in our backend, and then, our client first authenticates with the Cognito User Pool to retrieve a connection token. So the users are already registered in user pool, then our client is authenticated it receives the token and it will pass the token in the API call to our gateway. Now what will happen is that the API Gateway has a direct integration with Cognito User Pools, and it will evaluate the Cognito token with the Cognito User Pool and if the token is correct, it's going to allow access to your backend.

### ⏱️ [03:32 - 04:16]

So this is a very easy kind of security one we'll be exploring. And then the last one is Lambda Authorizer, formerly called Custom Authorizer, and this one is the most flexible but requires the most involvement on your end. So it is a Token-based authorizer with a bearer token, and this looks like a JWT so JSON Web token or OAuth. And so the idea is that, we can pass a request based parameters with headers or query strings into a Lambda authorizer, and the Lambda function will have to evaluate what we pass to it, and if it's happy, return an IAM policy for the client that made the request and the policy will be cached. So I will be explaining this in diagram it will be much clearer.

### ⏱️ [04:16 - 05:02]

So the authentication in this time is external so it's up to you to authenticate your users any way you want, and the authorization has to be done in your Lambda function. So, here's a diagram it should make a lot more sense. So the API Gateway has a backend to get on the function, and our client first authenticates with a third party authentication system. For example, it could be Auth0. So we retrieve a token from our third party authentication system, and then we pass this token to the API Gateway, either through a header or through request parameters. Then the API Gateway is integrated with a Lambda Authorizer, so this is a Lambda function that will retrieve some information around the context as well as this token that we authenticated from.

### ⏱️ [05:02 - 05:50]

Then the Lambda function is something we have to program so it's up to us to verify that token, maybe talk to the third party authentication system to verify the validity of the token, and if it is valid, then the Lambda function will return and have to create an IAM principal and IAM policy, and this is done once then it will get cached into a Policy Cache and then the API Gateway will talk to our Lambda backend. So, the Lambda Authorizer is a lot more involved as you can see, and it is used mainly when you're using a third party authentication system. So, what do we need to remember going into the exam? Well, just a high level thankfully, so with IAM security this is great when you have users and roles already created in your accounts, and if you look at doing cross account access, then you need to use resource policy on top of things.

### ⏱️ [05:50 - 06:36]

It's great for handling authentication and authorization the way we already know, and this leverages Signature v4 as a technology. The Custom Authorizer is great when you have third party databases of users and it's very flexible because, we choose what IAM policy we return and we need to enable and handle ourselves the authentication, and the authorization in the Lambda function. And even though the results are cached we still pay for the Lambda invocation and that can take awhile. And finally, the Cognito User pools in which we manage our own user pool. We'll see this how we can do it in the Cognito section. We don't need to write any custom code so this is preferred and we must implement authorization ourselves, in the backend Lambda function. So that's it for security now let's go into the console to see these options very quickly.
