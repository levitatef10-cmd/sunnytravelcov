import { Star } from 'lucide-react'

const resorts = [
  {
    id: 1,
    name: "Amanpuri",
    location: "Phuket, Thailand",
    description: "Clifftop sanctuary with private beaches and world-class dining",
    rating: 4.9,
    image: "/placeholder.svg?key=resort1"
  },
  {
    id: 2,
    name: "Aman Venice",
    location: "Venice, Italy",
    description: "Historic palazzo overlooking the Grand Canal with timeless elegance",
    rating: 4.9,
    image: "/placeholder.svg?key=resort2"
  },
  {
    id: 3,
    name: "The Brando",
    location: "French Polynesia",
    description: "Private island resort with pristine lagoons and eco-luxury",
    rating: 5.0,
    image: "/placeholder.svg?key=resort3"
  },
  {
    id: 4,
    name: "Soneva Jani",
    location: "Maldives",
    description: "Over-water villas with retractable roofs and aquatic adventures",
    rating: 5.0,
    image: "/placeholder.svg?key=resort4"
  },
  {
    id: 5,
    name: "Belmond Hotel Caruso",
    location: "Ravello, Italy",
    description: "Cliffside paradise with Mediterranean gardens and Italian charm",
    rating: 4.8,
    image: "/placeholder.svg?key=resort5"
  },
  {
    id: 6,
    name: "Rosewood Mandara Lake",
    location: "Tanzania",
    description: "Safari luxury with stunning lake views and wildlife encounters",
    rating: 4.9,
    image: "/placeholder.svg?key=resort6"
  },
  {
    id: 7,
    name: "Park Hyatt Sydney",
    location: "Sydney, Australia",
    description: "Iconic harborside elegance with world-famous views",
    rating: 4.7,
    image: "/placeholder.svg?key=resort7"
  },
  {
    id: 8,
    name: "Oberoi Rajvilas",
    location: "Jaipur, India",
    description: "Palace-inspired luxury with royal grandeur and cultural immersion",
    rating: 4.8,
    image: "/placeholder.svg?key=resort8"
  },
  {
    id: 9,
    name: "La Reserve Genève",
    location: "Geneva, Switzerland",
    description: "Lakeside boutique luxury with alpine tranquility",
    rating: 4.8,
    image: "/placeholder.svg?key=resort9"
  },
  {
    id: 10,
    name: "Four Seasons Bora Bora",
    location: "Bora Bora, French Polynesia",
    description: "Over-water paradise with turquoise lagoons and island serenity",
    rating: 4.9,
    image: "/placeholder.svg?key=resort10"
  }
]

export default function TopResorts() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Top 10 Luxury Resorts
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Discover the world's most prestigious hotel destinations curated for discerning travelers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resorts.map((resort, index) => (
            <div key={resort.id} className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition group">
              <div className="flex gap-6">
                {/* Image */}
                <div className="w-40 h-40 flex-shrink-0 overflow-hidden">
                  <img
                    src={resort.image || "/placeholder.svg"}
                    alt={resort.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm text-primary font-medium">#{index + 1}</p>
                        <h3 className="text-xl font-serif font-bold text-foreground">{resort.name}</h3>
                      </div>
                      <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded">
                        <Star size={16} className="text-primary fill-primary" />
                        <span className="text-sm font-bold text-foreground">{resort.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-primary/80 mb-2">{resort.location}</p>
                    <p className="text-sm text-foreground/70">{resort.description}</p>
                  </div>
                  <button className="mt-4 text-primary font-medium hover:text-primary/80 transition">
                    View Details →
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
