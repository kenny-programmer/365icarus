'use client';

export function PartnersSection() {
  const partners = [
    { name: 'Bitget' },
    { name: 'BingX' },
    { name: 'OKX' },
    { name: 'BlueGuardian' },
  ]

  // Duplicate partners for infinite scroll effect
  const scrollingPartners = [...partners, ...partners, ...partners]

  return (
    <section className="w-full py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-center text-2xl font-bold text-foreground">PARTNERED BY:</h2>
      </div>

      {/* Scrolling Partners */}
      <div className="overflow-hidden">
        <div className="flex gap-8 animate-scroll">
          {scrollingPartners.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex-shrink-0 px-8 py-4 text-white text-xl font-semibold"
            >
              {partner.name}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-scroll {
          animation: scroll 15s linear infinite;
        }
      `}</style>
    </section>
  )
}
