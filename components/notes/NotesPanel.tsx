"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"

export default function NotesPanel({
  selectedDate,
}: {
  selectedDate: Date | null
}) {
  const [note, setNote] = useState("")

  useEffect(() => {
    if (!selectedDate) return

    const key = `calendar-note-${format(selectedDate, "yyyy-MM-dd")}`
    const saved = localStorage.getItem(key)
    setNote(saved || "")
  }, [selectedDate])

  const handleChange = (value: string) => {
    setNote(value)

    if (!selectedDate) return

    const key = `calendar-note-${format(selectedDate, "yyyy-MM-dd")}`
    localStorage.setItem(key, value)
  }

  return (
    <div className="bg-neutral-900 p-6 rounded-2xl shadow-xl w-full">
      <h2 className="text-white text-lg font-semibold mb-2">Notes</h2>

      {selectedDate && (
        <p className="text-white/50 text-sm mb-3">
          {format(selectedDate, "PPP")}
        </p>
      )}

      <textarea
        value={note}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Write your notes..."
        className="w-full h-40 bg-transparent text-white outline-none resize-none"
      />
    </div>
  )
}