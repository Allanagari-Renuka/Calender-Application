import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useToast } from '@/components/ui/use-toast';

export default function AddProgramModal({ isOpen, onClose, onAddProgram }) {
  const [programName, setProgramName] = useState('');
  const [members, setMembers] = useState('');
  const [schedule, setSchedule] = useState('');
  const [status, setStatus] = useState('Active');
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!programName.trim()) {
      toast({
        title: 'Error',
        description: 'Program name is required.',
        variant: 'destructive',
      });
      return;
    }
    const newProgram = {
      name: programName,
      members: parseInt(members) || 0,
      schedule,
      status,
    };
    onAddProgram(newProgram);
    setProgramName('');
    setMembers('');
    setSchedule('');
    setStatus('Active');
    onClose();
    toast({
      title: 'Success',
      description: 'Program added successfully!',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Add New Program</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Program Name</label>
            <input
              type="text"
              value={programName}
              onChange={(e) => setProgramName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Members</label>
            <input
              type="number"
              value={members}
              onChange={(e) => setMembers(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Schedule</label>
            <input
              type="text"
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Add Program</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
