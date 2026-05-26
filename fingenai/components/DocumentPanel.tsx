"use client"

import { useState, useRef, useEffect, useCallback } from "react"

interface Doc {
  id: string
  name: string
  uploadedAt: string
}

interface Message {
  role: "user" | "assistant"
  content: string
}

export default function DocumentPanel() {
  const [docs, setDocs] = useState<Doc[]>([])
  const [selectedDoc, setSelectedDoc] = useState<Doc | null>(null)
  const [uploading, setUploading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const fetchDocs = useCallback(async () => {
    const res = await fetch("/api/documents/list")
    setDocs(await res.json())
  }, [])

  useEffect(() => {
    fetchDocs()
  }, [fetchDocs])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  async function upload(file: File) {
    setUploading(true)
    const form = new FormData()
    form.append("file", file)
    await fetch("/api/documents/upload", { method: "POST", body: form })
    await fetchDocs()
    setUploading(false)
  }

  function selectDoc(doc: Doc) {
    setSelectedDoc(doc)
    setMessages([])
  }

  async function query() {
    if (!selectedDoc || !input.trim() || loading) return

    const text = input.trim()
    const userMsg: Message = { role: "user", content: text }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput("")
    setLoading(true)

    const placeholder: Message = { role: "assistant", content: "" }
    setMessages([...newMessages, placeholder])

    try {
      const res = await fetch("/api/documents/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ docId: selectedDoc.id, messages: newMessages }),
      })

      const reader = res.body!.getReader()
      const decoder = new TextDecoder()
      let full = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        full += decoder.decode(value, { stream: true })
        setMessages((prev) => {
          const updated = [...prev]
          updated[updated.length - 1] = { role: "assistant", content: full }
          return updated
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-4 h-full">
      {/* Left: upload + doc list */}
      <div className="w-64 flex-shrink-0 flex flex-col gap-3">
        <div
          className="border-2 border-dashed border-slate-700 rounded-xl p-5 text-center cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            const f = e.dataTransfer.files[0]
            if (f) upload(f)
          }}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.txt,.md"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) upload(f)
            }}
          />
          <p className="text-2xl mb-1">⊟</p>
          <p className="text-xs text-slate-400">
            {uploading ? "Uploading…" : "Drop or click to upload"}
          </p>
          <p className="text-xs text-slate-600 mt-1">PDF · TXT · MD</p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1">
          {docs.length === 0 && (
            <p className="text-xs text-slate-600 text-center mt-4">No documents yet</p>
          )}
          {docs.map((d) => (
            <button
              key={d.id}
              onClick={() => selectDoc(d)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                selectedDoc?.id === d.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <p className="font-medium truncate">{d.name}</p>
              <p className={`mt-0.5 ${selectedDoc?.id === d.id ? "text-blue-200" : "text-slate-500"}`}>
                {new Date(d.uploadedAt).toLocaleDateString()}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Right: query chat */}
      <div className="flex-1 flex flex-col bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
        {!selectedDoc ? (
          <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
            Select a document to start querying
          </div>
        ) : (
          <>
            <div className="px-4 py-3 border-b border-slate-800">
              <p className="text-sm font-medium text-slate-200 truncate">{selectedDoc.name}</p>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.length === 0 && (
                <p className="text-xs text-slate-500 text-center mt-8">
                  Ask anything about this document
                </p>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-xl px-3 py-2 text-xs whitespace-pre-wrap leading-relaxed ${
                      m.role === "user" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-100"
                    }`}
                  >
                    {m.content || <span className="animate-pulse text-slate-400">▍</span>}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <div className="px-3 pb-3 pt-2 border-t border-slate-800 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && query()}
                placeholder="Ask about this document…"
                className="flex-1 bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={query}
                disabled={loading || !input.trim()}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-medium rounded-lg transition-colors"
              >
                Ask
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
