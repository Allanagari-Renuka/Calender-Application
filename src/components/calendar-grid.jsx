"use client"

import { getCalendarDays, getEventsForDate, isToday } from "@/utils/date-helpers"
import DayCell from "./day-cell"

const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]

export default function CalendarGrid({ currentDate, events = [] }) {
  const days = getCalendarDays(currentDate)

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-border">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days grid */}
      <div className="grid grid-cols-7">
        {days.map((day, index) => (
          <DayCell
            key={index}
            date={day}
            currentMonth={currentDate}
            events={getEventsForDate(events, day)}
            isCurrentDay={isToday(day)}
          />
        ))}
      </div>
    </div>
  )
}
