import holdings from "../data/holdings.json"
import { Holding } from "../types"

export const fetchHoldings = (): Promise<Holding[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(holdings as Holding[]), 800)
  })
}