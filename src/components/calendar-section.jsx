"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import CalendarGrid from "@/components/calendar-grid"
import { format, addMonths, subMonths } from "date-fns"
import { generateEventsForMonth } from "@/data/events"

export default function CalendarSection() {
  const [currentDate, setCurrentDate] = useState(new Date())

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1))
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const handleToday = () => setCurrentDate(new Date())

  const events = useMemo(() => generateEventsForMonth(currentDate), [currentDate])

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-card-foreground">Full Event Schedule</h2>
          <p className="text-sm text-muted-foreground">{format(currentDate, "MMMM yyyy")}</p>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={handleToday} className="text-xs bg-transparent">
            Today
          </Button>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handlePrevMonth}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleNextMonth}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-lg px-3 py-1.5">
            <MapPin className="w-4 h-4" />
            <span>34 West 15th Street, NY</span>
          </div>
        </div>
      </div>

      {/* Calendar Grid - pass events as prop */}
      <CalendarGrid currentDate={currentDate} events={events} />
    </div>
  )
}
