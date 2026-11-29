import type { Metadata } from "next";
import RoomBrowser from "@/components/RoomBrowser";
import SectionHeading from "@/components/SectionHeading";
import { categories, rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Focus rooms",
  description: "Browse 18 cozy focus rooms. Search, filter by category and sort by session length.",
};

// Server Component: it reads the data and hands it to the client-side browser.
export default function RoomsPage() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        as="h1"
        eyebrow="Chapter II · the little worlds"
        title="Where do you want to focus today?"
        subtitle="Each room has its own mood, sounds and timer preset. Search, filter or sort to find your vibe."
      />
      <RoomBrowser rooms={rooms} categories={categories} />
    </div>
  );
}
