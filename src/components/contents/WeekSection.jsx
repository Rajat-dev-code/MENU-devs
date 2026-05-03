// WeekSection — grid of all 7 days with meal previews.
import { weekMenu } from "../../data/menu";

export default function WeekSection({ onDayChange }) {
  return (
    <section id="week" className="container mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-secondary-foreground/70 font-semibold mb-1">
            The full week
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold">7 days, 28 meals</h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {weekMenu.map((d) => (
          <button
            key={d.day}
            onClick={() => {
              onDayChange(d.day);
              document.getElementById("today")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-left rounded-3xl bg-card border border-border/60 p-5 hover:border-primary/50 hover:shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-semibold">{d.day}</h3>
              <span className="text-xs text-muted-foreground">View →</span>
            </div>
            <div className="space-y-2.5">
              {d.meals.map((m) => (
                <div key={m.type} className="flex gap-3 text-sm">
                  <span className="w-20 shrink-0 font-medium text-primary">{m.type}</span>
                  <span className="text-muted-foreground line-clamp-2">{m.items.slice(0, 3).join(", ")}</span>
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
