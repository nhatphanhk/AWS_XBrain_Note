# AWS Backup - Advanced

> **Khóa học (Course):** Ultimate AWS Certified Solutions Architect Professional 2026  
> **Chương (Section):** 14 - Migration  
> **Bài giảng (Lecture):** 170  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/aws-solutions-architect-professional/learn/lecture/59881905)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:43]

So now let's explore Vault Access Policies for AWS Backup. The idea is that with these you can control who can delete backups in a vault and who can copy into it. So they're a resource-based policy that you attach to a backup vault. For example, you create it with a Deny Backup DeleteRecoveryPoint, which prevents people from deleting your backups. Or you can Allow Backup, for example, Backup CopyIntoBackupVault within the organization, which allows people to copy into your backup vault. An admin can still change this vault access policy. So it is not immutable. It can change. If you wanted to protect your backups from a compliance perspective, then you want to use Vault Lock.

### ⏱️ [00:44 - 01:26]

Now, how does multi-account work for AWS Backup? So you have hundreds of accounts and you want to enforce and monitor backups from one place. So first of all, in the management account, you turn it on and then you delegate the administration to the backup account. Then the backup account is going to run everything. So it's going to create backup policies. Their backup plans are going to be pushed to all the OUs and all the accounts within your organization. And then you have cross-account monitoring. So you can see all the backups, copies, and restore jobs. And the central vault is going to be the one receiving all the backup copies. So everything lives in the central backup account.

### ⏱️ [01:27 - 02:16]

Now, how does it work for cross-account copies with backup? So say, for example, you have an EBS backup. It's encrypted, but you want to replicate it and copy it to a central backup account. So both my accounts are in organization, and I need to turn on cross-account backup once in the management account. Now, what's going to happen is that my EBS volume is encrypted with a CMK, with a key from KMS, key A, and the backup is going to be in vault A. But we want to copy the backup with a new key, CMK-B. So it's going to be re-encrypted with a key from account B. And to do so, well, we need to have the CMK-A, so the key of the account A, shared with account B so that the re-encryption can happen.

### ⏱️ [02:16 - 02:42]

And so there is a bit of, of course, policies to do within KMS, and so this is why you cannot use a key managed by AWS. So if you encrypt with aws/ebs, which is an AWS managed key, because it cannot be shared, there is no way to do a cross account copy. So this is something you need to be aware of. All right that's it for this lecture. I hope you liked it. And I will see you in the next lecture.
