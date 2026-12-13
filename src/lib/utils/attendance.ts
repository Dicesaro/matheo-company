import type { AttendanceSchedule, DayShift } from '@/lib/constants/attendance'

function parseTimeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

export function getShiftForDate(dateStr: string, schedule: AttendanceSchedule): DayShift | null {
  const [y, m, d] = dateStr.split('-').map(Number)
  const day = new Date(y, m - 1, d).getDay()
  if (day === 0) return null
  if (day === 6) return schedule.saturday
  return schedule.weekday
}

function getMinutesSinceMidnightInLima(iso: string): number {
  try {
    const date = new Date(iso)
    const formatter = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'America/Lima',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    const parts = formatter.formatToParts(date)
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || '0')
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || '0')
    return hour * 60 + minute
  } catch {
    const date = new Date(iso)
    const utc = date.getTime() + date.getTimezoneOffset() * 60000
    const lima = new Date(utc - 5 * 60 * 60000)
    return lima.getHours() * 60 + lima.getMinutes()
  }
}

export function getLateMinutes(checkInIso: string, shiftStart: string): number {
  const checkInMins = getMinutesSinceMidnightInLima(checkInIso)
  const shiftStartMins = parseTimeToMinutes(shiftStart)
  const diff = checkInMins - shiftStartMins
  if (diff <= 0) return 0
  return diff
}

export function getOvertimeMinutes(checkOutIso: string | null, shiftEnd: string): number {
  if (!checkOutIso) return 0
  const checkOutMins = getMinutesSinceMidnightInLima(checkOutIso)
  const shiftEndMins = parseTimeToMinutes(shiftEnd)
  const diff = checkOutMins - shiftEndMins
  if (diff <= 0) return 0
  return diff
}

export function formatMinutes(minutes: number): string {
  if (minutes <= 0) return '0 min'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m} min`
  if (m === 0) return `${h}h`
  return `${h}h ${m} min`
}
