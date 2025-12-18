import { Plus, FileText, Download, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button.jsx"
import { useState, useRef } from 'react'

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([
    { name: "Membership Agreement", type: "PDF", size: "245 KB", updated: "Dec 10, 2025" },
    { name: "Waiver Form", type: "PDF", size: "128 KB", updated: "Dec 8, 2025" },
    { name: "Class Schedule", type: "PDF", size: "89 KB", updated: "Dec 15, 2025" },
    { name: "Instructor Guidelines", type: "DOCX", size: "312 KB", updated: "Nov 28, 2025" },
    { name: "Safety Protocols", type: "PDF", size: "156 KB", updated: "Dec 1, 2025" },
  ]);

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newDoc = {
        name: file.name,
        type: file.type.split('/')[1].toUpperCase() || 'FILE',
        size: `${(file.size / 1024).toFixed(0)} KB`,
        updated: new Date().toLocaleDateString()
      };
      setDocuments([...documents, newDoc]);
    }
  };

  const handleDownload = (doc) => {
    const blob = new Blob(['Dummy content for ' + doc.name], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Documents</h1>
          <p className="text-muted-foreground">Manage studio documents and forms.</p>
        </div>
        <Button className="gap-2" onClick={() => fileInputRef.current.click()}>
          <Plus className="w-4 h-4" />
          Upload Document
        </Button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="divide-y divide-border">
          {documents.map((doc, i) => (
            <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {doc.type} • {doc.size}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground">{doc.updated}</span>
                <button className="p-2 hover:bg-muted rounded-lg" onClick={() => handleDownload(doc)}>
                  <Download className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
