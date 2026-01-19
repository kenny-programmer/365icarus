'use client'

export function Footer() {
  return (
    <footer className="w-full bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#008EF9] mb-2">ICARUS<br className="md:hidden" /> FALLS</h3>
            <p className="text-sm text-foreground/60">Trading with purpose since 2022</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Social Icons */}
            {[
              { icon: '💬', label: 'Chat' },
              { icon: 'f', label: 'Facebook' },
              { icon: '📷', label: 'Instagram' },
              { icon: '🎵', label: 'TikTok' },
              { icon: '✈️', label: 'Telegram' },
              { icon: '🎮', label: 'Discord' },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                className="w-10 h-10 rounded-full bg-[#008EF9] text-white flex items-center justify-center hover:bg-[#0078d4] transition-colors text-xs font-bold"
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="text-right text-sm text-foreground/60">
            <p>© 2024 ICARUS FALLS</p>
            <p>All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
