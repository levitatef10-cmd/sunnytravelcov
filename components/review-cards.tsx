import { Heart } from 'lucide-react'

const hotels = [
  {
    id: 1,
    name: "Singita Kruger National Park",
    image: "/placeholder.svg?key=review1",
    review: "The ultimate African luxury experience. Privacy, elegance, and wildlife encounters all seamlessly woven together.",
    highlights: ["Big Five Wildlife", "Private game reserves", "Michelin chefs", "Infinity pools"],
    priceRange: "$$$$$",
    affiliate: "Book Now on TripAdvisor"
  },
  {
    id: 2,
    name: "Six Senses Dorado Beach",
    image: "/placeholder.svg?key=review2",
    review: "Sustainability meets sophistication. Every detail speaks to luxury with purpose.",
    highlights: ["Beach villa suites", "Sustainable luxury", "Holistic spa", "Farm-to-table dining"],
    priceRange: "$$$$",
    affiliate: "Check Prices"
  },
  {
    id: 3,
    name: "Capri Palace Hotel & Spa",
    image: "/placeholder.svg?key=review3",
    review: "A Mediterranean masterpiece perched on dramatic cliffs overlooking the Tyrrhenian Sea.",
    highlights: ["Clifftop gardens", "Roman heritage", "Luxury spa", "Gourmet restaurants"],
    priceRange: "$$$",
    affiliate: "See Deals"
  },
  {
    id: 4,
    name: "Soneva Kiri",
    image: "/placeholder.svg?key=review4",
    review: "Treehouse villas that redefine what luxury can be. An escape from the world.",
    highlights: ["Canopy villas", "Zip-line access", "Beach tents", "Celestial dining"],
    priceRange: "$$$$",
    affiliate: "Book Now on TripAdvisor"
  }
]

export default function ReviewCards() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Luxury Hotel Reviews
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Handpicked stories from the world's most exclusive destinations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
              {/* Image */}
              <div className="relative h-64 overflow-hidden group">
                <img
                  src={hotel.image || "/placeholder.svg"}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <button className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition shadow-md">
                  <Heart size={20} className="text-primary" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">{hotel.name}</h3>
                
                <p className="text-foreground/70 italic mb-4 leading-relaxed">
                  "{hotel.review}"
                </p>

                {/* What Makes It Special */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-foreground/60 uppercase tracking-wide mb-3">What Makes It Special</p>
                  <div className="flex flex-wrap gap-2">
                    {hotel.highlights.map((highlight, idx) => (
                      <span key={idx} className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price Range & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-wide">Price Range</p>
                    <p className="text-xl font-bold text-primary">{hotel.priceRange}</p>
                  </div>
                  <button className="bg-primary text-primary-foreground px-6 py-2 rounded hover:opacity-90 transition font-medium">
                    {hotel.affiliate}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
