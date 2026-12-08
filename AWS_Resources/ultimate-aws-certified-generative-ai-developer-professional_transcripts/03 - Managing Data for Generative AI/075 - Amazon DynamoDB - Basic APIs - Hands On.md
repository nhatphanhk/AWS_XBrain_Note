# Amazon DynamoDB - Basic APIs - Hands On

> **Khóa học (Course):** Ultimate AWS Certified Generative AI Developer Professional  
> **Chương (Section):** 03 - Managing Data for Generative AI  
> **Bài giảng (Lecture):** 075  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/learn/lecture/53642209)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

So let's have a look at these data API calls we can do. So, if I go on my table, as we can see right now, we are in the 'Scan' and we can select a table, and then we click on 'Run'. So, 'Scan' is going to scan the entire table and, obviously, going to return many items to us. If we wanted to create an item, what we could do is specify user ID, so alice456. Then, we specify a timestamp, so let me just do this one very quickly. And then, T zero five, zero six, and zero zero. Here we go. Okay, and then some contents for it. Alice blog, okay. Now, let's create this item.

### ⏱️ [00:43 - 01:31]

So, this was a put item. Why, because we have sent a new item into DynamoDB, and we specified user id a post timestamp, and this was new, so it got created. If you want to look at update item, what I can do is action and then edit. And then, I will just edit one specific attribute, so Alice blog edited, and click on save change and behind the scene, this is going to do a update item API call. So, we have seen updates. Now let's look at gets, so if I click on this one, for example, and I'll go into the 'Item editor'. Well, behind the scenes, by clicking on this row, on this item, I was able to retrieve the content of this item and so this was a get_item that was done. So, this is good. Now, we can do obviously batch actions, so we can do action and then 'Delete Items', which will be a batch delete item.

### ⏱️ [01:31 - 02:17]

Okay, so batch writes and then batch deletes. But, if you wanted to delete everything in the table, you could do a 'Scan' and a batch delete, but this would not be very efficient. The other way to do it would be to simply drop the table, and be done. Now, finally, let's have a look at 'Scan' and 'Query'. So, scan really gives you all the tables you have, and then you can apply a filter if you wanted to, but this is done client side for this filter, so this will be filtered in your web browser, not in DynamoDB directly. Or, you can do a query. And, a query is very helpful because we can specify a specific user ID. For example, John123, and then click on 'Run'. And, this gives us all the items of John123. But, also, we could have a query and specify a condition on the post timestamp, which is a sort key.

### ⏱️ [02:17 - 03:00]

And so we can have equal to, less than equal to, greater than, between, and begins with. So, if you wanted to know all the posts after, say 2021-11, and click on 'Run', we will only get one return item. But, then, if we do 2021-09, we get two items back. So, as we can see, the queries is only done on user ID and post timestamp. We don't have to, we cannot query on the content or search for the content. We could filter on the content if we wanted to, afterwards, but this will be done client side. So, this really shows you the power of using partition keys, such as a hash key and a sort key, okay?

### ⏱️ [03:00 - 03:09]

So that's it, we've seen all the APIs of DynamoDB. Now, let's just do a scan and retrieve all the data. So, I hope you liked this lecture and I will see you in the next lecture.
