export const ATTENDANCE_PEOPLE = [
  { id: 'cesar', name: 'Cesar', shiftStart: '08:00', shiftEnd: '17:00' },
  { id: 'patty', name: 'Patty', shiftStart: '09:00', shiftEnd: '18:00' },
] as const

export type AttendancePersonName = (typeof ATTENDANCE_PEOPLE)[number]['name']
