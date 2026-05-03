// Footer component — site footer shown at the bottom of every page.
export default function Footer() {
  return (
    <footer className="border-t border-border/60 mt-8">
      <div className="container mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>© 2025 HostelEats · MenuMate</div>
        <div>Made with 🧡 for hungry hostelers</div>
      </div>
    </footer>
  );
}
