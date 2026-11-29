import type { Session, Task } from "@/types";

// Starting tasks so the app never looks empty during the demo.
export const initialTasks: Task[] = [
  {
    id: "t1",
    title: "Finish Web Programming A3",
    tag: "Assignment",
    priority: "high",
    estimatedPomodoros: 6,
    completedPomodoros: 2,
    done: false,
    dueDate: "2026-11-29",
  },
  {
    id: "t2",
    title: "Revise OS scheduling notes",
    tag: "Study",
    priority: "medium",
    estimatedPomodoros: 3,
    completedPomodoros: 1,
    done: false,
  },
  {
    id: "t3",
    title: "Practice 2 CTF challenges",
    tag: "Project",
    priority: "medium",
    estimatedPomodoros: 4,
    completedPomodoros: 0,
    done: false,
  },
  {
    id: "t4",
    title: "Call nani",
    tag: "Personal",
    priority: "low",
    estimatedPomodoros: 1,
    completedPomodoros: 1,
    done: true,
  },
  {
    id: "t5",
    title: "Record demo video with group",
    tag: "Assignment",
    priority: "high",
    estimatedPomodoros: 2,
    completedPomodoros: 0,
    done: false,
    dueDate: "2026-11-29",
  },
];

// A few past sessions so the history page has something to show.
export const initialSessions: Session[] = [
  { id: "s1", roomId: "lofi-bedroom", roomName: "Lofi Bedroom", taskTitle: "Revise OS scheduling notes", minutes: 25, completedAt: "2026-11-23T16:10:00.000Z" },
  { id: "s2", roomId: "code-cave", roomName: "Code Cave", taskTitle: "Finish Web Programming A3", minutes: 52, completedAt: "2026-11-24T14:30:00.000Z" },
  { id: "s3", roomId: "code-cave", roomName: "Code Cave", taskTitle: "Finish Web Programming A3", minutes: 52, completedAt: "2026-11-24T15:45:00.000Z" },
  { id: "s4", roomId: "rainy-lahore", roomName: "Rainy Lahore Night", taskTitle: null, minutes: 25, completedAt: "2026-11-25T17:00:00.000Z" },
  { id: "s5", roomId: "cyber-lab", roomName: "Cyber Lab Night Shift", taskTitle: "Practice 2 CTF challenges", minutes: 45, completedAt: "2026-11-26T18:20:00.000Z" },
  { id: "s6", roomId: "chai-dhaba", roomName: "Chai Dhaba Corner", taskTitle: "Call nani", minutes: 25, completedAt: "2026-11-27T11:05:00.000Z" },
  { id: "s7", roomId: "lofi-bedroom", roomName: "Lofi Bedroom", taskTitle: "Revise OS scheduling notes", minutes: 25, completedAt: "2026-11-27T12:00:00.000Z" },
];

// Little desi nudges shown under the timer.
export const quotes: string[] = [
  "Ammi keh rahi hain: phone rakh do. 📵",
  "Chai is waiting at the end of this session. ☕",
  "One pomodoro at a time. Rome bhi ek din mein nahi bana.",
  "Your future self is already proud of you. ✨",
  "Instagram will still be there in 25 minutes. Promise.",
  "Thora sa aur. Phir pakoray. 🥟",
  "Small steps, big CGPA. 📈",
];
