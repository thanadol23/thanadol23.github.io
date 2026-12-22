---
title: Thanadol Onsri
permalink: /firewall.html
---

# [Thanadol Onsri](/Profile)

# 01 — FIREWALL

<sub>TECHNICAL CONTROL · PREVENTATIVE CONTROL</sub>

## ไฟร์วอลล์ ระบบควบคุมการรับส่งข้อมูลในเครือข่าย

### What is a Firewall?

A firewall is hardware or software that checks incoming and outgoing network traffic against a set of rules and allows or blocks it accordingly.

**Firewall คือ** อุปกรณ์หรือซอฟต์แวร์ที่ตรวจสอบข้อมูลที่เข้าและออกจากเครื่องคอมพิวเตอร์หรือเครือข่าย แล้วอนุญาตหรือบล็อกการเชื่อมต่อตามกฎที่ผู้ดูแลกำหนด

ตัวอย่างเช่น เมื่อเราใช้ Wi-Fi สำหรับผู้มาเยือนในมหาวิทยาลัย เราอาจเปิดเว็บไซต์ทั่วไปได้ แต่เชื่อมต่อกับเซิร์ฟเวอร์ภายในของฝ่ายทะเบียนไม่ได้ เพราะไฟร์วอลล์อนุญาตให้เครือข่ายผู้มาเยือนเข้าถึงเฉพาะบางปลายทาง

![ไฟร์วอลล์อนุญาตให้ผู้ใช้ Wi-Fi ผู้มาเยือนเข้าเว็บไซต์ทั่วไป แต่บล็อกการเชื่อมต่อกับระบบทะเบียนภายใน](./img/firewall-wifi.jpg)

## Classification

### 1. Technical Control

Firewall จัดเป็น **Technical Control** เพราะใช้ซอฟต์แวร์หรืออุปกรณ์เครือข่ายตรวจสอบและบังคับใช้กฎกับการเชื่อมต่อโดยอัตโนมัติ

### 2. Preventative Control

Firewall จัดเป็น **Preventative Control** เพราะสามารถบล็อกการเชื่อมต่อที่ไม่ได้รับอนุญาตก่อนที่ข้อมูลจะไปถึงระบบปลายทาง

## How Does It Work?

1. **Inspect** — ตรวจสอบข้อมูลของการเชื่อมต่อ เช่น ที่อยู่ IP ต้นทางและปลายทาง โปรโตคอล และหมายเลขพอร์ต
2. **Match** — เปรียบเทียบข้อมูลกับกฎที่กำหนดไว้ เช่น กฎห้ามเครือข่ายผู้มาเยือนเชื่อมต่อกับเซิร์ฟเวอร์ฝ่ายทะเบียน
3. **Allow / Block** — อนุญาตให้ข้อมูลผ่านหรือบล็อกตามกฎที่ตรงกัน หากไม่มีกฎที่ตรงกัน ระบบจะใช้ค่าเริ่มต้นที่กำหนดไว้

## Examples

- **Windows Firewall** — ควบคุมการเชื่อมต่อเข้าและออกจากคอมพิวเตอร์ Windows
- **ไฟร์วอลล์ในเราเตอร์ที่บ้าน** — ช่วยบล็อกการเชื่อมต่อจากอินเทอร์เน็ตที่พยายามเข้าถึงอุปกรณ์ภายในบ้านโดยไม่ได้รับอนุญาต
- **ไฟร์วอลล์ของมหาวิทยาลัย** — จำกัดการเข้าถึงระบบภายในจาก Wi-Fi สำหรับผู้มาเยือน

## Conclusion

Firewall เป็น **Technical Control** ที่ทำหน้าที่ **Preventative Control** โดยใช้กฎกำหนดว่าใครเชื่อมต่อไปที่ใดได้บ้าง มหาวิทยาลัยจึงเปิดให้ผู้มาเยือนใช้อินเทอร์เน็ตได้ พร้อมกับจำกัดการเข้าถึงระบบทะเบียนภายใน

## สมาชิกภายในกลุ่ม Zero2one2

![สมาชิกกลุ่มทั้งสี่คนในห้องเรียน](./img/firewall-team.jpg)

| No. | ชื่อ - นามสกุล | รหัสนักศึกษา | GitHub | Firewall | CCTV |
|:---:|:---|:---:|:---:|:---:|:---:|
| 01 | [Thanadol Onsri](/Profile) | 6730200162 | [thanadol23](https://github.com/thanadol23) | [Firewall](https://thanadol23.github.io/firewall) | [CCTV](https://ruchiradai-alt.github.io/CCTV) |
| 02 | Peeranut Thongkon | 6730200278 | [peeranuttho-2266](https://github.com/peeranuttho-2266/peeranuttho-2266) | [Firewall](https://thanadol23.github.io/firewall) | [CCTV](https://ruchiradai-alt.github.io/CCTV) |
| 03 | Ruchirada Iamraksa | 6730200316 | [ruchiradai-alt](https://github.com/ruchiradai-alt) | [Firewall](https://thanadol23.github.io/firewall) | [CCTV](https://ruchiradai-alt.github.io/CCTV) |
| 04 | Naiyanan Baithed | 6730200588 | [naiyananb-ship-it](https://github.com/naiyananb-ship-it/naiyananb-ship-it.github.io/blob/main/profile.md) | [Firewall](https://thanadol23.github.io/firewall) | [CCTV](https://ruchiradai-alt.github.io/CCTV) |

---

**Topic:** Firewall  
**Category:** Security Controls in Daily Life
