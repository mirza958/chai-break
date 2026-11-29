import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import RoomCard from "@/components/RoomCard";
import SectionHeading from "@/components/SectionHeading";
import StartRoomButton from "@/components/StartRoomButton";
import { getRoomById, rooms } from "@/data/rooms";
import { intensityLabel } from "@/lib/format";

// Pre-build a page for every room at build time.
export function generateStaticParams() {
  return rooms.map((room) => ({ id: room.id }));
}

// Each room gets its own page title and description.
export async function generateMetadata({ params }: PageProps<"/rooms/[id]">): Promise<Metadata> {
  const { id } = await params;
  const room = getRoomById(id);
  if (!room) return { title: "Room not found" };
  return { title: `${room.emoji} ${room.name}`, description: room.tagline };
}

// Server Component: reads the id from the URL and shows that room.
export default async function RoomDetailPage({ params }: PageProps<"/rooms/[id]">) {
  const { id } = await params;
  const room = getRoomById(id);
  if (!room) notFound(); // unknown id -> app/not-found.tsx

  const similar = rooms.filter((r) => r.category === room.category && r.id !== room.id).slice(0, 3);

  // one full cycle = 4 focus blocks with breaks in between, then a long break
  const cycle = [1, 2, 3, 4];
  const cycleMinutes = room.focusMinutes * 4 + room.breakMinutes * 3 + room.longBreakMinutes;

  return (
    <div className="flex flex-col gap-14">
      <Link href="/rooms" className="w-fit text-sm font-semibold text-ink/70 hover:text-ink">
        ← All rooms
      </Link>

      <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="card relative aspect-[8/5] overflow-hidden">
          <Image src={room.image} alt={`${room.name} illustration`} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          <span className="absolute left-4 top-4 grid size-16 place-items-center rounded-3xl border-2 border-ink bg-paper text-4xl shadow-pop">
            {room.emoji}
          </span>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            <Badge color="butter">{room.category}</Badge>
            <Badge>{intensityLabel(room.intensity)}</Badge>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">{room.name}</h1>
          <p className="font-display text-xl italic text-ink/80">“{room.tagline}”</p>
          <p className="text-ink/75">{room.description}</p>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Focus", value: room.focusMinutes, bg: "bg-tomato/15" },
              { label: "Break", value: room.breakMinutes, bg: "bg-matcha/25" },
              { label: "Long break", value: room.longBreakMinutes, bg: "bg-lilac/40" },
            ].map((item) => (
              <div key={item.label} className={`rounded-2xl border-2 border-ink p-3 text-center ${item.bg}`}>
                <p className="font-display text-3xl font-bold">{item.value}</p>
                <p className="text-xs font-semibold text-ink/70">min {item.label.toLowerCase()}</p>
              </div>
            ))}
          </div>

          <StartRoomButton roomId={room.id} roomName={room.name} />
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="card p-5">
          <h2 className="font-display text-xl font-bold">🎧 What you&apos;ll hear</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {room.sounds.map((sound) => (
              <li key={sound} className="rounded-full border-2 border-ink bg-sky/40 px-3 py-1 text-sm font-semibold">
                {sound}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="font-display text-xl font-bold">🎯 Best for</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {room.bestFor.map((item) => (
              <li key={item} className="rounded-full border-2 border-ink bg-butter/50 px-3 py-1 text-sm font-semibold">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="font-display text-xl font-bold">🔁 One full cycle in this room</h2>
        <p className="text-sm text-ink/60">
          4 focus blocks, short breaks between them, then a long break — about {Math.round(cycleMinutes / 6) / 10} hours.
        </p>
        <div className="mt-4 flex h-10 w-full overflow-hidden rounded-full border-2 border-ink">
          {cycle.map((n) => (
            <div key={n} className="contents">
              <div className="grid place-items-center bg-tomato text-xs font-bold text-white" style={{ flex: room.focusMinutes }}>
                🍅
              </div>
              {n < 4 && <div className="border-x-2 border-ink bg-matcha" style={{ flex: room.breakMinutes }} />}
            </div>
          ))}
          <div className="grid place-items-center border-l-2 border-ink bg-lilac text-xs font-bold" style={{ flex: room.longBreakMinutes }}>
            🛋️
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="flex flex-col gap-6">
          <SectionHeading title={`More ${room.category.toLowerCase()} rooms`} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((r) => (
              <RoomCard key={r.id} room={r} variant="compact" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
