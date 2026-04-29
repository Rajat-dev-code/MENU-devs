import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { weekMenu } from "@/data/menu";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MealCard } from "@/components/MealCard";
import { DayPills } from "@/components/DayPills";
import { Notes, Footer } from "@/components/Notes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HostelEats · MenuMate — Boys' Hostel Mess Menu 2025" },
      {
        name: "description",
        content:
          "Daily and weekly mess menu for the boys' hostel. Breakfast, lunch, snacks and dinner — beautifully organized.",
      },
      { property: "og:title", content: "HostelEats · MenuMate" },
      { property: "og:description", content: "Your daily mess menu companion." },
    ],
  }),
  component: Index,
});

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function Index() {
  const [selectedDay, setSelectedDay] = useState<string>("Monday");

  useEffect(() => {
    const today = dayNames[new Date().getDay()];
    if (weekMenu.some((d) => d.day === today)) setSelectedDay(today);
  }, []);

  const today = useMemo(
    () => weekMenu.find((d) => d.day === selectedDay) ?? weekMenu[0],
    [selectedDay]
  );

  const isRealToday = selectedDay === dayNames[new Date().getDay()];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero todayName={isRealToday ? "today" : selectedDay} />

      <section id="today" className="container mx-auto px-4 sm:px-6 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
              {isRealToday ? "Today's plate" : "Day plan"}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">{today.day}</h2>
          </div>
          <DayPills active={selectedDay} onChange={setSelectedDay} />
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(0,1fr)] gap-4">
          <MealCard meal={today.meals[0]} size="lg" className="md:col-span-3 md:row-span-2" />
          <MealCard meal={today.meals[1]} size="lg" className="md:col-span-3" />
          <MealCard meal={today.meals[2]} className="md:col-span-2" />
          <MealCard meal={today.meals[3]} size="lg" className="md:col-span-4 md:row-span-1" />
        </div>
      </section>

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
                setSelectedDay(d.day);
                document.getElementById("today")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left rounded-3xl bg-card border border-border/60 p-5 hover:border-primary/50 hover:shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl font-semibold">{d.day}</h3>
                <span className="text-xs text-muted-foreground group-hover:text-primary">View →</span>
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

      <Notes />
      <Footer />
    </div>
  );
}
