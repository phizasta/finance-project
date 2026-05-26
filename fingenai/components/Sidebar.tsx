"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { href: "/", label: "Dashboard", icon: "⊞" },
  { href: "/chat", label: "Research Chat", icon: "◎" },
  { href: "/documents", label: "Documents", icon: "⊟" },
  { href: "/market", label: "Market Data", icon: "▲" },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed top-0 left-0 h-screen w-56 bg-slate-900 border-r border-slate-800 flex flex-col z-10">
      <div className="px-5 py-5 border-b border-slate-800">
        <span className="text-lg font-bold text-white tracking-tight">FinGenAI</span>
        <p className="text-xs text-slate-400 mt-0.5">Research Platform</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(({ href, label, icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <span className="text-base">{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-5 py-4 border-t border-slate-800">
        <p className="text-xs text-slate-500">Not financial advice.</p>
      </div>
    </aside>
  )
}
