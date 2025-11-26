import Link from 'next/link'
import { Instagram, Twitter, Facebook, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-foreground font-serif text-lg font-bold">S</span>
              </div>
              <span className="font-serif text-xl font-bold text-background">Sunny Travel</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Discover the world's most beautiful luxury hotels and exclusive travel experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-background mb-4">Destinations</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link href="#" className="hover:text-primary transition">Africa</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Asia</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Europe</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Caribbean</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-serif font-bold text-background mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link href="#" className="hover:text-primary transition">Travel Guide</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Hotel Reviews</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Deals</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Blog</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-serif font-bold text-background mb-4">Connect</h3>
            <div className="space-y-3">
              <div className="flex gap-4">
                <Link href="#" className="text-background/70 hover:text-primary transition">
                  <Instagram size={20} />
                </Link>
                <Link href="#" className="text-background/70 hover:text-primary transition">
                  <Twitter size={20} />
                </Link>
                <Link href="#" className="text-background/70 hover:text-primary transition">
                  <Facebook size={20} />
                </Link>
                <Link href="#" className="text-background/70 hover:text-primary transition">
                  <Linkedin size={20} />
                </Link>
              </div>
              <a href="mailto:sunnyelitecollective@gmail.com" className="text-background/70 hover:text-primary transition text-sm block">
                sunnyelitecollective@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-background/60">
          <p>© 2025 Sunny Travel Co. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition">Terms of Service</Link>
            <span className="text-background/40">• Affiliate Disclosure: We may earn commissions on bookings</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
