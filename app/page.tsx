import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import FeaturedHotel from '@/components/featured-hotel'
import TopResorts from '@/components/top-resorts'
import ReviewCards from '@/components/review-cards'
import ComparisonTable from '@/components/comparison-table'
import Newsletter from '@/components/newsletter'
import SocialEmbeds from '@/components/social-embeds'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedHotel />
      <TopResorts />
      <ReviewCards />
      <ComparisonTable />
      <Newsletter />
      <SocialEmbeds />
      <Footer />
    </div>
  )
}
