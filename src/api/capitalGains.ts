import gains from "../data/capitalGains.json"
import { CapitalGains } from "../types"

export const fetchCapitalGains = (): Promise<CapitalGains> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(gains.capitalGains), 800)
  })
}