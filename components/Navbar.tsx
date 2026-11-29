"use client";

// Client Component because: the mobile menu open/close needs useState + onClick,
// usePathname highlights the current page, and the mini timer reads live state.

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useFocus } from "./FocusProvider";
import { formatClock } from "@/lib/format";

const links = [
  { href: "/rooms", label: "Rooms" },
  { href: "/focus", label: "Timer" },
  { href: "/tasks", label: "Tasks" },
  { href: "/history", label: "History" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { secondsLeft, isRunning, mode } = useFocus();

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/logo.svg" alt="Chai Break logo" width={40} height={40} priority />
          <span className="font-display text-xl font-bold tracking-tight">Chai Break</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive(link.href) ? "border-2 border-ink bg-butter shadow-pop" : "border-2 border-transparent hover:bg-ink/5"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* mini timer: visible on every page so you never lose track */}
          <Link
            href="/focus"
            className={`flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1.5 font-display text-sm font-bold shadow-pop ${
              mode === "focus" ? "bg-tomato text-white" : "bg-matcha"
            }`}
            aria-label="Open timer"
          >
            <span className={isRunning ? "animate-pulse" : ""}>{mode === "focus" ? "🍅" : "☕"}</span>
            {formatClock(secondsLeft)}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full border-2 border-ink bg-paper text-lg shadow-pop md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="animate-pop-in flex flex-col gap-2 border-t-2 border-ink px-4 py-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl border-2 border-ink px-4 py-3 font-semibold ${
                  isActive(link.href) ? "bg-butter" : "bg-paper"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
