export default function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-1">Welcome to FinGenAI</h1>
      <p className="text-slate-400 text-sm mb-8">Your AI-powered investment research platform.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { title: "Research Chat", desc: "Ask questions about companies, sectors, and financials.", href: "/chat", icon: "◎" },
          { title: "Documents", desc: "Upload 10-Ks, earnings reports, and research notes.", href: "/documents", icon: "⊟" },
          { title: "Market Data", desc: "Monitor indices, watchlist, and key metrics.", href: "/market", icon: "▲" },
        ].map((card) => (
          <a
            key={card.href}
            href={card.href}
            className="block bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-5 transition-colors group"
          >
            <p className="text-2xl mb-3">{card.icon}</p>
            <h2 className="text-base font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
              {card.title}
            </h2>
            <p className="text-xs text-slate-400">{card.desc}</p>
          </a>
        ))}
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-slate-300 mb-3">Quick Start</h2>
        <ol className="space-y-2 text-sm text-slate-400">
          <li>1. Add <code className="text-xs bg-slate-700 px-1.5 py-0.5 rounded text-slate-200">ANTHROPIC_API_KEY</code> to <code className="text-xs bg-slate-700 px-1.5 py-0.5 rounded text-slate-200">.env.local</code></li>
          <li>2. Go to <strong className="text-slate-200">Research Chat</strong> to start asking financial questions</li>
          <li>3. Upload a PDF (10-K, earnings call) in <strong className="text-slate-200">Documents</strong> to query it</li>
          <li>4. Check <strong className="text-slate-200">Market Data</strong> — connect a live API when ready</li>
        </ol>
      </div>
    </div>
  )
}
