import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useToast } from '@/components/ui/use-toast';

export default function AddPlanModal({ isOpen, onClose, onAddPlan }) {
  const [type, setType] = useState('');
  const [price, setPrice] = useState('');
  const [members, setMembers] = useState('');
  const [revenue, setRevenue] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!type.trim() || !price.trim()) {
      toast({
        title: 'Error',
        description: 'Plan type and price are required.',
        variant: 'destructive',
      });
      return;
    }
    const newPlan = {
      type,
      price,
      members: parseInt(members) || 0,
      revenue: revenue || '$0',
    };
    onAddPlan(newPlan);
    setType('');
    setPrice('');
    setMembers('');
    setRevenue('');
    onClose();
    toast({
      title: 'Success',
      description: 'Plan added successfully!',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md border">
        <h2 className="text-xl font-semibold mb-4">Add New Plan</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Plan Type</label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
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
            <label className="block text-sm font-medium mb-1">Revenue</label>
            <input
              type="text"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Add Plan</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
