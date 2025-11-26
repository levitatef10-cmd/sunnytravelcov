import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import Link from 'next/link'
import { Heart, MapPin, Star } from 'lucide-react'

export default function HotelPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Gallery */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src="/placeholder.svg?key=hotel-hero"
          alt="Hotel"
          className="w-full h-full object-cover"
        />
        <button className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition">
          <Heart size={24} className="text-primary" />
        </button>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-foreground/60">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="#" className="hover:text-primary">Maldives</Link>
          <span className="mx-2">/</span>
          <span>Soneva Jani</span>
        </div>

        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-5xl font-serif font-bold text-foreground mb-2">
                Soneva Jani
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="text-primary fill-primary" size={20} />
                  <span className="font-bold text-lg text-foreground">5.0</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/60">
                  <MapPin size={16} />
                  Maldives
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-foreground/60 uppercase tracking-wide text-sm">Price Range</p>
              <p className="text-3xl font-bold text-primary">$$$$$</p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <section className="mb-16">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <img
                key={i}
                src={`/ceholder-svg-key-hotel-gallery-.jpg?key=hotel-gallery-${i}`}
                alt={`Hotel view ${i}`}
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition cursor-pointer"
              />
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Overview */}
            <section className="mb-12">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">About</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Soneva Jani stands as an architectural marvel on a private island in the Maldives. This ultra-luxury resort features retractable roof villas that open to star-lit skies, creating a seamless blend of indoor and outdoor living.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                With its innovative design, world-class amenities, and personalized service, Soneva Jani represents the epitome of luxury island living, perfect for those seeking transformative travel experiences.
              </p>
            </section>

            {/* What Makes It Special */}
            <section className="mb-12">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">What Makes It Special</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { icon: "🌊", title: "Retractable Roof Villas", desc: "Sleep under the stars with innovative ceiling design" },
                  { icon: "🎿", title: "Water Slide & Pool", desc: "Private villa water slide directly to lagoon" },
                  { icon: "⭐", title: "Observatory", desc: "Celestial dining and stargazing experiences" },
                  { icon: "🍽️", title: "Gourmet Dining", desc: "World-class chefs and culinary excellence" }
                ].map((feature, i) => (
                  <div key={i} className="bg-card rounded-lg p-6 border border-border">
                    <p className="text-3xl mb-3">{feature.icon}</p>
                    <h3 className="font-serif font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-foreground/70 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Pros & Cons */}
            <section className="mb-12">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Pros & Cons</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                  <h3 className="font-serif font-bold text-foreground mb-4">Advantages</h3>
                  <ul className="space-y-2 text-foreground/70 text-sm">
                    <li>✓ Innovative architecture and design</li>
                    <li>✓ Ultimate privacy and exclusivity</li>
                    <li>✓ Exceptional dining experiences</li>
                    <li>✓ World-class wellness facilities</li>
                    <li>✓ Dedicated concierge service</li>
                  </ul>
                </div>
                <div className="bg-red-50 rounded-lg p-6 border border-red-200">
                  <h3 className="font-serif font-bold text-foreground mb-4">Considerations</h3>
                  <ul className="space-y-2 text-foreground/70 text-sm">
                    <li>• Premium pricing (luxury segment)</li>
                    <li>• Limited capacity, high demand</li>
                    <li>• Monsoon season affects weather</li>
                    <li>• International travel distance required</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar CTA */}
          <aside className="lg:col-span-1">
            <div className="bg-secondary rounded-lg p-8 sticky top-24 border border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Ready to Book?</h3>
              <p className="text-foreground/70 text-sm mb-6">
                Explore current rates and availability on our trusted affiliate partners.
              </p>
              <div className="space-y-3 mb-6">
                <button className="w-full bg-primary text-primary-foreground py-3 rounded font-medium hover:opacity-90 transition">
                  Book on TripAdvisor
                </button>
                <button className="w-full border-2 border-primary text-primary py-3 rounded font-medium hover:bg-primary/10 transition">
                  Check Prices
                </button>
              </div>
              <p className="text-xs text-foreground/50 text-center">
                Affiliate Disclosure: We may earn commissions on bookings at no extra cost to you.
              </p>

              {/* Related Info */}
              <div className="mt-8 pt-8 border-t border-border">
                <h4 className="font-serif font-bold text-foreground mb-4">Quick Info</h4>
                <div className="space-y-3 text-sm text-foreground/70">
                  <div>
                    <p className="font-semibold text-foreground">Destination</p>
                    <p>Medhufushi, Maldives</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Check-in</p>
                    <p>2:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Check-out</p>
                    <p>11:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Hotels */}
        <section className="mt-16 pt-16 border-t border-border">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Related Luxury Hotels</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Link key={i} href="#" className="group">
                <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition border border-border">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={`/ceholder-svg-key-related-.jpg?key=related-${i}`}
                      alt="Hotel"
                      className="w-full h-full object-cover group-hover:scale-110 transition"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif font-bold text-foreground mb-1">Luxury Resort {i}</h3>
                    <p className="text-sm text-primary mb-3">Maldives</p>
                    <button className="text-primary text-sm font-medium hover:text-primary/80 transition">
                      View →
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
