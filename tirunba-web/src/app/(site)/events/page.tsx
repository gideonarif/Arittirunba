import { EVENTS } from "@/lib/mock-data";
import EventsBrowse from "./_components/EventsBrowse";

export default function EventsPage() {
  if (EVENTS.length === 0) {
    return (
      <div className="min-h-screen bg-[#f9f9f9] px-6 py-20 text-center">
        <p className="text-[#5b7575]">No events listed yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <EventsBrowse />
    </div>
  );
}
