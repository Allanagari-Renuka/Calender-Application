import { formatEventTime } from "@/utils/date-helpers"

export default function EventItem({ event, compact = false }) {
  const { title, startTime, endTime, color } = event

  if (compact) {
    return (
      <div
        className="truncate rounded px-1.5 py-0.5 text-xs font-medium text-white"
        style={{ backgroundColor: color }}
        title={`${title} - ${formatEventTime(startTime, endTime)}`}
      >
        {title}
      </div>
    )
  }

  return (
    <div
      className="truncate rounded-r px-2 py-1 text-xs font-medium text-foreground bg-muted/50 border-l-3"
      style={{ borderLeftColor: color }}
      title={title}
    >
      {title}
    </div>
  )
}
