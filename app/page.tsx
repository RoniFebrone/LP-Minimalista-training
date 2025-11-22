import Hero from '@/components/Hero'
import ParallaxSection from '@/components/ParallaxSection'
import Features from '@/components/Features'
import ProductSection from '@/components/ProductSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ParallaxSection />
      <Features />
      <ProductSection />
      <Footer />
    </main>
  )
}

