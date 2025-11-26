export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-background to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
            Discover the World's Most Beautiful Places
          </h1>
          <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
            Experience luxury, elegance, and serenity at the world's most exclusive hotel destinations. Find your perfect retreat today.
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded text-lg font-medium hover:opacity-90 transition">
            Explore Luxury Hotels
          </button>
        </div>
      </div>

      {/* Background image placeholder */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 -z-10">
        <img
          src="/luxury-tropical-beach-resort-sunset.jpg"
          alt="Luxury resort"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  )
}
