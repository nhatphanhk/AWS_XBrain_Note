# AWS Directory Services

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 06 - Domain 4 - Identity and Access Management  
> **Bài giảng (Lecture):** 167  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36174500)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So the exam has a strong emphasis on Microsoft Active Directory and AWS directory services. So I really wanna make sure that we both understand what this is, 'cause I think it's quite complicated, especially if you're not from a Microsoft background. And I wanna make sure you choose the right answer at the exam when a question or two comes up on this topic. So, what is Microsoft AD? It's found on any Windows server that has something called AD Domain Services. And it's going to be a database of objects would it be user accounts, computers, printers, file shares, security groups and it's gonna be a centralized way for a security management, creating the accounts, assigning permissions all in your Windows, and Microsoft environment.

### ⏱️ [00:43 - 01:26]

And the objects, the users, the accounts, the printers everything they're going to be grouped together and organized into something called a tree. And as the name indicates a group of trees is called a forest. So, why do we have Microsoft AD? For example, we have a domain controller that knows that John is the username and password is the password which is not a very strong password, but anyway and we have other machines Microsoft machines connected to this domain controller. The beautiful thing is that now one can use John password on any of these machines to connect and the Active Directory will check the login itself. So that allows us to synchronize sort of all these logins across the domain controller.

### ⏱️ [01:26 - 02:12]

That is something very, very simple simplified as well. Don't get at me if I don't do this exactly perfectly for the Microsoft AD but this is at a high level providing you an idea of how Microsoft AD works. So what is ADFS? Well, ADFS will provide single sign-on across applications and it has SAML integration across third party. For example, the console, Dropbox, Office 365 and so on. So we've seen how ADFS works. So remember the user will browse to URL in the Microsoft Active Directory Federation Services which will authenticate the user against a Microsoft Active Directory. The SAML token will be returned to the user and then the user will exchange it with AWS to get a sign in URL for the console. So we'll see how this will be improved with the SSO service later on.

### ⏱️ [02:12 - 02:58]

Okay, so now let's get into AWS Directory Services. We have three flavors and this is a managed service by AWS. So the first one is called AWS Managed Microsoft AD. As you can expect it's going to be a Microsoft AD in the cloud. So you're going to be able to create your own AD in AWS manage users locally, and it has support for MFA. You have to establish a trust with your on-premise AD and we'll see what that trust looks like. If you want to have some kind of connection between your on-premise AD and your AWS managed Microsoft AD. So let's have a look here in this diagram, we can see that the Managed AD is connected to the on-premise AD through a trust and it supports MFA and so the users can authenticate on the right hand side or on the left hand side.

### ⏱️ [02:58 - 03:46]

Then we have a Microsoft AD. As we have AWS directory services, AD Connector. So, I wish they named things differently, but anyway, so this is a proxy to make the link from your cloud AD to your on-premises AD and it supports MFA. And the users therefore they only managed in one place which is the on-premise AD. So in this case, the authentication goes to the AD connector, which is a proxy and it gets proxy back onto the on-premise AD to get the response. So in the first case with Microsoft Managed AD we had two places where the users were defined. They were defined on-premise and in the cloud and there was some trust between the two. But with the AD connector they're only defined on-premise and we've defined a proxy to access that on-premise AD directly from the cloud.

### ⏱️ [03:46 - 04:32]

Finally, we have Simple AD, which is not Microsoft AD it's an AD-compatible API. It's called Samba and it's managed in AWS but it's standalone and it cannot be joined with an on-premise AD. So in this case with Simple AD, it's a cheaper alternative. It doesn't have as much capability. It doesn't support MFA, for example. It cannot be joined to AWS services such as SQL Server and so on but it's going to be simpler, cheaper and maybe a good solution based on the questions you get. So we have three kinds of directory services and I think they're quite clear the differences but I really want to go deep dive into each of those to make it very very clear as to how they're different. So, with AWS managed Microsoft AD, you're going to be deploying Microsoft Active Directory within your VPC.

### ⏱️ [04:32 - 05:14]

So here's what it looks like. We have two AZs and we'll have two AD domain controllers or AD DC deployed in two different AZs for high availability. And now we're going to be able to create EC2 Windows instances and we can deploy traditional applications on these instances, for example, SharePoint or we can do something called seamless domain join from your Amazon EC2 instances in multiple accounts and VPC directly onto your domain controllers. This is a feature directly coming out of the managed Microsoft AD. And finally we have integrations. So if we deploy a Managed Microsoft AD in the cloud we can use it seamlessly integrated with RDS for SQL Server, WorkSpaces, QuickSight.

### ⏱️ [05:14 - 05:57]

And we can even create SSO to provide access to third party applications and I have another diagram showing you this in a second. This directory, so the Managed Microsoft AD can be a standalone repository in AWS, or it can be joined to your on-premise AD and we'll see how to join it in a second. The Multi-AZ deployment is going to be 2 AZ at minimum but in case you want to increase your scaling and your availability you are able to add more domain controllers. In this example, I'm adding two more domain controllers, so that's 4 AD DC and we have increased availability. Finally, this looks like RDS for Microsoft AD. So you have automated backups if you need to.

### ⏱️ [05:58 - 06:42]

And another last feature is that you get automated multi-region replication of your directory, if you need to. Now, let's have a look at the integrations in depth. So your managed Microsoft AD DC is in the middle, and it can get integrated with your on-premise Active Directory using something called two-way forest trust and we'll see this in a second in the next slide. It can also integrate with a bunch of AWS services. So most importantly is RDS for SQL Server, but also WorkSpaces, QuickSight, Connect, WorkDocs and single sign-on. And with single sign-on that we'll see in the future lecture we have access to more SAML business applications such as GitHub, Box, Dropbox, Office 365 and so on.

### ⏱️ [06:42 - 07:27]

Finally, your traditional Active Directory applications such as your .NET apps, your SharePoint and your SQL Server that you deploy on EC2 instances can obviously be integrated with that Active Directory that's managed by AWS. So, what do you remember out of it? That is going to be the most integrated with AWS offering from directory services. Now, something I want to highlight is how to connect this to your on-premise Active Directory because that is going to be extremely important going to the exam to understand this subtlety. So you are able to connect your on-premise AD to AWS Managed Microsoft AD. And for this, you need to set up a Direct Connect and this is going to be DX in this course or a VPN connection between the two.

### ⏱️ [07:27 - 08:15]

So we have your on-premise and your VPC and we have set up a connection between these two. And so we have our on-premise Microsoft AD which manages its own user on-premise, and you have AWS Managed Microsoft AD this is going to also be managing its own users on AWS. And so you can set up three kinds of forest trust. The first one is one way when we have AWS trust on-premise the second one is the other one way which you have the on-premise trust AWS. And finally you have something called two-way forest trust where they both trust each other and so that means that you can access one from the other and vice versa. So let's have a look we have trust this way and trust that way. And so that means that we have a two-way forest trust. And the important thing to understand here is that this forest trust is going to be different than synchronization.

### ⏱️ [08:15 - 09:00]

So, replication is not something that is supported by AWS managed Microsoft AD. And so that means that their users are living independently on the two different Microsoft Active Directory. But thanks to this forest trust, they're able to talk to each other in case one user is missing from one and ask the other DC, hey do you think you have that user because I trust you so very important to understand that distinction. So, your traditional Active Directory app can connect to on-premise. Your EC2 instances can do seamless domain join onto your Microsoft Managed AD. But now, because we have set up a two-way forest trust your traditional Active Directory app in case it is trying to request a domain that belongs to AWS, thanks to the trust.

### ⏱️ [09:00 - 09:46]

It's able to go all the way and check the user on the right hand side. So this is the whole idea behind two-way forest trust. You don't need to know that level of detail in the exam but hopefully that gives you a much better idea of what is a trust between your on-premise and your online on AWS Microsoft AD. So, now let's talk about a bit more solution architecture because we have to get into those and they can be quite complicated but say you want to have your Microsoft AD that's on-premise replicated on AWS for minimizing latency. So, for example, we want to say, okay we want to have a replica of the on-premise AD on AWS, because if somehow the Direct Connect or the VPN goes down, then we still want our users to have connectivity and function correctly.

### ⏱️ [09:47 - 10:31]

So we also need to be establishing trust between these ADs. So what does it look like? Well, we have our on-premise Microsoft AD with one domain and we have the VPC AWS Managed Microsoft AD DC with another domain. The only way to set up some kind of replication is for you to deploy Active Directory on an EC2 Windows instance, and you will have to set up replication. And by setting up this replication we'll have a replica of our on-premise Microsoft AD onto our VPC which will help minimize latency and also have a disaster recovery strategy. And finally, we can set up a two-way forest trust between our EC2 instance and our AWS Managed Microsoft AD DC in this own VPC.

### ⏱️ [10:31 - 11:13]

So this is the kind of solution architecture that will be asked from you at the exam. So that's why it's really important to get the basics done first. And then talk about these little interesting twists on solution architecture. Okay, so that's all for AWS managed Microsoft AD. Now we have AD Connector, which is much simpler. So it's going to be a gateway. So a proxy to redirect your request to your on-premise Microsoft Active Directory there's no caching capability. The users are solely managed on-premise, there is no trust being set up and you need to have VPN or Direct Connect. And so it doesn't have this integration with SQL Server. It doesn't do seamless joining it can't share directory. So this is something a bit more basic.

### ⏱️ [11:13 - 12:03]

And hopefully the example will be very clear if you need AD Connector, there is some kind of directory proxy but AD Connector in case the connection goes down, well, it's basically useless. So how does that work? Well, we have our corporate office and the AWS Cloud and there will be a VPN or Direct Connect connection between these two, and then therefore we can have our Active Directory directly within our corporate office but our users who want to log in will happen to do the following flow. So first they will use the credentials onto a custom sign-in page. This sign-in page will be connected to the AD Connector which may be Multi-AZ. So in one AZ, the AD Connector will be used. This AD Connector then will proxy the request all the way through to the Active Directory on the corporate office and will perform LDAP authentication.

### ⏱️ [12:03 - 12:47]

And if this is good then the AD Connector will perform the STS AssumeRole on the IAM, which will get back temporary credentials. And then our user will be authenticated into AWS. Finally, you have Simple AD which is going to be very inexpensive Active Directory and it's going to have the most common directory features. It will support joining of EC2 instances, managing users and groups, but it won't support multifactor authentication. It will not support the integration with RDS SQL Server. It will not support SSO and it's only for a small amount of users. So, 500 users up to maybe 5,000 users depending on the tier you want to use. It's powered by Samba 4, and it's compatible with Microsoft AD in terms of the API but it's a lower cost, low scale.

### ⏱️ [12:47 - 13:09]

It only has basic AD capability or LDAP compatibility and you cannot set up a trust with an on-premise Microsoft AD. So that's it. Obviously the most important one is going to be the first one described but now you have the three options of directory services and hopefully there's a bit more clear which one to choose based on which circumstances at the exam. All right, that's it. I will see you in the next lecture.
