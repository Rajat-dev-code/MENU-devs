// Hero — the big intro headline at the top of the page.
export default function Hero({ todayName }) {
  return (
    <section className="container mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/60 text-xs font-medium text-muted-foreground mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
          Boys' Hostel Mess Menu · 2025
        </div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight">
          What's cooking{" "}
          <span className="bg-[image:var(--gradient-sunset)] bg-clip-text text-transparent">
            this {todayName.toLowerCase()}?
          </span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
          Your daily companion to the mess — every meal, every day of the week, beautifully laid out so you never miss the good stuff.
        </p>
      </div>
    </section>
  );
}
