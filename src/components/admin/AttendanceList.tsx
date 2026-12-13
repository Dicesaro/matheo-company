import { ATTENDANCE_PEOPLE } from '@/lib/constants/attendance'
import { getTodayAttendances } from '@/lib/actions/attendances'
import { getShiftForDate } from '@/lib/utils/attendance'
import AttendanceCard from '@/components/admin/AttendanceCard'

function getTodayDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default async function AttendanceList() {
  const today = getTodayDate()
  const attendances = await getTodayAttendances()

  const byName = new Map(attendances.map((a) => [a.person_name, a]))

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {ATTENDANCE_PEOPLE.map((person) => {
        const record = byName.get(person.name)
        const shift = getShiftForDate(today, person.schedule)
        return (
          <AttendanceCard
            key={person.id}
            personName={person.name}
            shiftStart={shift?.start ?? null}
            shiftEnd={shift?.end ?? null}
            checkIn={record?.check_in ?? null}
            checkOut={record?.check_out ?? null}
          />
        )
      })}
    </div>
  )
}
