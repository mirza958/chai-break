import type { TeamMember } from "@/types";

// our group :)
export const team: TeamMember[] = [
  {
    name: "Irum Fatima",
    rollNo: "24I-2105",
    role: "Layout & vibes",
    emoji: "🎨",
    built: ["Root layout", "Navbar & Footer", "Home page", "About page", "404 page", "Button", "TimerRing", "Toast"],
  },
  {
    name: "Tooba",
    rollNo: "24I-2078",
    role: "Rooms & routing",
    emoji: "🧭",
    built: ["Rooms listing", "Search / filter / sort", "Room detail (dynamic route)", "Loading screens", "RoomCard", "SearchBar"],
  },
  {
    name: "Asma",
    rollNo: "24I-2109",
    role: "Timer & state",
    emoji: "⏱️",
    built: ["Focus timer", "Task form + validation", "Task list", "Session history", "Shared state (context)"],
  },
];
