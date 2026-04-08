"use client"

import Calendar from "../components/calendar/Calendar"
import NotesPanel from "../components/notes/NotesPanel"
import Hero from "../components/ui/Hero"
import { useState } from "react"

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  return (
    <main className="min-h-screen bg-neutral-950 p-6 space-y-6">
      
      <Hero />

      <div className="grid md:grid-cols-2 gap-6">
        <Calendar onDateSelect={setSelectedDate} />
        <NotesPanel selectedDate={selectedDate} />
      </div>

    </main>
  )
}