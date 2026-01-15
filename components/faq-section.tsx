import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is Banana Editor?",
    answer:
      "Banana Editor is a revolutionary AI image editing tool that transforms photos using natural language prompts. It offers exceptional consistency in character editing and scene preservation, making it ideal for both beginners and professionals.",
  },
  {
    question: "How does it work?",
    answer:
      "Simply upload an image and describe your desired edits in natural language. The AI understands complex instructions like 'place the subject in a snowy mountain' or 'change the background to a beach sunset'. It processes your text prompt and generates perfectly edited images.",
  },
  {
    question: "What makes Banana Editor different?",
    answer:
      "Our model excels in character consistency, scene blending, and one-shot editing. Users report exceptional results in preserving facial features and seamlessly integrating edits with backgrounds. It also supports multi-image context for creating consistent content series.",
  },
  {
    question: "Can I use it for commercial projects?",
    answer:
      "Yes! Banana Editor is perfect for creating AI-generated content, social media campaigns, and marketing materials. Many users leverage it for creating consistent AI influencers and product photography. The high-quality outputs are suitable for professional use.",
  },
  {
    question: "What types of edits can it handle?",
    answer:
      "The editor handles complex edits including face completion, background changes, object placement, style transfers, and character modifications. It excels at understanding contextual instructions while maintaining photorealistic quality throughout the editing process.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes! You can try Banana Editor for free with limited generations. Sign up for an account to get started immediately and experience the power of AI image editing. Premium plans are available for users who need more generations and advanced features.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">FAQs</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h3>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border/50 rounded-lg px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
