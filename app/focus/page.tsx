import type { Metadata } from "next";
import FocusTimer from "@/components/FocusTimer";
import TaskList from "@/components/TaskList";

export const metadata: Metadata = {
  title: "Focus timer",
  description: "Start a Pomodoro, pick the task you're working on and earn your chai break.",
};

// The page itself is a Server Component. Only the timer and the task list
// (which need clicks and state) are Client Components.
export default function FocusPage() {
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
      <h1 className="sr-only">Focus timer</h1>
      <FocusTimer />
      <TaskList variant="compact" title="Up next" />
    </div>
  );
}
