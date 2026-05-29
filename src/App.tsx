import { useEffect, useMemo, useState } from "react"
import { fetchCapitalGains } from "./api/capitalGains"
import { fetchHoldings } from "./api/holdings"
import HoldingsTable from "./components/HoldingsTable"
import SummaryCard from "./components/SummaryCard"
import { CapitalGains, Holding } from "./types"
import {
  calculateHarvestedGains,
  realizedGain,
} from "./utils/calculations"

export default function App() {
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [baseGains, setBaseGains] =
    useState<CapitalGains | null>(null)

  const [selected, setSelected] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [h, g] = await Promise.all([
        fetchHoldings(),
        fetchCapitalGains(),
      ])

      setHoldings(h)
      setBaseGains(g)
      setLoading(false)
    }

    load()
  }, [])

  const selectedHoldings = useMemo(
    () =>
      holdings.filter((h) =>
        selected.includes(h.coin)
      ),
    [selected, holdings]
  )

  const afterHarvest = useMemo(() => {
    if (!baseGains) return null

    return calculateHarvestedGains(
      baseGains,
      selectedHoldings
    )
  }, [baseGains, selectedHoldings])

  const toggle = (coin: string) => {
    setSelected((prev) =>
      prev.includes(coin)
        ? prev.filter((c) => c !== coin)
        : [...prev, coin]
    )
  }

  const toggleAll = () => {
    if (selected.length === holdings.length) {
      setSelected([])
    } else {
      setSelected(holdings.map((h) => h.coin))
    }
  }

  if (loading || !baseGains || !afterHarvest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  const savings =
    realizedGain(baseGains) -
    realizedGain(afterHarvest)

  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Tax Loss Harvesting
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SummaryCard
            title="Before Harvesting"
            gains={baseGains}
            dark
          />

          <SummaryCard
            title="After Harvesting"
            gains={afterHarvest}
            savings={savings}
          />
        </div>

        <HoldingsTable
          holdings={holdings}
          selected={selected}
          toggle={toggle}
          toggleAll={toggleAll}
        />
      </div>
    </div>
  )
}