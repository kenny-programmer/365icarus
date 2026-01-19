'use client'

import { useState } from 'react'

export function FeaturedProfileSection() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="w-full py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className="relative h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <img
              src="/images/image.png"
              alt="Featured profile"
              className="w-full h-full object-cover"
            />
            {isHovered && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center transition-all duration-300">
                <div className="text-center px-6">
                  <h3 className="text-3xl font-bold text-white mb-4">365icarus</h3>
                  <p className="text-white/90">
                    Professional Trader & Founder. Trading with purpose and community.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Meet <span className="text-[#008EF9]">365icarus</span>
            </h2>
            <p className="text-lg text-foreground/70 mb-6">
              Ashley Nicola Goaed Mensuration, also known as <span className="text-[#008EF9] font-semibold">365icarus</span>, Founder of 365Icarus, established in February 2022. She has been using blockchain technology in the future trading and futures as a professional trader.
            </p>
            <p className="text-lg text-foreground/70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec lectus congue erat lobortis tempus sed nec enim. Donec finibus duis dictumst lobortis tempus. Lorem ipsum dolor sit amet consectetur adipiscing elit.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
