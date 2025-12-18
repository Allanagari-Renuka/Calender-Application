import { Plus, Mail, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button.jsx"
import AddMessageModal from '@/components/add-message-modal.jsx'
import { useState } from 'react'
import { useToast } from '@/components/ui/use-toast'
import { useNotifications } from './notifications-context'

export default function CommunicationPage() {
  const { toast } = useToast()
  const { addNotification } = useNotifications()
  const messages = [
    {
      type: "Email",
      subject: "Class Schedule Update",
      recipients: "All Members",
      sent: "Dec 15, 2025",
      status: "Delivered",
    },
    {
      type: "SMS",
      subject: "Holiday Hours Reminder",
      recipients: "Active Members",
      sent: "Dec 12, 2025",
      status: "Delivered",
    },
    {
      type: "Email",
      subject: "New Year Promotion",
      recipients: "Prospects",
      sent: "Dec 10, 2025",
      status: "Scheduled",
    },
    { type: "Email", subject: "Payment Reminder", recipients: "3 Members", sent: "Dec 8, 2025", status: "Delivered" },
  ]

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalOptions, setModalOptions] = useState({})

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Communication</h1>
          <p className="text-muted-foreground">Send emails and messages to members.</p>
        </div>
        <>
          <Button className="gap-2" onClick={() => { setModalOptions({}); setIsModalOpen(true); }}>
            <Plus className="w-4 h-4" />
            New Message
          </Button>
          <AddMessageModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSend={(msg) => {
              toast({ title: 'Message Added', description: `${msg.type}: ${msg.subject}` })
              setIsModalOpen(false)
              try {
                // add a notification for the sent message
                addNotification({
                  title: `${msg.type} sent`,
                  description: `${msg.recipients}: ${msg.subject}`,
                  time: 'Just now',
                })
              } catch (e) {}
            }}
            initialType={modalOptions.initialType}
            initialSubject={modalOptions.initialSubject}
            initialRecipients={modalOptions.initialRecipients}
            initialBody={modalOptions.initialBody}
          />
        </>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button onClick={() => { setModalOptions({ initialType: 'Email', initialRecipients: 'All Members' }); setIsModalOpen(true); }} className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-colors text-left">
          <Mail className="w-6 h-6 text-primary mb-3" />
          <h3 className="font-medium text-card-foreground">Send Email</h3>
          <p className="text-sm text-muted-foreground">Compose an email to members</p>
        </button>
        <button onClick={() => { setModalOptions({ initialType: 'SMS', initialRecipients: 'Active Members' }); setIsModalOpen(true); }} className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-colors text-left">
          <MessageSquare className="w-6 h-6 text-primary mb-3" />
          <h3 className="font-medium text-card-foreground">Send SMS</h3>
          <p className="text-sm text-muted-foreground">Quick text message blast</p>
        </button>
        <button onClick={() => { setModalOptions({ initialType: 'Email', initialSubject: '[Template] Promotion', initialBody: 'Use this template...' }); setIsModalOpen(true); }} className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-colors text-left">
          <Send className="w-6 h-6 text-primary mb-3" />
          <h3 className="font-medium text-card-foreground">Templates</h3>
          <p className="text-sm text-muted-foreground">Use a saved template</p>
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-semibold text-card-foreground">Recent Messages</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Type</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Subject</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Recipients</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Sent</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((msg, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                      msg.type === "Email" ? "text-blue-600 bg-blue-50" : "text-purple-600 bg-purple-50"
                    }`}
                  >
                    {msg.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">{msg.subject}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{msg.recipients}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{msg.sent}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      msg.status === "Delivered" ? "text-emerald-600 bg-emerald-50" : "text-amber-600 bg-amber-50"
                    }`}
                  >
                    {msg.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
