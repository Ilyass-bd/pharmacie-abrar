// Opening hours, night duty and links. No React here, so they are easy to test.

/** The date, weekday (0 = Sunday) and minutes since midnight in Morocco, whatever the phone's time zone. */
export function moroccoNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date).map((p) => [p.type, p.value]),
  )
  const day = `${parts.year}-${parts.month}-${parts.day}`
  return { day, weekday: new Date(`${day}T12:00:00Z`).getUTCDay(), minutes: Number(parts.hour) * 60 + Number(parts.minute) }
}

const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
const addDays = (day, n) => new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10)

/** Open now (until when), or closed (when it opens next: 0 = today, 1 = tomorrow…). */
export function openState(hours, now) {
  const today = hours[now.weekday]
  if (today && now.minutes >= toMinutes(today[0]) && now.minutes < toMinutes(today[1])) return { open: true, until: today[1] }
  for (let inDays = 0; inDays <= 7; inDays++) {
    const weekday = (now.weekday + inDays) % 7
    const next = hours[weekday]
    if (next && (inDays > 0 || now.minutes < toMinutes(next[0]))) return { open: false, inDays, weekday, at: next[0] }
  }
  return { open: false }
}

/** The night-duty pharmacy. Early in the morning, last night's duty is still running. */
export function dutyFor(config, now) {
  const today = config.hours[now.weekday]
  const stillLastNight = now.minutes < toMinutes(today ? today[0] : '09:00')
  const day = stillLastNight ? addDays(now.day, -1) : now.day
  return config.duty.find((d) => d.from <= day && day <= d.to) ?? null
}

/** With no number (demo), WhatsApp lets you choose who receives the message. */
export const whatsappUrl = (number, text) => `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
export const mapsUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
export const telUrl = (phone) => `tel:${phone.replaceAll(' ', '')}`
