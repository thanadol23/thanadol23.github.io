---
title: Integrity Checking in Linux
permalink: /Integrity-checking
---

# Integrity Checking in Linux

**ผู้จัดทำ** [Thanadol Onsri](/Profile)  
**รหัสนิสิต** 6730200162

## ขั้นตอนการทดลอง

1. สร้างไฟล์ `Thanadol.txt` ที่มีข้อความ `KUSRC`

   ```bash
   echo KUSRC > Thanadol.txt
   ```

2. อ่านข้อความในไฟล์ก่อนแก้ไข

   ```console
   $ cat Thanadol.txt
   KUSRC
   ```

3. คำนวณค่า SHA-256 ก่อนแก้ไข

   ```console
   $ sha256sum Thanadol.txt
   1596dc5fabfc20ecf1aefcddb99ba09ce73e44564eeba36ee725c49b59aa4511  Thanadol.txt
   ```

4. เขียนข้อความ `Error` ทับข้อความเดิม

   ```bash
   echo Error > Thanadol.txt
   ```

5. ตรวจสอบข้อความล่าสุดในไฟล์

   ```console
   $ cat Thanadol.txt
   Error
   ```

6. คำนวณค่า SHA-256 อีกครั้งหลังแก้ไข

   ```console
   $ sha256sum Thanadol.txt
   cd81d27b8db3fb3ef7ef2e9725a638fc423420387086ba280faa9330e913779b  Thanadol.txt
   ```

## ผลการทดลอง

เมื่อเปลี่ยนข้อความจาก `KUSRC` เป็น `Error` ค่า SHA-256 เปลี่ยนไปแม้ชื่อไฟล์จะเหมือนเดิม การเปรียบเทียบค่าแฮชทั้งสองครั้งจึงช่วยตรวจพบการเปลี่ยนแปลงของเนื้อหาไฟล์ได้

## ภาพหลักฐานการทดลอง

![ผลการตรวจสอบ SHA-256 ของ Thanadol.txt ก่อนและหลังแก้ไขบน CentOS 7](./img/hash.png)
