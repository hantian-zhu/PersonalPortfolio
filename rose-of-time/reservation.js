// Same-slot conflict rule from the R0.2 reservation domain.
export function hasReservationConflict(candidate, reservations) {
  return reservations.some((reservation) =>
    reservation.status === 'CONFIRMED' && reservation.id !== candidate.id &&
    reservation.spaceId === candidate.spaceId && reservation.date === candidate.date &&
    reservation.startAt === candidate.startAt,
  )
}

export function decideReservation(reservations, id, status) {
  const reservation = reservations.find((item) => item.id === id)
  if (reservation?.status !== 'PENDING_CONFIRMATION') return { ok: false, reason: 'alreadyProcessed' }
  const conflict = hasReservationConflict(reservation, reservations)
  if (status === 'CONFIRMED' && conflict) return { ok: false, reason: 'conflict' }
  const reason = status === 'REJECTED' ? (conflict ? 'slotTaken' : 'unavailable') : ''
  return { ok: true, reservations: reservations.map((item) => item.id === id ? { ...item, status, reason } : item) }
}
