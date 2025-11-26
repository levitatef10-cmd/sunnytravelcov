import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import Link from 'next/link'

export default function DestinationPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src="/placeholder.svg?key=destination-hero"
          alt="Destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white text-center">
            Maldives
          </h1>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-foreground/60">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span>Maldives</span>
        </div>

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-6">
            Discover the Maldives
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-foreground/70 leading-relaxed mb-4">
              The Maldives represents the pinnacle of tropical luxury—a collection of 1,190 coral islands scattered across the Indian Ocean. Each island offers pristine white-sand beaches, crystalline turquoise waters, and world-class resorts that epitomize exclusivity and indulgence.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-4">
              Known for its exceptional diving, overwater bungalows, and intimate island experiences, the Maldives attracts discerning travelers seeking ultimate relaxation, romance, and adventure in an idyllic setting.
            </p>
          </div>
        </section>

        {/* Top Hotels in Destination */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">
            Luxury Hotels in the Maldives
          </h2>
          <div className="grid gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-lg overflow-hidden shadow-md border border-border p-8">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <img
                    src={`/ceholder-svg-key-hotel-.jpg?key=hotel-${i}`}
                    alt="Hotel"
                    className="w-full rounded-lg h-64 object-cover"
                  />
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                      Island Resort #{i}
                    </h3>
                    <p className="text-primary font-medium mb-4">Premium Atoll Location</p>
                    <p className="text-foreground/70 mb-6 leading-relaxed">
                      Experience unparalleled luxury with overwater villas, private beaches, and world-class amenities.
                    </p>
                    <ul className="space-y-2 mb-6 text-sm text-foreground/70">
                      <li>✓ Overwater bungalows with infinity pools</li>
                      <li>✓ Professional diving center</li>
                      <li>✓ Michelin-starred restaurants</li>
                      <li>✓ Spa and wellness center</li>
                    </ul>
                    <button className="bg-primary text-primary-foreground px-6 py-2 rounded font-medium hover:opacity-90 transition">
                      Check Prices on TripAdvisor
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">
            Compare Top Hotels
          </h2>
          <div className="bg-card rounded-lg overflow-hidden shadow-md border border-border">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-6 py-4 text-left font-serif font-bold text-foreground">Hotel</th>
                  <th className="px-6 py-4 text-left font-serif font-bold text-foreground">Features</th>
                  <th className="px-6 py-4 text-center font-serif font-bold text-foreground">Rating</th>
                  <th className="px-6 py-4 text-center font-serif font-bold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((i) => (
                  <tr key={i} className="border-t border-border hover:bg-secondary/50 transition">
                    <td className="px-6 py-4 font-semibold text-foreground">Resort {i}</td>
                    <td className="px-6 py-4 text-foreground/70 text-sm">Overwater villas, diving, spa</td>
                    <td className="px-6 py-4 text-center font-bold text-primary">4.9/5</td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-primary hover:text-primary/80 font-medium">Book →</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Best Time to Visit */}
        <section className="bg-secondary rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Best Time to Visit</h2>
          <p className="text-foreground/70 leading-relaxed mb-4">
            The dry season (November to April) offers perfect weather with low rainfall and calm seas. However, the Maldives is a year-round destination with warm waters and excellent diving opportunities throughout.
          </p>
          <ul className="space-y-2 text-foreground/70">
            <li><strong>Dry Season:</strong> November - April (peak tourism)</li>
            <li><strong>Green Season:</strong> May - October (fewer crowds, higher rates)</li>
            <li><strong>Temperature:</strong> 24-30°C (75-86°F) year-round</li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  )
}
