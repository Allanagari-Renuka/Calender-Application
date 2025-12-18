"use client"

import {
  Home,
  Layers,
  Calendar,
  Users,
  FileText,
  CreditCard,
  UserCircle,
  MessageSquare,
  Bell,
  Search,
  ChevronDown,
  Settings,
} from "lucide-react"

const menuItems = [
  { icon: Home, label: "Home", section: "main" },
  { icon: Layers, label: "Programs", section: "Manage" },
  { icon: Calendar, label: "Events", section: "Manage" },
  { icon: Users, label: "Memberships", section: "Manage" },
  { icon: FileText, label: "Documents", section: "Manage" },
  { icon: CreditCard, label: "Payments", section: "Members" },
  { icon: UserCircle, label: "People", section: "Engage" },
  { icon: MessageSquare, label: "Communication", section: "Engage" },
  { icon: Bell, label: "Notifications", section: "More", badge: 2 },
  { icon: Search, label: "Search", section: "More", shortcut: "⌘K" },
]

export default function Sidebar({ activeSection, onSectionChange }) {
  const sections = ["main", "Manage", "Members", "Engage", "More"]

  return (
    <aside className="w-56 border-r border-sidebar-border bg-sidebar flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <button
          onClick={() => onSectionChange("Home")}
          className="flex items-center gap-2 w-full hover:bg-sidebar-accent rounded-lg p-2 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">K</span>
          </div>
          <span className="font-semibold text-sidebar-foreground">Calender</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground ml-auto" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        {sections.map((section) => {
          const sectionItems = menuItems.filter((item) => item.section === section)
          if (sectionItems.length === 0) return null

          return (
            <div key={section} className="mb-4">
              {section !== "main" && (
                <p className="text-xs font-medium text-muted-foreground px-3 mb-2 uppercase tracking-wider">
                  {section}
                </p>
              )}
              <ul className="space-y-1">
                {sectionItems.map((item) => {
                  const Icon = item.icon
                  const isActive = item.label === activeSection

                  return (
                    <li key={item.label}>
                      <button
                        onClick={() => onSectionChange(item.label)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="ml-auto bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        {item.shortcut && (
                          <span className="ml-auto text-xs text-muted-foreground">{item.shortcut}</span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">ES</span>
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-sidebar-foreground">Elijah Scott</p>
            <p className="text-xs text-muted-foreground">scott@hey.com</p>
          </div>
          <Settings className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </aside>
  )
}
