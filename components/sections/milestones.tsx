import { Card } from '@/components/ui/card'

export function MilestonesSection() {
  const stats = [
    { label: 'Community Members', value: '51k+' },
    { label: 'Years Experience', value: '7' },
    { label: 'Organic Followers', value: '251k+' },
    { label: 'Trading Volume', value: '$10M' },
  ]

  const milestones = [
    {
      title: 'THE RISE MILESTONE',
      description: 'Solidifying the 2022 growth trajectory through continuous community engagement',
    },
    {
      title: 'THE MIDNIGHT',
      description: 'Breaking barriers and reaching new heights in trading excellence',
      featured: true,
    },
    {
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat.',
    },
    {
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat.',
    },
    {
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat.',
    },
  ]

  return (
    <section className="w-full py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16">PROVEN TRADING MILESTONES</h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6 text-center bg-card border-border">
              <p className="text-3xl md:text-4xl font-bold text-[#008EF9] mb-2">{stat.value}</p>
              <p className="text-sm text-foreground/60">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {milestones.map((milestone, index) => (
            <Card
              key={index}
              className={`overflow-hidden group cursor-pointer transition-all border-border ${
                milestone.featured ? 'md:col-span-1 md:row-span-2' : ''
              }`}
            >
              <div className={`relative ${milestone.featured ? 'h-[500px]' : 'h-[250px]'} bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-dashed border-slate-600`}>
                <div className="text-center">
                  <div className="text-6xl text-slate-500 mb-3">📊</div>
                  <p className="text-slate-400 font-medium">Image Placeholder</p>
                </div>
              </div>
              <div className="p-4 bg-card">
                <h3 className="font-bold text-foreground mb-2 text-sm">{milestone.title}</h3>
                <p className="text-xs text-foreground/60">{milestone.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
