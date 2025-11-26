import { Star } from 'lucide-react'

const hotels = [
  {
    name: "Amanpuri",
    location: "Phuket, Thailand",
    features: "Private beach, spa, fine dining",
    rating: "4.9/5",
    price: "$$$$$",
    button: "Compare"
  },
  {
    name: "Soneva Jani",
    location: "Maldives",
    features: "Retractable roof villas, water slide",
    rating: "5.0/5",
    price: "$$$$",
    button: "Compare"
  },
  {
    name: "The Brando",
    location: "French Polynesia",
    features: "Private island, eco-luxury, water sports",
    rating: "5.0/5",
    price: "$$$$$",
    button: "Compare"
  },
  {
    name: "Capri Palace",
    location: "Capri, Italy",
    features: "Clifftop gardens, spa, gourmet cuisine",
    rating: "4.8/5",
    price: "$$$",
    button: "Compare"
  }
]

export default function ComparisonTable() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Compare Luxury Resorts
          </h2>
          <p className="text-lg text-foreground/60">
            Find the perfect destination with our detailed comparison
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary">
                <th className="px-6 py-4 text-left font-serif text-foreground font-bold">Hotel Name</th>
                <th className="px-6 py-4 text-left font-serif text-foreground font-bold">Location</th>
                <th className="px-6 py-4 text-left font-serif text-foreground font-bold">Features</th>
                <th className="px-6 py-4 text-left font-serif text-foreground font-bold">Rating</th>
                <th className="px-6 py-4 text-left font-serif text-foreground font-bold">Price</th>
                <th className="px-6 py-4 text-center font-serif text-foreground font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {hotels.map((hotel, idx) => (
                <tr key={idx} className={`border-b border-border ${idx % 2 === 0 ? 'bg-card' : 'bg-background'}`}>
                  <td className="px-6 py-4 font-semibold text-foreground">{hotel.name}</td>
                  <td className="px-6 py-4 text-foreground/70">{hotel.location}</td>
                  <td className="px-6 py-4 text-foreground/70 text-sm">{hotel.features}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span className="text-primary font-bold">{hotel.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">{hotel.price}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-primary hover:text-primary/80 font-medium transition">
                      {hotel.button} →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {hotels.map((hotel, idx) => (
            <div key={idx} className="bg-card rounded-lg p-6 border border-border">
              <h3 className="font-serif font-bold text-foreground text-lg mb-2">{hotel.name}</h3>
              <p className="text-primary text-sm font-medium mb-3">{hotel.location}</p>
              <div className="space-y-2 mb-4 text-sm text-foreground/70">
                <p><span className="font-semibold">Features:</span> {hotel.features}</p>
                <p><span className="font-semibold">Rating:</span> {hotel.rating}</p>
                <p><span className="font-semibold">Price:</span> <span className="text-primary font-bold">{hotel.price}</span></p>
              </div>
              <button className="w-full bg-primary text-primary-foreground py-2 rounded font-medium hover:opacity-90 transition">
                {hotel.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
