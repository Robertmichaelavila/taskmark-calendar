"use client"

import { CheckCircle2, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface CalendarStatsProps {
  markedCount: number
  onClearAll: () => void
}

export function CalendarStats({ markedCount, onClearAll }: CalendarStatsProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-lg bg-marked/10">
          <CheckCircle2 className="size-5 text-marked" />
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            Dias marcados
          </p>
          <p className="text-xs text-muted-foreground">
            Total em todos os meses
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge
          variant="secondary"
          className="px-3 py-1 text-base font-bold tabular-nums"
        >
          {markedCount}
        </Badge>
        {markedCount > 0 && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClearAll}
            aria-label="Limpar todos os dias marcados"
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
