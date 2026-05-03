import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { weekMenu } from "@/data/menu";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/contents/Hero";
import Notes from "@/components/contents/Notes";
import TodaySection from "@/components/contents/TodaySection";
import WeekSection from "@/components/contents/WeekSection";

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
  const [selectedDay, setSelectedDay] = useState("Monday");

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
      <TodaySection
        today={today}
        selectedDay={selectedDay}
        onDayChange={setSelectedDay}
        isRealToday={isRealToday}
      />
      <WeekSection onDayChange={setSelectedDay} />
      <Notes />
      <Footer />
    </div>
  );
}
