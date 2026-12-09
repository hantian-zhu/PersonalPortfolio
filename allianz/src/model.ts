export const eventTypes = {
  purchase: { title: "Policy purchase", points: 400 },
  renewal: { title: "Policy renewal", points: 700 },
  engagement: { title: "Member activity", points: 150 },
} as const

export type EventType = keyof typeof eventTypes
type Entry = { id: string; label: string; points: number }
type State = { balance: number; earned: number; entries: Entry[]; message: string }
export type Action = { type: "event"; event: EventType; ref: string } | { type: "redeem" } | { type: "reset" }

export const voucherCost = 1000
export const initial: State = {
  balance: 300,
  earned: 300,
  entries: [],
  message: "Ready to receive a simulated event.",
}

export function tier(earned: number) {
  if (earned >= 2500) return "Platinum"
  if (earned >= 1000) return "Gold"
  return "Silver"
}

export function update(state: State, action: Action): State {
  if (action.type === "reset") return initial
  if (action.type === "redeem") {
    if (state.balance < voucherCost) {
      return { ...state, message: "A voucher requires 1,000 available points." }
    }
    return {
      ...state,
      balance: state.balance - voucherCost,
      entries: [
        { id: "voucher-" + (state.entries.length + 1), label: "A$10 demo voucher", points: -voucherCost },
        ...state.entries,
      ],
      message: "Demo voucher issued. The loyalty account and CRM snapshot have been updated.",
    }
  }
  const reference = action.ref.trim()
  if (!reference) return { ...state, message: "Enter a reference for the event." }
  const id = "event-" + reference.toUpperCase()
  if (state.entries.some(entry => entry.id === id)) {
    return { ...state, message: "This reference has already been processed. The points balance is unchanged." }
  }
  const rule = eventTypes[action.event]
  const earned = state.earned + rule.points
  const newTier = tier(earned)
  return {
    balance: state.balance + rule.points,
    earned,
    entries: [{ id, label: rule.title + " · " + reference, points: rule.points }, ...state.entries],
    message: rule.points + " points added. " + (newTier !== tier(state.earned) ? newTier + " tier unlocked." : "Loyalty account and CRM snapshot updated."),
  }
}
