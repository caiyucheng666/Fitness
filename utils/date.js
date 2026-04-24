function pad(value) {
  return String(value).padStart(2, '0')
}

export function formatDate(target) {
  const date = target instanceof Date ? target : new Date(target)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseDate(dateString) {
  return new Date(`${dateString}T00:00:00`)
}

export function today() {
  return formatDate(new Date())
}

export function offsetDate(dateString, offset) {
  const next = parseDate(dateString)
  next.setDate(next.getDate() + offset)
  return formatDate(next)
}

export function compareDateDesc(a, b) {
  if (a === b) {
    return 0
  }
  return a > b ? -1 : 1
}

export function compareDateAsc(a, b) {
  if (a === b) {
    return 0
  }
  return a < b ? -1 : 1
}

export function getWeekdayLabel(dateString) {
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return weekdays[parseDate(dateString).getDay()]
}

export function getDateRange(endDateString, count) {
  const result = []
  for (let i = count - 1; i >= 0; i -= 1) {
    result.push(offsetDate(endDateString, -i))
  }
  return result
}

export function getMonthDayLabel(dateString) {
  const date = parseDate(dateString)
  return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}`
}
