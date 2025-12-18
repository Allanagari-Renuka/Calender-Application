"use client"

import { useState } from "react"
import { Search, Users, Calendar, FileText, CreditCard } from "lucide-react"

export default function SearchPage() {
  const [query, setQuery] = useState("")

  const recentSearches = ["Little Tigers", "Sarah Johnson", "Payment", "Schedule"]

  const quickLinks = [
    { icon: Users, label: "Members", description: "View all members" },
    { icon: Calendar, label: "Events", description: "Browse upcoming events" },
    { icon: FileText, label: "Documents", description: "Access studio documents" },
    { icon: CreditCard, label: "Payments", description: "View payment history" },
  ]

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground mb-2">Search</h1>
          <p className="text-muted-foreground">Find members, events, documents and more.</p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything..."
            className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
            ⌘K
          </span>
        </div>

        {!query && (
          <>
            <div className="mb-8">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Recent Searches
              </h2>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(search)}
                    className="px-3 py-1.5 bg-muted text-muted-foreground text-sm rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Quick Links</h2>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((link, i) => {
                  const Icon = link.icon
                  return (
                    <button
                      key={i}
                      className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors text-left"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{link.label}</p>
                        <p className="text-xs text-muted-foreground">{link.description}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {query && (
          <div className="bg-card rounded-xl border border-border p-6">
            <p className="text-muted-foreground text-center">Searching for "{query}"...</p>
          </div>
        )}
      </div>
    </main>
  )
}
