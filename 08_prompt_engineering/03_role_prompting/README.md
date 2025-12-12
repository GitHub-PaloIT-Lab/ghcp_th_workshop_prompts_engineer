# 03 Role Prompting (ให้รับบทบาท)

## คืออะไร?
บอก Copilot ให้รับบทบาท (เช่น Senior Dev, QA, PM) แล้วให้คำแนะนำตามมุมมองของบทบาทนั้น  
**เหมาะกับ:** การขอคำแนะนำ รีวิว หรือวิเคราะห์

## วิธีฝึก
1. เปิด `exercises.js` และดู 5 ตัวอย่างบทบาทต่าง ๆ
2. เลือกบทบาทที่ต้องการ (หรือสร้างใหม่)
3. ก็อปปี้ prompt พร้อมวางโค้ด/spec ที่อยากให้รีวิว
4. ดู feedback จาก Copilot ในมุมของบทบาทนั้น

## ตัวอย่างบทบาทที่มีในไฟล์
- 👨‍💻 Senior Developer - รีวิวโค้ด แนะนำ best practices
- 📊 Product Manager - วิเคราะห์ feature ประโยชน์/ความซับซ้อน
- 🧪 QA Tester - เขียน test cases หา edge cases
- 🎨 UX Designer - แนะนำการออกแบบหน้าจอ
- 📈 Business Analyst - วิเคราะห์ requirements แยก business rules

## เคล็ดลับ
✅ ระบุบทบาทให้ชัดเจน + ประสบการณ์  
✅ บอกเป้าหมายที่ต้องการ (หา bug, ปรับปรุง, etc.)  
✅ ระบุรูปแบบ output (bullets, ข้อ ๆ)
