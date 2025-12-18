import EventHeader from "@/components/event-header"
import EventDetailsCard from "@/components/event-details-card"
import CalendarSection from "@/components/calendar-section"

export default function MainContent() {
  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <EventHeader />
      <EventDetailsCard />
      <CalendarSection />
    </main>
  )
}
