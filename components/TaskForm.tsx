"use client";

// Client Component because every input is "controlled" (its value lives in
// useState) and we validate on submit and show error messages.

import { useState, type FormEvent } from "react";
import Button from "./Button";
import { useFocus } from "./FocusProvider";
import { todayISO } from "@/lib/format";
import type { Priority, TaskTag } from "@/types";

type FormValues = {
  title: string;
  tag: TaskTag | "";
  priority: Priority;
  estimatedPomodoros: string; // inputs give strings, we convert on submit
  dueDate: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyForm: FormValues = {
  title: "",
  tag: "",
  priority: "medium",
  estimatedPomodoros: "2",
  dueDate: "",
};

const tags: TaskTag[] = ["Study", "Assignment", "Project", "Personal"];
const priorities: { id: Priority; label: string }[] = [
  { id: "low", label: "🌱 Low" },
  { id: "medium", label: "🌤️ Medium" },
  { id: "high", label: "🔥 High" },
];

/** Returns an object with one message per broken field. Empty object = valid. */
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const title = values.title.trim();
  if (!title) errors.title = "Give your task a name — even “stuff” counts 😅";
  else if (title.length < 3) errors.title = "Too short! Use at least 3 characters.";
  else if (title.length > 60) errors.title = "Keep it under 60 characters.";

  if (!values.tag) errors.tag = "Pick a category for this task.";

  const n = Number(values.estimatedPomodoros);
  if (!Number.isInteger(n) || n < 1 || n > 8)
    errors.estimatedPomodoros = "Choose a whole number from 1 to 8. Big task? Split it!";

  if (values.dueDate && values.dueDate < todayISO())
    errors.dueDate = "That date has already passed. Time travel isn't supported (yet).";

  return errors;
}

export default function TaskForm() {
  const { addTask, room } = useFocus();
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // one change handler for every field
  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    // after the first submit attempt, re-check as the user types
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the page from reloading
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    addTask({
      title: values.title.trim(),
      tag: values.tag as TaskTag,
      priority: values.priority,
      estimatedPomodoros: Number(values.estimatedPomodoros),
      dueDate: values.dueDate || undefined,
    });
    setValues(emptyForm);
    setSubmitted(false);
  }

  const pomodoros = Number(values.estimatedPomodoros) || 0;
  const minutes = pomodoros * room.focusMinutes;

  const inputClass = (field: keyof FormValues) =>
    `w-full rounded-2xl border-2 bg-paper px-4 py-3 outline-none transition focus:ring-4 ${
      errors[field] ? "border-tomato focus:ring-tomato/30" : "border-ink focus:ring-butter"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="card flex flex-col gap-5 bg-blush/30 p-5">
      <div>
        <h2 className="font-display text-2xl font-bold">Add a task ✍️</h2>
        <p className="text-sm text-ink/70">What are we finishing today?</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="text-sm font-bold">
          Task name
        </label>
        <input
          id="title"
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="e.g. Read chapter 4 of OS"
          className={inputClass("title")}
          aria-invalid={!!errors.title}
          aria-describedby="title-error"
        />
        {errors.title && (
          <p id="title-error" className="text-sm font-semibold text-tomato">
            {errors.title}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="tag" className="text-sm font-bold">
            Category
          </label>
          <select
            id="tag"
            value={values.tag}
            onChange={(e) => update("tag", e.target.value as TaskTag | "")}
            className={inputClass("tag")}
            aria-invalid={!!errors.tag}
          >
            <option value="">Choose one…</option>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
          {errors.tag && <p className="text-sm font-semibold text-tomato">{errors.tag}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="estimate" className="text-sm font-bold">
            Pomodoros needed 🍅
          </label>
          <input
            id="estimate"
            type="number"
            min={1}
            max={8}
            value={values.estimatedPomodoros}
            onChange={(e) => update("estimatedPomodoros", e.target.value)}
            className={inputClass("estimatedPomodoros")}
            aria-invalid={!!errors.estimatedPomodoros}
          />
          {errors.estimatedPomodoros ? (
            <p className="text-sm font-semibold text-tomato">{errors.estimatedPomodoros}</p>
          ) : (
            <p className="text-xs text-ink/60">
              ≈ {Math.floor(minutes / 60)}h {minutes % 60}m in {room.name}
            </p>
          )}
        </div>
      </div>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-bold">Priority</legend>
        <div className="flex flex-wrap gap-2">
          {priorities.map((p) => (
            <label
              key={p.id}
              className={`cursor-pointer rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition ${
                values.priority === p.id ? "bg-ink text-cream" : "bg-paper hover:bg-butter"
              }`}
            >
              <input
                type="radio"
                name="priority"
                value={p.id}
                checked={values.priority === p.id}
                onChange={() => update("priority", p.id)}
                className="sr-only"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="due" className="text-sm font-bold">
          Due date <span className="font-normal text-ink/60">(optional)</span>
        </label>
        <input
          id="due"
          type="date"
          value={values.dueDate}
          onChange={(e) => update("dueDate", e.target.value)}
          className={inputClass("dueDate")}
          aria-invalid={!!errors.dueDate}
        />
        {errors.dueDate && <p className="text-sm font-semibold text-tomato">{errors.dueDate}</p>}
      </div>

      <Button type="submit" size="lg" className="w-full">
        + Add to my list
      </Button>
    </form>
  );
}
