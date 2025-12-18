import { Calendar, Users, FileText, TrendingUp } from "lucide-react"

export default function HomePage() {
  const stats = [
    { label: "Total Members", value: "156", icon: Users, change: "+12%" },
    { label: "Active Events", value: "8", icon: Calendar, change: "+3" },
    { label: "Documents", value: "24", icon: FileText, change: "2 new" },
    { label: "Revenue", value: "$12,450", icon: TrendingUp, change: "+18%" },
  ]

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Welcome back, Elijah</h1>
        <p className="text-muted-foreground">Here's what's happening at Calender today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-5 h-5 text-primary" />
                <span className="text-xs font-medium text-emerald-500">{stat.change}</span>
              </div>
              <p className="text-2xl font-semibold text-card-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          )
        })}
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-card-foreground mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { action: "New member joined", name: "Sarah Johnson", time: "2 hours ago" },
            { action: "Payment received", name: "Mike Chen", time: "4 hours ago" },
            { action: "Event updated", name: "Little Tigers Karate", time: "Yesterday" },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground">{activity.name}</p>
              </div>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
