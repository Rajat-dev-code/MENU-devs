// TodaySection — Bento-grid showing today's 4 meals.
import MealCard from "./MealCard";
import DayPills from "./DayPills";

export default function TodaySection({ today, selectedDay, onDayChange, isRealToday }) {
  return (
    <section id="today" className="container mx-auto px-4 sm:px-6 pb-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
            {isRealToday ? "Today's plate" : "Day plan"}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold">{today.day}</h2>
        </div>
        <DayPills active={selectedDay} onChange={onDayChange} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(0,1fr)] gap-4">
        <MealCard meal={today.meals[0]} size="lg" className="md:col-span-3 md:row-span-2" />
        <MealCard meal={today.meals[1]} size="lg" className="md:col-span-3" />
        <MealCard meal={today.meals[2]} className="md:col-span-2" />
        <MealCard meal={today.meals[3]} size="lg" className="md:col-span-4" />
      </div>
    </section>
  );
}
