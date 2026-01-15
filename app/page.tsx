import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { EditorSection } from "@/components/editor-section"
import { FeaturesSection } from "@/components/features-section"
import { ShowcaseSection } from "@/components/showcase-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { BananaDecorations } from "@/components/banana-decorations"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <BananaDecorations />
      <Header />
      <HeroSection />
      <EditorSection />
      <FeaturesSection />
      <ShowcaseSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </main>
  )
}
