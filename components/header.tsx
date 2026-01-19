import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="text-xl font-bold text-[#008EF9]">ICARUS<br className="hidden" />FALLS</div>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-foreground hover:text-[#008EF9] transition-colors">HOME</a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-[#008EF9] transition-colors">ABOUT</a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-[#008EF9] transition-colors">SERVICES</a>
        </nav>
        <Button className="rounded-full bg-[#008EF9] hover:bg-[#0078d4] text-white" size="sm">
          CONTACT
        </Button>
      </div>
    </header>
  )
}
