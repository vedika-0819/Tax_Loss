import { CapitalGains } from "../types"
import { formatCurrency } from "../utils/currency"
import { netGain, realizedGain } from "../utils/calculations"

interface Props {
  title: string
  gains: CapitalGains
  dark?: boolean
  savings?: number
}

export default function SummaryCard({
  title,
  gains,
  dark,
  savings,
}: Props) {
  return (
    <div
      className={`rounded-2xl p-6 shadow-lg ${
        dark
          ? "bg-zinc-900 text-white"
          : "bg-blue-600 text-white"
      }`}
    >
      <h2 className="text-xl font-semibold mb-6">{title}</h2>

      <div className="space-y-4">
        <div>
          <h3 className="font-medium">Short Term</h3>
          <p>Profits: {formatCurrency(gains.stcg.profits)}</p>
          <p>Losses: {formatCurrency(gains.stcg.losses)}</p>
          <p>
            Net:{" "}
            {formatCurrency(
              netGain(gains.stcg.profits, gains.stcg.losses)
            )}
          </p>
        </div>

        <div>
          <h3 className="font-medium">Long Term</h3>
          <p>Profits: {formatCurrency(gains.ltcg.profits)}</p>
          <p>Losses: {formatCurrency(gains.ltcg.losses)}</p>
          <p>
            Net:{" "}
            {formatCurrency(
              netGain(gains.ltcg.profits, gains.ltcg.losses)
            )}
          </p>
        </div>

        <div className="border-t border-white/20 pt-4">
          <p className="text-lg font-bold">
            Realised Capital Gains:
          </p>
          <p className="text-2xl font-bold">
            {formatCurrency(realizedGain(gains))}
          </p>

          {savings && savings > 0 && (
            <div className="mt-4 rounded-xl bg-white/20 p-3">
              You're going to save{" "}
              <strong>{formatCurrency(savings)}</strong>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}