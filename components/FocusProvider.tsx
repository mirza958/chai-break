"use client";

// Why a Client Component? It holds React state (timer, tasks, sessions) and a
// setInterval. Wrapping the whole app in this provider (in layout.tsx) means the
// timer keeps ticking while you move between pages.

import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getRoomById, rooms } from "@/data/rooms";
import { initialSessions, initialTasks } from "@/data/tasks";
import type { FocusRoom, Session, Task, TimerMode } from "@/types";

type NewTask = Omit<Task, "id" | "completedPomodoros" | "done">;

type FocusContextValue = {
  // timer
  room: FocusRoom;
  mode: TimerMode;
  secondsLeft: number;
  totalSeconds: number;
  isRunning: boolean;
  turbo: boolean;
  pomodorosToday: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  skip: () => void;
  changeMode: (mode: TimerMode) => void;
  changeRoom: (roomId: string) => void;
  toggleTurbo: () => void;
  // tasks
  tasks: Task[];
  activeTaskId: string | null;
  setActiveTaskId: (id: string | null) => void;
  addTask: (task: NewTask) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  // history
  sessions: Session[];
  clearSessions: () => void;
  // toast
  toast: string | null;
  showToast: (message: string) => void;
};

const FocusContext = createContext<FocusContextValue | null>(null);

function durationFor(room: FocusRoom, mode: TimerMode): number {
  if (mode === "focus") return room.focusMinutes * 60;
  if (mode === "short") return room.breakMinutes * 60;
  return room.longBreakMinutes * 60;
}

/** A tiny "ding" made with the Web Audio API, so we don't need a sound file. */
function playDing() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1320, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch {
    // audio is optional
  }
}

export function FocusProvider({ children }: { children: ReactNode }) {
  const defaultRoom = getRoomById("lofi-bedroom") ?? rooms[0];

  const [room, setRoom] = useState<FocusRoom>(defaultRoom);
  const [mode, setMode] = useState<TimerMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(durationFor(defaultRoom, "focus"));
  const [isRunning, setIsRunning] = useState(false);
  const [turbo, setTurbo] = useState(false);
  const [pomodorosToday, setPomodorosToday] = useState(0);

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTaskId, setActiveTaskId] = useState<string | null>("t1");
  const [sessions, setSessions] = useState<Session[]>(initialSessions);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalSeconds = durationFor(room, mode);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }

  function changeMode(next: TimerMode, forRoom: FocusRoom = room) {
    setMode(next);
    setSecondsLeft(durationFor(forRoom, next));
    setIsRunning(false);
  }

  /** Called when the clock hits 00:00. */
  function finishSession() {
    playDing();
    if (mode === "focus") {
      const activeTask = tasks.find((t) => t.id === activeTaskId) ?? null;
      const session: Session = {
        id: crypto.randomUUID(),
        roomId: room.id,
        roomName: room.name,
        taskTitle: activeTask?.title ?? null,
        minutes: room.focusMinutes,
        completedAt: new Date().toISOString(),
      };
      setSessions((prev) => [session, ...prev]);
      if (activeTask) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === activeTask.id ? { ...t, completedPomodoros: t.completedPomodoros + 1 } : t,
          ),
        );
      }
      const count = pomodorosToday + 1;
      setPomodorosToday(count);
      // every 4th pomodoro earns a long break
      changeMode(count % 4 === 0 ? "long" : "short");
      showToast("🍅 Pomodoro done! Chai break time ☕");
    } else {
      changeMode("focus");
      showToast("Break over — back to it, champ 💪");
    }
  }

  // useEffectEvent lets the interval always see the latest state
  // without restarting the interval on every tick.
  const onTick = useEffectEvent(() => {
    const step = turbo ? 3 : 1;
    const next = secondsLeft - step;
    if (next <= 0) {
      setSecondsLeft(0);
      finishSession();
    } else {
      setSecondsLeft(next);
    }
  });

  useEffect(() => {
    if (!isRunning) return;
    // turbo = 1 real second counts as 1 minute (handy for the demo video)
    const id = setInterval(() => onTick(), turbo ? 50 : 1000);
    return () => clearInterval(id);
  }, [isRunning, turbo]);

  const value: FocusContextValue = {
    room,
    mode,
    secondsLeft,
    totalSeconds,
    isRunning,
    turbo,
    pomodorosToday,
    start: () => setIsRunning(true),
    pause: () => setIsRunning(false),
    reset: () => changeMode(mode),
    skip: () => finishSession(),
    changeMode: (next) => changeMode(next),
    changeRoom: (roomId) => {
      const next = getRoomById(roomId);
      if (!next) return;
      setRoom(next);
      changeMode("focus", next);
      showToast(`${next.emoji} Moved into ${next.name}`);
    },
    toggleTurbo: () => setTurbo((t) => !t),
    tasks,
    activeTaskId,
    setActiveTaskId,
    addTask: (task) => {
      const newTask: Task = { ...task, id: crypto.randomUUID(), completedPomodoros: 0, done: false };
      setTasks((prev) => [newTask, ...prev]);
      showToast(`✅ "${task.title}" added to your list`);
    },
    toggleTask: (id) =>
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))),
    deleteTask: (id) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      if (activeTaskId === id) setActiveTaskId(null);
    },
    sessions,
    clearSessions: () => {
      setSessions([]);
      showToast("🧹 History cleared. Fresh start!");
    },
    toast,
    showToast,
  };

  return <FocusContext.Provider value={value}>{children}</FocusContext.Provider>;
}

/** Any Client Component can call useFocus() to read or change the shared state. */
export function useFocus(): FocusContextValue {
  const ctx = useContext(FocusContext);
  if (!ctx) throw new Error("useFocus must be used inside <FocusProvider>");
  return ctx;
}
