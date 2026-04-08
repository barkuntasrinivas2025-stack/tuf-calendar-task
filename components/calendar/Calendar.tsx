"use client"

import { useState } from "react"
import {
  format,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  addMonths,
  subMonths,
  isToday,
} from "date-fns"
import { generateCalendarDays } from "../../lib/date-utils"

// FIX 1: Added weekday header labels — previously missing entirely
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const days = generateCalendarDays(currentDate)

  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))
  // IMPROVEMENT: Added "Today" button to jump back to current month
  const goToToday = () => setCurrentDate(new Date())

  const handleDateClick = (date: Date) => {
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

  return (
    <div className="p-6 bg-neutral-900 rounded-2xl shadow-xl hover:shadow-2xl transition w-full max-w-sm">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="text-white/70 hover:text-white text-lg"
        >
          ←
        </button>

        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold text-white">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          {/* IMPROVEMENT: Today button */}
          <button
            onClick={goToToday}
            className="text-xs text-white/50 hover:text-white/80 border border-white/20 rounded px-2 py-0.5 transition"
          >
            Today
          </button>
        </div>

        <button
          onClick={nextMonth}
          className="text-white/70 hover:text-white text-lg"
        >
          →
        </button>
      </div>

      {/* FIX 1: Weekday header row — was completely missing */}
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

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          // FIX 2: isSameMonth check — out-of-month days now visually distinct
          const isCurrentMonth = isSameMonth(day, currentDate)
          const isStart = startDate && isSameDay(day, startDate)
          const isEnd = endDate && isSameDay(day, endDate)
          const today = isToday(day)

          // FIX 3: Exclude endpoints from isInRange to prevent style conflict.
          // Original bug: isWithinInterval includes start/end, so start/end days
          // received both bg-blue-500 AND bg-blue-500/30 — the tint washed out
          // the solid endpoint colour.
          const isInRange =
            startDate &&
            endDate &&
            !isSameDay(day, startDate) &&
            !isSameDay(day, endDate) &&
            isWithinInterval(day, { start: startDate, end: endDate })

          return (
            <div
              key={day.toISOString()}
              // FIX 2: Disable click on out-of-month padding days
              onClick={() => isCurrentMonth && handleDateClick(day)}
              className={`
                p-3 text-sm text-center rounded-lg transition-all duration-200

                ${!isCurrentMonth
                  ? "text-white/20 cursor-default"
                  : "cursor-pointer"
                }

                ${isStart ? "bg-blue-500 text-white rounded-l-full" : ""}
                ${isEnd ? "bg-blue-500 text-white rounded-r-full" : ""}
                ${isStart && isEnd ? "rounded-full" : ""}
                ${isInRange ? "bg-blue-500/30 text-white" : ""}
                ${!isStart && !isEnd && !isInRange && isCurrentMonth ? "text-white" : ""}

                ${today && !isStart && !isEnd ? "border border-blue-400" : ""}

                ${/* IMPROVEMENT: hover/scale only on current-month, non-selected days */
                  isCurrentMonth && !isStart && !isEnd
                    ? "hover:bg-white/10 hover:scale-105 active:scale-95"
                    : ""
                }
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