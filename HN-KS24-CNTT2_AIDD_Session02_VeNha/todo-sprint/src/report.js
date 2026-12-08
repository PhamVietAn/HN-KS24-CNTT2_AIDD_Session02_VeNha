/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (Object.prototype.toString.call(now) !== '[object Date]' || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  // Ngày địa phương của now dạng YYYY-MM-DD, so sánh chuỗi được vì cùng định dạng.
  const pad = (n, len) => String(n).padStart(len, '0');
  const today = `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1, 2)}-${pad(now.getDate(), 2)}`;

  const counts = new Map();
  for (const t of tasks) {
    if (!t || t.done === true) continue;
    if (typeof t.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.due)) continue;
    if (!(t.due < today)) continue;
    const name = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const key = name === '' ? 'Chưa giao' : name;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  // defineProperty để khóa như '__proto__' thành thuộc tính riêng, không đụng prototype.
  const result = {};
  for (const [key, value] of counts) {
    Object.defineProperty(result, key, { value, enumerable: true, writable: true, configurable: true });
  }
  return result;
}
module.exports = { countOverdueByAssignee };
