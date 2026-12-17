// Các lệnh ghi dữ liệu lịch đặt: đặt phòng (book) và hủy lịch (cancel).
const { readData, writeData } = require('./store');
const { today, formatDate } = require('./dates');
const { addMinutes, overlaps, validateSlot } = require('./time');

const BOOK_USAGE =
  'Cách dùng: node src/app.js book <mã phòng> <ngày> <giờ> <số phút> <số người> <người đặt>';
const CANCEL_USAGE = 'Cách dùng: node src/app.js cancel <mã đặt>';

function nextBookingCode(bookings) {
  let maxNum = 0;
  for (const b of bookings) {
    const n = Number(String(b.code).replace(/^D/i, ''));
    if (Number.isFinite(n) && n > maxNum) maxNum = n;
  }
  return 'D' + String(maxNum + 1).padStart(3, '0');
}

function bookRoom(args) {
  if (!args || args.length < 6) {
    return { code: 1, errors: [BOOK_USAGE] };
  }
  const rawRoom = String(args[0]).trim();
  const dateStr = String(args[1]).trim();
  const startStr = String(args[2]).trim();
  const minStr = String(args[3]).trim();
  const peopleStr = String(args[4]).trim();
  const bookedBy = args.slice(5).map((s) => String(s).trim()).filter(Boolean).join(' ');
  if (!bookedBy) {
    return { code: 1, errors: [BOOK_USAGE] };
  }

  const rooms = readData('rooms');
  const room = rooms.find((r) => r.code.toUpperCase() === rawRoom.toUpperCase());
  if (!room) {
    return { code: 1, errors: [`Không có phòng ${rawRoom}`] };
  }

  const slot = validateSlot(dateStr, startStr, minStr, peopleStr);
  if (slot.error) {
    return { code: 1, errors: [slot.error] };
  }

  if (slot.people > room.seats) {
    return { code: 1, errors: [`Phòng ${room.code} ${room.name} chỉ có ${room.seats} chỗ`] };
  }

  const bookings = readData('bookings');
  const clashes = bookings
    .filter((b) => b.room === room.code && b.date === slot.date && overlaps(b.start, b.minutes, slot.start, slot.minutes))
    .sort((a, b) => a.start.localeCompare(b.start));
  if (clashes.length > 0) {
    const c = clashes[0];
    const end = addMinutes(c.start, c.minutes);
    return { code: 1, errors: [`Trùng lịch ${c.code} (${c.start}-${end}) của ${c.booked_by}`] };
  }

  const code = nextBookingCode(bookings);
  bookings.push({
    code,
    room: room.code,
    date: slot.date,
    start: slot.start,
    minutes: slot.minutes,
    people: slot.people,
    booked_by: bookedBy,
  });
  writeData('bookings', bookings);
  const end = addMinutes(slot.start, slot.minutes);
  return {
    code: 0,
    lines: [`Đã đặt ${code}: ${room.code} ${room.name}, ${formatDate(slot.date)} ${slot.start}-${end}, ${slot.people} người`],
  };
}

function cancelBooking(args) {
  const rawCode = args && args[0] !== undefined ? String(args[0]).trim() : '';
  if (!rawCode) {
    return { code: 1, errors: [CANCEL_USAGE] };
  }
  const bookings = readData('bookings');
  const idx = bookings.findIndex((b) => b.code.toUpperCase() === rawCode.toUpperCase());
  if (idx === -1) {
    return { code: 1, errors: [`Không có lịch đặt ${rawCode}`] };
  }
  const target = bookings[idx];
  if (target.date < today()) {
    return { code: 1, errors: [`Không hủy được lịch đã qua: ${target.code}`] };
  }
  bookings.splice(idx, 1);
  writeData('bookings', bookings);
  return { code: 0, lines: [`Đã hủy ${target.code}`] };
}

module.exports = { bookRoom, cancelBooking };
