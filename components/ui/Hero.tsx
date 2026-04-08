"use client"

export default function Hero() {
  return (
    <div className="relative w-full h-52 rounded-2xl overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        alt="hero"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4">
        <h1 className="text-white text-3xl font-bold tracking-tight">
          Plan Your Days
        </h1>

        <p className="text-white/70 text-sm mt-1">
          Organize your time visually
        </p>
      </div>
    </div>
  )
}