# Quy ước dự án đặt lịch phòng họp tầng 3

## Lệnh
- Chạy bộ test hợp đồng: `npm test`
- Chạy thử danh sách phòng trên bản sao dữ liệu: `node scripts/try.js rooms`
- Chạy thử lịch đặt một ngày trên bản sao dữ liệu: `node scripts/try.js schedule 2026-12-21`
- Chạy thử tìm phòng trống đủ chỗ trên bản sao dữ liệu: `node scripts/try.js available 2026-12-21 09:30 60 5`
- Chạy trực tiếp chương trình (không dùng cho lệnh ghi dữ liệu trên dữ liệu thật): `node src/app.js <lệnh> [tham số]`

## Cấu trúc thư mục
- `src/app.js`: điểm vào dòng lệnh, xuất `run(params)` và `USAGE`; chỉ điều phối lệnh, tách logic xử lý sang các mô-đun trong `src/`.
- `src/store.js`: xuất `readData(name)` và `writeData(name, data)` đọc/ghi JSON qua thư mục `APP_DATA` (mặc định `data/`).
- `src/dates.js`: xuất `today`, `isDate`, `addDays`, `daysBetween`, `formatDate`, `weekday` xử lý ngày `YYYY-MM-DD` theo UTC.
- `data/rooms.json`: danh sách 3 phòng họp tầng 3 (`R301`, `R302`, `R303`).
- `data/bookings.json`: sổ lịch đặt phòng thật (`D001`–`D009`).
- `docs/contract.md`: hợp đồng cố định 4 lệnh (`rooms`, `schedule`, `book`, `cancel`).
- `scripts/try.js`: chạy lệnh trên bản sao dữ liệu tạm với `TODAY=2026-12-18`.
- `test/contract.test.js`: bộ test hợp đồng công khai (20 ca).

## Quy ước code
- Dùng Node thuần, CommonJS (`require`, `module.exports`), không cài thêm gói npm ngoài.
- Mọi thao tác đọc/ghi dữ liệu bắt buộc đi qua `readData`, `writeData` trong `src/store.js`; lấy ngày hôm nay qua `today()` trong `src/dates.js`.
- Kết quả thành công trả `{ code: 0, lines: [...] }` (in bằng `console.log`); lỗi người dùng trả `{ code: 1, errors: [...] }` (in đúng một câu bằng `console.error`, dữ liệu giữ nguyên).
- Mã phòng và mã đặt khi nhập vào phải bỏ khoảng trắng hai đầu và so không phân biệt hoa thường; câu in ra giữ mã hoa, câu lỗi `"Không có ..."` in lại đúng chữ người dùng gõ (đã trim).
- Giữ nguyên câu chữ, định dạng ngày `dd/mm/yyyy`, giờ `HH:MM` và thứ tự kiểm tra lỗi đúng như `docs/contract.md`.

## Không được làm
- Không sửa tay hay ghi trực tiếp vào thư mục `data/` (mọi lệnh thử ghi dữ liệu chạy qua `scripts/try.js`).
- Không sửa `test/contract.test.js`, `docs/contract.md`, `scripts/try.js`, `package.json`.
- Không cài thêm gói npm (`npm install`).
- Agent không tự `git commit`; làm xong mỗi bước thì dừng để người dùng kiểm tra diff và tự commit.
