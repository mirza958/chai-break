import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SessionHistory from "@/components/SessionHistory";

export const metadata: Metadata = {
  title: "Session history",
  description: "See every pomodoro you finished, your total focus time and your favourite room.",
};

export default function HistoryPage() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        as="h1"
        eyebrow="Chapter IV · the journal"
        title="Look how far you've come ✨"
        subtitle="Every finished pomodoro lands here automatically."
      />
      <SessionHistory />
    </div>
  );
}
