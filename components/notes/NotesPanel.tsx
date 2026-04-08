"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"

interface NotesPanelProps {
  // FIX: Accept selectedDate so notes are scoped per day.
  // Original bug: single hardcoded key "calendar-note" meant all dates
  // shared one note — the panel was completely disconnected from the calendar.
  selectedDate?: Date | null
}

export default function NotesPanel({ selectedDate }: NotesPanelProps) {
  // FIX: Key is now per-date (e.g. "calendar-note-2026-04-08") or falls back
  // to a global key when no date is selected
  const storageKey = selectedDate
    ? `calendar-note-${format(selectedDate, "yyyy-MM-dd")}`
    : "calendar-note-global"

  const [note, setNote] = useState("")

  // Reload note whenever the selected date changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    setNote(saved ?? "")
  }, [storageKey])

  useEffect(() => {
    localStorage.setItem(storageKey, note)
  }, [note, storageKey])

  return (
    <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 w-full">
      <h3 className="text-white font-semibold mb-1">Notes</h3>

      {/* Show the selected date so it's clear which note you're editing */}
      {selectedDate && (
        <p className="text-white/40 text-xs mb-3">
          {format(selectedDate, "MMMM d, yyyy")}
        </p>
      )}

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={
          selectedDate
            ? `Notes for ${format(selectedDate, "MMM d")}…`
            : "Select a day to add a note, or write here…"
        }
        className="w-full h-40 bg-transparent outline-none text-white placeholder-gray-400 resize-none"
      />
    </div>
  )
}