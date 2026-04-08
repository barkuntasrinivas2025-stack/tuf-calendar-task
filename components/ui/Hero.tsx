export default function Hero() {
  return (
    <div className="relative w-full h-48 rounded-2xl overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        alt="Hero"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-6">
        <h1 className="text-3xl text-white font-bold">Plan Your Days</h1>
        <p className="text-white/70">Organize your time visually</p>
      </div>
    </div>
  )
}