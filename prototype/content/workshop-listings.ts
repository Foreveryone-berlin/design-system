import type { CategoryIconName } from "@/app/_components/FeIcon";

/** Sample workshop and event listings shared by the patterns and home demos. */
export type Listing = {
  image: string;
  photoHeight: number;
  alt: string;
  caption?: string;
  category: CategoryIconName;
  categoryLabel: string;
  spots: string;
  date: string;
  title: string;
  blurb: string;
  price: string;
  kind: "event" | "workshop";
};

export const listings: Listing[] = [
  {
    image: "/images/card-pottery.jpg",
    photoHeight: 3600,
    alt: "Two clay-covered hands shaping a pot with a wooden tool in a pottery studio.",
    caption: "Shaping a clay pot on the wheel.",
    category: "arts-crafts",
    categoryLabel: "Arts and Crafts",
    spots: "3 free spots",
    date: "Sunday, 15 September · 14:00–17:00",
    title: "Pottery and Clay Morning",
    blurb: "A hands-on, welcoming clay session for all levels. No experience needed.",
    price: "From €10",
    kind: "workshop",
  },
  {
    image: "/images/card-wellbeing.jpg",
    photoHeight: 1602,
    alt: "Three people stretching forward on mats together in a bright, airy studio.",
    caption: "A seated stretch during a group yoga class.",
    category: "balance-wellness",
    categoryLabel: "Balance and Wellness",
    spots: "5 free spots",
    date: "Tuesday, 17 September · 18:30–20:00",
    title: "Yoga and Wellbeing Session",
    blurb: "A calm group session to stretch, breathe, and reset. All levels welcome.",
    price: "From €8",
    kind: "workshop",
  },
  {
    image: "/images/card-drawing.jpg",
    photoHeight: 1600,
    alt: "People painting small canvases on easels at an outdoor art session in a park.",
    caption: "Painting outdoors on miniature easels.",
    category: "expression",
    categoryLabel: "Expression",
    spots: "2 free spots",
    date: "Saturday, 21 September · 11:00–13:00",
    title: "Drawing and Expression",
    blurb: "Playful portrait drawing in the open air. Bring yourself, we bring the rest.",
    price: "Free",
    kind: "workshop",
  },
  {
    image: "/images/card-community-evening.jpg",
    photoHeight: 3200,
    alt: "Four people laughing around a wooden table over a card and board game.",
    category: "balance-wellness",
    categoryLabel: "Balance and Wellness",
    spots: "Open to all",
    date: "Friday, 20 September · 19:00–21:00",
    caption: "Playing cards together around a table.",
    title: "Community Games Evening",
    blurb: "Drop in for conversation, board games, and a warm drink.",
    price: "Free",
    kind: "event",
  },
];
