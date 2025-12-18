"use client"

import { X } from "lucide-react"
import { formatDate } from "@/utils/date-helpers"
import EventItem from "./event-item"

export default function EventModal({ date, events, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{formatDate(date, "EEEE, MMMM d, yyyy")}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-2">
          {events.map((event, index) => (
            <EventItem key={index} event={event} />
          ))}
        </div>
      </div>
    </div>
  )
}
