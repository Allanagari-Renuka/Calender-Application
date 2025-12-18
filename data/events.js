import { format, startOfMonth, getDay } from "date-fns"

// Function to generate events dynamically based on current month for real-time calendar
export function generateEventsForMonth(date) {
  const events = []
  const monthStart = startOfMonth(date)
  const year = date.getFullYear()
  const month = date.getMonth()

  // Generate Little Tigers Karate events for Tuesdays and Fridays
  for (let day = 1; day <= 31; day++) {
    const currentDate = new Date(year, month, day)
    if (currentDate.getMonth() !== month) break

    const dayOfWeek = getDay(currentDate)
    const dateStr = format(currentDate, "yyyy-MM-dd")

    // Tuesday (2) - Green events
    if (dayOfWeek === 2) {
      events.push({
        id: `tuesday-${day}`,
        date: dateStr,
        title: "Little Tigers...",
        fullTitle: "Little Tigers Karate",
        color: "#22c55e",
        startTime: "15:00",
        endTime: "16:00",
        type: "karate",
      })
    }

    // Friday (5) - Yellow events
    if (dayOfWeek === 5) {
      events.push({
        id: `friday-${day}`,
        date: dateStr,
        title: "Little Tigers...",
        fullTitle: "Little Tigers Karate",
        color: "#eab308",
        startTime: "15:00",
        endTime: "16:00",
        type: "karate",
      })
    }
  }

  return events
}

// Default events for initial load
export const events = generateEventsForMonth(new Date())
