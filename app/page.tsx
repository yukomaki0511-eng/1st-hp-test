import { Header } from "@/components/salon/header"
import { Hero } from "@/components/salon/hero"
import { About } from "@/components/salon/about"
import { Menu } from "@/components/salon/menu"
import { FAQ } from "@/components/salon/faq"
import { Reserve } from "@/components/salon/reserve"
import { Access } from "@/components/salon/access"
import { Footer } from "@/components/salon/footer"

export default function SalonPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg"
      >
        本文へスキップ
      </a>

      <Header />

      <main id="main">
        <Hero />
        <About />
        <Menu />
        <FAQ />
        <Reserve />
        <Access />
      </main>

      <Footer />
    </>
  )
}
