import { Bell, Check, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button.jsx"
import { useNotifications } from './notifications-context'

export default function NotificationsPage() {
  const { notifications, markRead, deleteNotification, markAllRead } = useNotifications()

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Notifications</h1>
          <p className="text-muted-foreground">Stay updated with studio activity.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent" onClick={markAllRead}>
            <Check className="w-4 h-4" />
            Mark All Read
          </Button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="divide-y divide-border">
          {notifications.length === 0 && (
            <div className="p-6 text-sm text-muted-foreground">No notifications</div>
          )}

          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex items-start gap-4 px-6 py-4 hover:bg-muted/30 transition-colors ${notif.unread ? 'bg-primary/5' : ''}`}
              onClick={() => markRead(notif.id)}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notif.unread ? 'bg-primary/10' : 'bg-muted'}`}>
                <Bell className={`w-5 h-5 ${notif.unread ? 'text-primary' : 'text-muted-foreground'}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">{notif.title}</p>
                  {notif.unread && <span className="w-2 h-2 rounded-full bg-primary"></span>}
                </div>
                <p className="text-sm text-muted-foreground">{notif.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
              </div>
              <button className="p-2 hover:bg-muted rounded-lg" onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id) }}>
                <Trash2 className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
