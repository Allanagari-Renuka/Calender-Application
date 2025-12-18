"use client"

import { useState, useMemo } from "react"
import CalendarHeader from "./calendar-header"
import CalendarGrid from "./calendar-grid"
import { events } from "@/data/events"
import { getCalendarDays, getNextMonth, getPreviousMonth } from "@/utils/date-helpers"

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())

  const calendarDays = useMemo(() => getCalendarDays(currentDate), [currentDate])

  const handlePreviousMonth = () => {
    setCurrentDate(getPreviousMonth(currentDate))
  }

  const handleNextMonth = () => {
    setCurrentDate(getNextMonth(currentDate))
  }

  const handleToday = () => {
    setCurrentDate(new Date())
  }

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-white shadow-lg">
      <CalendarHeader
        currentDate={currentDate}
        onPreviousMonth={handlePreviousMonth}
        onNextMonth={handleNextMonth}
        onToday={handleToday}
      />
      <CalendarGrid days={calendarDays} currentDate={currentDate} events={events} />
    </div>
  )
}
