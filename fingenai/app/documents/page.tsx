import DocumentPanel from "@/components/DocumentPanel"

export default function DocumentsPage() {
  return (
    <div className="flex flex-col h-screen">
      <div className="px-8 py-5 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white">Documents</h1>
        <p className="text-xs text-slate-400 mt-0.5">Upload PDFs and query them with AI</p>
      </div>
      <div className="flex-1 overflow-hidden p-6">
        <DocumentPanel />
      </div>
    </div>
  )
}
