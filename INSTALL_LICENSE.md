INSTALL_LICENSE.md

ขั้นตอนติดตั้ง License Server (สรุป)

1) โคลนหรือคัดลอกโฟลเดอร์ license-server ไปยังเซิร์ฟเวอร์
2) ติดตั้ง dependencies
   npm install express body-parser sqlite3 dotenv
3) คัดลอก license-server/.env.example เป็น .env และตั้งค่า LICENSE_SECRET ให้เป็นค่��สุ่มที่ปลอดภัย
4) รันเซิร์ฟเวอร์
   node license-server/index.js

Production recommendations
- ใช้ HTTPS (ตั้ง reverse-proxy เช่น nginx หรือ ใช้ platform ที่มี TLS)
- ใช้ process manager เช่น pm2 หรือรันใน Docker container
- พิจารณาใช้ PostgreSQL/MySQL แทน SQLite สำหรับ production
- ดำเนินนโยบายสำรองข้อมูลและ logging

การออกคีย์ตัวอย่าง
curl -X POST https://your-license-server.example/generate \
  -H "Content-Type: application/json" \
  -d '{"projectId":"LIVE-pro-call","buyerEmail":"buyer@example.com","days":365}'

การตรวจสอบคีย์ตัวอย่าง
curl -X POST https://your-license-server.example/validate \
  -H "Content-Type: application/json" \
  -d '{"key":"<PASTE_KEY_HERE>","projectId":"LIVE-pro-call"}'
