# KMS Encryption Context

> **Khóa học (Course):** Ultimate AWS Certified Security Specialty [NEW 2027] SCS-C03  
> **Chương (Section):** 07 - Domain 5 - Data Protection  
> **Bài giảng (Lecture):** 183  
> **Link bài học:** [Xem trên Udemy](https://telekomhu.udemy.com/course/ultimate-aws-certified-security-specialty/learn/lecture/54503375)  

---

## 📝 Nội dung bài giảng (Transcript)
### ⏱️ [00:00 - 00:44]

So now let's talk about KMS encryption context. So these are optional non-secret key value pairs that contain additional information about the data and KMS will use this encryption context as Additional Authenticated Data. So anytime you see AAD in the exam, think KMS encryption context. So the idea is that now instead of just encrypting a file with a KMS key, you're going to add encryption context. And say for example, that this file is for the department 10103. And the reason why we do so is that now the same context must be provided during the decryption. Even if you're using the same encryption key, it's not enough. You must also provide the encryption context back.

### ⏱️ [00:44 - 01:26]

So, you must provide again that it was for department 10103. So this is helpful to verify the integrity and the authenticity of the encrypted data. And it's also helpful to prevent any applications bug, because now if you have a something wrong in your application and you haven't updated the encryption context, then the decryption is going to fail and you know something is wrong in the way you've been handling the encryption. So this is not to store secret, it's not an additional security on top of encryption, it's not encrypted data. So anyone can read the data, it's outside of your encryption file, but it's a really good way to contextualize your encryption data. So do not store sensitive information on it.

### ⏱️ [01:26 - 01:37]

From an exam perspective, this must be used to provide Additional Authenticated Data within KMS service. All right, I hope you liked it and I will see you in the next lecture.
