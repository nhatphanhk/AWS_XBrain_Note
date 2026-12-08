# ACM - Advanced

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 216  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36238128)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:45]

So now let's do a deeper dive into ACM. The first thing is that you can have a private certificate authority on ACM. So it allows you to actually issue certificates privately and you manage the certificate authority, including root and subordinate CAs. So with this, you can deploy end-entity X.509 certificates. What that means is that these certificates can be used by your application, they're end entities, that these certificates cannot be used to issue more certificates. These certificates are trusted only by your organization, not the public internet, because it's a private certificate authority. It has deep integration with services such as Amazon EKS and really any service that is integrated with ACM.

### ⏱️ [00:45 - 01:32]

So you'll have CloudFront, API Gateway, ELB, EKS, whatever you want, as long as, of course, the traffic is private and within your own infrastructure. So these certificates can be issued for users for whatever they need, for example, for client VPN purposes. They can be issued for computers. They can be issued for APIs that will expose a private URL, or IoT devices. So the use cases of using a private certificate authority is to do encrypted TLS communication from internally to cryptographically sign code, to authenticate users, computers, API endpoints, and IoT devices, and to also help enterprises build a Public Key Infrastructure, a PKI. Okay. Next we have the validation techniques of certificates in ACM.

### ⏱️ [01:32 - 02:21]

So when you have a public certificate, so we're back into the public realm now, you must prove that you own or control the domain because otherwise you cannot have a public certificate. So several ways of doing it. The number one is to do DNS validation, and here we're going to leverage a CNAME record that we create in our DNS config. It could be Route 53, it could be out there as well. And what's going to happen is that because you were able to insert this CNAME record, you are going to be issued a TLS certificate and you're good to go. So this is the preferred method for automatic renewal purposes because everything is programmatic and it only takes a few minutes to verify. So how does that work? The admin creates a CNAME record in your DNS, for example, Route 53, and ACM tells the admin what record to create.

### ⏱️ [02:21 - 03:09]

And then it looks like something like this with some big name and big value. And then the ACM will say, "Hey, I can verify that indeed you own this domain, so I can issue this certificate for you." So it goes into pending validation, and the record is validated and we're good to go. So the other way to do it is email validation. So a validation email will be sent to common email addresses you've registered, such as the administrator, admin, hostmaster, postmaster, a webmaster email. And then within the email you will receive, there's a link to click, you click it and you'll have verified your domain. It takes a few minutes to verify it though. This is only relevant for public certificates. In case you have a private certificate, you don't need to verify anything because you own the private certificate authority.

### ⏱️ [03:10 - 03:54]

So for automatic renewal, say you fail to renew a DNS validated certificate maybe because there is a missing or inaccurate CNAME records in your DNS config, then you can trial email validation and it will require your manual action of the domain owner. So ACM will send a renewal notice 45 days before the expiration and the emails are going to be sent to the domain's common email addresses we just discussed. The email will contain a link that the domain owner can click for easy renewal and then you'll be good to go. You'll have a renewed certificate with the same ARN. So for example, this certificate is about to expire in 45 days. A renewal email is sent to the administrator and then we click the validation link and we're good to go.

### ⏱️ [03:54 - 04:40]

Remember that this is only in the case where ACM cannot renew your domain thanks to DNS validation. Now, how do you resolve a pending validation certificate in ACM? So again, confirm the CNAME in your DNS config, so you can use the dig command, for example, to verify the value of the DNS config itself, and then make sure you have the proper value, no additional or missing characters. And then if your DNS provider automatically modifies your DNS records by adding the bare domain to the end, make sure to remove the bare domain from it. So sometimes you'll have example.com.example.com, that's common. And then if there is a CNAME and the TXT record that have the same domain name, then it may be a conflict for ACM. So test it out.

### ⏱️ [04:40 - 05:25]

And if you do have both the CNAME and the TXT record, then delete the TXT record. So instead of getting ACMs to issue certificates for you, you may want to actually manually create them. So there's a process for that. You can create a certificate manually and then you upload the certificates either to ACM or IAM. So you will use your local tools to actually generate a certificate signing request. You will submit this certificate signing request file to an external certificate authority that will validate, again, the ownership and issue a certificate for you. They will have their own methodology, but that is not ACM because you want to do this externally from ACM. You get back a certificate, and you can upload the certificate into ACM or IAM.

### ⏱️ [05:25 - 06:15]

So there could be reasons why you would want to do this, but it's much easier if done everything within ACM, but still, you have the capability of importing certificates in there. So how do we monitor for expired imported certificates? So we'll have a daily expiration event 45 days prior to expiration. And of course, because they are imported certificates, we cannot automatically renew them because they've been signed elsewhere. So the number of days can be configured, the events will be appearing in EventBridge, and then you can have Lambda functions, SNS notifications, SQS messages, whatever you want for your integration, or you can have also a rule in Config called the acm-certificate-expiration-check to check regularly for the expiring certificates, and you can also send the non-compliance events into EventBridge.

### ⏱️ [06:16 - 06:28]

So two ways of doing it, but if you do have a manually imported certificate, you will have to manually renew it outside and then re-import it. All right, that's it for this lecture. I hope you liked it, and I will see you in the next lecture.
