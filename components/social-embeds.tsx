export default function SocialEmbeds() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Follow Our Journey
          </h2>
          <p className="text-lg text-foreground/60">
            Get inspired by luxury travel across all platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Instagram */}
          <div className="bg-card rounded-lg overflow-hidden shadow-md">
            <div className="p-6 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
              <h3 className="font-serif font-bold text-foreground text-lg mb-2">Instagram Feed</h3>
              <p className="text-sm text-foreground/60">@sunnytravel_co</p>
            </div>
            <div className="aspect-square bg-secondary/50 flex items-center justify-center">
              <img
                src="/placeholder.svg?key=insta"
                alt="Instagram feed"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* TikTok */}
          <div className="bg-card rounded-lg overflow-hidden shadow-md">
            <div className="p-6 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
              <h3 className="font-serif font-bold text-foreground text-lg mb-2">TikTok Highlights</h3>
              <p className="text-sm text-foreground/60">@sunnytravel_co</p>
            </div>
            <div className="aspect-square bg-secondary/50 flex items-center justify-center">
              <img
                src="/placeholder.svg?key=tiktok"
                alt="TikTok videos"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* YouTube */}
          <div className="bg-card rounded-lg overflow-hidden shadow-md">
            <div className="p-6 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
              <h3 className="font-serif font-bold text-foreground text-lg mb-2">YouTube Shorts</h3>
              <p className="text-sm text-foreground/60">Sunny Travel Co</p>
            </div>
            <div className="aspect-square bg-secondary/50 flex items-center justify-center">
              <img
                src="/placeholder.svg?key=youtube"
                alt="YouTube shorts"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Pinterest */}
          <div className="bg-card rounded-lg overflow-hidden shadow-md">
            <div className="p-6 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
              <h3 className="font-serif font-bold text-foreground text-lg mb-2">Pinterest Boards</h3>
              <p className="text-sm text-foreground/60">Sunny Travel Inspiration</p>
            </div>
            <div className="aspect-square bg-secondary/50 flex items-center justify-center">
              <img
                src="/placeholder.svg?key=pinterest"
                alt="Pinterest boards"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
