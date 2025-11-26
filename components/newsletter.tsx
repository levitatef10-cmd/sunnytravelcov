export default function Newsletter() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-lg p-8 md:p-12 border-2 border-primary/20">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4 text-center">
            Get Weekly Luxury Travel Deals
          </h2>
          <p className="text-center text-foreground/60 mb-8">
            Receive exclusive offers, travel inspiration, and luxury resort recommendations delivered to your inbox
          </p>

          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 border border-border rounded bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-8 py-3 rounded font-medium hover:opacity-90 transition whitespace-nowrap"
            >
              Join Now
            </button>
          </form>

          <p className="text-center text-xs text-foreground/50 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  )
}
