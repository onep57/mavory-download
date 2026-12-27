/* ===== แก้ไฟล์นี้ไฟล์เดียวเมื่อมี MAVORY เวอร์ชันใหม่ — ทั้งหน้าแรกและหน้าดาวน์โหลดจะเปลี่ยนตาม =====
version : เลขรุ่นล่าสุด date : วันที่อัปเดต (เว้นว่างได้) notes : รายการ "มีอะไรใหม่" (เว้นว่างได้)
url : ลิงก์ดาวน์โหลดจาก Google Drive (ว่างไว้ = ปุ่มขึ้นว่า "ยังไม่มีลิงก์")
label : ข้อความบนปุ่มหลัก (เว้นได้) alt : ปุ่มดาวน์โหลดที่สอง { url, label } (เว้นได้)
manual : ลิงก์วิดีโอสอนของอุปกรณ์นั้น (ว่างไว้ = ปุ่มขึ้นว่า "ยังไม่มีคู่มือ") */
window.MAVORY_RELEASE = {
version: "15.9.5",
date: "",
notes: [],
downloads: [
{ id: "windows", name: "Windows", kind: "โปรแกรมสำหรับคอมพิวเตอร์", desc: "เลือกแบบติดตั้ง (แนะนำ) หรือแบบพกพาไม่ต้องติดตั้ง", ver: "v15.9.5",
url: "https://drive.google.com/file/d/1ffzTT89cAIWaYVqjLajsSQyE8Utslg_u/view", label: "ดาวน์โหลดแบบติดตั้ง (แนะนำ)",
alt: { url: "https://drive.google.com/file/d/1o7_WhSL920f80lE1wEKh_cg7A7chX6aU/view", label: "ดาวน์โหลดแบบพกพา (Portable)" }, manual: "https://youtu.be/Iyg3WrSMhKA" },
{ id: "macos", name: "macOS", kind: "โปรแกรมสำหรับ Mac", desc: "ติดตั้งบนเครื่อง Mac (MacBook, iMac, Mac mini) — ไฟล์ .zip แตกไฟล์แล้วลากแอปไปไว้ที่ Applications", ver: "v15.9.5",
url: "https://drive.google.com/file/d/1xXBjc0rreu-KgWPfVE35lgk2cvjcakdU/view", label: "ดาวน์โหลด Mac ชิป M1 ขึ้นไป",
alt: { url: "https://drive.google.com/file/d/1J475ofzE2b9lx81U9SixCyOJTSKTHLxP/view", label: "ดาวน์โหลด Mac ชิป Intel" }, manual: "https://youtu.be/Iyg3WrSMhKA" },
{ id: "android", name: "Android", kind: "แอปสำหรับมือถือ", desc: "ติดตั้งบนมือถือและแท็บเล็ต Android", ver: "v15.8.3",
url: "https://drive.google.com/file/d/1KorwZZmxa9vzP3WAfOxiDkuZP4GIcUty/view", manual: "https://www.youtube.com/watch?v=zel6ZeDYyNI" },
{ id: "extension", name: "ส่วนขยาย Chrome", kind: "Extension สำหรับ Google Chrome", desc: "ใช้งานผ่านเบราว์เซอร์ Google Chrome บนคอมพิวเตอร์", ver: "v15.8.3",
url: "https://drive.google.com/file/d/1L-24B3SGXzsrSWwCAg7AJYkqFqTe4L4m/view", manual: "https://www.youtube.com/watch?v=q_pI_QFB3Mo" }
],
flow: {
full: { version: "v3.0", url: "https://flow.google.com/shared/tool/450097b4-66f8-4d29-a85f-a93c980195e3" },
trial: { version: "รุ่น t8.0", url: "https://flow.google.com/shared/tool/970c05f3-4d20-4c2b-9ac8-2fab34e336db" }
},
manuals: [
{ title: "ติดตั้งส่วนขยาย MAVORY บน Chrome (Windows)", note: "วิดีโอสอนติดตั้งและเริ่มใช้งานส่วนขยายบนคอมพิวเตอร์", url: "https://www.youtube.com/watch?v=q_pI_QFB3Mo" },
{ title: "ติดตั้ง MAVORY บน Android", note: "วิดีโอสอนติดตั้งแอปบนมือถือ", url: "https://www.youtube.com/watch?v=zel6ZeDYyNI" },
{ title: "วิธีใช้งาน MAVORY Flow (Google Flow)", note: "วิดีโอสอนใช้งานเครื่องมือบน Google Flow", url: "https://www.youtube.com/watch?v=2WslDLDL6Cw" }
]
};
