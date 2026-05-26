import ChatInterface from "@/components/ChatInterface"

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen">
      <div className="px-8 py-5 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white">Research Chat</h1>
        <p className="text-xs text-slate-400 mt-0.5">Powered by Claude — for informational purposes only</p>
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatInterface />
      </div>
    </div>
  )
}
