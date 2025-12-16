# คู่มือการอัพเดท ZRenderer

คู่มือนี้อธิบายวิธีการอัพเดท Zrenderer ด้วยข้อมูลล่าสุดจากไฟล์เกม Ragnarok Online

## ภาพรวม

กระบวนการอัพเดทประกอบด้วย 3 ขั้นตอนหลัก:
1. อัพเดทข้อมูลเกม Ragnarok Online
2. แยกไฟล์เกมด้วย Zextractor
3. เริ่มต้น/รีสตาร์ท Docker Container ของ Zrenderer

## ขั้นตอนการทำงาน

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       ขั้นตอนการอัพเดท ZRENDERER                        │
└─────────────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────────────┐
│ ขั้นตอนที่ 1: อัพเดทข้อมูลเกม Ragnarok Online                           │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│   1. เปิดโฟลเดอร์เกม RO                                                  │
│      └─> C:\Games\RagnarokOnline\                                        │
│                                                                           │
│   2. เปิดโปรแกรมอัพเดทเกม                                                │
│      └─> Ragnarok.exe (หรือตัวเปิดเกม)                                  │
│                                                                           │
│   3. รอให้อัพเดทเสร็จสมบูรณ์                                             │
│      └─> ดาวน์โหลดและอัพเดทไฟล์ data.grf                                 │
│                                                                           │
│   4. ตรวจสอบการอัพเดท                                                    │
│      └─> ตรวจสอบวันที่แก้ไขของไฟล์ data.grf                              │
│                                                                           │
│   ผลลัพธ์: data.grf มีข้อมูลเกมล่าสุด                                    │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│ ขั้นตอนที่ 2: แยกไฟล์เกมด้วย Zextractor                                 │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│   เตรียมความพร้อม:                                                       │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ • ใช้ zextractor.exe จาก docs/extractor/                      │       │
│   │ • เตรียมไฟล์ config ใน C:\Workspace\ggtdata\                │       │
│   │   - zextractor.conf                                         │       │
│   │   - filters.txt                                             │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   ตั้งค่า zextractor.conf:                                              │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ grf=C:/Games/RagnarokOnline/data.grf                        │       │
│   │ outdir=C:/Workspace/ggtdata/output/resource                 │       │
│   │ filtersfile=C:/Workspace/ggtdata/filters.txt                │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   รันการแยกไฟล์:                                                         │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ cd C:\Workspace\ggtdata                                   │       │
│   │ $ zextractor.exe                                            │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   แยกไฟล์จาก data.grf:                                                  │
│        │                                                                 │
│        ├─> data\imf\*           (ไฟล์รูปภาพ)                             │
│        ├─> data\luafiles514\*  (ไฟล์ Lua script)                         │
│        ├─> data\palette\*      (ไฟล์สี)                                  │
│        └─> data\sprite\*       (ไฟล์แอนิเมชั่น)                          │
│                                                                           │
│   ผลลัพธ์: ไฟล์ที่แยกได้ใน C:\Workspace\ggtdata\output\resource\       │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│ ขั้นตอนที่ 3: เริ่มต้น/รีสตาร์ท Zrenderer Docker Container              │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│   เตรียมความพร้อม:                                                       │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ • ติดตั้งและเปิด Docker Desktop                             │       │
│   │ • เตรียมไฟล์ config ใน C:\Workspace\ggtdata\                │       │
│   │   - zrenderer.docker.conf                                   │       │
│   │   - accesstokens.conf                                       │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   ตั้งค่า zrenderer_start.bat:                                          │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ DATA_DIR=C:\Workspace\ggtdata                               │       │
│   │ RESOURCE_DIR=%DATA_DIR%\output\resource  (จากขั้นตอนที่ 2)  │       │
│   │ OUTPUT_DIR=%DATA_DIR%\output\zout                           │       │
│   │ HOST_PORT=11011                                             │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   เลือกวิธีการ:                                                          │
│                                                                           │
│   วิธีที่ A - ติดตั้งใหม่:                                               │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ cd docs\zrenderer                                         │       │
│   │ $ zrenderer_start.bat                                       │       │
│   │                                                             │       │
│   │ สคริปต์จะทำการ:                                             │       │
│   │  • ตรวจสอบ Docker และไฟล์                                   │       │
│   │  • ลบ container เก่า (ถ้ามี)                                │       │
│   │  • เริ่ม container ใหม่พร้อมข้อมูลที่อัพเดท                 │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   วิธีที่ B - มี Container อยู่แล้ว:                                     │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ docker restart zrenderer                                  │       │
│   │                                                             │       │
│   │ จะโหลด container ใหม่พร้อมไฟล์ resource ใหม่                │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   การเชื่อมโยง Container:                                                │
│        resource/  ────────────> /zren/resources  (อ่านข้อมูลเกม)        │
│        zout/      ────────────> /zren/output     (เขียน sprite ที่เรนเดอร์)│
│        *.conf     ────────────> /zren/*.conf     (ไฟล์ config)          │
│                                                                           │
│   ตรวจสอบ Container:                                                     │
│   ┌─────────────────────────────────────────────────────────────┐       │
│   │ $ docker ps -a | findstr zrenderer                          │       │
│   │ $ docker logs zrenderer                                     │       │
│   │ $ curl http://localhost:11011/health                        │       │
│   └─────────────────────────────────────────────────────────────┘       │
│                                                                           │
│   ผลลัพธ์: Zrenderer API ทำงานที่ http://localhost:11011               │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                        ┌───────────────────────┐
                        │  อัพเดทเสร็จสมบูรณ์! │
                        │                       │
                        │  Zrenderer พร้อมให้  │
                        │  บริการ sprite        │
                        │  เกมล่าสุดแล้ว        │
                        └───────────────────────┘
```

### แผนภาพการไหลของไฟล์

```
การติดตั้งเกม RO                  โฟลเดอร์ทำงาน
─────────────────────            ──────────────────────────────────────

C:\Games\RagnarokOnline\         C:\Workspace\ggtdata\
│                                │
├─ Ragnarok.exe ───┐             ├─ zextractor.exe
├─ data.grf        │             ├─ zextractor.conf ───────┐
└─ (ไฟล์อื่นๆ)     │             ├─ filters.txt            │
                   │             ├─ accesstokens.conf      │
    [ขั้นตอน 1]    │             ├─ zrenderer.docker.conf  │
   อัพเดทเกม       │             │                         │
        │          │             │                         │
        └──────────┘             └─ output\                │
                   │                │                      │
                   └──[ขั้นตอน 2]──┼─> resource\         │
                     แยกไฟล์ด้วย   │   └─ data\          │
                     zextractor    │      ├─ imf\        │
                                   │      ├─ luafiles514\│
                                   │      ├─ palette\    │
                                   │      └─ sprite\     │
                                   │                     │
                                   └─> zout\             │
                                      (ผลลัพธ์ที่เรนเดอร์)│
                                                         │
                ┌────────────────────────────────────────┘
                │
        [ขั้นตอน 3] เชื่อมโยงกับ Docker Container
                │
                ▼
        ┌───────────────────────┐
        │ Docker Container      │
        │  (zrenderer)          │
        ├───────────────────────┤
        │ /zren/resources/   ◄──┼── อ่าน: ไฟล์เกมที่แยกแล้ว
        │ /zren/output/      ◄──┼── เขียน: Sprite ที่เรนเดอร์
        │ /zren/*.conf       ◄──┼── อ่าน: ไฟล์ config
        │                       │
        │ Port 11011         ◄──┼── HTTP API
        └───────────────────────┘
                │
                ▼
        แอปพลิเคชันของคุณ
    (http://localhost:11011)
```

---

## ขั้นตอนที่ 1: อัพเดทข้อมูลเกม Ragnarok Online

### กระบวนการ
1. ไปที่โฟลเดอร์ติดตั้งเกม Ragnarok Online ของคุณ
2. เปิดโปรแกรม patcher/launcher ของเกม (เช่น `Ragnarok.exe` หรือคล้ายกัน)
3. รอให้โปรแกรมดาวน์โหลดและติดตั้งการอัพเดททั้งหมด
4. ปิดโปรแกรม patcher เมื่ออัพเดทเสร็จสมบูรณ์

### การตรวจสอบ
- ตรวจสอบวันที่แก้ไขของไฟล์ `data.grf` เพื่อยืนยันว่าได้รับการอัพเดทแล้ว
- ตำแหน่งเริ่มต้น: `C:\Games\RagnarokOnline\data.grf`

---

## ขั้นตอนที่ 2: แยกไฟล์เกมด้วย Zextractor

### เกี่ยวกับ Zextractor
Zextractor เป็นเครื่องมือที่ใช้แยกไฟล์ sprite, palette, IMF และ lua จากไฟล์ GRF ของ Ragnarok Online

อ้างอิง: https://github.com/zhad3/zextractor

### สิ่งที่ต้องเตรียม
- โปรแกรม Zextractor (`zextractor.exe`)
- ไฟล์ config (`zextractor.conf`)
- ไฟล์ filters (`filters.txt`)

ตำแหน่ง: `docs/extractor/`

### ไฟล์ Config

#### zextractor.conf
ไฟล์นี้มีการตั้งค่าหลักสำหรับกระบวนการแยกไฟล์

**การตั้งค่าสำคัญ:**

```ini
[zextractor]
; path ไปยังไฟล์ GRF ที่ต้องการแยก
grf=C:/Games/RagnarokOnline/data.grf

; โฟลเดอร์สำหรับเก็บไฟล์ที่แยกแล้ว
outdir=C:/Workspace/ggtdata/output/resource

; path ไปยังไฟล์ filters
filtersfile=C:/Workspace/ggtdata/filters.txt
```

**พารามิเตอร์การตั้งค่า:**

| พารามิเตอร์ | คำอธิบาย | ตัวอย่าง |
|-----------|---------|---------|
| `grf` | Path ไปยังไฟล์ GRF ที่จะแยก (สามารถใส่หลายไฟล์คั่นด้วย comma) | `C:/Games/RagnarokOnline/data.grf` |
| `outdir` | โฟลเดอร์ที่จะบันทึกไฟล์ที่แยกแล้ว | `C:/Workspace/ggtdata/output/resource` |
| `filtersfile` | Path ไปยัง filters.txt ที่กำหนดไฟล์ที่ต้องการแยก | `C:/Workspace/ggtdata/filters.txt` |
| `keepLettercase` | รักษาตัวพิมพ์เล็ก/ใหญ่ของชื่อไฟล์ (default: false) | `false` |
| `outputAscii` | ใช้ชื่อไฟล์ ASCII แทนการแปลง Korean UTF (default: false) | `false` |
| `verbose` | เปิดใช้งาน log แบบละเอียด (default: false) | `false` |

#### filters.txt
ไฟล์นี้กำหนดว่าจะแยกไฟล์ใดบ้างจาก GRF archive

**filters เริ่มต้น:**
```
data\imf\*
data\luafiles514\*
data\palette\*
data\sprite\*
```

filters เหล่านี้จะแยก:
- **imf**: ไฟล์รูปภาพ (sprites, textures)
- **luafiles514**: ไฟล์ Lua script (ข้อมูล item ฯลฯ)
- **palette**: ไฟล์สีสำหรับเรนเดอร์ sprite
- **sprite**: ไฟล์แอนิเมชั่น sprite

### วิธีรัน Zextractor

1. **เตรียม configuration:**
   - คัดลอก `docs/extractor/zextractor.conf` ไปยังโฟลเดอร์ข้อมูล (เช่น `C:\Workspace\ggtdata\`)
   - คัดลอก `docs/extractor/filters.txt` ไปยังโฟลเดอร์ข้อมูล
   - แก้ไข `zextractor.conf` ให้ตรงกับ path ของคุณ:
     - `grf`: Path ไปยัง `data.grf` ในการติดตั้ง RO ของคุณ
     - `outdir`: โฟลเดอร์ output (ควรตรงกับ resource path ใน zrenderer config)
     - `filtersfile`: Path ไปยัง `filters.txt` ของคุณ

2. **วางไฟล์โปรแกรม:**
   - ดาวน์โหลด zextractor ล่าสุดจาก https://github.com/zhad3/zextractor/releases
   - วาง `zextractor.exe` ในโฟลเดอร์เดียวกับไฟล์ `zextractor.conf`

3. **รันการแยกไฟล์:**
   ```batch
   cd C:\Workspace\ggtdata
   zextractor.exe
   ```

   โปรแกรมจะอ่าน `zextractor.conf` จากโฟลเดอร์ปัจจุบันโดยอัตโนมัติ

4. **ตรวจสอบการแยกไฟล์:**
   - ตรวจสอบโฟลเดอร์ output (`C:\Workspace\ggtdata\output\resource`)
   - ยืนยันว่าโฟลเดอร์ย่อยต่อไปนี้มีอยู่และมีไฟล์:
     - `data\imf\`
     - `data\luafiles514\`
     - `data\palette\`
     - `data\sprite\`

### หมายเหตุการแยกไฟล์

- **เวลาในการแยก**: ขึ้นอยู่กับขนาดของไฟล์ GRF อาจใช้เวลาหลายนาที
- **พื้นที่ดิสก์**: ตรวจสอบให้แน่ใจว่ามีพื้นที่เพียงพอ (ไฟล์ที่แยกแล้วมักมีขนาด 1-5 GB)
- **ไฟล์ที่มีอยู่**: Zextractor จะเขียนทับไฟล์ที่มีอยู่ในโฟลเดอร์ output

---

## ขั้นตอนที่ 3: เริ่มต้น/รีสตาร์ท Zrenderer Docker Container

### เกี่ยวกับ Zrenderer
Zrenderer เป็นบริการที่เรนเดอร์ sprite ของ Ragnarok Online แบบ on-demand ผ่าน HTTP API

### สิ่งที่ต้องเตรียม
- ติดตั้งและเปิด Docker Desktop
- Zrenderer Docker image: `thanakit/zrenderer:v1.1.0`
- ไฟล์ config:
  - `zrenderer.docker.conf`
  - `accesstokens.conf`

ตำแหน่ง: `docs/zrenderer/`

### ไฟล์ Config

#### zrenderer_start.bat
สคริปต์ batch นี้ทำการเริ่ม container อัตโนมัติพร้อมการตรวจสอบ

**ตัวแปรสำคัญ (ด้านบนของไฟล์):**

```batch
set "CONTAINER_NAME=zrenderer"
set "DATA_DIR=C:\Workspace\ggtdata"
set "OUTPUT_DIR=%DATA_DIR%\output\zout"
set "RESOURCE_DIR=%DATA_DIR%\output\resource"
set "ACCESS_TOKENS=%DATA_DIR%\accesstokens.conf"
set "RENDERER_CONF=%DATA_DIR%\zrenderer.docker.conf"
set "HOST_PORT=11011"
set "CONTAINER_PORT=11011"
set "IMAGE_NAME=thanakit/zrenderer:v1.1.0"
```

**พารามิเตอร์การตั้งค่า:**

| ตัวแปร | คำอธิบาย | ตัวอย่าง |
|----------|---------|---------|
| `CONTAINER_NAME` | ชื่อสำหรับ Docker container | `zrenderer` |
| `DATA_DIR` | โฟลเดอร์หลักสำหรับไฟล์ข้อมูลทั้งหมด | `C:\Workspace\ggtdata` |
| `OUTPUT_DIR` | โฟลเดอร์สำหรับ sprite ที่เรนเดอร์แล้ว | `C:\Workspace\ggtdata\output\zout` |
| `RESOURCE_DIR` | โฟลเดอร์ที่มีไฟล์เกมที่แยกแล้ว (จาก zextractor) | `C:\Workspace\ggtdata\output\resource` |
| `ACCESS_TOKENS` | Path ไปยัง access tokens config | `C:\Workspace\ggtdata\accesstokens.conf` |
| `RENDERER_CONF` | Path ไปยัง zrenderer config | `C:\Workspace\ggtdata\zrenderer.docker.conf` |
| `HOST_PORT` | Port บนเครื่องของคุณสำหรับเข้าถึง zrenderer | `11011` |
| `CONTAINER_PORT` | Port ภายใน Docker container | `11011` |
| `IMAGE_NAME` | Docker image ที่จะใช้ | `thanakit/zrenderer:v1.1.0` |

#### zrenderer.docker.conf
ไฟล์ config สำหรับพฤติกรรมของบริการ zrenderer

**การตั้งค่าสำคัญ:**

```ini
; โฟลเดอร์สำหรับ sprite ที่เรนเดอร์แล้ว
outdir=output

; โฟลเดอร์ resource (ไฟล์เกมที่แยกแล้ว)
resourcepath=resources

; ใช้ชื่อไฟล์ที่ไม่ซ้ำกันตามพารามิเตอร์การเรนเดอร์
enableUniqueFilenames=true

; คืนค่าไฟล์ที่มีอยู่แทนการเรนเดอร์ใหม่
returnExistingFiles=true

[server]
; Server host
hosts=0.0.0.0

; Server port
port=11011

; เปิดใช้งาน CORS สำหรับการเข้าถึงจาก web
enableCORS=true

; Origins ที่อนุญาตให้ใช้ CORS
allowCORSOrigin=http://localhost:8080,http://localhost:3000
```

**พารามิเตอร์การตั้งค่าสำคัญ:**

| พารามิเตอร์ | คำอธิบาย | ค่าที่แนะนำ |
|-----------|---------|-------------|
| `outdir` | โฟลเดอร์ output (ภายใน container) | `output` |
| `resourcepath` | โฟลเดอร์ resource (ภายใน container) | `resources` |
| `enableUniqueFilenames` | สร้างชื่อไฟล์ที่ไม่ซ้ำตามพารามิเตอร์ | `true` |
| `returnExistingFiles` | ใช้ sprite ที่เรนเดอร์ไว้แล้ว | `true` |
| `enableCORS` | เปิดใช้งาน Cross-Origin Resource Sharing | `true` |
| `allowCORSOrigin` | รายการ origins ที่อนุญาต (คั่นด้วย comma) | URL ของแอปคุณ |

#### accesstokens.conf
มี API access tokens สำหรับการยืนยันตัวตน ไฟล์นี้จะถูกสร้างอัตโนมัติถ้ายังไม่มี

### วิธีเริ่มต้น Zrenderer

#### วิธีที่ A: ใช้ Batch Script (แนะนำ)

1. **เตรียมไฟล์ config:**
   - คัดลอก `docs/zrenderer/zrenderer.docker.conf` ไปยังโฟลเดอร์ข้อมูล (เช่น `C:\Workspace\ggtdata\`)
   - คัดลอก `docs/zrenderer/accesstokens.conf` ไปยังโฟลเดอร์ข้อมูล (สร้างไฟล์ว่างถ้ายังไม่มี)

2. **ตั้งค่า batch script:**
   - แก้ไข `docs/zrenderer/zrenderer_start.bat`
   - อัพเดทตัวแปรด้านบนให้ตรงกับ path ของคุณ (โดยเฉพาะ `DATA_DIR`)

3. **รันสคริปต์:**
   ```batch
   cd docs\zrenderer
   zrenderer_start.bat
   ```

4. **การตรวจสอบของสคริปต์:**
   สคริปต์จะทำการตรวจสอบอัตโนมัติ:
   - ตรวจสอบว่า Docker ติดตั้งและทำงานอยู่
   - ยืนยันว่าไฟล์และโฟลเดอร์ที่ต้องการมีอยู่
   - สร้างโฟลเดอร์ output ถ้ายังไม่มี
   - ลบ container เก่าที่มีชื่อเดียวกัน
   - เริ่ม container ใหม่
   - แสดงข้อความสำเร็จพร้อมคำสั่งที่มีประโยชน์

**ผลลัพธ์ที่คาดหวัง:**
```
Starting Zrenderer Server for ROGGT (thROG)

[Validation] Checking Docker...
[OK] Docker is available
[Validation] Checking data directory...
[OK] Data directory exists
[Validation] Checking required files...
[OK] Access tokens file exists
[OK] Renderer config file exists
[Validation] Creating output directories if needed...
[OK] Output directories ready
[Validation] Checking for existing container...
[OK] Existing container removed

[Starting] Launching Zrenderer container...

[SUCCESS] Zrenderer container started successfully!
Container name: zrenderer
Host port: 11011

To view logs: docker logs zrenderer
To stop: docker stop zrenderer
```

#### วิธีที่ B: คำสั่ง Docker แบบ Manual

ถ้าคุณต้องการรัน Docker แบบ manual หรือ batch script ไม่เหมาะสม:

```batch
docker run -d --name zrenderer ^
    -v "C:\Workspace\ggtdata\accesstokens.conf":/zren/accesstokens.conf ^
    -v "C:\Workspace\ggtdata\zrenderer.docker.conf":/zren/zrenderer.conf ^
    -v "C:\Workspace\ggtdata\output\zout":/zren/output ^
    -v "C:\Workspace\ggtdata\output\resource":/zren/resources ^
    -p 11011:11011 ^
    thanakit/zrenderer:v1.1.0
```

**คำอธิบายการเชื่อมโยง volume:**
- `accesstokens.conf` → Access tokens สำหรับยืนยันตัวตน API
- `zrenderer.docker.conf` → การตั้งค่า Zrenderer
- `output\zout` → ที่บันทึก sprite ที่เรนเดอร์แล้ว
- `output\resource` → ไฟล์เกมที่แยกแล้ว (จาก zextractor)

#### วิธีที่ C: รีสตาร์ท Container ที่มีอยู่

ถ้า container มีอยู่แล้วและคุณเพิ่งแยกข้อมูลใหม่:

```batch
docker restart zrenderer
```

จะโหลด container ใหม่พร้อมไฟล์ resource ที่อัพเดทแล้ว

### การตรวจสอบ

1. **ตรวจสอบสถานะ container:**
   ```batch
   docker ps -a
   ```
   คุณควรเห็น container `zrenderer` ที่มีสถานะ "Up"

2. **ดู log ของ container:**
   ```batch
   docker logs zrenderer
   ```
   มองหาข้อความ "Server started"

3. **ทดสอบ API:**
   เปิดเบราว์เซอร์และไปที่:
   ```
   http://localhost:11011/health
   ```
   คุณควรเห็น health check response

### การดำเนินการทั่วไป

**ดู logs:**
```batch
docker logs zrenderer
docker logs -f zrenderer    # ติดตาม logs แบบ real-time
```

**หยุด container:**
```batch
docker stop zrenderer
```

**เริ่ม container ที่หยุดไว้:**
```batch
docker start zrenderer
```

**ลบ container:**
```batch
docker rm -f zrenderer
```

**ตรวจสอบการใช้ทรัพยากรของ container:**
```batch
docker stats zrenderer
```

---

## การแก้ปัญหา

### ปัญหา Zextractor

**ปัญหา: "Failed to open GRF file"**
- ตรวจสอบว่า GRF path ใน `zextractor.conf` ถูกต้อง
- ตรวจสอบว่าไฟล์ GRF มีอยู่และไม่เสียหาย
- ตรวจสอบว่า path ใช้ forward slashes (`/`) หรือ escaped backslashes (`\\`)

**ปัญหา: "No files extracted"**
- ตรวจสอบว่า `filters.txt` มีอยู่และมี patterns ที่ถูกต้อง
- ยืนยันว่า `filtersfile` path ใน `zextractor.conf` ถูกต้อง
- ตรวจสอบว่าโฟลเดอร์ output สามารถเขียนได้

**ปัญหา: "Permission denied"**
- รันคำสั่ง prompt ในฐานะ Administrator
- ตรวจสอบว่าโฟลเดอร์ output ไม่ถูกป้องกันการเขียน

### ปัญหา Zrenderer

**ปัญหา: "Container fails to start"**
- ตรวจสอบว่า Docker Desktop กำลังทำงาน
- ยืนยันว่า volume paths ทั้งหมดมีอยู่
- ตรวจสอบว่า ports ไม่ถูกใช้อยู่แล้ว: `netstat -ano | findstr :11011`

**ปัญหา: "Cannot access resource files"**
- ยืนยันว่า `RESOURCE_DIR` path ถูกต้องใน `zrenderer_start.bat`
- ตรวจสอบว่าไฟล์ที่แยกแล้วมีอยู่ในโฟลเดอร์ resource
- ตรวจสอบว่าโฟลเดอร์ย่อยที่ต้องการ (`data\sprite` ฯลฯ) มีอยู่

**ปัญหา: "Access denied errors in logs"**
- ตรวจสอบ file permissions บน mounted volumes
- ตรวจสอบว่า Docker มีสิทธิ์เข้าถึง drives ที่ mount (Docker Desktop → Settings → Resources → File Sharing)

**ปัญหา: "Container exists with same name"**
- Batch script จะลบ container ที่มีอยู่อัตโนมัติ
- ถ้าใช้คำสั่ง manual: `docker rm -f zrenderer` ก่อนเริ่ม

**ปัญหา: "Port already in use"**
- ตรวจสอบว่ามีบริการอื่นใช้ port 11011 หรือไม่
- เปลี่ยน `HOST_PORT` ใน batch script เป็น port อื่น
- หาว่าอะไรใช้ port: `netstat -ano | findstr :11011`

---

## โครงสร้างโฟลเดอร์

หลังจากทำทุกขั้นตอนเสร็จ โครงสร้างโฟลเดอร์ของคุณควรเป็นดังนี้:

```
C:\Workspace\ggtdata\
├── accesstokens.conf
├── zrenderer.docker.conf
├── zextractor.conf
├── filters.txt
└── output\
    ├── resource\           # ไฟล์เกมที่แยกแล้ว (input สำหรับ zrenderer)
    │   └── data\
    │       ├── imf\
    │       ├── luafiles514\
    │       ├── palette\
    │       └── sprite\
    └── zout\              # Sprites ที่เรนเดอร์แล้ว (output จาก zrenderer)
```

---

## ตารางอ้างอิงด่วน

### กระบวนการอัพเดทแบบเต็ม

```batch
REM 1. อัพเดทข้อมูลเกม RO (ใช้ game launcher)

REM 2. แยกไฟล์เกม
cd C:\Workspace\ggtdata
zextractor.exe

REM 3. รีสตาร์ท zrenderer
cd G:\Workspace\MiiXel2\GinReab\ro-visual-simulator\docs\zrenderer
zrenderer_start.bat
```

### คำสั่ง Docker ที่จำเป็น

```batch
REM เริ่ม container (ถ้ามีอยู่แล้ว)
docker start zrenderer

REM รีสตาร์ท container
docker restart zrenderer

REM หยุด container
docker stop zrenderer

REM ดู logs
docker logs -f zrenderer

REM ตรวจสอบสถานะ
docker ps -a | findstr zrenderer

REM ลบ container
docker rm -f zrenderer
```

---

## แหล่งข้อมูลเพิ่มเติม

- Zextractor GitHub: https://github.com/zhad3/zextractor
- Docker Documentation: https://docs.docker.com/
- Zrenderer Docker Image: https://hub.docker.com/r/thanakit/zrenderer

---

## หมายเหตุ

- อัพเดทไฟล์เกมก่อนการแยกไฟล์เสมอเพื่อให้แน่ใจว่าคุณมีข้อมูลล่าสุด
- เก็บสำรองการตั้งค่าที่ใช้งานได้ก่อนทำการเปลี่ยนแปลง
- กระบวนการแยกไฟล์อาจใช้เวลาหลายนาทีขึ้นอยู่กับขนาดไฟล์ GRF
- ไฟล์ที่แยกแล้วมักใช้พื้นที่ดิสก์ 1-5 GB
- Zrenderer จะ cache sprite ที่เรนเดอร์แล้วในโฟลเดอร์ output เพื่อประสิทธิภาพที่ดีขึ้น
