export type Meal = {
  type: "Breakfast" | "Lunch" | "Snacks" | "Dinner";
  items: string[];
};

export type DayMenu = {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  meals: Meal[];
};

export const weekMenu: DayMenu[] = [
  {
    day: "Monday",
    meals: [
      { type: "Breakfast", items: ["Idli (4 pcs)", "Ghuguni", "Coconut & groundnut chutney", "Tea"] },
      { type: "Lunch", items: ["Rice", "Roti", "Dal", "Egg masala / Soya chunks", "Aloo baigan bharta", "Dahi salad"] },
      { type: "Snacks", items: ["Mix veg chowmein", "Chilli & tomato sauce", "Coffee"] },
      { type: "Dinner", items: ["Rice", "Roti", "Dal", "Soyabean aloo kasa", "Cabbage matar", "Fruit custard"] },
    ],
  },
  {
    day: "Tuesday",
    meals: [
      { type: "Breakfast", items: ["Chole bhature (2 pcs)", "Coffee"] },
      { type: "Lunch", items: ["Rice", "Roti", "Dal", "Chicken aloo kasa / Navaratna kurma", "Dahi kadhi", "Papad"] },
      { type: "Snacks", items: ["Dahi vada (2 nos)", "Aloo dum", "Onion & sev", "Tea"] },
      { type: "Dinner", items: ["Rice", "Roti", "Dal", "Egg bhurji / Paneer bhurji", "Aloo beans bhaja", "Sweet curd"] },
    ],
  },
  {
    day: "Wednesday",
    meals: [
      { type: "Breakfast", items: ["Masala upma", "Ghuguni", "Coconut & groundnut chutney", "Tea"] },
      { type: "Lunch", items: ["Rice", "Roti", "Dal", "Mustard fish with aloo / Mushroom & green peas masala", "Aloo cauliflower bhaja", "Salad"] },
      { type: "Snacks", items: ["Paneer patties (1 pc big)", "Chilli & tomato sauce", "Coffee"] },
      { type: "Dinner", items: ["Hyderabadi chicken (2 pcs @150g) dum biryani", "Raita", "1 boiled egg"] },
    ],
  },
  {
    day: "Thursday",
    meals: [
      { type: "Breakfast", items: ["Pav bhaji (2 pcs)", "Tea"] },
      { type: "Lunch", items: ["Rice", "Roti", "Dal", "Egg do pyaza / Potol kurma", "Cabbage matar bhaja", "Papad"] },
      { type: "Snacks", items: ["Pampdi chaat", "Onion, sev", "Dahi pudina chutney", "Coffee"] },
      { type: "Dinner", items: ["Mix veg dum biryani", "Paneer curry", "Raita", "Rasgulla"] },
    ],
  },
  {
    day: "Friday",
    meals: [
      { type: "Breakfast", items: ["Bada (4 pcs)", "Aloo dum", "Coconut & groundnut chutney", "Tea"] },
      { type: "Lunch", items: ["Rice", "Roti", "Dal", "Fish kalia (2 pcs) / Cauliflower aloo kasa", "Tomato chutney", "Papad"] },
      { type: "Snacks", items: ["Vada pav (1 pc big)", "Fried chilli", "Pudina chutney", "Tea"] },
      { type: "Dinner", items: ["Rice", "Roti", "Dal", "Egg tadka / Paneer tadka", "Finger chips", "Salad", "Kala jamun"] },
    ],
  },
  {
    day: "Saturday",
    meals: [
      { type: "Breakfast", items: ["Bread (4 pcs)", "Omelette (2 eggs)", "Tea"] },
      { type: "Lunch", items: ["Rice", "Roti", "Dal", "Egg aloo curry / Chena curry", "Cabbage beans green peas bhaja", "Salad"] },
      { type: "Snacks", items: ["Corn salad (100g)", "Tea"] },
      { type: "Dinner", items: ["Rice", "Roti", "Dal", "Hyderabadi chicken / Paneer butter masala", "Seasonal bhaja", "Malpua"] },
    ],
  },
  {
    day: "Sunday",
    meals: [
      { type: "Breakfast", items: ["Bread (4 pcs)", "Jam", "Banana (big)", "Tea"] },
      { type: "Lunch", items: ["Veg dum biryani", "Chicken curry / Paneer curry", "Raita", "Papad"] },
      { type: "Snacks", items: ["Aloo samosa (2 pcs big)", "Pudina chutney", "Coffee"] },
      { type: "Dinner", items: ["Mushroom pulao", "Puri (4 pcs)", "Dal fry", "Dahi bada", "Chicken kasa / Paneer matar aloo curry", "Papad", "Ice cream"] },
    ],
  },
];

export const mealMeta: Record<Meal["type"], { time: string; emoji: string; gradient: string }> = {
  Breakfast: { time: "7:30 – 9:30 AM", emoji: "🌅", gradient: "from-[var(--peach)] to-[var(--terracotta)]" },
  Lunch: { time: "12:30 – 2:30 PM", emoji: "🍛", gradient: "from-[var(--terracotta)] to-[var(--forest)]" },
  Snacks: { time: "5:00 – 6:30 PM", emoji: "☕", gradient: "from-[var(--sage)] to-[var(--peach)]" },
  Dinner: { time: "8:00 – 10:00 PM", emoji: "🌙", gradient: "from-[var(--forest)] to-[var(--terracotta)]" },
};
