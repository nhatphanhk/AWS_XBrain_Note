# SAML vs SCIM vs OAuth 2.0 vs OIDC

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 03 - Identity & Federation  
> **Bài giảng (Lecture):** 008  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881809)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

OK, so now let's talk about four different protocols that the exam will make appear and you need to be able to understand them. So here's a summary, but we're going to go into the slides one by one to really understand how they work. So the first one is SAML 2.0. It's used to help your employees sign in with their company logins and reach their AWS accounts. So SAML 2.0 is an XML standard, and your identity provider, IDP, will sign an assertion saying who the user is. So your IDP, for example, could be your Microsoft Entra ID, your Okta, your ADFS. It's your corporate directory.

### ⏱️ [00:42 - 01:23]

So the employees will sign in to your corporate IDP, and then the corporate IDP is connected to IAM Identity Center, for example, and you're going to get a SAML assertion out of it, a signed XML, which is going to verify the user identity. And then the Identity Center, for example, is going to trade the SAML assertion for temporary AWS credentials that will allow your employee to access your AWS accounts. Without Identity Center, we need to use the AssumeRoleWithSAML AWS API call to make this work. But now with Identity Center, we just connect it to your corporate IDP and we're good to go.

### ⏱️ [01:23 - 02:08]

So remember that SAML 2.0 is used for sign-in. Next we have SCIM. So it's automatic user and group provisioning. So the idea is that how do we keep our AWS users and the groups synchronized with the company directory automatically? So the idea is that we use SCIM. So it's a standard API to create, update, and delete users and groups. So now the idea is that your directory, for example, Entra ID or Okta, is going to push, thanks to SCIM, every user and group to your IAM Identity Center. That means that you have a full synchronization of your groups and your users, for example, your developers and your admins. And then you set permission sets per group and they can access your accounts.

### ⏱️ [02:08 - 02:55]

In case someone leaves your company, then they're going to be disabled in your input directory. And therefore thanks to SCIM it will be synchronized and also it will be removed from IAM Identity Center. So SCIM allows you to provision users and SAML 2.0 will help you sign the user in and make them get AWS credentials. So in practice you want to use both together. Next we have OAuth 2.0. So it allows your app to get tokens to call APIs. So it's the authorization layer. So a server is going to issue access token with scopes, and the scopes will define what the app may do. So how does that work? Well, your client is going to be connected to Cognito User Pool, for example, which is going to be the authorization server.

### ⏱️ [02:55 - 03:40]

So we're going to pass in the client ID and secrets. And after logging in, Cognito User Pool is going to return us access tokens with scopes. Then we're going to be able, for example, to call the API Gateway with a JWT authorizer, which is going to check the token and the scope before calling the backend, making sure that the token is scoped to be able, for example, to call the Lambda function in the backend. And then if it's okay, yes, the backend will be called. Then we have OIDC, which is a Web Identity Federation. It allows code running outside of AWS to get AWS credentials, and you have no access key stored. So it relies on OpenID Connect, which is a sign-in layer on top of OAuth 2.0. How does that work?

### ⏱️ [03:40 - 04:23]

Well, for example, you're going to connect GitHub Actions Workflow to STS. So there is a identity provider that we need to trust. So this is the one. GitHub Actions Workflow is going to send the JWT to STS. STS is going to check the role's trust repo and making sure that the IAM role trusts GitHub's OIDC provider. And if so, send back to GitHub Actions Workflow temporary credentials. From there, we're going to be able, from GitHub Actions, to deploy directly in CloudFormation because this is what the temporary credentials allow us to do. This is the API called AssumeRoleWithWebIdentity, which is going to allow you to swap it for temporary credentials.

### ⏱️ [04:23 - 05:07]

So this is a mechanism that is used in the backend by GitHub Actions, EKS pods, or mobile apps. So as a summary, we have these four things and you don't need to choose them. But if you knew them at a high level, not in too much details about what they do and how they're used, this could help you at the exam. So SAML is for sign-in. It's an XML assertion sent to the IDP and you use it to sign in users, usually with Identity Center or AssumeRoleWithSAML. SCIM is a way for you to provision your users and your groups and update them and synchronize them, for example between your Okta or your ADFS with Identity Center. OAuth 2.0 is a way for you to get authorization.

### ⏱️ [05:07 - 05:48]

So you get the access token plus the scopes to call APIs. This is used by the Cognito user pools, by the API Gateway JWT authorizer. And OIDC, OpenID Connect, is a layer on top of it. And this is for you to get AWS credentials, okay, to trade this AWS credentials and using the API code called AssumeRoleWebIdentity. So let's see for this lecture. I know it's a difficult one, but now you should know enough. This is not detailed. The exam will not ask you detailed questions around these protocols, but it's good for you to have seen them once at least because they can come up and they can help you. All right, that's it for this lecture. I hope you liked it and I will see you in the next lecture.
