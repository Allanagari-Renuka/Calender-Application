import { useState } from "react";
import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import AddProgramModal from "./add-program-modal.jsx";

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([
    { name: "Little Tigers Karate", members: 25, schedule: "Mon, Thu", status: "Active" },
    { name: "Adult Martial Arts", members: 42, schedule: "Tue, Fri", status: "Active" },
    { name: "Kids Self Defense", members: 18, schedule: "Wed, Sat", status: "Active" },
    { name: "Advanced Black Belt", members: 12, schedule: "Mon, Wed, Fri", status: "Active" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddProgram = (newProgram) => {
    setPrograms([...programs, newProgram]);
  };

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Programs</h1>
          <p className="text-muted-foreground">Manage your studio programs and classes.</p>
        </div>
        <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Program
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Program Name</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Members</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Schedule</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {programs.map((program, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-foreground">{program.name}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{program.members}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{program.schedule}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex px-2 py-1 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-full">
                    {program.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddProgramModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProgram={handleAddProgram}
      />
    </main>
  );
}
