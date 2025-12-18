import { useState } from "react"
import { Plus, Filter, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button.jsx"
import AddMemberModal from "./add-member-modal.jsx"
import { useNotifications } from './notifications-context'

export default function PeoplePage() {
  const [people, setPeople] = useState([
    {
      name: "Sarah Johnson",
      email: "sarah@email.com",
      membership: "Monthly Premium",
      joined: "Oct 2024",
      status: "Active",
    },
    { name: "Mike Chen", email: "mike@email.com", membership: "Annual Basic", joined: "Aug 2024", status: "Active" },
    { name: "Emily Davis", email: "emily@email.com", membership: "Drop-In", joined: "Dec 2025", status: "Active" },
    {
      name: "James Wilson",
      email: "james@email.com",
      membership: "Monthly Basic",
      joined: "Nov 2024",
      status: "Inactive",
    },
    {
      name: "Lisa Brown",
      email: "lisa@email.com",
      membership: "Monthly Premium",
      joined: "Sep 2024",
      status: "Active",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filterType, setFilterType] = useState("all")

  const filteredPeople = filterType === "all" ? people : people.filter(person => person.status.toLowerCase() === filterType)

  const handleAddMember = (newMember) => {
    setPeople([...people, newMember])
  }

  const { addNotification } = useNotifications()

  // wrap a handler that also creates a notification
  const handleAddMemberWithNotification = (newMember) => {
    handleAddMember(newMember)
    try {
      addNotification({
        title: 'New member signup',
        description: `${newMember.name} joined ${newMember.membership || 'a plan'}`,
        time: 'Just now',
      })
    } catch (e) {}
  }

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">People</h1>
          <p className="text-muted-foreground">Manage your studio members and contacts.</p>
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Member
          </Button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Name</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Email</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Membership</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Joined</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filteredPeople.map((person, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">
                        {person.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{person.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{person.email}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{person.membership}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{person.joined}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      person.status === "Active" ? "text-emerald-600 bg-emerald-50" : "text-gray-600 bg-gray-100"
                    }`}
                  >
                    {person.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="p-1 hover:bg-muted rounded">
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddMemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddMember={handleAddMemberWithNotification}
      />
    </main>
  )
}
