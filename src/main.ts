// Example: integrate license check before mounting app
import { createApp } from 'vue'
import App from './App.vue'
import { validateLicense } from './license'

async function bootstrap() {
  const projectId = 'LIVE-pro-call' // ผูกกับชื่อโปรเจคของคุณ
  // อ่านคีย์จาก localStorage หรือ prompt ผู้ใช้
  let key = localStorage.getItem('license_key') || ''
  if (!key) {
    // prompt ตอนแรก
    key = window.prompt('ก���ุณาใส่ License Key (ติดต่อผู้ขายเพื่อซื้อคีย์)') || ''
    if (key) localStorage.setItem('license_key', key)
  }

  const result = await validateLicense(key, projectId)
  if (result && result.valid) {
    // ถ้า valid ถึง mount แอป
    createApp(App).mount('#app')
  } else {
    // ถ้าไม่ valid: แสดงหน้าแจ้ง หรือ mount app แต่ปิดฟังก์ชันส่วนที่สำคัญ
    document.body.innerHTML = `<div style="padding:24px;font-family:Arial">
      <h2>License ไม่ถูกต้อง</h2>
      <p>แอปนี้ถูกล็อกด้วยระบบลิขสิทธิ์ — ติดต่อผู้ขายเพื่อซื้อคีย์ ราคา: $150 ต่อ 1 โปรเจค</p>
      <p>รายละเอียด: <code>oa0251852@gmail.com</code></p>
      </div>`
    console.warn('License validation failed:', result)
  }
}

bootstrap()
