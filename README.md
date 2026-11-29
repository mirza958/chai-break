# Chai Break ☕

Web Programming (CS4032) Assignment 3, Next.js frontend

**Group:** G__
**Topic:** 44, Pomodoro and to-do

| Name | Roll No |
|---|---|
| Irum Fatima | 24I-2105 |
| Tooba | 24I-2078 |
| Asma | 24I-2109 |

## What is it

Chai Break is a pomodoro timer with a to-do list. You pick a "focus room" (a mood with its own timer lengths, like Rainy Lahore Night or Code Cave), pick a task, and work in 25 minute blocks with chai breaks in between. Every finished pomodoro is saved in a history page. There's no backend, everything is mock data and React state.

## How to run

```
npm install
npm run dev
```

Then open http://localhost:3000

On the timer page there's a **Demo speed** switch. It makes 1 second count as 1 minute, so you don't have to wait 25 minutes to see a pomodoro finish.

## Routes

| Route | What it shows |
|---|---|
| `/` | Home page, how it works, a few featured rooms |
| `/rooms` | All 18 focus rooms. You can search, filter by category and sort |
| `/rooms/[id]` | Details of one room (timer lengths, sounds, what it's good for). A wrong id shows the 404 page |
| `/focus` | The pomodoro timer, plus the tasks you're working on |
| `/tasks` | Form to add a task (with validation) and the full task list |
| `/history` | Every finished pomodoro, total focus time and a weekly chart |
| `/about` | About the pomodoro technique and our team |
| anything else | Our custom 404 page |

## Who did what

| Member | Pages | Components |
|---|---|---|
| Irum Fatima | `layout.tsx`, Home (`/`), About (`/about`), `not-found.tsx` | Navbar, Footer, Button, SectionHeading, StatCard, Badge, TimerRing, Toast |
| Tooba | Rooms (`/rooms`), Room detail (`/rooms/[id]`), both `loading.tsx` files | RoomBrowser, RoomCard, SearchBar, EmptyState, StartRoomButton |
| Asma | Timer (`/focus`), Tasks (`/tasks`), History (`/history`) | FocusProvider, FocusTimer, TaskForm, TaskList, SessionHistory |

Mock data: Tooba made `data/rooms.ts` (18 rooms), Asma made `data/tasks.ts` (starting tasks, sessions and quotes). Types are in `types/index.ts`.

## Links

- GitHub: https://github.com/____/chai-break
- Video: https://drive.google.com/drive/folders/1pysiYbQfnWUOEnotkrbFl3t1EpEWTmPX?usp=sharing
- Vercel:https://chai-break-ashen.vercel.app/rooms

## AI tools used

We used Claude while building this. It helped us set up components, make the mock data, write the small Python script in `scripts/` that paints the room pictures and fix bugs we got stuck on. We all went through the code we're presenting and can explain it.
