import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Alex Chen",
    role: "Digital Creator",
    avatar: "/professional-asian-man-headshot.png",
    content:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of anything else I've used!",
  },
  {
    name: "Sarah Miller",
    role: "UGC Specialist",
    avatar: "/professional-blonde-headshot.png",
    content:
      "Creating consistent AI content has never been easier. It maintains perfect face details across edits - game changer!",
  },
  {
    name: "James Wilson",
    role: "Professional Editor",
    avatar: "/professional-headshot-man-beard.jpg",
    content: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">User Reviews</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Creators Are Saying</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
