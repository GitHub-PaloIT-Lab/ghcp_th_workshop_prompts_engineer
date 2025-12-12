// 03 Role Prompting (ให้ Copilot รับบทบาท)
// แบบฝึกหัดสำหรับ  Dev: บอก Copilot ให้รับบทบาท (เช่น Senior Dev, PM, QA) แล้วให้คำแนะนำ
//
// วิธีใช้: ก็อปปี้ prompt ด้านล่างไปวางใน Copilot Chat (Ctrl/Cmd + I)

// 🧑‍💻 ตัวอย่างการใช้งาน (5 ตัวอย่าง):

// ตัวอย่างที่ 1: รับบทบาทเป็น Senior Developer
const EXAMPLE_1 = `
คุณเป็น Senior JavaScript Developer ที่มีประสบการณ์ 10 ปี

ช่วยรีวิวโค้ดนี้และให้คำแนะนำปรับปรุง:
- เน้นความชัดเจนและ maintainability
- แนะนำ best practices
- แนะนำการจัดการ error

[วางโค้ดที่ต้องการให้รีวิวตรงนี้]
`;

// ตัวอย่างที่ 2: รับบทบาทเป็น Product Manager
const EXAMPLE_2 = `
คุณเป็น Product Manager ที่เชี่ยวชาญด้าน E-commerce

ช่วยวิเคราะห์ feature นี้:
- ประโยชน์ต่อผู้ใช้
- ความซับซ้อนในการพัฒนา
- แนะนำลำดับความสำคัญ

Feature: ระบบแจ้งเตือนเมื่อสินค้าลดราคา
`;

// ตัวอย่างที่ 3: รับบทบาทเป็น QA Tester
const EXAMPLE_3 = `
คุณเป็น QA Tester ที่เชี่ยวชาญด้านการหา bug

ช่วยเขียน test cases สำหรับฟังก์ชันคำนวณส่วนลด:
- รวม edge cases
- รวม invalid inputs
- แยกเป็นข้อ ๆ ชัดเจน

function calculateDiscount(price, discountPercent) {
  return price * (1 - discountPercent / 100);
}
`;

// ตัวอย่างที่ 4: รับบทบาทเป็น UX Designer
const EXAMPLE_4 = `
คุณเป็น UX Designer ที่เชี่ยวชาญด้าน Mobile App

ช่วยแนะนำการออกแบบหน้าจอ "ตะกร้าสินค้า":
- เน้น user-friendly
- เหมาะกับการใช้นิ้วแตะ
- แนะนำ layout และสี

เป้าหมาย: ให้ลูกค้ากดชำระเงินได้ง่ายและรวดเร็ว
`;

// ตัวอย่างที่ 5: รับบทบาทเป็น Business Analyst
const EXAMPLE_5 = `
คุณเป็น Business Analyst ที่เชี่ยวชาญด้าน Retail

ช่วยวิเคราะห์ requirement นี้:
- แยกเป็น functional requirements
- ระบุ business rules
- แนะนำสิ่งที่ควรถามเพิ่ม

Requirement: "ลูกค้า VIP ได้ส่วนลดพิเศษ 20% ตลอดปี"
`;

// 📋 Prompt Template (ก็อปปี้ไปใช้ได้เลย)
const ROLE_PROMPT_TEMPLATE = `
คุณเป็น <ระบุบทบาท เช่น Senior Developer, QA, PM>

<อธิบายงานที่ต้องการให้ช่วย>

ข้อกำหนด:
- <ข้อกำหนดที่ 1>
- <ข้อกำหนดที่ 2>
- <ข้อกำหนดที่ 3>

<วางข้อมูล หรือโค้ด หรือ spec ตรงนี้>
`;