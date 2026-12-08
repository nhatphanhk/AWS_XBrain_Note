# WAF - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 05 - Domain 3 - Infrastructure Security  
> **Bài giảng (Lecture):** 112  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/36565818)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Okay, so let's practice using WAF and see the different options for protections. So, in here, the first thing I'm going to do is to go under IP sets and I'm going to create an IP sets because we're going to be using this in our web ACL creation. So, create an IP set and call it MyDemoIPSets. It's regional, and then we can include IP addresses, so this is whatever CIDR you want. So, it could be 10.0.0.0/24. It could be a specific IP if you really wanted to and so on. But, you can just add any type of CIDRs and you can separate them by commas or by new lines. So, of course, maybe this IP is not because, of course, there's one too many number and we're good to go. All right, let's save this.

### ⏱️ [00:43 - 01:28]

So, we have this demo IP set and now we're going to use it. So, let's go under protection packs or web ACLs and we're going to create one. So, let's scroll down and create our protection pack. So, we need to select an app category and then the app focus. So, you would select whatever the kind of app you have, I'm selecting everything. And then, do you want to focus on both, protecting APIs and web or just APIs or just web? So, this is, a what they call, a simplified flow, we're just going to choose both API and web right now. And then you have to select resources to protect. So, right now, we don't have any resources. So, if you click on Add regional resources, it's not working, or if you click on Add CloudFront distribution tenants, not working either, but you can just click on Skip for now.

### ⏱️ [01:28 - 02:10]

And here you can choose the type of risk protection you want. So, it is for Amplify application and CloudFront or is this for an API Gateway REST API, Application Balancer, AppSync, GraphQL API, App Runner service, and so on. So, we click on this, the second option for now. And we have initial protection. So, either we want to use a package version of WAF, so, we have here the recommended rules for us, which is, for example, we have rate limiting for GET request and POST, and PUT, and DELETE. We have the Amazon IP reputation list to detect bad IPs. The anonymous IP protection list, the managed IP DDoS protection and bot control.

### ⏱️ [02:10 - 02:55]

And there is a associated cost with this based on a million requests, a 10 million requests per month. Or you can go into the essential packs, and again, you have different kind of rules such as an IP allowlist, an IP blocklist, and so on. And this is the cost it will cost you. So, the last option, and this is the one we're going to explore, is to build your own pack. So, you click on this and here we can add rules. And so, this is the most interesting thing that we have to look at. So, here we can have a custom rule or use AWS managed rule group. So, if you click on this one, you can actually see that you have different kinds of rules. So, you have these free rules. For example, you want to be protected against known bad inputs.

### ⏱️ [02:56 - 03:39]

And this is a capacity of 200 against your entire capacity of your firewall. And then you can say, okay, the kind of inspection on all requests, and this is the kind of things that we're going to be blocking for. So, the rule has its own documentation, so we're not going to use this for now, but we have also, for example, paid rules if you scroll down. And you can for example protect against bot control or you can have as well DDoS protection for layer 7 attack, if you wanted to click on this for example. Okay, so we cancel this. And you can also buy a rule from the marketplace. We're not going to do this, but you can see a lot of different providers do provide their own rules and you would get to know why you want to subscribe to those and then use them.

### ⏱️ [03:39 - 04:23]

There's a cost associated with those because this comes from the marketplace, but, we're going to go into the custom rule. This is the interesting thing of how we can build our own rule. So, do we want a IP-based rule, a geo-based rule, or a rate-based rule or even a custom rule? So, we're just going to use IP-based rule to show you. So, here we have an action which is to block, either challenge, CAPTCHA, count or allow. And we're going to say block IPs. And so, here we can, no space. Okay. Here we have a statement and we can use an existing IP set and we can use the one that we've created just from before. And then, we can configure the rule.

### ⏱️ [04:23 - 05:15]

So we say, if and we have not, if the IP is not in our source IP address, that means in our IP set, then we're going to block the request. Effectively, we're going to only allow the IPs coming from the IP sets. And in case we block it, do we want to have a custom response to the user, yes or no? And this would be a kind of rule that we can add. You can add as many rules as you want. So, you have IP-based rule, you have geo-based rule, if you want to protect against specific countries. You would select the countries here and then maybe block or allow them. You could also have rate-based rules. So, if we go here, we say, okay, now we have allowed, so we say, Throttle demo, and I need to be able to write this correctly.

### ⏱️ [05:15 - 05:56]

Okay. So, we're saying, hey, and of course no space. So, we're saying here we want to have maximum 500 requests within a five minutes window. And we can also specify how we aggregate stuff. So, by the IP source address or by an IP address in the head, in a specific header or by custom key or to count just everything based on different statements, for example, countries and so on. But, so, for example, we say here we're going to count our source IP addresses up to 500 times in five minutes. And what happens once we have reached 500 requests in five minutes? We think that's too much.

### ⏱️ [05:56 - 06:40]

So, we either block or we challenge to make sure that a user is using a legitimate web browser, or CAPTCHA to make sure that a human is able to complete the CAPTCHA to pass the request, because we want to make sure that the user is actually human because we think that this is too much. So, this is the kind of thing we would do. And again, you would have a custom response and add labels and so on. So you can see, you can be very specific around how you create your web ACL protection packs in here. So, you have then the rules and then how much capacity they consume. So, here they use 1 and 2 WCU and you have a limit of, I believe, 1500 WCUs per web ACL.

### ⏱️ [06:40 - 07:29]

And you could edit the rule order if some were having priorities over others in terms of rule execution, I want to show you one last rule you can create. So, Add rule, custom rule, and then we scroll down and we have Custom rule. And this is the whole power of WAF rules. So, you can really go deep. So, I call this one BlockSQLInjectioninBody. And so, if a request matches the statement, we're going to block it, and then we have to inspect something, so, it's not the country, it's not these things, it's not the cookies, it's going to be the body. And so, we're saying, hey, if the body has, and we look at it, we have the match type which is scroll down, Contains SQL injection attack.

### ⏱️ [07:29 - 08:15]

So, if the body contains a SQL injection attack, then we're going to block it. And what happens if we have a content that's larger than what WAF can expect, then, for example, no match or continue or match based on how you want to treat these requests for. So, for example, if the request is too big, we'll say that it's probably a dangerous request, so we're going to just block it. Then, do we have a low or high sensitivity to SQL injection attacks? So, based on how many false positives we want, we're just going to say low and then click on Add rule and that's it. Now, we're protected against SQL injections in the body of our request. So, we have lots of power and flexibility around web ACLs and you can see each of them consume different capacity.

### ⏱️ [08:15 - 08:43]

So, when you're done with this, you scroll down, and then you enter a name, DemoWebACL, and then you would create this web ACL. But, if you create it, first of all it's not gonna do much because we don't really have a way to test it. And second of all, it's going to cost you $5 per month. So, I'm not going to create it, but the important thing is that you saw how it was like to create your protection for your protection packs on your web ACLs. All right, that's it for this lecture, I hope you liked it. And I will see you in the next lecture.
