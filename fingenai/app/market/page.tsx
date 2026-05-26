import MarketDashboard from "@/components/MarketDashboard"

export default function MarketPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">Market Data</h1>
        <p className="text-xs text-slate-400 mt-0.5">Indices, watchlist, and key metrics</p>
      </div>
      <MarketDashboard />
    </div>
  )
}
