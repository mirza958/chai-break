import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export const metadata: Metadata = {
  title: "Tasks",
  description: "Add tasks, estimate how many pomodoros they need and tick them off.",
};

export default function TasksPage() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        as="h1"
        eyebrow="Chapter III · the list"
        title="Brain dump → to-do list"
        subtitle="Add what you need to do, estimate the pomodoros, then hit Focus on a task to work on it."
      />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1.3fr]">
        <TaskForm />
        <TaskList variant="full" />
      </div>
    </div>
  );
}
