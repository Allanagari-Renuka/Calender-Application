import { useState, useEffect } from "react";
import { Plus, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import AddPlanModal from "./add-plan-modal.jsx";

export default function MembershipsPage() {
  const [memberships, setMemberships] = useState([
    { type: "Monthly Basic", price: "$99/mo", members: 45, revenue: "$4,455" },
    { type: "Monthly Premium", price: "$149/mo", members: 32, revenue: "$4,768" },
    { type: "Annual Basic", price: "$999/yr", members: 28, revenue: "$27,972" },
    { type: "Annual Premium", price: "$1,499/yr", members: 15, revenue: "$22,485" },
    { type: "Drop-In", price: "$25/class", members: 36, revenue: "$900" },
  ]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedSort, setSelectedSort] = useState("none");
  const [filteredMemberships, setFilteredMemberships] = useState(memberships);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const parsePrice = (price) => {
    const match = price.match(/\$(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  };

  useEffect(() => {
    let filtered = memberships;

    if (selectedFilter !== "all") {
      if (selectedFilter === "monthly") {
        filtered = filtered.filter(plan => plan.type.toLowerCase().includes("monthly"));
      } else if (selectedFilter === "annual") {
        filtered = filtered.filter(plan => plan.type.toLowerCase().includes("annual"));
      } else if (selectedFilter === "drop-in") {
        filtered = filtered.filter(plan => plan.type.toLowerCase().includes("drop-in"));
      }
    }

    if (selectedSort === "top-bottom") {
      filtered = [...filtered].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else if (selectedSort === "bottom-top") {
      filtered = [...filtered].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    }

    setFilteredMemberships(filtered);
  }, [memberships, selectedFilter, selectedSort]);

  const handleAddPlan = (newPlan) => {
    setMemberships([...memberships, newPlan]);
  };

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Memberships</h1>
          <p className="text-muted-foreground">View and manage membership plans.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
              <Filter className="w-4 h-4" />
              Filter
              <ChevronDown className="w-4 h-4" />
            </Button>
            {isDropdownOpen && (
              <div className="absolute top-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10 w-48">
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setSelectedFilter("all"); setSelectedSort("none"); setIsDropdownOpen(false); }}>All</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setSelectedFilter("monthly"); setSelectedSort("none"); setIsDropdownOpen(false); }}>Monthly</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setSelectedFilter("annual"); setSelectedSort("none"); setIsDropdownOpen(false); }}>Annual</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setSelectedFilter("drop-in"); setSelectedSort("none"); setIsDropdownOpen(false); }}>Drop-In</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setSelectedSort("top-bottom"); setSelectedFilter("all"); setIsDropdownOpen(false); }}>Top to Bottom</button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => { setSelectedSort("bottom-top"); setSelectedFilter("all"); setIsDropdownOpen(false); }}>Bottom to Top</button>
              </div>
            )}
          </div>
          <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Plan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMemberships.map((plan, i) => (
          <div
            key={i}
            className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-card-foreground">{plan.type}</h3>
                <p className="text-lg font-bold text-primary">{plan.price}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Active Members</span>
                <span className="font-medium text-foreground">{plan.members}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Monthly Revenue</span>
                <span className="font-medium text-emerald-500">{plan.revenue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <AddPlanModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddPlan={handleAddPlan}
      />
    </main>
  )
}
