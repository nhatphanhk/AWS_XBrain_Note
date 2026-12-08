# Sample Question 3

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 18 - Exam Preparation  
> **Bài giảng (Lecture):** 216  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/19143854)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's go with question three. A team is building an HTML form hosted on a public Amazon S3 bucket. The form uses JavaScript to post data to an Amazon API Gateway endpoint, and the endpoint is integrated with AWS Lambda functions. The team has tested each method in the API Gateway console and received valid responses. Which combination of steps must be completed for the form to successfully post to the API Gateway and receive a valid response? Select two. So here we have a public Amazon S3 bucket and there's a JavaScript post that is retrieved from that bucket that will post data to Amazon API Gateway, which is another endpoint.

### ⏱️ [00:42 - 01:31]

And the trick is here, we're looking at an HTML form. So here we have to remember that whenever there is an HTML form, there is going to be a web browser involved. So this is already a hint. So let's look at the architecture, very simple. Our public S3 bucket will send to our client our JavaScript file, and the client will then post some data to an API Gateway that will be executing a Lambda function. So far, the API Gateway has a URL, but the public S3 bucket does not have a public URL because it is not enabled as a website, I would say, yet. So let's look at the options. Well, we have A, configure the S3 bucket to allow cross-origin resource sharing or CORS. Number two, host the form on Amazon EC2 rather than Amazon S3.

### ⏱️ [01:31 - 02:15]

C, request a limit increase for API Gateway. D, enable cross-origin resource sharing in API Gateway. And E, configure the S3 bucket for web hosting. So here, when I look at these multi-answer questions, I like to group answers together and to see which ones are related to each other so I can choose one or the other. So for example, if we look at option B and option E, they look very similar. The number one is saying, host the form on Amazon EC2 rather than Amazon S3. And the other one is saying configure the S3 bucket for web hosting. So both these answers address the question of how does the client retrieve that JavaScript file from a web browser.

### ⏱️ [02:15 - 03:08]

And so in this example, we have EC2 or S3. Now, S3, we can configure it as a web hosting platform, so we know that works and it's already a public S3 bucket, so that would be perfect. But we could also host the form on Amazon EC2 rather than Amazon S3, and that wouldn't give us any benefits. Actually, that would probably take us back a little bit. Yes, that would work, but we would not be serverless. We would have to handle Amazon EC2 instance, probably update it once in a while. So option B, although it would work, is a very bad architectural decision. So we have to go with option E for configuring the S3 buckets. And now we have three options, A, C, and D, that are related to each other. So two of these options are related to CORS, and one is for a limit increase on API Gateway so there is no information in the question that says that the API Gateway was not responding once in a while because of heavy load.

### ⏱️ [03:08 - 03:50]

So the limit increase for API Gateway does not make any sense because the question hasn't said anything related to this. So we have to rule that answer out. Now we're left with two options. They're both related to CORS. Should we apply CORS on the API Gateway or should we apply CORS on the S3 buckets? And to understand CORS, you need to remember what is the order of things that happen in this sequence. So our client first retrieves the file from the S3 bucket by visiting the public URL of the S3 bucket and then invokes another URL that is not on the same domain, and that URL belongs to the API Gateway.

### ⏱️ [03:50 - 04:32]

So from a security perspective, the client is going to be asked whether it can or should make an answer, a request, sorry, to the API Gateway. Because that is the second thing in that is the website we haven't visited because it has a different URL. So the CORS here, security, has to be defined on the API Gateway. So let me just be very clear. So we do a GET from the public S3 bucket and we look at the URL of the S3 bucket hosted as a website which looks like the one I put in green. So we visit this URL and we get all the static assets including that JavaScript file that is going to be run from our web browser.

### ⏱️ [04:33 - 05:16]

Then our web browser from the JavaScript file is instructed to make API calls to a completely different URL. And so web browsers have defined CORS as a browser-based security to make sure that we could not launch attacks onto other websites if we were not authorized to do so. So this is a browser-based security. So the browser will say, hey, I'm happy to make this API call to this other URL just give me, only if this other URL allows me to make that API call. And so this is where you need to define CORS on the API Gateway and say, hey, you can make requests on my API Gateway if your origin website is the one from the public S3 bucket. And this is how CORS is.

### ⏱️ [05:16 - 05:42]

So CORS you need to include headers and one of these headers is Access-Control-Allow-Origin, and you define this on the API Gateway level and you're saying, okay, you allow the origin of the public S3 bucket to be making API calls onto our API Gateway so here it's very clear that the CORS that needs to be defined is on the API Gateway and not on the public S3 bucket. Okay, so I hope that was helpful and I will see you in the next lecture.
