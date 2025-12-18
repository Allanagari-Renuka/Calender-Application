"use client"

import { isCurrentMonth, formatDate } from "@/utils/date-helpers"
import EventItem from "./event-item"

export default function DayCell({ date, currentMonth, events, isCurrentDay }) {
  const inCurrentMonth = isCurrentMonth(date, currentMonth)

  return (
    <div className="min-h-24 border-b border-r border-border last:border-r-0 p-2">
      <span
        className={`inline-block text-sm font-medium mb-2 ${
          isCurrentDay ? "text-emerald-500" : inCurrentMonth ? "text-foreground" : "text-muted-foreground/50"
        }`}
      >
        {formatDate(date, "d")}
      </span>

      <div className="space-y-1">
        {events.map((event, index) => (
          <EventItem key={index} event={event} />
        ))}
      </div>
    </div>
  )
}
