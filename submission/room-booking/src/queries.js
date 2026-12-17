// Các lệnh tra cứu chỉ đọc: danh sách phòng, lịch đặt trong ngày và tìm phòng trống.
const { readData } = require('./store');
const { today, isDate, formatDate } = require('./dates');
const { addMinutes, overlaps, validateSlot } = require('./time');

const AVAILABLE_USAGE = 'Cách dùng: node src/app.js available <ngày> <giờ> <số phút> [số người]';

function listRooms() {
  const rooms = readData('rooms');
  return {
    code: 0,
    lines: rooms.map((r) => `${r.code} | ${r.name} | ${r.seats} chỗ`),
  };
}

function showSchedule(args) {
  const dateStr = args[0] !== undefined ? String(args[0]).trim() : today();
  if (!isDate(dateStr)) {
    return { code: 1, errors: [`Ngày không hợp lệ: ${dateStr}`] };
  }
  const rooms = readData('rooms');
  const roomMap = Object.fromEntries(rooms.map((r) => [r.code, r]));
  const bookings = readData('bookings')
    .filter((b) => b.date === dateStr)
    .sort((a, b) => a.start.localeCompare(b.start) || a.room.localeCompare(b.room));

  if (bookings.length === 0) {
    return { code: 0, lines: [`Ngày ${formatDate(dateStr)} không có lịch đặt`] };
  }
  const lines = bookings.map((b) => {
    const room = roomMap[b.room];
    const roomLabel = room ? `${room.code} ${room.name}` : b.room;
    const end = addMinutes(b.start, b.minutes);
    return `${b.code} | ${roomLabel} | ${b.start}-${end} | ${b.booked_by} | ${b.people} người`;
  });
  return { code: 0, lines };
}

function findAvailableRooms(args) {
  if (!args || args.length < 3 || args.length > 4) {
    return { code: 1, errors: [AVAILABLE_USAGE] };
  }
  const dateStr = String(args[0]).trim();
  const startStr = String(args[1]).trim();
  const minStr = String(args[2]).trim();
  const peopleStr = args[3] !== undefined ? String(args[3]).trim() : '1';
  const slot = validateSlot(dateStr, startStr, minStr, peopleStr);
  if (slot.error) {
    return { code: 1, errors: [slot.error] };
  }

  const rooms = readData('rooms');
  const bookings = readData('bookings');
  const available = rooms.filter((r) => {
    if (r.seats < slot.people) return false;
    return !bookings.some(
      (b) => b.room === r.code && b.date === slot.date && overlaps(b.start, b.minutes, slot.start, slot.minutes),
    );
  });

  if (available.length === 0) {
    return { code: 0, lines: ['Không còn phòng trống phù hợp'] };
  }
  return {
    code: 0,
    lines: available.map((r) => `${r.code} | ${r.name} | ${r.seats} chỗ`),
  };
}

module.exports = { listRooms, showSchedule, findAvailableRooms };
