import type { Meal } from "@/data/menu";
import { mealMeta } from "@/data/menu";

type Props = {
  meal: Meal;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function MealCard({ meal, size = "md", className = "" }: Props) {
  const meta = mealMeta[meal.type];
  const pad = size === "lg" ? "p-6 sm:p-7" : size === "sm" ? "p-4" : "p-5";

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl bg-card border border-border/60 ${pad} shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div
        aria-hidden
        className={`absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${meta.gradient} opacity-25 blur-2xl group-hover:opacity-40 transition-opacity`}
      />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{meta.emoji}</span>
            <h3 className="font-display text-xl font-semibold">{meal.type}</h3>
          </div>
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
            {meta.time}
          </span>
        </div>
        <ul className="space-y-1.5">
          {meal.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-foreground/85 leading-relaxed">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
