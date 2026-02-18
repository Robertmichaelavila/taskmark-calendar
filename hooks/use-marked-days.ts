"use client"

import { useState, useEffect, useCallback } from "react"

const STORAGE_KEY = "calendar-marked-days"

export function useMarkedDays() {
  const [markedDays, setMarkedDays] = useState<Set<string>>(new Set())
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed: string[] = JSON.parse(stored)
        setMarkedDays(new Set(parsed))
      }
    } catch {
      // ignore parse errors
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(markedDays)))
  }, [markedDays, isLoaded])

  const toggleDay = useCallback((dateKey: string) => {
    setMarkedDays((prev) => {
      const next = new Set(prev)
      if (next.has(dateKey)) {
        next.delete(dateKey)
      } else {
        next.add(dateKey)
      }
      return next
    })
  }, [])

  const isDayMarked = useCallback(
    (dateKey: string) => markedDays.has(dateKey),
    [markedDays]
  )

  const clearAll = useCallback(() => {
    setMarkedDays(new Set())
  }, [])

  return {
    markedDays,
    markedCount: markedDays.size,
    toggleDay,
    isDayMarked,
    clearAll,
    isLoaded,
  }
}
