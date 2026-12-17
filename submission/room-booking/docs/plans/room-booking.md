# Plan: Đặt lịch phòng họp tầng 3

**Spec:** `docs/specs/room-booking.md`

**Mục tiêu:** Cài đặt đủ 4 lệnh hợp đồng (`rooms`, `schedule`, `book`, `cancel`) và lệnh mới `available` bằng Node thuần (CommonJS), dùng `readData`/`writeData` và `today()`.

---

### Task 1: Tạo mô-đun `src/time.js` xử lý giờ và kiểm tra khung giờ

**Files:**
- Create: `src/time.js`

**Interfaces:**
- Consumes: `today`, `isDate`, `formatDate`, `weekday` (`src/dates.js`).
- Produces: `parseTime(str)`, `addMinutes(start, minutes)`, `overlaps(aStart, aMin, bStart, bMin)`, `validateSlot(dateStr, startStr, minStr, peopleStr)`.

- [ ] Viết `parseTime`, `addMinutes`, `overlaps` (sát giờ như `10:30` không tính trùng) và `validateSlot` kiểm theo đúng thứ tự ngày, giờ (phút `00`/`30`), số phút (`30..240` bội 30), số người (`>= 1`), ngày đã qua, thứ Bảy/Chủ nhật, và giờ mở cửa `08:00-18:00`.
- [ ] Chạy kiểm:

Run: `node -e "const t = require('./src/time'); console.log(t.addMinutes('09:30', 90), t.overlaps('09:00', 60, '10:00', 30))"`
Expected: `11:00 false`

- [ ] Dừng để người dùng đọc diff.

---

### Task 2: Cài đặt lệnh `rooms` và `schedule`

**Files:**
- Create: `src/queries.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `addMinutes` (Task 1), `readData` (`src/store.js`), `today`, `isDate`, `formatDate` (`src/dates.js`).
- Produces: `listRooms()`, `showSchedule(args)` nối vào `run` trong `src/app.js`.

- [ ] Viết `listRooms()` in `<mã> | <tên> | <số chỗ> chỗ` theo thứ tự `rooms.json`, và `showSchedule(args)` (mặc định `today()`, sắp giờ bắt đầu tăng dần rồi theo mã phòng, ngày trống in `Ngày dd/mm/yyyy không có lịch đặt`, ngày sai in `Ngày không hợp lệ: ...` mã thoát 1).
- [ ] Nối `rooms` và `schedule` trong `src/app.js`.
- [ ] Chạy kiểm:

Run: `node scripts/try.js rooms`
Expected:
```text
R301 | Sen | 4 chỗ
R302 | Mai | 8 chỗ
R303 | Đào | 12 chỗ
mã thoát 0
```

Run: `node scripts/try.js schedule`
Expected:
```text
D002 | R302 Mai | 08:30-10:00 | Thảo | 6 người
D003 | R303 Đào | 14:00-16:00 | Quân | 10 người
mã thoát 0
```

Run: `node scripts/try.js schedule 2026-12-21`
Expected:
```text
D004 | R301 Sen | 09:00-10:00 | Khánh | 4 người
D005 | R302 Mai | 09:30-10:30 | Vy | 5 người
D008 | R301 Sen | 10:00-10:30 | Long | 2 người
D006 | R302 Mai | 13:00-13:30 | Thảo | 2 người
mã thoát 0
```

Run: `node scripts/try.js schedule 2026-12-19`
Expected: `Ngày 19/12/2026 không có lịch đặt` (mã thoát 0)

Run: `node scripts/try.js schedule 2026-02-30`
Expected: `Ngày không hợp lệ: 2026-02-30` (mã thoát 1)

- [ ] Dừng để người dùng đọc diff.

---

### Task 3: Cài đặt lệnh `book` đặt phòng

**Files:**
- Create: `src/bookings.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `validateSlot`, `addMinutes`, `overlaps` (Task 1), `readData`, `writeData` (`src/store.js`), `formatDate` (`src/dates.js`).
- Produces: `bookRoom(args)` nối vào `run` trong `src/app.js`.

- [ ] Viết `bookRoom(args)` kiểm đủ 11 lỗi theo đúng thứ tự trong `docs/contract.md`, sinh mã mới (`D` + số lớn nhất cộng 1, 3 chữ số), ghi bằng `writeData('bookings', bookings)` và in dòng xác nhận.
- [ ] Nối `book` trong `src/app.js`.
- [ ] Chạy kiểm:

Run: `node scripts/try.js book r302 2026-12-21 10:30 60 5 Nguyễn Văn An`
Expected: `Đã đặt D010: R302 Mai, 21/12/2026 10:30-11:30, 5 người` (mã thoát 0)

Run: `node scripts/try.js book R301 2026-12-21 09:30 60 2 Hà`
Expected: `Trùng lịch D004 (09:00-10:00) của Khánh` (mã thoát 1)

Run: `node scripts/try.js book R301 2026-12-21 14:00 60 6 Hà`
Expected: `Phòng R301 Sen chỉ có 4 chỗ` (mã thoát 1)

Run: `node scripts/try.js book R303 2026-12-21 17:30 60 4 Hà`
Expected: `Ngoài giờ mở cửa 08:00-18:00` (mã thoát 1)

Run: `node scripts/try.js book R301 2026-12-17 10:00 60 2 Hà`
Expected: `Không đặt được ngày đã qua: 17/12/2026` (mã thoát 1)

- [ ] Dừng để người dùng đọc diff.

---

### Task 4: Cài đặt lệnh `cancel` hủy lịch đặt

**Files:**
- Modify: `src/bookings.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData`, `writeData` (`src/store.js`), `today` (`src/dates.js`).
- Produces: `cancelBooking(args)` nối vào `run` trong `src/app.js`.

- [ ] Viết `cancelBooking(args)` kiểm thiếu mã, không tìm thấy mã đặt (không phân biệt hoa thường, trim), lịch của ngày trước hôm nay, rồi xóa khỏi `bookings.json` qua `writeData`.
- [ ] Nối `cancel` trong `src/app.js`.
- [ ] Chạy kiểm:

Run: `node scripts/try.js cancel d005`
Expected: `Đã hủy D005` (mã thoát 0)

Run: `node scripts/try.js cancel D001`
Expected: `Không hủy được lịch đã qua: D001` (mã thoát 1)

Run: `npm test`
Expected: `20/20` ca hợp đồng pass (`fail 0`)

- [ ] Dừng để người dùng đọc diff.

---

### Task 5: Cài đặt lệnh mới `available` tìm phòng trống đủ chỗ

**Files:**
- Modify: `src/queries.js`
- Modify: `src/app.js`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: `validateSlot`, `overlaps` (Task 1), `readData` (`src/store.js`).
- Produces: `findAvailableRooms(args)` nối vào `run` và `USAGE` trong `src/app.js`; bổ sung lệnh `available` vào `AGENTS.md`.

- [ ] Viết `findAvailableRooms(args)` nhận `<ngày> <giờ> <số phút> [số người]` (mặc định 1 người), dùng `validateSlot` báo lỗi giống lúc đặt phòng, lọc phòng có `seats >= people` và không chồng giờ với lịch trong `bookings.json`; trống thì in `Không còn phòng trống phù hợp`.
- [ ] Nối `available` vào `src/app.js`, thêm dòng hướng dẫn vào `USAGE` và mục `## Lệnh` của `AGENTS.md`.
- [ ] Chạy kiểm:

Run: `node scripts/try.js available 2026-12-21 09:30 60 5`
Expected: `R303 | Đào | 12 chỗ` (mã thoát 0)

Run: `node scripts/try.js available 2026-12-21 13:00 30`
Expected:
```text
R301 | Sen | 4 chỗ
R303 | Đào | 12 chỗ
mã thoát 0
```

Run: `node scripts/try.js available 2026-12-18 14:00 60 10`
Expected: `Không còn phòng trống phù hợp` (mã thoát 0)

Run: `node scripts/try.js available 2026-12-19 09:00 60 4`
Expected: `Phòng chỉ mở thứ Hai đến thứ Sáu` (mã thoát 1)

Run: `npm test`
Expected: `20/20` ca hợp đồng pass (`fail 0`)

- [ ] Dừng để người dùng đọc diff.
