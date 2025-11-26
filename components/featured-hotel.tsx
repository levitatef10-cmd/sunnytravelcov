export default function FeaturedHotel() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="/luxury-beachfront-villa-with-private-pool.jpg"
              alt="Luxury Hotel of the Week"
              className="w-full rounded-lg shadow-lg"
            />
            <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded">
              Hotel of the Week
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-foreground mb-2">
              Bora Bora Pearl Resort
            </h2>
            <p className="text-primary font-medium mb-4">French Polynesia</p>

            <p className="text-foreground/70 text-lg mb-6 leading-relaxed">
              Nestled on pristine white sand with crystalline waters, this exclusive overwater bungalow resort offers unparalleled luxury and tranquility. Experience ultimate indulgence with private villas, world-class dining, and personalized service.
            </p>

            {/* Highlights */}
            <div className="mb-8 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-primary text-2xl mt-1">✓</span>
                <p className="text-foreground/70">Private overwater villas with direct lagoon access</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary text-2xl mt-1">✓</span>
                <p className="text-foreground/70">Michelin-inspired cuisine from renowned chefs</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary text-2xl mt-1">✓</span>
                <p className="text-foreground/70">Coral reef snorkeling and water activities included</p>
              </div>
            </div>

            <button className="bg-primary text-primary-foreground px-8 py-3 rounded font-medium hover:opacity-90 transition">
              Check Prices
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
