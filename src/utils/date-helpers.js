import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns"

export function getCalendarDays(date) {
  const monthStart = startOfMonth(date)
  const monthEnd = endOfMonth(date)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd })
}

export function formatDate(date, formatStr) {
  return format(date, formatStr)
}

export function isCurrentMonth(date, currentMonth) {
  return isSameMonth(date, currentMonth)
}

export function isToday(date) {
  return isSameDay(date, new Date())
}

export function getNextMonth(date) {
  return addMonths(date, 1)
}

export function getPreviousMonth(date) {
  return subMonths(date, 1)
}

export function getEventsForDate(events, date) {
  const dateString = format(date, "yyyy-MM-dd")
  return events
    .filter((event) => event.date === dateString)
    .sort((a, b) => {
      if (!a.startTime || !b.startTime) return 0
      return a.startTime.localeCompare(b.startTime)
    })
}

export function formatEventTime(startTime, endTime) {
  const formatTime = (time) => {
    const [hours, minutes] = time.split(":")
    const hour = Number.parseInt(hours, 10)
    const ampm = hour >= 12 ? "PM" : "AM"
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }
  return `${formatTime(startTime)} - ${formatTime(endTime)}`
}
