# Spec: Đặt lịch phòng họp tầng 3

Người duyệt: Nguyễn Thế Kiên · Trạng thái: đã duyệt

## User story
Là chị Thảo lễ tân tầng 3, mình muốn quản lý đặt, hủy, xem lịch phòng họp theo đúng quy định tầng 3 và tra nhanh phòng còn trống đủ chỗ theo khung giờ bằng lệnh `available`, để tránh trùng lịch và trả lời ngay khi đồng nghiệp hỏi phòng.

## Tiêu chí chấp nhận
Chạy trong thư mục `room-booking` bằng `node scripts/try.js` (dữ liệu mẫu trong `data/`, hôm nay `2026-12-18`).

1. Xem danh sách phòng: `node scripts/try.js rooms` → `R301 | Sen | 4 chỗ`, `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ` → mã thoát 0.
2. Xem lịch hôm nay (không truyền ngày): `node scripts/try.js schedule` → `D002 | R302 Mai | 08:30-10:00 | Thảo | 6 người`, `D003 | R303 Đào | 14:00-16:00 | Quân | 10 người` → mã thoát 0.
3. Xem lịch ngày có nhiều lịch (sắp giờ sớm trước, cùng giờ theo mã phòng): `node scripts/try.js schedule 2026-12-21` → `D004 | R301 Sen | 09:00-10:00 | Khánh | 4 người`, `D005 | R302 Mai | 09:30-10:30 | Vy | 5 người`, `D008 | R301 Sen | 10:00-10:30 | Long | 2 người`, `D006 | R302 Mai | 13:00-13:30 | Thảo | 2 người` → mã thoát 0.
4. Xem lịch ngày không có lịch đặt: `node scripts/try.js schedule 2026-12-19` → `Ngày 19/12/2026 không có lịch đặt` → mã thoát 0.
5. Lỗi ngày không hợp lệ khi xem lịch: `node scripts/try.js schedule 2026-02-30` → `Ngày không hợp lệ: 2026-02-30` → mã thoát 1.
6. Đặt phòng hợp lệ (mã phòng chữ thường, sát giờ lịch D005 10:30, người đặt nhiều chữ): `node scripts/try.js book r302 2026-12-21 10:30 60 5 Nguyễn Văn An` → `Đã đặt D010: R302 Mai, 21/12/2026 10:30-11:30, 5 người` → mã thoát 0.
7. Lỗi đặt phòng trùng giờ (báo lịch bắt đầu sớm nhất): `node scripts/try.js book R301 2026-12-21 09:30 60 2 Hà` → `Trùng lịch D004 (09:00-10:00) của Khánh` → mã thoát 1.
8. Lỗi đặt phòng vượt sức chứa: `node scripts/try.js book R301 2026-12-21 14:00 60 6 Hà` → `Phòng R301 Sen chỉ có 4 chỗ` → mã thoát 1.
9. Lỗi đặt phòng kết thúc sau 18:00: `node scripts/try.js book R303 2026-12-21 17:30 60 4 Hà` → `Ngoài giờ mở cửa 08:00-18:00` → mã thoát 1.
10. Lỗi đặt phòng ngày đã qua: `node scripts/try.js book R301 2026-12-17 10:00 60 2 Hà` → `Không đặt được ngày đã qua: 17/12/2026` → mã thoát 1.
11. Hủy lịch đặt hợp lệ (mã đặt chữ thường): `node scripts/try.js cancel d005` → `Đã hủy D005` → mã thoát 0.
12. Lỗi hủy lịch của ngày đã qua: `node scripts/try.js cancel D001` → `Không hủy được lịch đã qua: D001` → mã thoát 1.
13. Lệnh mới available — tìm phòng trống có truyền số người: `node scripts/try.js available 2026-12-21 09:30 60 5` → `R303 | Đào | 12 chỗ` → mã thoát 0.
14. Lệnh mới available — không truyền số người (mặc định 1): `node scripts/try.js available 2026-12-21 13:00 30` → `R301 | Sen | 4 chỗ`, `R303 | Đào | 12 chỗ` → mã thoát 0.
15. Lệnh mới available — không còn phòng trống phù hợp: `node scripts/try.js available 2026-12-18 14:00 60 10` → `Không còn phòng trống phù hợp` → mã thoát 0.
16. Lệnh mới available — lỗi hỏi ngày thứ Bảy: `node scripts/try.js available 2026-12-19 09:00 60 4` → `Phòng chỉ mở thứ Hai đến thứ Sáu` → mã thoát 1.

## Ngoài phạm vi
- Gợi ý khung giờ khác khi không còn phòng trống phù hợp.
- Tự động đặt phòng trực tiếp từ lệnh `available`.
- Quản lý phòng ở tầng 5 hoặc thêm, sửa, xóa phòng họp.
- Giao diện web hoặc gửi thông báo qua nhóm chat.
