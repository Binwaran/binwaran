# งานสำหรับโนว่า: เอาเว็บส่วนตัวของน๊อฟฟี่ขึ้น server บริษัท

## เป้าหมาย
เอาเว็บจาก repo ด้านล่างขึ้น server บริษัท ให้น๊อฟฟี่เปิดดูผ่าน URL ได้
ตอนนี้เป็นเวอร์ชัน **preview (Phase 1)** มีเฉพาะโครงหน้า, header, ปุ่มเปลี่ยนภาษา และพื้นหลังแสงเหนือ หน้า Home เต็มรูปแบบตามมาใน Phase ถัดไป

## Source
- Repo: `Binwaran/binwaran` (GitHub)
- Branch: `main` (commit `a92498a` ขึ้นไป)
- Stack: Next.js 16 แบบ static export ได้ผลลัพธ์เป็น HTML/CSS/JS ล้วน **ไม่ต้องรัน Node บน server**
- ไม่ต้องใช้ environment variable, database หรือ secret ใด ๆ

## ขั้นตอน
1. ใช้ Node.js **20.9 ขึ้นไป** (แนะนำ 22) แล้ว clone repo มา build:
   ```bash
   git clone https://github.com/Binwaran/binwaran.git && cd binwaran
   npm ci
   npm run build
   ```
   ไฟล์ที่ได้จะอยู่ในโฟลเดอร์ `out/` (ประมาณ 7MB)
2. อัปโหลดเฉพาะของ **ข้างใน** `out/` ไปไว้ที่ web root เช่น `/var/www/nofffie/`
3. ตั้งค่า web server ตามตัวอย่าง nginx ด้านล่าง (ถ้าใช้ Apache ให้ปรับตามกันได้)
   ```nginx
   server {
     listen 80;
     server_name <DOMAIN>;
     root /var/www/nofffie;
     index index.html;

     location = / { return 302 /en/; }
     location / { try_files $uri $uri/ $uri.html =404; }
     error_page 404 /404.html;

     location /_next/static/ {
       add_header Cache-Control "public, max-age=31536000, immutable";
     }
   }
   ```
4. เปิด HTTPS (เช่น Let's Encrypt / certbot)

## ตรวจหลังขึ้นเสร็จ
- [ ] `/` พาไปที่ `/en/`
- [ ] เปิด `/en/`, `/th/`, `/zh/` ได้
- [ ] เปิด `/th/gallery/` และ `/zh/contact/` ตรง ๆ ได้ ไม่เจอ 404
- [ ] กดปุ่ม EN | ไทย | 中文 แล้วยังอยู่หน้าเดิม
- [ ] ภาษาไทยกับภาษาจีนแสดงถูกต้อง ไม่มีตัวอักษรเป็นกล่อง
- [ ] เปิด URL ที่ไม่มีอยู่จริงแล้วเจอหน้า 404 ของเว็บ
- [ ] ในแท็บ Network ของ browser ไม่มีไฟล์ไหนขึ้น 404

## ต้องถามน๊อฟฟี่ก่อนทำ
- **ใช้โดเมน/subdomain อะไร** ถ้ายังไม่มี ให้ขึ้นเป็น preview URL ไปก่อน
- ห้ามแก้ DNS, ห้ามแตะเว็บหรือ service อื่นบน server และห้ามเพิ่มบริการที่มีค่าใช้จ่าย จนกว่าน๊อฟฟี่จะยืนยัน

## เมื่อได้โดเมนจริงแล้ว
ส่งโดเมนให้ทีม dev แก้ค่า `site.url` ใน `src/content/site.ts` แล้ว build ใหม่
ตอนนี้ค่านี้ยังเป็น placeholder ทำให้ canonical/hreflang/OG ชี้ไปที่ `example.com` อยู่ ระหว่างทำ preview ไม่เป็นปัญหา แต่ต้องแก้ก่อนเปิดใช้จริง

## สิ่งที่ต้องส่งกลับ
1. URL ที่ใช้เปิดดูได้
2. ผลการตรวจตาม checklist ด้านบน แยกเป็นข้อที่ผ่านและไม่ผ่าน พร้อมแนบ error ถ้ามี
3. path บน server และวิธี deploy ซ้ำครั้งต่อไป (เช่น คำสั่งหรือ script ที่ใช้)
