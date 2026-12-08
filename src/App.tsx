import { Footer } from '@/components/layout/Footer'
import { MobileCta } from '@/components/layout/MobileCta'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Collabs } from '@/components/sections/Collabs'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { Reels } from '@/components/sections/Reels'
import { Stats } from '@/components/sections/Stats'

export default function App() {
  return (
    <div className="min-h-svh overflow-x-clip bg-ink font-sans text-cream antialiased selection:bg-flame selection:text-ink">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-lime px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Stats />
        <Reels />
        <Collabs />
        <About />
      </main>
      <Footer />
      <MobileCta />
    </div>
  )
}
