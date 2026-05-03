// Header component — top navigation bar with logo and section links.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-[image:var(--gradient-warm)] grid place-items-center shadow-[var(--shadow-soft)] group-hover:scale-105 transition-transform">
            <span className="text-xl">🍽️</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold">HostelEats</div>
            <div className="text-xs text-muted-foreground -mt-0.5">MenuMate · 2025</div>
          </div>
        </a>
        <nav className="hidden sm:flex items-center gap-1 text-sm">
          <a href="#today" className="px-3 py-1.5 rounded-full hover:bg-muted transition-colors">Today</a>
          <a href="#week" className="px-3 py-1.5 rounded-full hover:bg-muted transition-colors">Weekly</a>
          <a href="#notes" className="px-3 py-1.5 rounded-full hover:bg-muted transition-colors">Notes</a>
        </nav>
      </div>
    </header>
  );
}
