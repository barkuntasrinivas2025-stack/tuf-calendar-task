import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  startOfWeek,
  endOfWeek,
} from "date-fns"

interface CalendarOptions {
  // IMPROVEMENT: weekStartsOn lets callers choose their locale's week start.
  // Original hardcoded to Sunday (0) — would be wrong for most of Europe/Asia
  // where Monday (1) is the conventional first day of the week.
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
}

export function generateCalendarDays(
  currentDate: Date,
  { weekStartsOn = 0 }: CalendarOptions = {}
) {
  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn })
  const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn })

  return eachDayOfInterval({ start, end })
}