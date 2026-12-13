'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback, useTransition } from 'react'
import { CalendarDays, CalendarRange, X } from 'lucide-react'

export default function AttendanceHistoryFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [pending, startTransition] = useTransition()

  const month = searchParams.get('mes') || ''
  const date = searchParams.get('fecha') || ''
  const hasFilters = !!(month || date)

  const updateFilter = useCallback(
    (key: 'mes' | 'fecha', value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
        params.delete(key === 'mes' ? 'fecha' : 'mes')
      } else {
        params.delete(key)
      }
      const query = params.toString()
      startTransition(() => {
        router.push(`${pathname}${query ? `?${query}` : ''}`)
      })
    },
    [router, pathname, searchParams, startTransition],
  )

  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.push(pathname)
    })
  }, [router, pathname, startTransition])

  return (
    <>
      <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-2 shadow-sm">
        <CalendarRange className="h-4 w-4 text-gray-400" />
        <input
          id="mes-filter"
          type="month"
          value={month}
          onChange={(e) => updateFilter('mes', e.target.value)}
          disabled={pending}
          aria-label="Filtrar por mes"
          className="bg-transparent text-sm text-gray-600 outline-none disabled:opacity-50"
        />
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-2 shadow-sm">
        <CalendarDays className="h-4 w-4 text-gray-400" />
        <input
          id="fecha-filter"
          type="date"
          value={date}
          onChange={(e) => updateFilter('fecha', e.target.value)}
          disabled={pending}
          aria-label="Filtrar por fecha"
          className="bg-transparent text-sm text-gray-600 outline-none disabled:opacity-50"
        />
      </div>

      {hasFilters && (
        <button
          onClick={clearFilters}
          disabled={pending}
          className="inline-flex items-center gap-1.5 rounded-xl border border-gray-100 bg-white px-4 py-2 text-sm text-gray-500 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50"
        >
          <X className="h-4 w-4" />
          Limpiar
        </button>
      )}

      {pending && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-matheo-blue" />
      )}
    </>
  )
}
