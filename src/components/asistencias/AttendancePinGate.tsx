'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Loader2, ShieldAlert, Clock } from 'lucide-react'
import { verifyAttendancePin } from '@/lib/actions/attendance-pin'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function AttendancePinGate() {
  const router = useRouter()
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData()
    formData.append('pin', pin)

    const result = await verifyAttendancePin(formData)

    setLoading(false)
    setPin('')

    if (result?.error) {
      setError(result.error)
      return
    }

    router.refresh()
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#f6f8fc] p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
      </div>

      <Card className="relative w-full max-w-sm animate-slide-up-fade rounded-2xl border border-gray-100 bg-white/80 shadow-xl shadow-gray-200/50 backdrop-blur-xl">
        <CardHeader className="pt-8 pb-2 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-matheo-red/10">
            <Clock className="h-6 w-6 text-matheo-red" />
          </div>
          <CardTitle className="text-xl font-bold text-gray-900">Asistencias</CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Ingresa el PIN de 6 dígitos para marcar entrada o salida
          </CardDescription>
        </CardHeader>

        <CardContent className="px-7 pb-7 pt-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2.5 rounded-xl bg-red-50/80 px-4 py-3 text-sm text-red-700 ring-1 ring-red-100">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="pin" className="text-sm font-medium text-gray-700">
                PIN de acceso
              </Label>
              <Input
                id="pin"
                type="password"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="••••••"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                className="rounded-xl border-gray-200 bg-white/80 text-center text-lg tracking-[0.5em] focus-visible:ring-matheo-red/30"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full rounded-xl bg-matheo-red py-2.5 text-sm font-semibold text-white shadow-sm shadow-matheo-red/20 transition-all duration-200 hover:bg-matheo-red/90 hover:shadow-md hover:shadow-matheo-red/30"
              disabled={loading || pin.length !== 6}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verificando...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Lock className="h-4 w-4" />
                  Ingresar
                </span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
