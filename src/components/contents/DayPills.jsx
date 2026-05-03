// DayPills — horizontal pill buttons to switch the selected day.
import { weekMenu } from "../../data/menu";

export default function DayPills({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
      {weekMenu.map((d) => {
        const isActive = d.day === active;
        return (
          <button
            key={d.day}
            onClick={() => onChange(d.day)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              isActive
                ? "bg-[image:var(--gradient-warm)] text-primary-foreground border-transparent shadow-[var(--shadow-soft)]"
                : "bg-card border-border hover:border-primary/40 hover:text-primary"
            }`}
          >
            {d.day}
          </button>
        );
      })}
    </div>
  );
}
