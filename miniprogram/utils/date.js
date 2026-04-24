function pad(num) {
  return String(num).padStart(2, '0');
}

function formatDate(date) {
  const target = date instanceof Date ? date : new Date(date);
  return `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(target.getDate())}`;
}

function parseDate(dateString) {
  return new Date(`${dateString}T00:00:00`);
}

function today() {
  return formatDate(new Date());
}

function offsetDate(dateString, offset) {
  const target = parseDate(dateString);
  target.setDate(target.getDate() + offset);
  return formatDate(target);
}

function compareDateDesc(a, b) {
  if (a === b) {
    return 0;
  }
  return a > b ? -1 : 1;
}

function compareDateAsc(a, b) {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}

function getWeekdayLabel(dateString) {
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return weekdays[parseDate(dateString).getDay()];
}

function getDateRange(endDateString, count) {
  const result = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    result.push(offsetDate(endDateString, -i));
  }
  return result;
}

module.exports = {
  formatDate,
  parseDate,
  today,
  offsetDate,
  compareDateDesc,
  compareDateAsc,
  getWeekdayLabel,
  getDateRange
};
