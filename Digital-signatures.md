---
title: Thanadol Onsri
permalink: /Digital-signatures.html
---

# [Thanadol Onsri](/Profile)

# Digital signatures

## Keyword

**Digital signatures** (ลายเซ็นดิจิทัล / ลายมือชื่อดิจิทัล)

## นิยามตาม CISSP Glossary (ISC2)

> Provide authentication of a sender and integrity of a sender's message and non-repudiation services.

แหล่งที่มา: [ISC2 CISSP Student Glossary](https://www.isc2.org/certifications/cissp/cissp-student-glossary)

## นิยามจากแหล่งอื่น (NIST Computer Security Resource Center)

สรุปความจากนิยามของ NIST:

A digital signature is the result of a cryptographic transformation of data. When implemented properly, it provides three services:

- **Origin authentication**: confirms who the data came from
- **Data integrity**: confirms the data was not altered
- **Non-repudiation**: the signer cannot later deny signing

It does not provide confidentiality.

แหล่งที่มา: [NIST Glossary: digital signature](https://csrc.nist.gov/glossary/term/digital_signature)

## คำแปลด้วย GenAI

แปลด้วยเครื่องมือ 2 ตัว คือ Claude และ ChatGPT

### นิยามตาม ISC2

**Claude:**

บริการที่ช่วยพิสูจน์ตัวตนของผู้ส่ง รับรองความถูกต้องครบถ้วนของข้อความที่ผู้ส่งส่งมา และป้องกันไม่ให้ผู้ส่งปฏิเสธความรับผิดชอบในภายหลัง

**ChatGPT:**

ให้บริการในการยืนยันตัวตนของผู้ส่ง (Authentication) ตรวจสอบความถูกต้องและความครบถ้วนของข้อความที่ผู้ส่งส่งมา (Message Integrity) และป้องกันการปฏิเสธความรับผิดชอบต่อการส่งข้อความ (Non-repudiation)

### นิยามจาก NIST

**Claude:**

ลายเซ็นดิจิทัล คือผลลัพธ์จากการแปลงข้อมูลด้วยกระบวนการเข้ารหัสลับ ที่ช่วยยืนยันได้ว่าข้อมูลมาจากผู้ส่งจริง ไม่ถูกแก้ไขระหว่างทาง และผู้ลงนามไม่สามารถปฏิเสธภายหลังได้

**ChatGPT:**

ลายมือชื่อดิจิทัล (Digital Signature) คือ ผลลัพธ์ที่ได้จากการแปลงข้อมูลด้วยกระบวนการเข้ารหัสลับ (Cryptographic Transformation) หากมีการนำไปใช้อย่างถูกต้อง จะช่วยให้สามารถตรวจสอบความถูกต้องของแหล่งที่มาของข้อมูล (Origin Authentication) ตรวจสอบความครบถ้วนและความถูกต้องของข้อมูล (Data Integrity) และป้องกันการปฏิเสธความรับผิดชอบต่อการกระทำ (Non-repudiation) ได้

อย่างไรก็ตาม ลายมือชื่อดิจิทัลไม่ได้ช่วยรักษาความลับของข้อมูล (Confidentiality)

## ตัวอย่างในโลกจริง

- **ชีวิตประจำวัน**
  - เบราว์เซอร์ตรวจใบรับรองของเว็บไซต์ธนาคาร (HTTPS) เพื่อยืนยันว่าเป็นเว็บจริง ไม่ใช่เว็บปลอม
  - แอปมือถือที่ติดตั้งจากสโตร์ถูกลงลายเซ็นโดยผู้พัฒนา ระบบจึงตรวจได้ว่าแอปไม่ถูกแก้ไข
- **ชีวิตการทำงาน**
  - ส่งสัญญาหรือใบกำกับภาษีแบบอิเล็กทรอนิกส์ ผู้รับตรวจได้ว่าเอกสารไม่ถูกแก้ไขหลังลงนาม และผู้ลงนามปฏิเสธภายหลังไม่ได้

## แหล่งอ้างอิง

- [ISC2 CISSP Student Glossary](https://www.isc2.org/certifications/cissp/cissp-student-glossary)
- [NIST Computer Security Resource Center Glossary](https://csrc.nist.gov/glossary/term/digital_signature)
