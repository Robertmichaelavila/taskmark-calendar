"use client"

import { cn } from "@/lib/utils"

const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"]

interface CalendarGridProps {
  month: number
  year: number
  isDayMarked: (dateKey: string) => boolean
  onToggleDay: (dateKey: string) => void
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

function toDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

export function CalendarGrid({
  month,
  year,
  isDayMarked,
  onToggleDay,
}: CalendarGridProps) {
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const today = new Date()
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month
  const todayDate = today.getDate()

  // Previous month trailing days
  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear = month === 0 ? year - 1 : year
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth)

  const trailingDays: { day: number; dateKey: string }[] = []
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i
    trailingDays.push({
      day: d,
      dateKey: toDateKey(prevYear, prevMonth, d),
    })
  }

  // Current month days
  const currentDays: { day: number; dateKey: string }[] = []
  for (let d = 1; d <= daysInMonth; d++) {
    currentDays.push({ day: d, dateKey: toDateKey(year, month, d) })
  }

  // Next month leading days
  const nextMonth = month === 11 ? 0 : month + 1
  const nextYear = month === 11 ? year + 1 : year
  const totalCells = trailingDays.length + currentDays.length
  const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7)

  const leadingDays: { day: number; dateKey: string }[] = []
  for (let d = 1; d <= remaining; d++) {
    leadingDays.push({ day: d, dateKey: toDateKey(nextYear, nextMonth, d) })
  }

  return (
    <div className="mt-4">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="py-2 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-1">
        {/* Previous month trailing */}
        {trailingDays.map(({ day, dateKey }) => {
          const marked = isDayMarked(dateKey)
          return (
            <button
              key={`prev-${day}`}
              onClick={() => onToggleDay(dateKey)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-lg text-sm transition-all",
                "hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                marked
                  ? "bg-marked text-marked-foreground font-semibold shadow-sm hover:bg-marked/90"
                  : "text-muted-foreground/40"
              )}
              aria-label={`${day} do mes anterior${marked ? ", marcado" : ""}`}
            >
              {day}
              {marked && (
                <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-marked-foreground/60" />
              )}
            </button>
          )
        })}

        {/* Current month */}
        {currentDays.map(({ day, dateKey }) => {
          const marked = isDayMarked(dateKey)
          const isToday = isCurrentMonth && day === todayDate
          return (
            <button
              key={`cur-${day}`}
              onClick={() => onToggleDay(dateKey)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-lg text-sm font-medium transition-all",
                "hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                marked
                  ? "bg-marked text-marked-foreground font-semibold shadow-sm hover:bg-marked/90"
                  : "text-foreground hover:text-accent-foreground",
                isToday && !marked && "ring-2 ring-primary font-bold"
              )}
              aria-label={`${day}${isToday ? ", hoje" : ""}${marked ? ", marcado" : ""}`}
            >
              {day}
              {marked && (
                <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-marked-foreground/60" />
              )}
            </button>
          )
        })}

        {/* Next month leading */}
        {leadingDays.map(({ day, dateKey }) => {
          const marked = isDayMarked(dateKey)
          return (
            <button
              key={`next-${day}`}
              onClick={() => onToggleDay(dateKey)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-lg text-sm transition-all",
                "hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                marked
                  ? "bg-marked text-marked-foreground font-semibold shadow-sm hover:bg-marked/90"
                  : "text-muted-foreground/40"
              )}
              aria-label={`${day} do proximo mes${marked ? ", marcado" : ""}`}
            >
              {day}
              {marked && (
                <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-marked-foreground/60" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
