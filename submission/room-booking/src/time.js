// Xử lý giờ HH:MM, chồng lấn khung giờ và kiểm tra quy định thời gian tầng 3.
const { today, isDate, formatDate, weekday } = require('./dates');

function pad2(n) {
  return String(n).padStart(2, '0');
}

function parseTime(str) {
  const m = String(str).trim().match(/^(\d{2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h < 0 || h > 23 || (min !== 0 && min !== 30)) return null;
  return h * 60 + min;
}

function addMinutes(start, minutes) {
  const [h, m] = String(start).split(':').map(Number);
  const total = h * 60 + m + Number(minutes);
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

function overlaps(aStart, aMin, bStart, bMin) {
  const toM = (s) => {
    const [h, m] = String(s).split(':').map(Number);
    return h * 60 + m;
  };
  const a0 = toM(aStart);
  const a1 = a0 + Number(aMin);
  const b0 = toM(bStart);
  const b1 = b0 + Number(bMin);
  return a0 < b1 && b0 < a1;
}

function validateSlot(dateStr, startStr, minStr, peopleStr) {
  if (!isDate(dateStr)) return { error: `Ngày không hợp lệ: ${dateStr}` };
  const startMin = parseTime(startStr);
  if (startMin === null) return { error: `Giờ không hợp lệ: ${startStr} (cần HH:MM, phút 00 hoặc 30)` };
  const rawMin = String(minStr).trim();
  const minutes = Number(rawMin);
  if (!/^\d+$/.test(rawMin) || minutes < 30 || minutes > 240 || minutes % 30 !== 0) {
    return { error: `Số phút không hợp lệ: ${minStr} (bội của 30, từ 30 đến 240)` };
  }
  const rawPeople = String(peopleStr).trim();
  const people = Number(rawPeople);
  if (!/^\d+$/.test(rawPeople) || people < 1) {
    return { error: `Số người không hợp lệ: ${peopleStr}` };
  }
  if (dateStr < today()) return { error: `Không đặt được ngày đã qua: ${formatDate(dateStr)}` };
  const wd = weekday(dateStr);
  if (wd === 'T7' || wd === 'CN') return { error: 'Phòng chỉ mở thứ Hai đến thứ Sáu' };
  if (startMin < 8 * 60 || startMin + minutes > 18 * 60) {
    return { error: 'Ngoài giờ mở cửa 08:00-18:00' };
  }
  return { date: dateStr, start: String(startStr).trim(), minutes, people };
}

module.exports = { parseTime, addMinutes, overlaps, validateSlot };
