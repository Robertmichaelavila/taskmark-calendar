"use client"

import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Marco",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
]

interface CalendarHeaderProps {
  month: number
  year: number
  onPrev: () => void
  onNext: () => void
  onToday: () => void
}

export function CalendarHeader({
  month,
  year,
  onPrev,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
          <CalendarDays className="size-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl text-balance">
            {MONTH_NAMES[month]} {year}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={onToday}
          className="hidden text-xs sm:inline-flex"
        >
          Hoje
        </Button>
        <Button variant="outline" size="icon-sm" onClick={onPrev} aria-label="Mes anterior">
          <ChevronLeft className="size-4" />
        </Button>
        <Button variant="outline" size="icon-sm" onClick={onNext} aria-label="Proximo mes">
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
