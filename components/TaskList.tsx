"use client";

// Client Component because ticking, deleting, filtering and picking the
// active task are all click events that change state.

import { useState } from "react";
import Badge from "./Badge";
import Button from "./Button";
import EmptyState from "./EmptyState";
import { useFocus } from "./FocusProvider";
import SearchBar from "./SearchBar";
import type { Priority, Task } from "@/types";

type Filter = "all" | "active" | "done";

type TaskListProps = {
  variant?: "full" | "compact"; // compact = small list next to the timer
  title?: string;
};

const priorityColor: Record<Priority, "tomato" | "butter" | "matcha"> = {
  high: "tomato",
  medium: "butter",
  low: "matcha",
};

export default function TaskList({ variant = "full", title = "Your tasks" }: TaskListProps) {
  const { tasks, toggleTask, deleteTask, activeTaskId, setActiveTaskId } = useFocus();
  const [filter, setFilter] = useState<Filter>(variant === "compact" ? "active" : "all");
  const [query, setQuery] = useState("");
  const compact = variant === "compact";

  const visible = tasks
    .filter((t) => (filter === "all" ? true : filter === "done" ? t.done : !t.done))
    .filter((t) => t.title.toLowerCase().includes(query.trim().toLowerCase()));

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <section className="card flex flex-col gap-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        <span className="text-sm font-semibold text-ink/60">
          {doneCount}/{tasks.length} done
        </span>
      </div>

      {/* progress bar */}
      <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
        <div
          className="h-full bg-matcha transition-all duration-500"
          style={{ width: `${tasks.length ? (doneCount / tasks.length) * 100 : 0}%` }}
        />
      </div>

      {!compact && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SearchBar value={query} onChange={setQuery} placeholder="Search tasks…" label="Search tasks" />
          </div>
          <div className="flex gap-1.5">
            {(["all", "active", "done"] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border-2 border-ink px-3 py-1.5 text-sm font-semibold capitalize ${
                  filter === f ? "bg-ink text-cream" : "bg-paper hover:bg-butter"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      )}

      {visible.length === 0 ? (
        <EmptyState
          emoji={filter === "done" ? "🌱" : "🎉"}
          title={filter === "done" ? "Nothing finished yet" : "All clear!"}
          message={filter === "done" ? "Complete a task and it will show up here." : "No tasks here. Add one and start a pomodoro."}
          action={compact ? <Button href="/tasks" size="sm">+ Add a task</Button> : undefined}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {visible.map((task: Task) => {
            const isActive = task.id === activeTaskId;
            return (
              <li
                key={task.id}
                className={`animate-pop-in flex items-center gap-3 rounded-2xl border-2 border-ink p-3 transition ${
                  isActive ? "bg-butter/60" : "bg-paper"
                } ${task.done ? "opacity-60" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.done ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}
                  className={`grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink text-sm font-bold ${
                    task.done ? "bg-matcha" : "bg-paper hover:bg-matcha/40"
                  }`}
                >
                  {task.done ? "✓" : ""}
                </button>

                <div className="min-w-0 flex-1">
                  <p className={`truncate font-semibold ${task.done ? "line-through" : ""}`}>{task.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-bold">
                      🍅 {task.completedPomodoros}/{task.estimatedPomodoros}
                    </span>
                    {!compact && <Badge color={priorityColor[task.priority]}>{task.priority}</Badge>}
                    {!compact && <Badge>{task.tag}</Badge>}
                    {!compact && task.dueDate && <span className="text-ink/60">due {task.dueDate}</span>}
                  </div>
                </div>

                {!task.done && (
                  <button
                    type="button"
                    onClick={() => setActiveTaskId(isActive ? null : task.id)}
                    className={`shrink-0 rounded-full border-2 border-ink px-3 py-1 text-xs font-bold ${
                      isActive ? "bg-tomato text-white" : "bg-paper hover:bg-butter"
                    }`}
                  >
                    {isActive ? "Focusing" : "Focus"}
                  </button>
                )}
                {!compact && (
                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete ${task.title}`}
                    className="shrink-0 rounded-full p-1 text-lg hover:bg-tomato/20"
                  >
                    🗑️
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
