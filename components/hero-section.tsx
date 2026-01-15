import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm mb-8">
          <span className="text-lg">🍌</span>
          <span className="font-medium text-foreground">The AI model that outperforms the competition</span>
          <ArrowRight size={14} className="text-muted-foreground" />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance">
          Banana Editor
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
          Transform any image with simple text prompts. Our advanced model delivers consistent character editing and
          scene preservation. Experience the future of AI image editing.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 px-8">
            Start Editing
            <span className="text-lg">🍌</span>
          </Button>
          <Button size="lg" variant="outline" className="gap-2 bg-transparent">
            View Examples
            <ArrowRight size={16} />
          </Button>
        </div>

        {/* Feature tags */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            One-shot editing
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Multi-image support
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Natural language
          </span>
        </div>
      </div>
    </section>
  )
}
