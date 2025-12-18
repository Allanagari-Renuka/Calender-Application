import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useToast } from '@/components/ui/use-toast';

export default function AddMessageModal({
  isOpen,
  onClose,
  onSend,
  initialType = 'Email',
  initialSubject = '',
  initialRecipients = 'All Members',
  initialBody = '',
}) {
  const [type, setType] = useState(initialType);
  const [subject, setSubject] = useState(initialSubject);
  const [recipients, setRecipients] = useState(initialRecipients);
  const [body, setBody] = useState(initialBody);

  useEffect(() => {
    if (isOpen) {
      setType(initialType || 'Email');
      setSubject(initialSubject || '');
      setRecipients(initialRecipients || 'All Members');
      setBody(initialBody || '');
    }
  }, [isOpen, initialType, initialSubject, initialRecipients, initialBody]);
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) {
      toast({ title: 'Error', description: 'Subject and message are required.', variant: 'destructive' });
      return;
    }
    const message = { type, subject, recipients, body, sent: 'Now', status: 'Sent' };
    if (onSend) onSend(message);
    toast({ title: 'Message Sent', description: 'Your message was queued/sent.' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-semibold mb-4">New Message</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <select value={type} onChange={(e) => setType(e.target.value)} className="p-2 border border-gray-300 rounded">
              <option value="Email">Email</option>
              <option value="SMS">SMS</option>
            </select>
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="col-span-2 p-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Recipients (e.g., All Members)"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              className="md:col-span-3 p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <textarea
              rows={6}
              placeholder="Write your message..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Send</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
