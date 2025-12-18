import { ArrowLeft } from "lucide-react"

export default function EventHeader() {
  return (
    <div className="flex items-center gap-2 mb-6">
      <button className="p-1 hover:bg-muted rounded transition-colors">
        <ArrowLeft className="w-5 h-5 text-muted-foreground" />
      </button>
      <nav className="text-sm">
        <span className="text-muted-foreground">Events</span>
        <span className="text-muted-foreground mx-2">/</span>
        <span className="font-medium text-foreground">Little Tigers Karate</span>
      </nav>
    </div>
  )
}
