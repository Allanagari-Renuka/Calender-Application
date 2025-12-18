import { Users, Clock, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function EventDetailsCard() {
  return (
    <div className="bg-card rounded-xl border border-border p-6 mb-6 relative overflow-hidden">
      {/* Decorative waves */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none">
        <svg viewBox="0 0 200 150" className="w-full h-full opacity-60" preserveAspectRatio="xMaxYMid slice">
          <path d="M50,20 Q80,40 110,20 T170,20" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.6" />
          <path d="M30,50 Q60,70 90,50 T150,50 T210,50" fill="none" stroke="#eab308" strokeWidth="2" opacity="0.6" />
          <path d="M40,80 Q70,100 100,80 T160,80" fill="none" stroke="#f97316" strokeWidth="2" opacity="0.5" />
          <path
            d="M20,110 Q50,130 80,110 T140,110 T200,110"
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-block text-sm font-medium text-emerald-600 mb-1">Weekly</span>
            <h1 className="text-2xl font-semibold text-card-foreground mb-4">Little Tigers Karate</h1>

            <div className="flex gap-12">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Details</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>Members - 25 out of 30</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Time - 3:00 PM - 4:00 PM</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Event Days</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-muted text-muted-foreground text-sm font-medium rounded-full">Mon</span>
                  <span className="px-3 py-1 bg-muted text-muted-foreground text-sm font-medium rounded-full">Thu</span>
                </div>
              </div>
            </div>
          </div>

          <Button variant="outline" className="gap-2 bg-transparent">
            <Edit className="w-4 h-4" />
            Edit Master Event
          </Button>
        </div>
      </div>
    </div>
  )
}
