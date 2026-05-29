import { CapitalGains, Holding } from "../types"

export const calculateHarvestedGains = (
  base: CapitalGains,
  selected: Holding[]
): CapitalGains => {
  const updated = JSON.parse(JSON.stringify(base))

  selected.forEach((asset) => {
    const stGain = asset.stcg.gain
    const ltGain = asset.ltcg.gain

    if (stGain > 0) {
      updated.stcg.profits += stGain
    } else {
      updated.stcg.losses += Math.abs(stGain)
    }

    if (ltGain > 0) {
      updated.ltcg.profits += ltGain
    } else {
      updated.ltcg.losses += Math.abs(ltGain)
    }
  })

  return updated
}

export const netGain = (profits: number, losses: number) => {
  return profits - losses
}

export const realizedGain = (gains: CapitalGains) => {
  return (
    netGain(gains.stcg.profits, gains.stcg.losses) +
    netGain(gains.ltcg.profits, gains.ltcg.losses)
  )
}