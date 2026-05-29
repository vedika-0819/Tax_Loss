import { Holding } from "../types";
import { formatCurrency } from "../utils/currency";

interface Props {
  holdings: Holding[];
  selected: string[];
  toggle: (coin: string) => void;
  toggleAll: () => void;
}

export default function HoldingsTable({
  holdings,
  selected,
  toggle,
  toggleAll,
}: Props) {
  const allSelected = holdings.length === selected.length;

  return (
    <div className="overflow-auto rounded-2xl border border-zinc-200 mt-8">
      <table className="min-w-full text-sm">
        <thead className="bg-zinc-100">
          <tr>
            <th className="p-4">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
              />
            </th>

            <th className="text-left p-4">Asset</th>
            <th className="text-left p-4">Holdings</th>
            <th className="text-left p-4">Current Price</th>
            <th className="text-left p-4">ST Gain</th>
            <th className="text-left p-4">LT Gain</th>
            <th className="text-left p-4">Amount to Sell</th>
          </tr>
        </thead>

        <tbody>
          {holdings.map((item) => {
            const checked = selected.includes(item.coin);

            return (
              <tr
                key={item.coin + item.coinName}
                className={`border-t ${checked ? "bg-blue-50" : ""}`}
              >
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(item.coin)}
                  />
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.logo}
                      alt={`${item.coin} logo`}
                      className="w-8 h-8 rounded-full"
                    />

                    <div>
                      <div className="font-medium">{item.coin}</div>
                      <div className="text-zinc-500 text-xs">
                        {item.coinName}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <div>{item.totalHolding.toFixed(4)}</div>
                  <div className="text-xs text-zinc-500">
                    Avg Buy: {formatCurrency(item.averageBuyPrice)}
                  </div>
                </td>

                <td className="p-4">{formatCurrency(item.currentPrice)}</td>

                <td className="p-4">{formatCurrency(item.stcg.gain)}</td>

                <td className="p-4">{formatCurrency(item.ltcg.gain)}</td>

                <td className="p-4">
                  {checked ? item.totalHolding.toFixed(4) : "--"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
