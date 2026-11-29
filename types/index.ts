// All the shapes of data used in Chai Break.

export type RoomCategory = "Study" | "Deep Work" | "Creative" | "Chill";

export type FocusRoom = {
  id: string; // used in the URL: /rooms/[id]
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  category: RoomCategory;
  focusMinutes: number;
  breakMinutes: number;
  longBreakMinutes: number;
  intensity: 1 | 2 | 3; // 1 = chill, 3 = beast mode
  sounds: string[];
  bestFor: string[];
  image: string; // path inside /public
  accent: string; // hex colour used for small highlights
};

export type Priority = "low" | "medium" | "high";
export type TaskTag = "Study" | "Assignment" | "Project" | "Personal";

export type Task = {
  id: string;
  title: string;
  tag: TaskTag;
  priority: Priority;
  estimatedPomodoros: number;
  completedPomodoros: number;
  done: boolean;
  dueDate?: string; // yyyy-mm-dd
};

export type TimerMode = "focus" | "short" | "long";

export type Session = {
  id: string;
  roomId: string;
  roomName: string;
  taskTitle: string | null;
  minutes: number;
  completedAt: string; // ISO date string
};

export type TeamMember = {
  name: string;
  rollNo: string;
  role: string;
  emoji: string;
  built: string[];
};
