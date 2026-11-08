import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Clock } from 'lucide-react'
import { ATTENDANCE_PIN_COOKIE, verifyAttendancePinCookie } from '@/lib/attendance-pin'
import { ATTENDANCE_PEOPLE } from '@/lib/constants/attendance'
import { getTodayAttendances } from '@/lib/actions/attendances'
import AttendancePinGate from '@/components/asistencias/AttendancePinGate'
import AttendanceCardPublic from '@/components/asistencias/AttendanceCardPublic'

export const metadata: Metadata = {
  title: 'Asistencias - MATHEO',
  robots: { index: false, follow: false },
}

function getTodayLabel() {
  return new Date().toLocaleDateString('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Lima',
  })
}

function getTodayDateLima(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const y = parts.find((p) => p.type === 'year')?.value
  const m = parts.find((p) => p.type === 'month')?.value
  const d = parts.find((p) => p.type === 'day')?.value
  return `${y}-${m}-${d}`
}

export default async function AsistenciasPage() {
  const cookieStore = await cookies()
  const isAuthed = verifyAttendancePinCookie(cookieStore.get(ATTENDANCE_PIN_COOKIE)?.value)

  if (!isAuthed) {
    return <AttendancePinGate />
  }

  const todayLabel = getTodayLabel()
  const today = getTodayDateLima()
  const attendances = await getTodayAttendances()
  const byName = new Map(attendances.map((a) => [a.person_name, a]))

  return (
    <div className="relative min-h-screen bg-[#f6f8fc] px-4 py-8 sm:py-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between animate-slide-up-fade">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Asistencias</h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-gray-500">
              <Clock className="h-3.5 w-3.5" />
              {todayLabel}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 animate-slide-up-fade stagger-1">
          {ATTENDANCE_PEOPLE.map((person) => {
            const record = byName.get(person.name)
            return (
              <AttendanceCardPublic
                key={person.id}
                personName={person.name}
                shiftStart={person.shiftStart}
                shiftEnd={person.shiftEnd}
                attendanceDate={today}
                checkIn={record?.check_in ?? null}
                checkOut={record?.check_out ?? null}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
