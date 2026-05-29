export interface Gain {
  balance: number
  gain: number
}

export interface Holding {
  coin: string
  coinName: string
  logo: string
  currentPrice: number
  totalHolding: number
  averageBuyPrice: number
  stcg: Gain
  ltcg: Gain
}

export interface CapitalGainType {
  profits: number
  losses: number
}

export interface CapitalGains {
  stcg: CapitalGainType
  ltcg: CapitalGainType
}