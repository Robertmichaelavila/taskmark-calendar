"use client"

import { useState, useCallback } from "react"
import { CalendarHeader } from "@/components/calendar-header"
import { CalendarGrid } from "@/components/calendar-grid"
import { CalendarStats } from "@/components/calendar-stats"
import { useMarkedDays } from "@/hooks/use-marked-days"

export default function CalendarPage() {
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth())
  const [year, setYear] = useState(now.getFullYear())

  const { markedCount, toggleDay, isDayMarked, clearAll, isLoaded } =
    useMarkedDays()

  const goToPrevMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 0) {
        setYear((y) => y - 1)
        return 11
      }
      return m - 1
    })
  }, [])

  const goToNextMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 11) {
        setYear((y) => y + 1)
        return 0
      }
      return m + 1
    })
  }, [])

  const goToToday = useCallback(() => {
    const today = new Date()
    setMonth(today.getMonth())
    setYear(today.getFullYear())
  }, [])

  if (!isLoaded) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </main>
    )
  }

  return (
    <main className="flex min-h-svh flex-col items-center bg-background px-4 py-8 md:py-12">
      <div className="w-full max-w-md">
        {/* Stats */}
        <CalendarStats markedCount={markedCount} onClearAll={clearAll} />

        {/* Calendar Card */}
        <div className="mt-4 rounded-xl border bg-card p-4 shadow-sm md:p-6">
          <CalendarHeader
            month={month}
            year={year}
            onPrev={goToPrevMonth}
            onNext={goToNextMonth}
            onToday={goToToday}
          />

          <CalendarGrid
            month={month}
            year={year}
            isDayMarked={isDayMarked}
            onToggleDay={toggleDay}
          />
        </div>

        {/* Footer hint */}
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Clique em um dia para marcar ou desmarcar
        </p>
      </div>
    </main>
  )
}
