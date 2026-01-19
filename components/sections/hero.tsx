'use client';

import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative w-full h-[600px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(/images/image.png)',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center h-full text-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Trade with <span className="text-[#008EF9]">Purpose</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat lobortis tempus sed nec enim.
          </p>
          <Button
            size="lg"
            className="rounded-full px-8 bg-[#008EF9] hover:bg-[#0078d4] text-white"
          >
            GET STARTED →
          </Button>
        </div>
      </div>
    </section>
  )
}
