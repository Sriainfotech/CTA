import events from '../data/events.json'

/** Today's date in Columbus, as YYYY-MM-DD, so events roll over to "past" on local time. */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date())

export const isPast = (event) => event.isoDate < today()
export const upcomingEvents = () => events.filter((e) => !isPast(e)).sort((a, b) => a.isoDate.localeCompare(b.isoDate))
export const pastEvents = () => events.filter(isPast).sort((a, b) => b.isoDate.localeCompare(a.isoDate))
export const findEvent = (slug) => events.find((e) => e.slug === slug)

export const dateParts = (iso) => {
  const date = new Date(`${iso}T12:00:00Z`)
  const part = (options) => date.toLocaleDateString('en-US', { timeZone: 'UTC', ...options })
  return { day: part({ day: '2-digit' }), month: part({ month: 'short' }), year: part({ year: 'numeric' }) }
}

export const clean = (text) => text.replace(/\s?\*/g, ' ').replace(/\s+/g, ' ').trim()
