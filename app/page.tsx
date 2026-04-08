import Calendar from "../components/calendar/Calendar"
import NotesPanel from "../components/notes/NotesPanel"
import Hero from "../components/ui/Hero"

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 p-8 space-y-8 max-w-6xl mx-auto">

      <Hero />

      <div className="grid md:grid-cols-2 gap-6">
        <Calendar />
        <NotesPanel />
      </div>

    </main>
  )
}