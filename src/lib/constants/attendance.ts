export type DayShift = { start: string; end: string }

export type AttendanceSchedule = {
  weekday: DayShift
  saturday: DayShift
}

export const ATTENDANCE_PEOPLE = [
  {
    id: 'cesar',
    name: 'Cesar',
    schedule: {
      weekday: { start: '08:00', end: '17:00' },
      saturday: { start: '08:00', end: '15:30' },
    },
  },
  {
    id: 'patty',
    name: 'Patty',
    schedule: {
      weekday: { start: '09:00', end: '18:00' },
      saturday: { start: '08:00', end: '15:30' },
    },
  },
] as const satisfies readonly {
  id: string
  name: string
  schedule: AttendanceSchedule
}[]

export type AttendancePersonName = (typeof ATTENDANCE_PEOPLE)[number]['name']
