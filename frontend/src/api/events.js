export async function fetchInterests() {
  const res = await fetch('/api/interests')
  if (!res.ok) throw new Error('Failed to load interests')
  const data = await res.json()
  return data.categories
}

export async function fetchRecommendations(interests, location, date) {
  const res = await fetch('/api/events/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      interests,
      location,
      date: date || null,
    }),
  })
  if (!res.ok) throw new Error('Failed to fetch recommendations')
  return res.json()
}

export async function fetchEvent(eventId) {
  const res = await fetch(`/api/events/${eventId}`)
  if (!res.ok) throw new Error('Event not found')
  return res.json()
}

export async function registerForEvent(payload) {
  const res = await fetch('/api/events/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || 'Registration failed')
  }
  return res.json()
}
