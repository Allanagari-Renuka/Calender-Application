import { Download, Filter } from "lucide-react"
import { Button } from "@/components/ui/button.jsx"
import { useState } from "react"

export default function PaymentsPage() {
  const transactions = [
    { member: "Sarah Johnson", type: "Monthly Premium", amount: "$149.00", date: "Dec 18, 2025", status: "Completed" },
    { member: "Mike Chen", type: "Annual Basic", amount: "$999.00", date: "Dec 17, 2025", status: "Completed" },
    { member: "Emily Davis", type: "Drop-In", amount: "$25.00", date: "Dec 17, 2025", status: "Completed" },
    { member: "James Wilson", type: "Monthly Basic", amount: "$99.00", date: "Dec 16, 2025", status: "Pending" },
    { member: "Lisa Brown", type: "Monthly Premium", amount: "$149.00", date: "Dec 15, 2025", status: "Completed" },
  ]

  const [filterStatus, setFilterStatus] = useState('All')
  const [showFilter, setShowFilter] = useState(false)

  const filteredTransactions = transactions.filter(tx => filterStatus === 'All' || tx.status === filterStatus)

  const exportToCSV = () => {
    const headers = ['Member', 'Type', 'Amount', 'Date', 'Status']
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(tx => [tx.member, tx.type, tx.amount, tx.date, tx.status].join(','))
    ].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'payments.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Payments</h1>
          <p className="text-muted-foreground">Track and manage member payments.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setShowFilter(!showFilter)}>
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            {showFilter && (
              <div className="absolute top-full mt-1 bg-card border border-border rounded shadow-lg z-10">
                <button onClick={() => { setFilterStatus('All'); setShowFilter(false); }} className="block w-full px-4 py-2 text-left hover:bg-muted">All</button>
                <button onClick={() => { setFilterStatus('Completed'); setShowFilter(false); }} className="block w-full px-4 py-2 text-left hover:bg-muted">Completed</button>
                <button onClick={() => { setFilterStatus('Pending'); setShowFilter(false); }} className="block w-full px-4 py-2 text-left hover:bg-muted">Pending</button>
              </div>
            )}
          </div>
          <Button variant="outline" className="gap-2 bg-transparent" onClick={exportToCSV}>
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-card rounded-xl border border-border p-5">
          <p className="text-sm text-muted-foreground mb-1">Total Revenue (Dec)</p>
          <p className="text-2xl font-semibold text-card-foreground">$12,450</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <p className="text-sm text-muted-foreground mb-1">Pending Payments</p>
          <p className="text-2xl font-semibold text-amber-500">$297</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <p className="text-sm text-muted-foreground mb-1">Transactions</p>
          <p className="text-2xl font-semibold text-card-foreground">89</p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Member</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Type</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Amount</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Date</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((tx, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-foreground">{tx.member}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{tx.type}</td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">{tx.amount}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{tx.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      tx.status === "Completed" ? "text-emerald-600 bg-emerald-50" : "text-amber-600 bg-amber-50"
                    }`}
                  >
                    {tx.status}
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
