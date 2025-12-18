"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { formatDate } from "@/utils/date-helpers"

export default function CalendarHeader({ currentDate, onPreviousMonth, onNextMonth, onToday }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold text-gray-900">{formatDate(currentDate, "MMMM yyyy")}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onToday}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Go to today"
        >
          Today
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={onPreviousMonth}
            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={onNextMonth}
            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
