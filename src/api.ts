// ทุกฟังก์ชันที่คุยกับ API อยู่ไฟล์นี้ที่เดียว component ไม่เรียก fetch เอง
// อย่าลืม export หน้าฟังก์ชัน
//
// CP1
//   - getItems(): Promise<Equipment[]>   GET /api/items
//     ตรวจ res.ok ถ้าไม่ใช่ให้ throw new Error(`โหลดไม่สำเร็จ (${res.status})`)
//
// CP3 (ถ้า res.ok เป็น false ให้ throw ข้อความจาก server คือ body.message)
//   - addRequest(name)              POST   /api/items             ส่ง { name }
//   - borrowRequest(id, userId)     POST   /api/items/:id/borrow  ส่ง { userId }
//   - returnRequest(id)             POST   /api/items/:id/return
//   - removeRequest(id)             DELETE /api/items/:id
//   ทำสำเร็จแล้ว server ตอบ 204 ไม่มีเนื้อหา (ยกเว้นเพิ่ม) จึงไม่ต้อง res.json()

import type { Equipment } from "./types";

export async function addRequest(name:string){
    const res = await fetch("/api/items",{method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({name})
    });
    if (!res.ok) {
        const body = await res.json();
        throw new Error(body.message)
    };
}

export async function borrowRequest(id: number, userId: string) {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({ userId })
  });

  if (!res.ok) {
    const body = await res.json();
    throw new Error(body.message);
  }
}

export async function returnRequest(id: number) {
  const res = await fetch(`/api/items/${id}/return`, {
    method: "POST"
  });

  if (!res.ok) {
    const body = await res.json();
    throw new Error(body.message);
  }
}

export async function removeRequest(id: number) {
  const res = await fetch(`/api/items/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    const body = await res.json();
    throw new Error(body.message);
  }
}

export async function getItems(): Promise<Equipment[]>{
    const res = await fetch("/api/items",{method:"GET"});
    if (!res.ok) throw new Error(`โหลดไม่สําเร็จ (${res.status})`);

    return res.json();
}
