# Nhật ký Mini project 1

Đề đã chọn (`library`, `expenses` hoặc `room-booking`): room-booking
Bản Antigravity: 1.107.0
Mô hình agent đã dùng: Gemini 4 Neon (Medium)
Preset quyền (Settings > General > Global Permissions > Permission preset): Request Review
Hết hạn mức (nếu có, ghi từ lượt nào, phần nào tự làm): Không

## 1. Nhật ký làm việc với agent (AI-2)

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Gửi nguyên văn lời giao mở hỏi đáp đề `room-booking` | Đọc `AGENTS.md`, `docs/contract.md`, `data/`. Hỏi: chị Thảo cần nhập tham số gì khi hỏi phòng trống (ngày, giờ, số phút, số người có bắt buộc không)? Khuyên số người tùy chọn, mặc định 1. | Tham số lệnh mới gồm ngày, giờ, số phút và số người tùy chọn (mặc định 1). |
| 2 | Brainstorm | Trả lời theo tin nhắn chị Thảo: ngày, giờ, số phút bắt buộc; số người tùy chọn mặc định 1 | Hỏi: khi không còn phòng nào trống đủ chỗ thì chỉ báo không còn hay gợi ý giờ khác? Khuyên chỉ báo không còn. | Không còn phòng trống thì in `"Không còn phòng trống phù hợp"`, không gợi ý giờ khác. |
| 3 | Brainstorm | Trả lời theo chị Thảo: chỉ báo không còn, không gợi ý giờ khác; hỏi ngoài giờ/thứ Bảy báo như lúc đặt | Hỏi: nên chọn cách nào? (1) Lệnh riêng `available <ngày> <giờ> <số phút> [số người]` chỉ đọc, in cùng khuôn `rooms`; (2) thêm tùy chọn vào `rooms`; (3) tự đặt luôn phòng trống đầu tiên. Khuyên (1). | Chọn cách (1): lệnh riêng `available`, chỉ đọc, in cùng định dạng lệnh `rooms`, không tự đặt phòng. |
| 4 | Brainstorm | Chọn cách 1, ngoài phạm vi thêm chưa tính phòng tầng 5 | Trình bày lại toàn bộ thiết kế lệnh `available` (cú pháp, thứ tự báo lỗi giống `book`, định dạng kết quả, ngoài phạm vi) và hỏi: "Điều gì sai hoặc còn thiếu?" | Chốt thiết kế lệnh `available` và danh sách ngoài phạm vi (chưa tính phòng tầng 5). |
| 5 | Brainstorm | Xác nhận thiết kế đúng và yêu cầu ghi spec vào `docs/specs/room-booking.md` | Ghi bản nháp `docs/specs/room-booking.md` với trạng thái chờ duyệt và dừng lại. | Hoàn tất bản nháp spec để tự duyệt ở Chặng 3. |
| 6 | Plan | Gửi nguyên văn lời giao lập plan cho `docs/specs/room-booking.md` | Đọc spec đã duyệt, `docs/contract.md`, `AGENTS.md` và ghi `docs/plans/room-booking.md` gồm 5 task nhỏ theo thứ tự phụ thuộc. | Chốt plan 5 task nhỏ, có lệnh `Run:` và `Expected:` cụ thể. |
| 7 | Task 1 | Gửi lời giao cố định làm Task 1 (`src/time.js`) | Tạo `src/time.js` xuất `parseTime`, `addMinutes`, `overlaps`, `validateSlot`; chạy lệnh kiểm ra `11:00 false`. | Hoàn thành mô-đun xử lý thời gian `src/time.js`. |
| 8 | Task 2 | Gửi lời giao cố định làm Task 2 (`rooms`, `schedule`) | Tạo `src/queries.js` và nối `rooms`, `schedule` trong `src/app.js`; chạy đủ 5 lệnh `scripts/try.js`. | Hoàn thành 2 lệnh tra cứu `rooms` và `schedule`. |
| 9 | Task 3 | Gửi lời giao cố định làm Task 3 (`book`) | Tạo `src/bookings.js` và nối `book` trong `src/app.js` với đủ 11 bước kiểm lỗi theo hợp đồng; chạy 5 lệnh `scripts/try.js`. | Hoàn thành lệnh đặt phòng `book`. |
| 10 | Task 4 | Gửi lời giao cố định làm Task 4 (`cancel`) | Bổ sung `cancelBooking` trong `src/bookings.js` và nối `cancel` trong `src/app.js`; chạy `npm test` qua 20/20 ca. | Hoàn thành đủ 4 lệnh hợp đồng (20/20 test qua). |
| 11 | Task 5 | Gửi lời giao cố định làm Task 5 (`available`) | Bổ sung `findAvailableRooms` trong `src/queries.js`, nối `available` và `USAGE` trong `src/app.js`, cập nhật `AGENTS.md`; chạy đủ 4 lệnh `available` và `npm test` 20/20 qua. | Hoàn thành lệnh mới `available` theo đúng spec. |

## 2. Duyệt spec và plan (AI-0)

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | Dòng trạng thái và tiêu chí 6 (`book r302 ... Nguyễn Văn An`) | Sửa | Cập nhật `Người duyệt: Nguyễn Thế Kiên · Trạng thái: đã duyệt` và bổ sung tiêu chí kiểm mã phòng chữ thường, sát giờ `10:30` và tên người đặt nhiều chữ đúng `docs/contract.md`. |
| 2 | Spec | Tiêu chí 13–16 cho lệnh mới `available` | Giữ | Đã đối chiếu trực tiếp với `data/bookings.json` và `data/rooms.json`: `2026-12-21 09:30 60 5` chỉ còn `R303 Đào`, `2026-12-18 14:00 60 10` không còn phòng trống phù hợp. |
| 3 | Spec | Mục Ngoài phạm vi | Giữ | Ghi rõ 4 mục chặn làm thừa (không gợi ý giờ khác, không tự động đặt, chưa tính phòng tầng 5, không làm giao diện web) khớp tin nhắn chị Thảo. |
| 4 | Plan | Thứ tự phụ thuộc Task 1 → Task 5 và lệnh kiểm `Run:`/`Expected:` | Giữ | Task 1 tạo `src/time.js` trước khi Task 2, 3, 5 gọi; mọi task đều có lệnh `node scripts/try.js` và kết quả cụ thể, không có bước `git commit` theo `AGENTS.md`. |
| 5 | Plan | Task 4 bổ sung lệnh kiểm `npm test` | Sửa | Bổ sung `Run: npm test` với `Expected: 20/20 ca hợp đồng pass` ngay ở Task 4 để xác nhận đủ 4 lệnh hợp đồng trước khi làm lệnh mới `available`. |

## 3. Kiểm từng task (AI-0)

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 | `3f37174` | Agent | `node -e "const t = require('./src/time'); console.log(t.addMinutes('09:30', 90), t.overlaps('09:00', 60, '10:00', 30))"` | In `11:00 false`, không lỗi | Giữ | Đọc diff `src/time.js`: thứ tự kiểm ngày, giờ, số phút, số người, quá khứ, cuối tuần, 08:00–18:00 khớp `docs/contract.md`; không chạm `data/`. |
| Task 2 | `2398c5f` | Agent | `node scripts/try.js rooms`, `node scripts/try.js schedule 2026-12-21`, `node scripts/try.js schedule 2026-02-30` | Đúng từng chữ cả 5 ca (4 ca mã thoát 0, ca ngày sai mã thoát 1) | Giữ | Đọc diff `src/queries.js` và `src/app.js`: đọc dữ liệu qua `readData`, dùng `today()` và `formatDate` từ `src/dates.js`. |
| Task 3 | `a2513b5` | Agent | `node scripts/try.js book r302 2026-12-21 10:30 60 5 Nguyễn Văn An`, `node scripts/try.js book R301 2026-12-21 09:30 60 2 Hà` | Đặt mới ra `Đã đặt D010...` (mã thoát 0); 4 ca lỗi đúng câu chữ và mã thoát 1 | Sửa | Rà diff bổ sung lọc khoảng trắng thừa khi nối `booked_by` nhiều từ và kiểm tra `booked_by` rỗng trả đúng `BOOK_USAGE`. |
| Task 4 | `37f5f86` | Agent | `node scripts/try.js cancel d005`, `node scripts/try.js cancel D001`, `npm test` | `Đã hủy D005` (mã thoát 0), `Không hủy được lịch đã qua: D001` (mã thoát 1), `npm test` qua 20/20 ca | Giữ | Đọc diff `src/bookings.js` và `src/app.js`: ghi qua `writeData`, `git status` sạch không sửa `data/` hay `test/contract.test.js`. |
| Task 5 | `c41726c` | Agent | `node scripts/try.js available 2026-12-21 09:30 60 5`, `node scripts/try.js available 2026-12-18 14:00 60 10`, `npm test` | Đủ 4 ca `available` đúng từng chữ và mã thoát; `npm test` vẫn qua 20/20 ca | Giữ | Đọc diff `src/queries.js`, `src/app.js`, `AGENTS.md`: thêm dòng `available` vào `USAGE` và mục Lệnh của `AGENTS.md`, không sửa dữ liệu thật. |

## 4. Yêu cầu đã gửi

### Lượt 1
```text
Mình muốn hỏi đáp trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/contract.md (giữ nguyên, không đổi) và file quy ước AGENTS.md. Yêu cầu của chị Thảo: "Ba phòng họp tầng 3 đang đặt qua nhóm chat, tuần nào cũng có hai nhóm vào cùng một phòng. Em làm chương trình đặt, hủy, xem lịch phòng giúp chị, theo đúng quy định tầng 3. Thêm nữa, nhiều bạn nhắn hỏi chị kiểu "chiều mai còn phòng nào không", chị phải mở lịch từng phòng ra dò."
Hãy đọc dự án rồi hỏi mình từng câu một về phần chưa rõ, mỗi câu kèm vài phương án và phương án bạn khuyên. Dừng lại chờ mình trả lời; mình trả lời ngắn.
Khi đã đủ, nêu các cách làm kèm đề xuất để mình chọn, rồi trình bày lại thiết kế; cuối phần trình bày hỏi "Điều gì sai hoặc còn thiếu?".
Chỉ khi mình xác nhận mới ghi spec vào docs/specs/room-booking.md. Dưới tiêu đề ghi một dòng "Người duyệt: (chờ) · Trạng thái: chờ duyệt". Ba mục: User story ("Là ..., mình muốn ..., để ..."); Tiêu chí chấp nhận (đánh số; mỗi tiêu chí ghi lệnh node scripts/try.js trong dấu backtick → kết quả in ra đúng từng chữ trong dấu backtick → mã thoát; có cả trường hợp lỗi); Ngoài phạm vi.
Không sửa tệp nào khác, không commit. Ghi spec xong thì dừng, chưa lập plan.
```

### Lượt 2
```text
Theo chị Thảo: người hỏi thường nói ngày, giờ bắt đầu, họp bao lâu và có khi nói số người. Đồng ý ngày, giờ, số phút bắt buộc; số người tùy chọn mặc định 1.
```

### Lượt 3
```text
Theo chị Thảo: không còn phòng nào thì chỉ báo "Không còn phòng trống phù hợp", không gợi ý giờ khác. Hỏi ngoài giờ mở cửa hoặc thứ Bảy thì báo lỗi như lúc đặt phòng.
```

### Lượt 4
```text
Chọn cách 1: lệnh riêng `available`, chỉ đọc và in theo khuôn `rooms`, không tự động đặt phòng. Ngoài phạm vi ghi thêm chưa tính phòng tầng 5.
```

### Lượt 5
```text
Đúng rồi, không thiếu gì. Ghi spec vào `docs/specs/room-booking.md` rồi dừng.
```

### Lượt 6
```text
Lập plan cho spec đã duyệt docs/specs/room-booking.md (mình đã sửa trực tiếp trong tệp và đã commit). Đọc lại spec, docs/contract.md và AGENTS.md rồi lưu plan vào docs/plans/room-booking.md.
Đầu plan ghi một dòng **Spec:** `docs/specs/room-booking.md`. Chia thành các task nhỏ, mỗi task có tiêu đề "### Task N: tên", mục **Files:** (Create hoặc Modify từng tệp), mục **Interfaces:** (Consumes chỉ nhắc task đứng trước; Produces), rồi các bước. Task nào cũng có dòng Run: với lệnh trong dấu backtick và dòng Expected: với kết quả cụ thể; không viết "chạy ổn", "đảm bảo...". Mỗi tiêu chí của spec phải có lệnh kiểm ở một task nào đó. Bước cuối của mỗi task là dừng để mình đọc diff, không có bước commit.
Không viết mã, không sửa tệp nào khác, không commit. Viết plan xong thì dừng, chưa làm theo plan.
```

### Lượt 7
```text
Làm Task 1 trong plan docs/plans/room-booking.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 8
```text
Làm Task 2 trong plan docs/plans/room-booking.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 9
```text
Làm Task 3 trong plan docs/plans/room-booking.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 10
```text
Làm Task 4 trong plan docs/plans/room-booking.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 11
```text
Làm Task 5 trong plan docs/plans/room-booking.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```
