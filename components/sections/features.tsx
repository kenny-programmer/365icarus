import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function FeaturesSection() {
  const features = [
    {
      title: 'COMMUNITY LEARNING',
      description: 'Join our ever-growing community on Discord, sharing resources and experiences that accelerate your trading journey.',
      bgColor: 'bg-[#0066cc]',
    },
    {
      title: 'PREMIUM LEARNING',
      description: 'Join for easy-to-access NFTs including the Trading Card Game NFT, ensuring that all you need is right here.',
      bgColor: 'bg-[#1a1a2e]',
    },
  ]

  return (
    <section className="w-full py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16">WHAT WE BRING TO THE TABLE</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className={`p-8 ${feature.bgColor} border-0 relative overflow-hidden group`}
            >
              <div className="relative z-10">
                <h3 className={`text-2xl font-bold mb-4 ${feature.bgColor === 'bg-[#0066cc]' ? 'text-[#00BFFF]' : 'text-[#008EF9]'}`}>
                  {feature.title}
                </h3>
                <p className="text-white/90 mb-6">{feature.description}</p>
                <Button className="bg-[#008EF9] hover:bg-[#0078d4] text-white border-0">
                  LEARN MORE →
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
