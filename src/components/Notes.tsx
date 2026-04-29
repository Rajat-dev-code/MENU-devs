const notes = [
  { icon: "🥗", title: "Fresh & Seasonal", text: "Vegetables and fruits change weekly with seasonal availability." },
  { icon: "🍗", title: "Veg / Non-Veg Choice", text: "Each non-veg item has a paneer or chana alternative on request." },
  { icon: "⏰", title: "Timings Strict", text: "Please arrive within meal hours. Late entries depend on availability." },
  { icon: "💬", title: "Feedback Welcome", text: "Share suggestions with the mess committee — we listen every week." },
];

export function Notes() {
  return (
    <section id="notes" className="container mx-auto px-4 sm:px-6 py-16">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-8">Good to know</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {notes.map((n) => (
          <div
            key={n.title}
            className="rounded-2xl bg-card border border-border/60 p-5 hover:border-primary/40 transition-colors"
          >
            <div className="text-2xl mb-3">{n.icon}</div>
            <h3 className="font-display text-lg font-semibold mb-1">{n.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{n.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 mt-8">
      <div className="container mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>© 2025 HostelEats · MenuMate</div>
        <div>Made with 🧡 for hungry hostelers</div>
      </div>
    </footer>
  );
}
