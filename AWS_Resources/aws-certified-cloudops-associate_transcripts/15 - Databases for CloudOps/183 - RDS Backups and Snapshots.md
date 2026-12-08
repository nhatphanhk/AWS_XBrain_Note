# RDS Backups and Snapshots

> **Khóa học (Course):** AWS Certified CloudOps Engineer Associate SOA-C03 2027  
> **Chương (Section):** 15 - Databases for CloudOps  
> **Bài giảng (Lecture):** 183  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-certified-cloudops-associate/learn/lecture/27514100)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:42]

Okay, so let's talk about the differences of backups and snapshots in RDS. So backups are going to be continuous and they allow point in time recovery. So the backups will happen during the maintenance windows. And when you delete a database instance, you can retain all the automated backups that have been done. So the backups will have a retention period, and you set it between zero and 35 days. So that means that if you wanted to backtrack to any point of time within the last, say 35 days, you could use backups for that. And to disable backups, you would set the retention period of the backups to zero. Snapshots are different. Snapshots will take IO operations and they will stop the database from seconds to minutes while the snapshot is being taken.

### ⏱️ [00:42 - 01:27]

And if you have a Multi-AZ enabled and you do a snapshot, then the snapshot will not be done on the master, it will be done on the standby database. The snapshots are going to be incremental after this first snapshot and the first snapshot is going to be taken in full. And the idea with snapshots, you can copy them and share them across accounts. Now, manual snapshots do not expire. So you can take a manual snapshots, okay? And you can take a final snapshot when you delete your database. No matter what, if you have a backup or a snapshot and you do a restore from them, restoring from an automated backup or database snapshot, will create a new database instance. You cannot do an in-place restore, okay? Now, let's talk about snapshots sharing, because you can not share backups. So a snapshot can be shared.

### ⏱️ [01:27 - 02:13]

And this is a very, very similar way to how you share EBS snapshots. So if you remember how you can share EBS snapshots, then you're good to go with RDS snapshots. We can share them with other accounts. And if you allow them to be shared, then the other accounts can create an RDS database directly from your snapshots. So manual snapshots can be shared with other AWS accounts. It has to be manual, okay? And an automated snapshot cannot be shared. You have to copy it first. So when you share an unencrypted snapshot, it works, or if you have a snapshot that is encrypted with a customer master key, it has to be yours, and then if you do it, you can share it as well. But if you wanted to share an encrypted snapshot, you first need to also share the CMK associated with that snapshot. So this is the same diagram as EBS that we've seen from before.

### ⏱️ [02:13 - 02:57]

So we have a snapshot that's encrypted and it's shared with another account. The other accounts can only read that snapshot if it has the IAM permissions to get access to the underlying CMK of the snapshots. And if that is the case, then the database instance can be launched and you're good to go. So if we have a look at this database right here, so here's our database and we have maintenance and backups. And as you can see, backups are going to be automatically enabled for seven days, and then the tags are going to be copied to the snapshots as well. So there's a backup window, which is defined right here, which is 30 minutes at night. And you can edit the backup settings if you want to replicate to a different region or to replicate the automated backups.

### ⏱️ [02:57 - 03:42]

And then some snapshots also are being taken, and they could be automated or manual, and this one has been automated. So if you go on the left hand side into automated backups, as we can see, my database right here is being currently backed up. And so the backups will appear right here and we can get some information. And you can see if their current region, if they're replicated and they're retained. And if you go into snapshots, you will see the manual snapshots or the system snapshots. So you can take one of your database. For example, you can take this one and you could create a snapshot from it. So you do Action and then take snapshots. And this snapshot will live forever because you're taking it manually, whereas an automated backup or automated snapshots will go away at some point.

### ⏱️ [03:42 - 04:03]

So this is really the idea behind it. And then once you have your snapshots, what you can do is you can share them. So you can take one and then you can copy this one. And then once it's copied it's yours, and then you can share the snapshots to another account. And then you can see the snapshots that have been shared with you right here as well, okay? So that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
