import { Card } from '@/components/ui/card'

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Lorem Ipsum',
      role: 'Community Member',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat lobortis tempus sed nec enim. Donec finibus duis dictumst lobortis tempus.',
      initials: 'LI',
    },
    {
      name: 'Lorem Ipsum',
      role: 'Community Member',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat lobortis tempus sed nec enim. Donec finibus duis dictumst lobortis tempus.',
      initials: 'LI',
    },
    {
      name: 'Lorem Ipsum',
      role: 'Community Member',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat lobortis tempus sed nec enim. Donec finibus duis dictumst lobortis tempus.',
      initials: 'LI',
    },
  ]

  return (
    <section className="w-full py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16">VOICES OF FUYU</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 bg-card border-border hover:border-[#008EF9]/50 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#008EF9]/20 flex items-center justify-center">
                  <span className="font-bold text-[#008EF9] text-sm">{testimonial.initials}</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{testimonial.name}</h3>
                  <p className="text-xs text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-sm text-foreground/70">{testimonial.content}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
