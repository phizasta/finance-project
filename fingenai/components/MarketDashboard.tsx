"use client"

const indices = [
  { name: "S&P 500", value: "5,234.18", change: "+0.42%", up: true },
  { name: "NASDAQ", value: "16,421.77", change: "-0.18%", up: false },
  { name: "Dow Jones", value: "39,387.76", change: "+0.65%", up: true },
  { name: "10Y Treasury", value: "4.32%", change: "-3 bps", up: false },
  { name: "VIX", value: "14.21", change: "-0.87%", up: false },
  { name: "DXY", value: "104.33", change: "+0.12%", up: true },
]

const stocks = [
  { ticker: "AAPL", name: "Apple Inc.", price: "189.30", change: "+1.24%", pe: "29.2", mktCap: "$2.94T", sector: "Technology", up: true },
  { ticker: "MSFT", name: "Microsoft Corp.", price: "425.22", change: "+0.89%", pe: "36.1", mktCap: "$3.16T", sector: "Technology", up: true },
  { ticker: "JPM", name: "JPMorgan Chase", price: "196.45", change: "-0.33%", pe: "11.8", mktCap: "$566B", sector: "Financials", up: false },
  { ticker: "NVDA", name: "NVIDIA Corp.", price: "875.40", change: "+2.41%", pe: "68.4", mktCap: "$2.16T", sector: "Technology", up: true },
  { ticker: "BRK.B", name: "Berkshire Hathaway", price: "402.10", change: "+0.15%", pe: "N/A", mktCap: "$877B", sector: "Financials", up: true },
  { ticker: "XOM", name: "Exxon Mobil", price: "119.72", change: "-0.55%", pe: "13.2", mktCap: "$477B", sector: "Energy", up: false },
]

export default function MarketDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Market Overview — Demo Data
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {indices.map((idx) => (
            <div key={idx.name} className="bg-slate-800 rounded-xl p-3">
              <p className="text-xs text-slate-400 mb-1">{idx.name}</p>
              <p className="text-sm font-semibold text-white">{idx.value}</p>
              <p className={`text-xs mt-0.5 font-medium ${idx.up ? "text-emerald-400" : "text-red-400"}`}>
                {idx.change}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Watchlist
        </h2>
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {["Ticker", "Name", "Price", "Change", "P/E", "Mkt Cap", "Sector"].map((h) => (
                  <th key={h} className="text-left px-4 py-2.5 text-xs font-medium text-slate-400">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stocks.map((s) => (
                <tr key={s.ticker} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 font-semibold text-white">{s.ticker}</td>
                  <td className="px-4 py-3 text-slate-300 text-xs">{s.name}</td>
                  <td className="px-4 py-3 text-slate-100">${s.price}</td>
                  <td className={`px-4 py-3 text-xs font-medium ${s.up ? "text-emerald-400" : "text-red-400"}`}>
                    {s.change}
                  </td>
                  <td className="px-4 py-3 text-slate-300 text-xs">{s.pe}</td>
                  <td className="px-4 py-3 text-slate-300 text-xs">{s.mktCap}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 bg-slate-700 text-slate-300 rounded-full">
                      {s.sector}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600 mt-2">
          * Demo data — connect a market data API (Polygon.io, Alpha Vantage) for live prices.
        </p>
      </div>
    </div>
  )
}
