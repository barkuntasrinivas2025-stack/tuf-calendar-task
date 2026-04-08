"use client"

import { useState, useEffect } from "react"
import {
  format,
  isSameDay,
  isWithinInterval,
  addMonths,
  subMonths,
  isToday,
} from "date-fns"
import { generateCalendarDays } from "../../lib/date-utils"

export default function Calendar({
  onDateSelect,
}: {
  onDateSelect: (date: Date) => void
}) {
  // ✅ DEFINE THIS (YOU MISSED THIS)
  const weekStartsOn: 0 | 1 = 0 // change to 1 for Monday start

  const BASE_WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const WEEKDAYS = [
    ...BASE_WEEKDAYS.slice(weekStartsOn),
    ...BASE_WEEKDAYS.slice(0, weekStartsOn),
  ]

  const [currentDate, setCurrentDate] = useState(new Date())

  // ✅ PASS weekStartsOn HERE
  const days = generateCalendarDays(currentDate, { weekStartsOn })

  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))

  const handleDateClick = (date: Date) => {
    onDateSelect(date)

    if (!startDate || (startDate && endDate)) {
      setStartDate(date)
      setEndDate(null)
    } else {
      if (date < startDate) {
        setStartDate(date)
        setEndDate(startDate)
      } else {
        setEndDate(date)
      }
    }
  }

  // ✅ KEYBOARD FIX
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "TEXTAREA") return

      if (e.key === "ArrowRight") nextMonth()
      if (e.key === "ArrowLeft") prevMonth()
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [currentDate])

  return (
    <div className="p-6 bg-neutral-900 rounded-2xl shadow-xl w-full max-w-sm">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="text-white/70 hover:text-white">
          ←
        </button>

        <h2 className="text-xl font-semibold text-white">
          {format(currentDate, "MMMM yyyy")}
        </h2>

        <button onClick={nextMonth} className="text-white/70 hover:text-white">
          →
        </button>
      </div>

      {/* ✅ WEEKDAY HEADER (YOU WERE MISSING THIS) */}
      <div className="grid grid-cols-7 gap-2 mb-1">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-center text-xs font-medium text-white/40 py-1"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isStart = startDate && isSameDay(day, startDate)
          const isEnd = endDate && isSameDay(day, endDate)
          const today = isToday(day)

          const isInRange =
            startDate &&
            endDate &&
            isWithinInterval(day, {
              start: startDate,
              end: endDate,
            }) &&
            !isStart &&
            !isEnd

          return (
            <div
              key={day.toISOString()}
              onClick={() => handleDateClick(day)}
              className={`
                p-3 text-sm text-center cursor-pointer transition-all duration-200 rounded-lg

                ${isStart ? "bg-blue-500 text-white rounded-l-full" : ""}
                ${isEnd ? "bg-blue-500 text-white rounded-r-full" : ""}
                ${isInRange ? "bg-blue-500/30 text-white" : "text-white"}

                ${today ? "border border-blue-400" : ""}

                hover:bg-white/10 hover:scale-105 active:scale-95
              `}
            >
              {format(day, "d")}
            </div>
          )
        })}
      </div>
    </div>
  )
}